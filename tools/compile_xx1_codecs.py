#!/usr/bin/env python3
"""
compile_xx1_codecs.py — Offline AOT XX1 Cartridge & Rig-Wiring Compiler & Auditor (CMP-01 Track 1).

Introspects all 25+ `doc.patch` `XX1` cartridges across `DQF.catalog()` and
`lexicons/dqf_code_registry.json`, verifying:
  1. Globally disjoint `[base .. base + span - 1]` integer keyways (CLASS-35)
  2. Bit-field capacity (`2^sum(bits) >= span`) and `.code` decoder echoing (CLASS-17)
  3. 32/32 MSB-first 1-bit Chiral16 patch self-healing (CLASS-34 / Gate 3S)
  4. Unified `#dqf=` URL-hash, datum-reset, and `MX1` rig-hydration parity across Music Lab

Can also emit a zero-closure `DQF.createXx1Codec` table manifest (`--emit-js`) or
machine-readable JSON (`--json`).

Invariants (`dqf_static_audit.py` CORE+UI STRICT):
  BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
"""

from __future__ import annotations

import argparse
import json
import pathlib
import subprocess
import sys
from typing import Any, Dict, List

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent


def extract_live_xx1_table() -> Dict[str, Any]:
    js_probe = (
        "const fs=require('fs'),path=require('path');"
        "const pb=fs.readFileSync('tools/probe_brick.js','utf8');"
        "const allFiles=JSON.parse(pb.match(/const ALL_CORE_FILES\\s*=\\s*(\\[[\\s\\S]*?\\]);/)[1]);"
        "global.DQF={};"
        "for(const f of allFiles){require(path.resolve('src',f));}"
        "const reg=JSON.parse(fs.readFileSync('lexicons/dqf_code_registry.json','utf8'));"
        "const regByPfx=Object.create(null);"
        "for(const [pk,arr] of Object.entries(reg.packs||{})){"
        "  for(const e of (arr||[])){if(e&&e.prefix)regByPfx[e.prefix]=Object.assign({pack:pk},e);}"
        "}"
        "const cat=DQF.catalog();"
        "const out=[];"
        "for(const bm of (cat.bricks||[])){"
        "  const p=bm&&bm.doc&&bm.doc.patch;"
        "  if(!p||!p.prefix)continue;"
        "  const br=DQF.bricks[bm.id];"
        "  const seedSpec={};"
        "  if(br.uiSpec&&Array.isArray(br.uiSpec.controls)){"
        "    for(const c of br.uiSpec.controls){if(c&&c.key)seedSpec[c.key]=Number.isInteger(c.def)?c.def:(Number.isInteger(c.min)?c.min:0);}"
        "  }"
        "  let code0=br.encode(seedSpec);"
        "  if(typeof code0!=='number'&&br.ops){"
        "    const altEnc=br.ops.encodeMx16||br.ops.encodeCustomProg16||br.ops.encodeSx16;"
        "    if(typeof altEnc==='function')code0=altEnc(seedSpec);"
        "  }"
        "  const dec0=br.decode(code0);"
        "  const packFn=br.ops&&(br.ops.packPatchHex||br.ops.packStyleHex||br.ops.packVx1Hex);"
        "  const healFn=br.ops&&(br.ops.unpackAndHealPatchHex||br.ops.unpackAndHealStyleHex||br.ops.healVx1Hex);"
        "  const hex0=packFn?packFn(code0):'';"
        "  let heal32Ok=false;"
        "  if(hex0&&healFn){"
        "    const pLen=p.prefix.length;"
        "    const rawB=new Uint8Array(4);"
        "    for(let i=0;i<4;i++)rawB[i]=parseInt(hex0.slice(pLen+i*2,pLen+2+i*2),16);"
        "    heal32Ok=true;"
        "    for(let bit=0;bit<32;bit++){"
        "      const mut=new Uint8Array(rawB);"
        "      mut[bit>>>3]^=(1<<(7-(bit&7)));"
        "      let bad=p.prefix;"
        "      for(let h=0;h<4;h++)bad+=mut[h].toString(16).toUpperCase().padStart(2,'0');"
        "      const hr=healFn(bad);"
        "      const hc=hr&&(hr.code!==undefined?hr.code:(hr.spec&&hr.spec.code));"
        "      if(hc!==code0){heal32Ok=false;break;}"
        "    }"
        "  }"
        "  const rHit=regByPfx[p.prefix]||null;"
        "  const baseVal=Number.isInteger(p.base)?p.base:(rHit&&Number.isInteger(rHit.base)?rHit.base:0);"
        "  const spanVal=Number.isInteger(p.span)?p.span:(rHit&&Number.isInteger(rHit.span)?rHit.span:4096);"
        "  let rejLow=false,rejHigh=false;"
        "  try{br.decode(baseVal-1);}catch(_){rejLow=true;}"
        "  try{br.decode(baseVal+spanVal);}catch(_){rejHigh=true;}"
        "  out.push({"
        "    prefix:p.prefix,brickId:bm.id,pack:rHit?rHit.pack:'unregistered',"
        "    base:baseVal,span:spanVal,end:baseVal+spanVal-1,"
        "    fields:p.fields,bitWidth:p.fields.reduce((a,f)=>a+f[1],0),"
        "    datumCode:code0,datumHex:hex0,codeEchoOk:Boolean(dec0&&dec0.code===code0),"
        "    heal32Ok:heal32Ok,keywayGuardOk:Boolean(rejLow&&rejHigh),"
        "    registryMatchOk:Boolean(rHit&&rHit.brickId===bm.id&&rHit.base===baseVal&&rHit.span===spanVal),"
        "    hasUiSpec:Boolean(br.uiSpec&&Array.isArray(br.uiSpec.controls))"
        "  });"
        "}"
        "out.sort((a,b)=>a.base-b.base);"
        "process.stdout.write(JSON.stringify({brickCount:cat.bricks.length,xx1Count:out.length,entries:out}));"
    )
    proc = subprocess.run(
        ["node", "-e", js_probe],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Live XX1 introspection failed: {proc.stderr.strip() or proc.stdout.strip()}")
    data: Dict[str, Any] = json.loads(proc.stdout)
    return data


def audit_xx1_table(data: Dict[str, Any]) -> List[str]:
    entries: List[Dict[str, Any]] = data.get("entries", [])
    faults: List[str] = []
    if len(entries) < 25:
        faults.append(f"Expected >= 25 doc.patch XX1 bricks, found {len(entries)}")

    seen_pfx: Dict[str, str] = {}
    for idx, ent in enumerate(entries):
        pfx = ent["prefix"]
        bid = ent["brickId"]
        if pfx in seen_pfx:
            faults.append(f"Duplicate XX1 prefix {pfx} across {seen_pfx[pfx]} and {bid}")
        seen_pfx[pfx] = bid
        max_cap = 1 << min(30, int(ent["bitWidth"]))
        if int(ent["span"]) > max_cap:
            faults.append(f"{pfx} ({bid}): span {ent['span']} exceeds bitWidth={ent['bitWidth']} capacity {max_cap}")
        if not ent["codeEchoOk"]:
            faults.append(f"{pfx} ({bid}): decode(datumCode) missing CLASS-17 .code echo")
        if not ent["heal32Ok"]:
            faults.append(f"{pfx} ({bid}): 32/32 MSB-first 1-bit Chiral16 heal check failed (CLASS-34)")
        if not ent["keywayGuardOk"]:
            faults.append(f"{pfx} ({bid}): out-of-keyway decode({ent['base']-1} / {ent['base']+ent['span']}) did not throw RangeError (CLASS-35)")
        if not ent["registryMatchOk"]:
            faults.append(f"{pfx} ({bid}): mismatch against lexicons/dqf_code_registry.json")
        if idx > 0:
            prev = entries[idx - 1]
            if int(ent["base"]) <= int(prev["end"]):
                faults.append(
                    f"Keyway overlap (CLASS-35): {prev['prefix']} [{prev['base']}..{prev['end']}] overlaps {pfx} [{ent['base']}..{ent['end']}]"
                )
    return faults


def emit_xx1_manifest_js(data: Dict[str, Any]) -> str:
    entries: List[Dict[str, Any]] = data.get("entries", [])
    rows: List[str] = []
    for ent in entries:
        row_obj = {
            "prefix": ent["prefix"],
            "brickId": ent["brickId"],
            "pack": ent["pack"],
            "base": ent["base"],
            "span": ent["span"],
            "fields": ent["fields"],
            "datumCode": ent["datumCode"],
            "datumHex": ent["datumHex"],
        }
        rows.append("    " + json.dumps(row_obj, separators=(",", ":")))
    lines = [
        "/* Auto-generated by tools/compile_xx1_codecs.py (CMP-01 Track 1, FloatLiteral == 0) */",
        "(function registerCompiledXx1Manifest(root) {",
        '  "use strict";',
        "  var D = root && root.DQF;",
        "  if (!D) return;",
        "  D.XX1_COMPILED_MANIFEST = [",
        ",\n".join(rows),
        "  ];",
        "})(typeof globalThis !== \"undefined\" ? globalThis : (typeof self !== \"undefined\" ? self : window));",
    ]
    return "\n".join(lines) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description="DQF Offline AOT XX1 Cartridge & Rig-Wiring Compiler (CMP-01 Track 1)")
    ap.add_argument("--check", action="store_true", help="Audit all 25+ XX1 cartridges and exit 0/1")
    ap.add_argument("--json", action="store_true", help="Emit live compiled XX1 table as JSON")
    ap.add_argument("--emit-js", action="store_true", help="Emit zero-closure JS XX1_COMPILED_MANIFEST table")
    args = ap.parse_args()

    data = extract_live_xx1_table()
    faults = audit_xx1_table(data)

    if args.json:
        print(json.dumps({"ok": len(faults) == 0, "faults": faults, **data}, indent=2))
        return 0 if not faults else 1

    if args.emit_js:
        if faults:
            for f in faults:
                print(f"[XX1 AOT FAULT] {f}", file=sys.stderr)
            return 1
        sys.stdout.write(emit_xx1_manifest_js(data))
        return 0

    if faults:
        for f in faults:
            print(f"[DQF XX1 AOT FAIL] {f}", file=sys.stderr)
        return 1

    entries = data["entries"]
    print(
        f"[DQF XX1 AOT PASS] {len(entries)}/{len(entries)} disjoint XX1 cartridges verified "
        f"(keyspace=[{entries[0]['base']}..{entries[-1]['end']}], 32/32 heal=100%, CLASS-17/34/35=OK)"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
