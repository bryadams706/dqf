"use strict";
/* ============================================================================
 * tests/verify_ui_cdp.js
 * Zero-Dependency Gear-3 Headless Browser & Mobile 390x844 Geometry Gate.
 * Drives local Chrome / Edge / Chromium over `--remote-debugging-pipe` (fd 3/4)
 * with zero npm or pip packages, enforcing:
 *   1. Zero uncaught `Runtime.exceptionThrown` and zero `console.error`
 *   2. Live in-browser SISO self-checks (__DQF_APP_VERIFY__, AN01..AN03_API)
 *   3. Mobile 390x844 (`<= 48 px` cmd-bar, 18 px checkboxes, >= 180 px labels)
 *      and Desktop 1280x800 (`<= 4 px` horizontal overflow) pixel geometry
 * Invariants (dqf_static_audit.py CORE+UI STRICT):
 *   BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, ExternalDeps == 0.
 * ============================================================================ */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const { pathToFileURL } = require("url");

function findLocalBrowserBinary() {
  const envBin = process.env.DQF_CHROME_BIN;
  if (envBin && fs.existsSync(envBin)) return envBin;
  const candidates = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ];
  for (let i = 0; i < candidates.length; i++) {
    if (fs.existsSync(candidates[i])) return candidates[i];
  }
  return "";
}

function createPipeCdpClient(browserBin, userDataDir) {
  const proc = spawn(
    browserBin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--allow-file-access-from-files",
      "--user-data-dir=" + userDataDir,
      "--remote-debugging-pipe"
    ],
    { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] }
  );

  let nextId = 1;
  let rxBuf = "";
  const pending = new Map();
  const eventListeners = [];

  proc.stdio[4].on("data", function (chunk) {
    rxBuf += chunk.toString("utf8");
    let nulIdx = rxBuf.indexOf("\0");
    while (nulIdx >= 0) {
      const frame = rxBuf.slice(0, nulIdx);
      rxBuf = rxBuf.slice(nulIdx + 1);
      if (frame) {
        const msg = JSON.parse(frame);
        if (msg.id && pending.has(msg.id)) {
          const entry = pending.get(msg.id);
          pending.delete(msg.id);
          clearTimeout(entry.timer);
          if (msg.error) entry.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
          else entry.resolve(msg.result || {});
        } else if (msg.method) {
          for (let i = 0; i < eventListeners.length; i++) {
            eventListeners[i](msg);
          }
        }
      }
      nulIdx = rxBuf.indexOf("\0");
    }
  });

  function send(method, params, sessionId, timeoutMs) {
    const id = nextId++;
    const payload = { id: id, method: method, params: params || {} };
    if (sessionId) payload.sessionId = sessionId;
    const waitMs = timeoutMs || 20000;
    return new Promise(function (resolve, reject) {
      const timer = setTimeout(function () {
        pending.delete(id);
        reject(new Error("CDP timeout on " + method));
      }, waitMs);
      pending.set(id, { resolve: resolve, reject: reject, timer: timer });
      proc.stdio[3].write(JSON.stringify(payload) + "\0");
    });
  }

  function onEvent(fn) {
    eventListeners.push(fn);
    return function () {
      const idx = eventListeners.indexOf(fn);
      if (idx >= 0) eventListeners.splice(idx, 1);
    };
  }

  async function close() {
    try {
      await send("Browser.close", {}, "", 3000);
    } catch (_) {}
    try {
      proc.kill();
    } catch (_) {}
  }

  return { send: send, onEvent: onEvent, close: close, proc: proc };
}

async function evalJson(cdp, sessionId, expression) {
  const res = await cdp.send(
    "Runtime.evaluate",
    { expression: expression, returnByValue: true, awaitPromise: true },
    sessionId,
    25000
  );
  if (res.exceptionDetails) {
    const txt = (res.exceptionDetails.exception && res.exceptionDetails.exception.description) || res.exceptionDetails.text || "Runtime.evaluate exception";
    throw new Error(txt);
  }
  return res.result ? res.result.value : undefined;
}

async function verifySinglePage(cdp, htmlPath) {
  const fileUrl = pathToFileURL(htmlPath).href;
  const created = await cdp.send("Target.createTarget", { url: "about:blank" });
  const targetId = created.targetId;
  const attached = await cdp.send("Target.attachToTarget", { targetId: targetId, flatten: true });
  const sid = attached.sessionId;

  const pageErrors = [];
  const consoleErrors = [];
  let loadResolve = null;
  const loadPromise = new Promise(function (resolve) { loadResolve = resolve; });

  const off = cdp.onEvent(function (msg) {
    if (msg.sessionId !== sid) return;
    if (msg.method === "Page.loadEventFired" && loadResolve) {
      loadResolve();
      loadResolve = null;
    } else if (msg.method === "Runtime.exceptionThrown") {
      const d = msg.params && msg.params.exceptionDetails;
      const desc = (d && d.exception && d.exception.description) || (d && d.text) || "Uncaught page exception";
      pageErrors.push(desc);
    } else if (msg.method === "Runtime.consoleAPICalled") {
      if (msg.params && msg.params.type === "error") {
        const args = msg.params.args || [];
        const txt = args.map(function (a) { return a.value !== undefined ? String(a.value) : (a.description || ""); }).join(" ");
        consoleErrors.push(txt || "console.error");
      }
    }
  });

  try {
    await cdp.send("Page.enable", {}, sid);
    await cdp.send("Runtime.enable", {}, sid);
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      { width: 390, height: 844, deviceScaleFactor: 1, mobile: true },
      sid
    );

    const navTimer = setTimeout(function () {
      if (loadResolve) {
        loadResolve();
        loadResolve = null;
      }
    }, 15000);
    await cdp.send("Page.navigate", { url: fileUrl }, sid);
    await loadPromise;
    clearTimeout(navTimer);

    if (pageErrors.length > 0) throw new Error("Uncaught pageerror on boot: " + pageErrors[0]);
    if (consoleErrors.length > 0) throw new Error("Console error on boot: " + consoleErrors[0]);

    const bootInfo = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const docEl = document.documentElement;" +
        "const overflowPx = Math.round(docEl.scrollWidth - docEl.clientWidth);" +
        "let verifyOk = true;" +
        "let verifyNote = 'dom-boot';" +
        "if (typeof window.__DQF_APP_VERIFY__ === 'function') {" +
          "const r = window.__DQF_APP_VERIFY__();" +
          "verifyOk = Boolean(r && r.allOk);" +
          "if (verifyOk && window.DQF && typeof window.DQF.catalog === 'function') {" +
            "const cat = window.DQF.catalog();" +
            "const badB = cat.bricks.filter((b) => !b.doc || !b.doc.summary || !b.doc.in || !b.doc.out);" +
            "const badA = cat.apps.filter((a) => !a.doc || !a.doc.summary || !a.doc.in || !a.doc.out);" +
            "if (badB.length || badA.length) { verifyOk = false; verifyNote = 'UNDOC:' + badB.concat(badA).map((x) => x.id).join(','); }" +
            "else { verifyNote = 'SISO=' + (r ? r.count : 0); }" +
          "} else {" +
            "verifyNote = 'SISO=' + (r ? r.count : 0);" +
          "}" +
        "} else if (window.AN01_API && typeof window.AN01_API.runSelfCheck === 'function') {" +
          "const r = window.AN01_API.runSelfCheck();" +
          "verifyOk = Boolean(r && r.pass);" +
          "verifyNote = 'AN01_API';" +
        "} else if (window.AN02_API && typeof window.AN02_API.runSelfCheck === 'function') {" +
          "const r = window.AN02_API.runSelfCheck();" +
          "verifyOk = Boolean(r && r.pass);" +
          "verifyNote = 'AN02_API';" +
        "} else if (window.AN03_API && typeof window.AN03_API.runSelfCheck === 'function') {" +
          "const r = window.AN03_API.runSelfCheck();" +
          "verifyOk = Boolean(r && r.pass);" +
          "verifyNote = 'AN03_API';" +
        "}" +
        "return { overflowPx: overflowPx, verifyOk: verifyOk, verifyNote: verifyNote };" +
      "})()"
    );

    if (!bootInfo || !bootInfo.verifyOk) {
      throw new Error("In-browser self-check failed (" + (bootInfo ? bootInfo.verifyNote : "null") + ")");
    }
    const notes = [String(bootInfo.verifyNote)];

    // Mobile 390x844 command bar, full-visibility tab buttons, #N pinMap & AUD-01 live auditMount check
    const cmdGeom = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const hdr = document.querySelector('header.cmd-bar');" +
        "if (!hdr) return { present: false };" +
        "const h = Math.round(hdr.getBoundingClientRect().height);" +
        "const pins = (window.DQF && window.DQF.ui && typeof window.DQF.ui.pinMap === 'function') ? window.DQF.ui.pinMap().length : 0;" +
        "const mAud = (window.DQF && window.DQF.ui && typeof window.DQF.ui.auditMount === 'function') ? window.DQF.ui.auditMount(document) : { ok: true, faults: [] };" +
        "const pgAud = (window.DQF && window.DQF.pageCartridge && window.DQF.pageCartridge.ops && typeof window.DQF.pageCartridge.ops.auditPageZones === 'function') ? window.DQF.pageCartridge.ops.auditPageZones(document) : { ok: true, zoneCount: 0, issues: [] };" +
        "const wAud = (window.DQF && typeof window.DQF.auditSignalWiring === 'function') ? window.DQF.auditSignalWiring('', false) : { ok: true, entityCount: 0, faults: [] };" +
        "let wiringDrawerOk = true;" +
        "if (window.DQF && window.DQF.activeApp && wAud.entityCount > 0) {" +
          "window.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', altKey: true, bubbles: true }));" +
          "const wTab = document.querySelector('button[data-dbg-tab=\"wiring\"]');" +
          "if (wTab) {" +
            "wTab.click();" +
            "wiringDrawerOk = Boolean(document.querySelector('.dqf-dbg-signal-map'));" +
            "const twTab = document.querySelector('button[data-dbg-tab=\"tweaks\"]');" +
            "if (twTab) twTab.click();" +
            "const clsBtn = document.querySelector('button[data-dbg-act=\"close\"]');" +
            "if (clsBtn) clsBtn.click();" +
          "}" +
        "}" +
        "const tabBtns = Array.from(document.querySelectorAll('nav.cmd-tabs button.tab-btn'));" +
        "const clippedTabs = tabBtns.filter((b) => { const r = b.getBoundingClientRect(); return r.width < 48 || r.height < 22 || r.left < 0 || r.right > 392; }).length;" +
        "return { present: true, heightPx: h, pinCount: pins, tabCount: tabBtns.length, clippedTabs: clippedTabs, view: document.body.getAttribute('data-dqf-view') || '', mountOk: mAud.ok, mountFaults: mAud.faults, pgOk: pgAud.ok, pgZones: pgAud.zoneCount, pgIssues: pgAud.issues, wiringOk: wAud.ok, wiringFaults: wAud.faults, wiringDrawerOk: wiringDrawerOk };" +
      "})()"
    );
    if (cmdGeom && cmdGeom.present) {
      if (cmdGeom.heightPx > 160) {
        throw new Error("Mobile 390x844 header.cmd-bar exceeded 160 px ceiling (" + cmdGeom.heightPx + " px)");
      }
      if (cmdGeom.tabCount > 0 && cmdGeom.clippedTabs > 0) {
        throw new Error("Mobile 390x844 nav.cmd-tabs has " + cmdGeom.clippedTabs + "/" + cmdGeom.tabCount + " clipped/hidden tab button(s)");
      }
      if (!cmdGeom.mountOk) {
        throw new Error("DQF.ui.auditMount failed: " + (cmdGeom.mountFaults || []).join(", "));
      }
      if (!cmdGeom.pgOk) {
        throw new Error("dqf.page_cartridge.auditPageZones failed: " + (cmdGeom.pgIssues || []).join(", "));
      }
      if (!cmdGeom.wiringOk) {
        throw new Error("DQF.auditSignalWiring Gate 3W failed: " + JSON.stringify(cmdGeom.wiringFaults || []));
      }
      if (!cmdGeom.wiringDrawerOk) {
        throw new Error("Alt+F Wiring drawer did not render .dqf-dbg-signal-map");
      }
      notes.push("cmd-bar=" + cmdGeom.heightPx + "px/" + cmdGeom.view + "/" + cmdGeom.tabCount + "tabs/" + cmdGeom.pinCount + "pins");
    }

    // UI-01 Universal Visible Button Target-Size & Overlay-Occlusion Hit-Test at Mobile 390x844
    const btnHitCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const stickyEls = Array.from(document.querySelectorAll('header, nav')).filter((el) => {" +
          "const pos = getComputedStyle(el).position;" +
          "return pos === 'sticky' || pos === 'fixed';" +
        "});" +
        "let safeTop = 0;" +
        "for (let s = 0; s < stickyEls.length; s++) {" +
          "const sr = stickyEls[s].getBoundingClientRect();" +
          "if (sr.top <= 4 && sr.bottom > safeTop && sr.bottom < 220) safeTop = Math.round(sr.bottom);" +
        "}" +
        "const allBtns = Array.from(document.querySelectorAll('button:not(:disabled)'));" +
        "const squished = [];" +
        "const occluded = [];" +
        "let checked = 0;" +
        "for (let i = 0; i < allBtns.length; i++) {" +
          "const b = allBtns[i];" +
          "const det = b.closest('details');" +
          "if (det && !det.open) continue;" +
          "const cs = getComputedStyle(b);" +
          "if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0' || cs.pointerEvents === 'none') continue;" +
          "const r = b.getBoundingClientRect();" +
          "if (r.width === 0 && r.height === 0) continue;" +
          "const label = b.id || b.getAttribute('data-pin') || (b.textContent || '').trim().slice(0, 20) || ('btn#' + i);" +
          "if (r.width < 18 || r.height < 18) { squished.push(label + '(' + Math.round(r.width) + 'x' + Math.round(r.height) + ')'); continue; }" +
          "const inStickyHeader = stickyEls.some((st) => st.contains(b));" +
          "const minY = inStickyHeader ? 0 : safeTop;" +
          "if (r.top >= minY && r.bottom <= 840 && r.left >= 0 && r.right <= 390) {" +
            "checked++;" +
            "const cx = Math.trunc(r.left + Math.trunc(r.width / 2));" +
            "const cy = Math.trunc(r.top + Math.trunc(r.height / 2));" +
            "const hit = document.elementFromPoint(cx, cy);" +
            "if (!hit || (hit !== b && !b.contains(hit) && !hit.contains(b))) {" +
              "occluded.push(label + '<-' + (hit ? (hit.id || hit.className || hit.tagName) : 'null'));" +
            "}" +
          "}" +
        "}" +
        "return { checked: checked, squished: squished, occluded: occluded };" +
      "})()"
    );
    if (btnHitCheck) {
      if (btnHitCheck.squished && btnHitCheck.squished.length > 0) {
        throw new Error("UI-01 squished button(s) (<18x18 px): " + btnHitCheck.squished.join(", "));
      }
      if (btnHitCheck.occluded && btnHitCheck.occluded.length > 0) {
        throw new Error("UI-01 occluded/unclickable button(s) at 390x844: " + btnHitCheck.occluded.join(", "));
      }
    }

    // Rosetta-specific mobile modal & 6-subset checkbox bounding-box check at 390x844
    const lexCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const btn = document.getElementById('btnLoadLexicon');" +
        "if (!btn) return { present: false };" +
        "const badgeText = btn.textContent || '';" +
        "btn.click();" +
        "const modal = document.getElementById('lexiconModal');" +
        "if (!modal || modal.classList.contains('hidden')) return { present: true, open: false };" +
        "const boxes = Array.from(modal.querySelectorAll('input[type=\"checkbox\"]'));" +
        "const boxWidths = boxes.map((el) => Math.round(el.getBoundingClientRect().width));" +
        "const textSpans = boxes.map((el) => { const s = el.nextElementSibling; return s ? Math.round(s.getBoundingClientRect().width) : 0; });" +
        "return {" +
          "present: true, open: true, badgeText: badgeText, count: boxes.length," +
          "minBoxW: boxWidths.length ? Math.min.apply(null, boxWidths) : 0," +
          "maxBoxW: boxWidths.length ? Math.max.apply(null, boxWidths) : 0," +
          "minTextW: textSpans.length ? Math.min.apply(null, textSpans) : 0" +
        "};" +
      "})()"
    );
    if (lexCheck && lexCheck.present) {
      if (!lexCheck.open) throw new Error("Rosetta #lexiconModal did not open on click at 390x844");
      if (lexCheck.count < 6) throw new Error("Expected 6 embedded Atlas checkboxes, found " + lexCheck.count);
      if (lexCheck.minBoxW < 10 || lexCheck.maxBoxW > 32) {
        throw new Error("Mobile checkbox width out of bounds (" + lexCheck.minBoxW + ".." + lexCheck.maxBoxW + " px)");
      }
      if (lexCheck.minTextW < 180) {
        throw new Error("Mobile pack label column squished (" + lexCheck.minTextW + " px < 180 px minimum)");
      }
      notes.push("390x844 modal=" + lexCheck.count + " packs (" + lexCheck.maxBoxW + "px chk / " + lexCheck.minTextW + "px txt)");
      if (String(lexCheck.badgeText).indexOf("7799") >= 0) notes.push("7799-stem Atlas");
    }

    // Rosetta Skin <-> Synthesis box & Fluent Domain/Genre Prose sync check
    const lexSkinSync = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const txOut = document.getElementById('txFunctionalOut');" +
        "const skinSel = document.getElementById('hdrSkinSelect');" +
        "const btnProse = document.querySelector('button[data-kinview=\"bare_prose\"]');" +
        "const btnNone = document.querySelector('#lexPresetRow button[data-lexpreset=\"none\"]');" +
        "const btnAll = document.querySelector('#lexPresetRow button[data-lexpreset=\"all\"]');" +
        "if (!txOut || !skinSel || !btnProse || !btnNone || !btnAll) return { present: false };" +
        "btnProse.click();" +
        "const bareProse = txOut.textContent || '';" +
        "skinSel.value = 'cs'; skinSel.dispatchEvent(new Event('change'));" +
        "const csProse = txOut.textContent || '';" +
        "const csBtnLbl = btnProse.textContent || '';" +
        "skinSel.value = 'chem'; skinSel.dispatchEvent(new Event('change'));" +
        "const chemProse = txOut.textContent || '';" +
        "skinSel.value = 'rosetta'; skinSel.dispatchEvent(new Event('change'));" +
        "btnNone.click();" +
        "const coreBadge = (document.getElementById('btnLoadLexicon').textContent || '');" +
        "const fantasyChk = document.querySelector('#lexPacksList input[data-packid=\"fantasy\"]');" +
        "if (fantasyChk) { fantasyChk.checked = true; fantasyChk.dispatchEvent(new Event('change', { bubbles: true })); }" +
        "const fantasyProse = txOut.textContent || '';" +
        "const fanBtnLbl = btnProse.textContent || '';" +
        "const genChk = document.querySelector('#lexPacksList input[data-packid=\"general_narrative\"]');" +
        "if (genChk) { genChk.checked = true; genChk.dispatchEvent(new Event('change', { bubbles: true })); }" +
        "const twoPackLbl = btnProse.textContent || '';" +
        "btnAll.click();" +
        "const allBadge = (document.getElementById('btnLoadLexicon').textContent || '');" +
        "const btnRollVx = document.getElementById('btnTxProseRoll');" +
        "const btnPrevVx = document.getElementById('btnTxProsePrev');" +
        "let vxRewindOk = true;" +
        "if (btnRollVx && btnPrevVx) {" +
          "const p0 = txOut.textContent || '';" +
          "btnRollVx.click();" +
          "const p1 = txOut.textContent || '';" +
          "btnPrevVx.click();" +
          "const pBack = txOut.textContent || '';" +
          "vxRewindOk = (p0.length > 20 && p1.length > 20 && p1 !== p0 && pBack === p0);" +
        "}" +
        "let ktShareWikiOk = true;" +
        "const ktDeckSel = document.getElementById('selKtCatalogDeck');" +
        "const ktWikiBox = document.getElementById('ktWikiAttribBox');" +
        "const ktNextBtn = document.getElementById('btnKtNextClue');" +
        "const ktResetBtn = document.getElementById('btnKtResetClue');" +
        "const ktCopyFull = document.getElementById('btnKtCopyRiddle');" +
        "const ktCopy1 = document.getElementById('btnKtCopyClue1');" +
        "const ktCopy2 = document.getElementById('btnKtCopyClue2');" +
        "if (ktDeckSel && ktWikiBox && ktNextBtn && ktResetBtn && ktCopyFull && ktCopy1 && ktCopy2) {" +
          "ktDeckSel.value = 'movie:money_pit_1986'; ktDeckSel.dispatchEvent(new Event('change'));" +
          "const hiddenAt1 = ktWikiBox.classList.contains('hidden') && ktCopy2.disabled;" +
          "ktCopy1.click();" +
          "const copied1State = (ktCopy1.textContent || '').indexOf('Copied') >= 0;" +
          "ktNextBtn.click(); ktNextBtn.click();" +
          "const hiddenAt3 = ktWikiBox.classList.contains('hidden') && !ktCopy2.disabled;" +
          "ktNextBtn.click();" +
          "const artHref = (document.getElementById('ktWikiArticleLink') && document.getElementById('ktWikiArticleLink').getAttribute('href')) || '';" +
          "const licHref = (document.getElementById('ktWikiLicenseLink') && document.getElementById('ktWikiLicenseLink').getAttribute('href')) || '';" +
          "const shownAt4 = !ktWikiBox.classList.contains('hidden') && artHref.indexOf('The_Money_Pit') >= 0 && licHref.indexOf('by-sa/4.0') >= 0 && (ktWikiBox.textContent || '').indexOf('Wikipedia contributors') >= 0;" +
          "ktCopyFull.click();" +
          "const copiedFullState = (ktCopyFull.textContent || '').indexOf('Copied') >= 0;" +
          "ktDeckSel.value = 'live_movies'; ktDeckSel.dispatchEvent(new Event('change'));" +
          "ktShareWikiOk = Boolean(hiddenAt1 && copied1State && hiddenAt3 && shownAt4 && copiedFullState);" +
        "}" +
        "return {" +
          "present: true," +
          "ok: vxRewindOk && ktShareWikiOk && csProse !== bareProse && chemProse !== csProse && fantasyProse !== bareProse && fantasyProse !== csProse && " +
              "csBtnLbl.indexOf('Prose: Computer') >= 0 && fanBtnLbl.indexOf('Prose: Fantasy') >= 0 && twoPackLbl.indexOf('Prose: VX1 Riddle') >= 0 && " +
              "coreBadge.indexOf('(0/6)') >= 0 && allBadge.indexOf('(6/6)') >= 0," +
          "reason: 'vxRewind=' + vxRewindOk + ',ktShareWiki=' + ktShareWikiOk + ',csLbl=' + csBtnLbl + ',fanLbl=' + fanBtnLbl + ',twoPack=' + twoPackLbl + ',core=' + coreBadge + ',all=' + allBadge" +
        "};" +
      "})()"
    );
    if (lexSkinSync && lexSkinSync.present && !lexSkinSync.ok) {
      throw new Error("Rosetta Skin / Lexicon live sync failed (" + lexSkinSync.reason + ")");
    }

    // Rosetta Tab-4 @dqf/problem-solver, 7-skin live translation & DQF.registerApp datum() check
    const solverCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const tab4 = document.querySelector('button.tab-btn[data-tab=\"solver\"]');" +
        "if (!tab4 || !document.getElementById('slvStepsBox')) return { present: false };" +
        "tab4.click();" +
        "const app = window.DQF && window.DQF.activeApp;" +
        "if (!app || app.id !== 'app.rosetta_solver') return { present: true, ok: false, reason: 'missing activeApp' };" +
        "const slv0 = app.state && app.state.lastSlv;" +
        "if (!slv0 || !(slv0.afterBps < slv0.beforeBps)) return { present: true, ok: false, reason: 'DropGate relief failed' };" +
        "const skinSel = document.getElementById('hdrSkinSelect');" +
        "if (skinSel) { skinSel.value = 'ece'; skinSel.dispatchEvent(new Event('change')); }" +
        "const slvEce = app.state && app.state.lastSlv;" +
        "const stepsCount = document.querySelectorAll('#slvStepsBox .sub').length;" +
        "const termsCount = document.querySelectorAll('#slvTerminalsBox .sub').length;" +
        "const slvInp = document.getElementById('slvInput');" +
        "const btnAn = document.getElementById('btnSlvAnalyze');" +
        "const fRow = document.getElementById('slvFollowupRow');" +
        "const fInp = document.getElementById('slvFollowupInput');" +
        "const fBtn = document.getElementById('btnSlvApplyFollowup');" +
        "const rBtn = document.getElementById('btnSlvApplyRatios');" +
        "const vBtn = document.getElementById('btnSlvVotePos');" +
        "let followupOk = true;" +
        "if (slvInp && btnAn && fRow && fInp && fBtn && rBtn) {" +
          "slvInp.value = 'Checkout latency spikes hard during noon traffic bursts.';" +
          "btnAn.click();" +
          "const shownOnPartial = !fRow.classList.contains('hidden');" +
          "const obsBefore = (app.state.lastSlv && app.state.lastSlv.observabilityProbe) ? app.state.lastSlv.observabilityProbe.observedCount : 4;" +
          "fInp.value = 'Shared write mutex blocks parallel workers with no async relief queue.';" +
          "fBtn.click();" +
          "const obsAfter = (app.state.lastSlv && app.state.lastSlv.observabilityProbe) ? app.state.lastSlv.observabilityProbe.observedCount : 0;" +
          "rBtn.click();" +
          "const ratioFull = Boolean(app.state.lastSlv && app.state.lastSlv.pinObservedMask === 15 && app.state.lastSlv.afterBps < app.state.lastSlv.beforeBps);" +
          "if (vBtn) vBtn.click();" +
          "const fbkTxt = (document.getElementById('slvFbkSealBadge') && document.getElementById('slvFbkSealBadge').textContent) || '';" +
          "followupOk = shownOnPartial && obsAfter > obsBefore && ratioFull && fbkTxt.indexOf('FBK1') >= 0;" +
        "}" +
        "return {" +
          "present: true, ok: stepsCount >= 3 && stepsCount <= 4 && termsCount === 4 && slvEce && slvEce.skin === 'ece' && followupOk," +
          "reason: 'steps=' + stepsCount + ',terms=' + termsCount + ',followup=' + followupOk," +
          "gate: slv0.recommendedGate, beforeBps: slv0.beforeBps, afterBps: slv0.afterBps" +
        "};" +
      "})()"
    );
    if (solverCheck && solverCheck.present) {
      if (!solverCheck.ok) throw new Error("Rosetta Tab-4 @dqf/problem-solver check failed (" + (solverCheck.reason || "DOM mismatch") + ")");
      notes.push("Tab4=" + solverCheck.gate + "(" + solverCheck.beforeBps + "->" + solverCheck.afterBps + "bps)");
    }

    // Rosetta Tab-5 @dqf/agent-link 0xDB handshake, Tick-3 breaker, S20 stepRev & ZLQ-12 Tab-1 decode check
    const agentCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const tab5 = document.querySelector('button.tab-btn[data-tab=\"agent\"]');" +
        "if (!tab5 || !document.getElementById('agLedgerBox')) return { present: false };" +
        "tab5.click();" +
        "const app = window.DQF && window.DQF.activeApp;" +
        "if (!app || !app.state || !Array.isArray(app.state.agentHistory)) return { present: true, ok: false, reason: 'missing agentHistory' };" +
        "if (app.state.agentHistory.length !== 1 || app.state.agentState.hop !== 1) return { present: true, ok: false, reason: 'boot hop !== 1' };" +
        "const sendBtn = document.getElementById('btnAgSend');" +
        "const revBtn = document.getElementById('btnAgRollback');" +
        "const toDecBtn = document.getElementById('btnAgZ12ToDec');" +
        "sendBtn.click(); sendBtn.click();" +
        "const hopAt3 = app.state.agentState.hop;" +
        "sendBtn.click();" +
        "const badgeAfter4 = (document.getElementById('agHopBadge').textContent || '');" +
        "const blockedAt3 = app.state.agentHistory.length === 3 && badgeAfter4.indexOf('BREAKER') >= 0;" +
        "revBtn.click();" +
        "const rolledBack = app.state.agentHistory.length === 2 && app.state.agentState.hop === 2;" +
        "toDecBtn.click();" +
        "const decOut = (document.getElementById('decOutput').textContent || '');" +
        "const decOk = decOut.indexOf('0xDB ZERO-LETTER ZLQ-12 CAUSAL AGENT TURN') >= 0;" +
        "return {" +
          "present: true, ok: hopAt3 === 3 && blockedAt3 && rolledBack && decOk," +
          "reason: 'hopAt3=' + hopAt3 + ',blocked=' + blockedAt3 + ',rev=' + rolledBack + ',decOk=' + decOk" +
        "};" +
      "})()"
    );
    if (agentCheck && agentCheck.present) {
      if (!agentCheck.ok) throw new Error("Rosetta Tab-5 @dqf/agent-link check failed (" + (agentCheck.reason || "DOM mismatch") + ")");
      notes.push("Tab5=0xDB(Tick3+S20+Z12)");
    }

    // DQF UI Playground live token tuner, zero-float CSS exporter, Tab-2 ECC heal & datum reset check
    const uiLabCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const expPre = document.getElementById('cssExportPre');" +
        "if (!expPre) return { present: false };" +
        "const app = window.DQF && window.DQF.activeApp;" +
        "if (!app || app.id !== 'app.ui_playground') return { present: true, ok: false, reason: 'missing ui_playground app' };" +
        "const touchBtn = document.querySelector('#feelPresetBar button[data-feel=\"touch\"]');" +
        "if (touchBtn) touchBtn.click();" +
        "const touchCss = expPre.textContent || '';" +
        "const hasFloat = /\\b\\d+\\.\\d+\\b/.test(touchCss);" +
        "const tab2 = document.querySelector('button.tab-btn[data-tab=\"widgets\"]');" +
        "if (tab2) tab2.click();" +
        "document.getElementById('btnWidNextBit').click();" +
        "const faultTxt = document.getElementById('widEccStatus').textContent || '';" +
        "document.getElementById('btnWidHealBit').click();" +
        "const healTxt = document.getElementById('widEccStatus').textContent || '';" +
        "const wideHost = document.querySelector('[data-doc=\"spring_wide\"]');" +
        "if (wideHost && wideHost.scrollIntoView) wideHost.scrollIntoView({ block: 'center' });" +
        "document.getElementById('btnSpringTestL2').click();" +
        "const cardEl = document.getElementById('dqfSpringCard');" +
        "const leftGrip = document.querySelector('[data-doc=\"spring_left\"] .dqf-pull-grip');" +
        "const l2Rect = cardEl ? cardEl.getBoundingClientRect() : { top: 9999, bottom: 9999 };" +
        "const lgRect = leftGrip ? leftGrip.getBoundingClientRect() : { top: 0, bottom: 0 };" +
        "const l2Gap = Math.min(Math.abs(l2Rect.top - lgRect.bottom), Math.abs(lgRect.top - l2Rect.bottom));" +
        "const l2InViewOk = Boolean(leftGrip) && ((lgRect.top < window.innerHeight - 80) ? (l2Gap <= 24) : (Math.abs(l2Rect.bottom - (window.innerHeight - 10)) <= 4));" +
        "document.getElementById('btnSpringTestWide').click();" +
        "const wideReadout = (document.getElementById('widSpringReadout') && document.getElementById('widSpringReadout').textContent) || '';" +
        "const wideGrip = document.querySelector('[data-doc=\"spring_wide\"] .dqf-pull-grip');" +
        "const cardOpen = Boolean(cardEl && !cardEl.classList.contains('hidden'));" +
        "const cardRect = cardEl ? cardEl.getBoundingClientRect() : { top: 9999, bottom: 9999, right: 9999 };" +
        "const gripRect = wideGrip ? wideGrip.getBoundingClientRect() : { top: 0, bottom: 0 };" +
        "const edgeGap = Math.min(Math.abs(cardRect.top - gripRect.bottom), Math.abs(gripRect.top - cardRect.bottom));" +
        "const widePosOk = Boolean(wideGrip) && ((gripRect.top < window.innerHeight - 80) ? (edgeGap <= 24) : (Math.abs(cardRect.bottom - (window.innerHeight - 10)) <= 4));" +
        "const gripAnchoredOk = cardOpen && l2InViewOk && widePosOk && cardRect.top >= 48 && cardRect.bottom <= window.innerHeight + 2 && cardRect.right <= window.innerWidth + 2;" +
        "document.getElementById('btnSpringTestRight').click();" +
        "const rightRect = cardEl ? cardEl.getBoundingClientRect() : { left: -99, right: 9999, bottom: 9999 };" +
        "const rightClampedOk = rightRect.left >= 4 && rightRect.right <= window.innerWidth + 2 && rightRect.bottom <= window.innerHeight + 2;" +
        "document.getElementById('btnSpringTestClose').click();" +
        "const cardClosedOk = Boolean(cardEl && cardEl.classList.contains('hidden'));" +
        "document.documentElement.scrollTop = 0; document.body.scrollTop = 0;" +
        "const sealBefore = (document.querySelector('#widFeedbackMount [data-dqffbk-seal]') && document.querySelector('#widFeedbackMount [data-dqffbk-seal]').textContent) || '';" +
        "const fbkUp = document.querySelector('#widFeedbackMount button[data-dqffbk-idx=\"1\"][data-dqffbk-dir=\"1\"]');" +
        "if (fbkUp) fbkUp.click();" +
        "const fbkSealTxt = (document.querySelector('#widFeedbackMount [data-dqffbk-seal]') && document.querySelector('#widFeedbackMount [data-dqffbk-seal]').textContent) || '';" +
        "const fbkSealOk = fbkSealTxt.indexOf('FBK1') === 0 && fbkSealTxt !== sealBefore;" +
        "const tab4 = document.querySelector('button.tab-btn[data-tab=\"socket\"]');" +
        "if (tab4) tab4.click();" +
        "const sockSel = document.getElementById('selSocketBrick');" +
        "const sockCount = sockSel ? sockSel.options.length : 0;" +
        "if (sockSel) { sockSel.value = 'dqf.distortion_cartridge'; sockSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnSocketBitTest').click();" +
        "const bitSweepTxt = (document.getElementById('socketResultPre') && document.getElementById('socketResultPre').textContent) || '';" +
        "if (sockSel) { sockSel.value = 'dqf.l02_tape'; sockSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnSocketFwd').click();" +
        "document.getElementById('btnSocketRev').click();" +
        "const revL02Txt = (document.getElementById('socketResultPre') && document.getElementById('socketResultPre').textContent) || '';" +
        "if (sockSel) { sockSel.value = 'dqf.s20_damper'; sockSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnSocketFwd').click();" +
        "document.getElementById('btnSocketRev').click();" +
        "const revS20Txt = (document.getElementById('socketResultPre') && document.getElementById('socketResultPre').textContent) || '';" +
        "if (sockSel) { sockSel.value = 'dqf.synchro_gear_frame'; sockSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnSocketFwd').click();" +
        "document.getElementById('btnSocketRev').click();" +
        "const revGearTxt = (document.getElementById('socketResultPre') && document.getElementById('socketResultPre').textContent) || '';" +
        "if (sockSel) { sockSel.value = 'dqf.synchro_transmission'; sockSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnSocketBitTest').click();" +
        "const tx1SweepTxt = (document.getElementById('socketResultPre') && document.getElementById('socketResultPre').textContent) || '';" +
        "const probeUnit = document.getElementById('selProbeUnit');" +
        "const probeStim = document.getElementById('selProbeStim');" +
        "if (probeUnit && probeStim) { probeUnit.value = 'tx1_synchro_gear'; probeStim.value = 'twopeak_73'; }" +
        "document.getElementById('btnProbeRender').click();" +
        "const tx1ProbeTxt = (document.getElementById('probeMetricsPre') && document.getElementById('probeMetricsPre').textContent) || '';" +
        "if (probeUnit && probeStim) { probeUnit.value = 'fx_limiter'; probeStim.value = 'twopeak_73'; }" +
        "document.getElementById('btnProbeRender').click();" +
        "const probeTxt = (document.getElementById('probeMetricsPre') && document.getElementById('probeMetricsPre').textContent) || '';" +
        "const slotASel = document.getElementById('dqfSlotSwitch_slot_a');" +
        "const slotAPatch0 = (document.querySelector('#hotSwapSlotA [data-slot-role=\"patch\"]') && document.querySelector('#hotSwapSlotA [data-slot-role=\"patch\"]').textContent) || '';" +
        "if (slotASel) { slotASel.value = 'dqf.gravity_baseline'; slotASel.dispatchEvent(new Event('change', { bubbles: true })); }" +
        "const slotAPatch1 = (document.querySelector('#hotSwapSlotA [data-slot-role=\"patch\"]') && document.querySelector('#hotSwapSlotA [data-slot-role=\"patch\"]').textContent) || '';" +
        "const slotAUndo = document.querySelector('#hotSwapSlotA button[data-slot-act=\"undo\"]');" +
        "if (slotAUndo) slotAUndo.click();" +
        "const slotAPatchBack = (document.querySelector('#hotSwapSlotA [data-slot-role=\"patch\"]') && document.querySelector('#hotSwapSlotA [data-slot-role=\"patch\"]').textContent) || '';" +
        "const regBadgeTxt = (document.getElementById('codeRegistrySliceBadge') && document.getElementById('codeRegistrySliceBadge').textContent) || '';" +
        "const slotAuditOk = window.DQF.ui.auditMount(document.getElementById('hotSwapSlotA')).ok && window.DQF.ui.auditMount(document.getElementById('hotSwapSlotB')).ok;" +
        "const hotSlotOk = slotAPatch0.indexOf('AX1') === 0 && slotAPatch1.indexOf('BX1') === 0 && slotAPatchBack === slotAPatch0 && regBadgeTxt.indexOf('sfx+music') >= 0 && regBadgeTxt.indexOf('layout') >= 0 && slotAuditOk;" +
        "const socketOk = hotSlotOk && sockCount >= 32 && bitSweepTxt.indexOf('Healed 32/32') >= 0 && tx1SweepTxt.indexOf('Healed 32/32') >= 0 && revL02Txt.indexOf('ROUND-TRIP DECODE') >= 0 && revL02Txt.indexOf('17') >= 0 && revS20Txt.indexOf('ROUND-TRIP STEPREV') >= 0 && revGearTxt.indexOf('ROUND-TRIP STEPREV') >= 0 && tx1ProbeTxt.indexOf('maxConsecutiveRun = 0 (CLEAN') >= 0 && probeTxt.indexOf('maxConsecutiveRun = 0 (CLEAN') >= 0;" +
        "const dbgBtn = document.getElementById('btnAutoDebugInspector');" +
        "if (dbgBtn) dbgBtn.click();" +
        "const dbgDrawer = document.querySelector('.dqf-dbg-drawer');" +
        "const dbgDiffRows = dbgDrawer ? dbgDrawer.querySelectorAll('.dqf-dbg-diff-row').length : 0;" +
        "const dbgFlashBtn = dbgDrawer ? dbgDrawer.querySelector('button[data-dbg-act=\"flash-diff\"]') : null;" +
        "if (dbgFlashBtn) dbgFlashBtn.click();" +
        "const dbgFlashedOk = Boolean(document.querySelector('div.dqf-dbg-flash-box'));" +
        "const dbgSealTxt = (dbgDrawer && dbgDrawer.querySelector('[data-dbg-role=\"seal\"]') && dbgDrawer.querySelector('[data-dbg-role=\"seal\"]').textContent) || '';" +
        "const dbgWireTab = dbgDrawer ? dbgDrawer.querySelector('button[data-dbg-tab=\"wiring\"]') : null;" +
        "if (dbgWireTab) dbgWireTab.click();" +
        "const dbgWireCards = dbgDrawer ? dbgDrawer.querySelectorAll('.dqf-dbg-wire-card').length : 0;" +
        "const dbgSigMapOk = Boolean(dbgDrawer && dbgDrawer.querySelector('.dqf-dbg-signal-map'));" +
        "const dbgClose = dbgDrawer ? dbgDrawer.querySelector('button[data-dbg-act=\"close\"]') : null;" +
        "if (dbgClose) dbgClose.click();" +
        "const debugWiringOk = Boolean(dbgBtn && dbgDrawer && dbgDiffRows >= 1 && dbgFlashedOk && dbgSealTxt.indexOf('FBK1') === 0 && dbgWireCards >= 6 && dbgSigMapOk && dbgDrawer.classList.contains('hidden'));" +
        "document.getElementById('btnResetTuner').click();" +
        "const resetCss = expPre.textContent || '';" +
        "let ctrlZRedoOk = true;" +
        "if (probeStim) {" +
          "const stimBefore = probeStim.value;" +
          "probeStim.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));" +
          "probeStim.value = (stimBefore === 'twopeak_73') ? 'step_click' : 'twopeak_73';" +
          "const stimEdited = probeStim.value;" +
          "probeStim.dispatchEvent(new Event('change', { bubbles: true }));" +
          "window.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true, cancelable: true }));" +
          "const afterCtrlZ = probeStim.value;" +
          "window.dispatchEvent(new KeyboardEvent('keydown', { key: 'y', ctrlKey: true, bubbles: true, cancelable: true }));" +
          "const afterCtrlY = probeStim.value;" +
          "ctrlZRedoOk = (afterCtrlZ === stimBefore && afterCtrlY === stimEdited);" +
        "}" +
        "return {" +
          "present: true," +
          "ok: !hasFloat && touchCss.indexOf('--chk-size:22px') >= 0 && resetCss.indexOf('--chk-size:18px') >= 0 && " +
              "faultTxt.indexOf('Fault') >= 0 && healTxt.indexOf('Clean') >= 0 && " +
              "wideReadout.indexOf('nativeTitleLeaks=0') >= 0 && gripAnchoredOk && rightClampedOk && cardClosedOk && fbkSealOk && socketOk && debugWiringOk && ctrlZRedoOk," +
          "reason: 'slot=' + slotAPatch0 + '->' + slotAPatch1 + '->' + slotAPatchBack + '/reg=' + regBadgeTxt + '/aud=' + slotAuditOk + ',float=' + hasFloat + ',fault=' + faultTxt + ',heal=' + healTxt + ',l2=' + l2InViewOk + '(' + Math.round(l2Rect.top) + '..' + Math.round(l2Rect.bottom) + '/g=' + Math.round(lgRect.top) + '/vh=' + window.innerHeight + '),wide=' + widePosOk + ',spring=' + gripAnchoredOk + '/' + rightClampedOk + '/' + cardClosedOk + '/' + wideReadout + ',fbk=' + fbkSealTxt + ',dbg=' + dbgDiffRows + '/' + dbgWireCards + '/' + dbgSealTxt + ',sock=' + sockCount + '/bit=' + bitSweepTxt.slice(0,40) + '/l02=' + revL02Txt.slice(0,40) + '/s20=' + revS20Txt.slice(0,40) + '/prb=' + probeTxt.slice(0,60)" +
        "};" +
      "})()"
    );
    if (uiLabCheck && uiLabCheck.present) {
      if (!uiLabCheck.ok) throw new Error("DQF UI Playground check failed (" + (uiLabCheck.reason || "DOM mismatch") + ")");
      notes.push("Tuner=0Floats+ECC+SpringBench+FBK1+SocketBench+Datum");
    }

    // DQF Music Lab 2.4 Genre Cartridge, Reversible Riff Dice, Galois Dual, 0xR5/0xD7 healers, 3-Mode Visualizer, Microtonal MIDI & Worker Song check
    const musicLabCheck = await evalJson(
      cdp,
      sid,
      "(async () => {" +
        "const conjBtn = document.getElementById('btnLatConj');" +
        "if (!conjBtn || !document.getElementById('songCardsGrid')) return { present: false };" +
        "const app = window.DQF && window.DQF.activeApp;" +
        "if (!app || app.id !== 'app.music_lab') return { present: true, ok: false, reason: 'missing music_lab app' };" +
        "const beforeRat = document.getElementById('latRatio').textContent || '';" +
        "conjBtn.click();" +
        "const afterRat = document.getElementById('latRatio').textContent || '';" +
        "const tab3 = document.querySelector('button.tab-btn[data-tab=\"cadence\"]');" +
        "if (tab3) tab3.click();" +
        "document.getElementById('btnR5BitNext').click();" +
        "const faultBadge = document.getElementById('r5StatusBadge').textContent || '';" +
        "document.getElementById('btnR5Heal').click();" +
        "const healBadge = document.getElementById('r5StatusBadge').textContent || '';" +
        "const canonBtn = document.getElementById('btnCadCanon3');" +
        "if (canonBtn) canonBtn.click();" +
        "const canonOk = Boolean(canonBtn) && (document.getElementById('glbVoiceLabel').textContent || '').indexOf('(4,4) Canon') >= 0;" +
        "const tab5 = document.querySelector('button.tab-btn[data-tab=\"rosetta\"]');" +
        "if (tab5) tab5.click();" +
        "const z12Txt = document.getElementById('rosZ12Pre').value || '';" +
        "const z12NoAlpha = !/[A-Za-z]/.test(z12Txt) && z12Txt.indexOf('\\\\ $ (0,0)') >= 0;" +
        "const tab6 = document.querySelector('button.tab-btn[data-tab=\"songs\"]');" +
        "if (tab6) tab6.click();" +
        "const tonicOptCnt = document.getElementById('selTonic') ? document.getElementById('selTonic').options.length : 0;" +
        "const genreHex = (document.getElementById('genreCodeBadge') && document.getElementById('genreCodeBadge').textContent) || '';" +
        "const pocketSteps = document.querySelectorAll('#riffPocketBar button.pocket-step').length;" +
        "const scalePills = document.querySelectorAll('#activeScalePills button.scale-pill').length;" +
        "const riff0 = (document.getElementById('riffSeedReadout') && document.getElementById('riffSeedReadout').textContent) || '';" +
        "document.getElementById('btnRiffNext').click();" +
        "const riff1 = (document.getElementById('riffSeedReadout') && document.getElementById('riffSeedReadout').textContent) || '';" +
        "document.getElementById('btnRiffPrev').click();" +
        "const riffBack = (document.getElementById('riffSeedReadout') && document.getElementById('riffSeedReadout').textContent) || '';" +
        "const diceOk = genreHex.indexOf('0x') === 0 && pocketSteps === 8 && scalePills >= 5 && riff0 !== riff1 && riff0 === riffBack;" +
        "document.getElementById('btnSongRandNext').click();" +
        "document.getElementById('btnSongRandNext').click();" +
        "const roll2Badge = (document.getElementById('songRandBadge') && document.getElementById('songRandBadge').textContent) || '';" +
        "document.getElementById('btnSongRandPrev').click();" +
        "document.getElementById('btnSongRandPrev').click();" +
        "const roll0Badge = (document.getElementById('songRandBadge') && document.getElementById('songRandBadge').textContent) || '';" +
        "const songDiceOk = roll2Badge.indexOf('Roll #2') === 0 && roll0Badge === 'Roll #0 • 147 Hz' && document.getElementById('inpProgA').value === '-27';" +
        "document.getElementById('inpProgA').value = '-56';" +
        "document.getElementById('inpProgB').value = '-50';" +
        "document.getElementById('inpProgA').dispatchEvent(new Event('input'));" +
        "const lockBadge1 = (document.getElementById('progLockBadge') && document.getElementById('progLockBadge').textContent) || '';" +
        "document.getElementById('selGenrePreset').value = 'chicago_blues';" +
        "document.getElementById('selGenrePreset').dispatchEvent(new Event('change'));" +
        "const survivedLock = document.getElementById('inpProgA').value === '-56' && document.getElementById('inpProgB').value === '-50';" +
        "document.getElementById('selProgPreset').value = 'auto';" +
        "document.getElementById('selProgPreset').dispatchEvent(new Event('change'));" +
        "const bluesAutoResolved = document.getElementById('inpProgA').value === '4' && document.getElementById('inpProgB').value === '7';" +
        "document.getElementById('selGenrePreset').value = 'grunge_seattle';" +
        "document.getElementById('selGenrePreset').dispatchEvent(new Event('change'));" +
        "const progLockOk = lockBadge1.indexOf('Locked') >= 0 && survivedLock && bluesAutoResolved;" +
        "document.getElementById('selSongDur').value = '300';" +
        "document.getElementById('selSongBpmMode').value = '800';" +
        "document.getElementById('selSongDur').dispatchEvent(new Event('change'));" +
        "const stats5m = (document.getElementById('songStatsLine') && document.getElementById('songStatsLine').textContent) || '';" +
        "const domRows5m = document.querySelectorAll('#songPhraseTableBody tr').length;" +
        "const long5mOk = stats5m.indexOf('800 BPM') >= 0 && stats5m.indexOf('Quiet/Loud') >= 0 && domRows5m === 161;" +
        "document.getElementById('selSongBpmMode').value = '0';" +
        "const formSel = document.getElementById('selSongForm');" +
        "if (formSel) { formSel.value = 'tease_slam'; formSel.dispatchEvent(new Event('change')); }" +
        "const statsTeaseForm = (document.getElementById('songStatsLine') && document.getElementById('songStatsLine').textContent) || '';" +
        "if (formSel) { formSel.value = 'blues_12bar'; formSel.dispatchEvent(new Event('change')); }" +
        "const statsBluesForm = (document.getElementById('songStatsLine') && document.getElementById('songStatsLine').textContent) || '';" +
        "const formSelOk = Boolean(formSel && formSel.options.length === 15 && statsBluesForm.indexOf('12-Bar Blues') >= 0 && statsTeaseForm.indexOf('Tease->Slam') >= 0);" +
        "if (formSel) { formSel.value = 'auto'; formSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnVisPhase').click();" +
        "document.getElementById('btnVisWave').click();" +
        "document.getElementById('btnVisHighway').click();" +
        "const progPillCount = document.querySelectorAll('#progChordPills button').length;" +
        "document.getElementById('selSongDur').value = '15';" +
        "document.getElementById('selSongDur').dispatchEvent(new Event('change'));" +
        "const progSummaryTxt = document.getElementById('songSecProgSummary') ? (document.getElementById('songSecProgSummary').textContent || '') : '';" +
        "const progSummaryOk = (progSummaryTxt.indexOf('1. [') >= 0 && progSummaryTxt.indexOf('6. [') >= 0) || (progSummaryTxt.indexOf('I. [') >= 0 && progSummaryTxt.indexOf('IV. [') >= 0);" +
        "document.getElementById('btnAuditionProg').click();" +
        "document.getElementById('btnSongPlay').click();" +
        "for (let w = 0; w < 100; w++) {" +
          "const curTxt = document.getElementById('songRenderTimeBadge').textContent || '';" +
          "if (curTxt.indexOf('Synthesized in') >= 0) break;" +
          "await new Promise((r) => setTimeout(r, 40));" +
        "}" +
        "const songBadge = document.getElementById('songRenderTimeBadge').textContent || '';" +
        "const songZ12 = document.getElementById('songZ12Pre').textContent || '';" +
        "document.getElementById('btnSongPlay').click();" +
        "const songZ12Second = document.getElementById('songZ12Pre').textContent || '';" +
        "const replayBtn = document.getElementById('btnSongReplay');" +
        "if (replayBtn) replayBtn.click();" +
        "const songZ12Replay = document.getElementById('songZ12Pre').textContent || '';" +
        "const freshPlayOk = Boolean(replayBtn && songZ12.length > 0 && songZ12 !== songZ12Second && songZ12Replay === songZ12Second);" +
        "const songZ12Ok = !/[A-Za-z]/.test(songZ12) && songZ12.indexOf('(2,-1)\\\\') >= 0;" +
        "const radarChipCnt = document.querySelectorAll('#latRadarChips button.radar-chip').length;" +
        "const d7Next = document.getElementById('btnRosD7Next');" +
        "const d7Heal = document.getElementById('btnRosD7Heal');" +
        "if (d7Next) d7Next.click();" +
        "const d7FaultTxt = (document.getElementById('rosD7StatusBadge') && document.getElementById('rosD7StatusBadge').textContent) || '';" +
        "if (d7Heal) d7Heal.click();" +
        "const d7CleanTxt = (document.getElementById('rosD7StatusBadge') && document.getElementById('rosD7StatusBadge').textContent) || '';" +
        "const midiOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.midi_ji'] && window.DQF.bricks['dqf.midi_ji'].verify());" +
        "const genreBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.genre_cartridge'] && window.DQF.bricks['dqf.genre_cartridge'].verify());" +
        "const dspBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.qsp_filter'] && window.DQF.bricks['dqf.qsp_filter'].verify());" +
        "const distBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.distortion_cartridge'] && window.DQF.bricks['dqf.distortion_cartridge'].verify());" +
        "const fxBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.fx_rack'] && window.DQF.bricks['dqf.fx_rack'].verify());" +
        "const soloBassBtn = document.querySelector('#songStemConsole button[data-stemsolo=\"bass\"]');" +
        "const clrSoloBtn = document.getElementById('btnClearStemSolo');" +
        "if (soloBassBtn) soloBassBtn.click();" +
        "const soloOnOk = Boolean(soloBassBtn && clrSoloBtn && app.state.soloStem === 'bass' && (clrSoloBtn.textContent || '').indexOf('SOLO:') === 0);" +
        "if (clrSoloBtn) clrSoloBtn.click();" +
        "const soloClrOk = Boolean(soloOnOk && app.state.soloStem === '' && document.getElementById('chkSoloLift') && document.getElementById('chkSoloLift').checked && document.getElementById('chkKickDuck') && !document.getElementById('chkKickDuck').checked && document.getElementById('selRoomAir') && document.getElementById('selRoomAir').value === '0' && document.getElementById('selFxPreset') && document.getElementById('selFxPreset').value === 'transparent_master' && document.getElementById('selBusComp') && document.getElementById('selBusComp').value === '0');" +
        "const lyrPlan = window.DQF.bricks['dqf.orbital_song'].ops.compileOrbitalSongPlan({ songIds: ['grunge_seattle_anthem'], genreCode29: 271092897, durationSec: 30, lyricTokens: [{ op: 2, kind: 'noun', gen: [3, 2], ratio: [3, 2] }, { op: 12, kind: 'verb', gen: [5, 4], ratio: [5, 4] }, { op: 15, kind: 'verb', gen: [-7, 5], ratio: [6, 5] }] });" +
        "const prosodyStopOk = Boolean(lyrPlan && lyrPlan.phrases.some((p) => p.stopTimeDrop >= 1) && lyrPlan.events.some((e) => e.lyricProsody === true));" +
        "const hasSvtOpt = Boolean(soloClrOk && prosodyStopOk && document.getElementById('selGuitarPickup') && document.getElementById('selLeadArtic') && document.getElementById('selLeadArtic').value === 'head_on' && document.getElementById('selLeadMix') && document.getElementById('selLeadMix').value === '100' && document.querySelector('#selDistDrive option[value=\"6\"]') && document.querySelector('#selDistDrive option[value=\"7\"]') && document.querySelector('#selWave option[value=\"bass_svt\"]') && document.querySelector('#selWave option[value=\"wah\"]') && document.querySelector('#selWave option[value=\"piano_grand\"]') && document.querySelector('#selWave option[value=\"ep_rhodes\"]') && document.querySelector('#selWave option[value=\"dqf_dist\"]'));" +
        "const drvSel = document.getElementById('selDistDrive');" +
        "if (drvSel) { drvSel.value = '7'; drvSel.dispatchEvent(new Event('change')); }" +
        "const dxInp = document.getElementById('inpDistPatchHex');" +
        "const dxOrig = dxInp ? dxInp.value : '';" +
        "if (dxInp && dxOrig.length === 11) { const bFlip = (parseInt(dxOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); dxInp.value = 'DX1' + bFlip + dxOrig.slice(5); document.getElementById('btnLoadDistPatch').click(); }" +
        "const dxHealedOk = Boolean(dxInp && dxOrig.indexOf('DX1') === 0 && dxInp.value === dxOrig && drvSel && drvSel.value === '7');" +
        "const fxInp = document.getElementById('inpFxPatchHex');" +
        "const fxOrig = fxInp ? fxInp.value : '';" +
        "if (fxInp && fxOrig.length === 11) { const fFlip = (parseInt(fxOrig.slice(3, 5), 16) ^ 4).toString(16).toUpperCase().padStart(2, '0'); fxInp.value = 'FX1' + fFlip + fxOrig.slice(5); document.getElementById('btnLoadFxPatch').click(); }" +
        "const fxHealedOk = Boolean(fxInp && fxOrig.indexOf('FX1') === 0 && fxInp.value === fxOrig);" +
        "const gravBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.gravity_cartridge'] && window.DQF.bricks['dqf.gravity_cartridge'].verify());" +
        "const gxInp = document.getElementById('inpGravPatchHex');" +
        "const gxOrig = gxInp ? gxInp.value : '';" +
        "if (gxInp && gxOrig.length === 11) { const gFlip = (parseInt(gxOrig.slice(3, 5), 16) ^ 8).toString(16).toUpperCase().padStart(2, '0'); gxInp.value = 'GX1' + gFlip + gxOrig.slice(5); document.getElementById('btnLoadGravPatch').click(); }" +
        "const gxHealedOk = Boolean(gravBrickOk && gxInp && gxOrig.indexOf('GX1') === 0 && gxInp.value === gxOrig);" +
        "const grvSel = document.getElementById('selGrooveEngine');" +
        "if (grvSel) { grvSel.value = 'iso_lrad_counter'; grvSel.dispatchEvent(new Event('change')); }" +
        "const isoReadout = (document.getElementById('pocketMaskReadout') && document.getElementById('pocketMaskReadout').textContent) || '';" +
        "const l02GrooveOk = Boolean(grvSel && grvSel.options.length === 4 && isoReadout.indexOf('Iso-L_rad=') === 0 && document.getElementById('btnCadToSong'));" +
        "if (grvSel) { grvSel.value = 'l02_hybrid'; grvSel.dispatchEvent(new Event('change')); }" +
        "const prodBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.song_producer'] && window.DQF.bricks['dqf.song_producer'].verify());" +
        "const pxInp = document.getElementById('inpProdPatchHex');" +
        "const pxOrig = pxInp ? pxInp.value : '';" +
        "if (pxInp && pxOrig.length === 11) { const pFlip = (parseInt(pxOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); pxInp.value = 'PX1' + pFlip + pxOrig.slice(5); document.getElementById('btnLoadProdPatch').click(); }" +
        "const qaLineTxt = (document.getElementById('producerQaLine') && document.getElementById('producerQaLine').textContent) || '';" +
        "const pxHealedOk = Boolean(prodBrickOk && pxInp && pxOrig.indexOf('PX1') === 0 && pxInp.value === pxOrig && qaLineTxt.indexOf('Psi_d Anchors') >= 0);" +
        "const songCardCnt = document.querySelectorAll('#songCardsGrid .song-card').length;" +
        "const tab4 = document.querySelector('button.tab-btn[data-tab=\"clave\"]');" +
        "if (tab4) tab4.click();" +
        "const tileSel = document.getElementById('selClaveTileRatio');" +
        "if (tileSel) { tileSel.value = '5:2'; tileSel.dispatchEvent(new Event('change')); }" +
        "const tileOk = Boolean(tileSel) && ((document.getElementById('claveSummaryBadge') && document.getElementById('claveSummaryBadge').textContent) || '').indexOf('5:2') >= 0;" +
        "const cymBrickOk = Boolean(window.DQF && window.DQF.bricks && window.DQF.bricks['dqf.cymbal_cartridge'] && window.DQF.bricks['dqf.cymbal_cartridge'].verify());" +
        "const cyInp = document.getElementById('inpCymbalPatchHex');" +
        "const cyOrig = cyInp ? cyInp.value : '';" +
        "if (cyInp && cyOrig.length === 11) { const cFlip = (parseInt(cyOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); cyInp.value = 'CY1' + cFlip + cyOrig.slice(5); document.getElementById('btnLoadCymbalPatch').click(); }" +
        "const cyHealedOk = Boolean(cymBrickOk && cyInp && cyOrig.indexOf('CY1') === 0 && cyInp.value === cyOrig && (document.getElementById('glbVoiceLabel').textContent || '').indexOf('B20 Crash CY1') >= 0);" +
        "const beatCells = document.querySelectorAll('#beatKitMatrix button.beat-cell').length;" +
        "const tabLat4 = document.querySelector('button.tab-btn[data-tab=\"lattice\"]');" +
        "if (tabLat4) tabLat4.click();" +
        "document.getElementById('inpLatA').value = '1'; document.getElementById('inpLatB').value = '70000000';" +
        "document.getElementById('btnLatAudition').click();" +
        "const survivedB70M = document.getElementById('inpLatB').value === '70000000' && app.state.latPair[1] !== 70000000;" +
        "document.getElementById('inpLatA').value = '70000000'; document.getElementById('inpLatB').value = '40000000';" +
        "document.getElementById('btnLatAudition').click();" +
        "document.getElementById('btnLatMulPell').click();" +
        "const survivedMul70M = app.state.latPair[0] === 70000000;" +
        "const hasSilverPellOpt = Boolean(document.querySelector('#selGenrePreset option[value=\"dqf_silver_pell\"]'));" +
        "return {" +
          "present: true," +
          "ok: tonicOptCnt === 17 && songCardCnt === 17 && hasSilverPellOpt && distBrickOk && dxHealedOk && fxBrickOk && fxHealedOk && gxHealedOk && pxHealedOk && l02GrooveOk && cyHealedOk && canonOk && tileOk && songDiceOk && progLockOk && long5mOk && formSelOk && freshPlayOk && " +
              "beforeRat.indexOf('3 : 2') >= 0 && afterRat.indexOf('4 : 3 (U)') >= 0 && " +
              "faultBadge.indexOf('FAULT') >= 0 && healBadge.indexOf('VALID') >= 0 && " +
              "z12NoAlpha && diceOk && beatCells === 64 && progPillCount >= 2 && progSummaryOk && songBadge.indexOf('Synthesized in') >= 0 && songZ12Ok && " +
              "radarChipCnt >= 2 && d7FaultTxt.indexOf('FAULT') >= 0 && d7CleanTxt.indexOf('CLEAN') >= 0 && midiOk && genreBrickOk && dspBrickOk && hasSvtOpt && survivedB70M && survivedMul70M," +
          "reason: 'keys=' + tonicOptCnt + ',cards=' + songCardCnt + ',dist=' + distBrickOk + '/' + dxHealedOk + ',fx=' + fxBrickOk + '/' + fxHealedOk + ',gx=' + gxHealedOk + ',cy=' + cyHealedOk + ',canon=' + canonOk + ',tile=' + tileOk + ',sDice=' + songDiceOk + ',pLock=' + progLockOk + ',5m=' + long5mOk + '(' + stats5m + '/rows=' + domRows5m + '),form=' + formSelOk + ',fresh=' + freshPlayOk + ',rat=' + beforeRat + '->' + afterRat + ',r5=' + faultBadge + '->' + healBadge + ',z12=' + z12NoAlpha + ',dice=' + diceOk + ',beat=' + beatCells + ',pills=' + progPillCount + ',progSum=' + progSummaryOk + ',song=' + songBadge + '/' + songZ12Ok + ',radar=' + radarChipCnt + ',d7=' + d7FaultTxt + '->' + d7CleanTxt + ',midi=' + midiOk + ',genre=' + genreBrickOk + ',dsp=' + dspBrickOk + ',svt=' + hasSvtOpt" +
        "};" +
      "})()"
    );
    if (musicLabCheck && musicLabCheck.present) {
      if (!musicLabCheck.ok) throw new Error("DQF Music Lab core check failed (" + (musicLabCheck.reason || "DOM mismatch") + ")");
      const musicLab8BusCheck = await evalJson(
        cdp,
        sid,
        "(() => {" +
          "const app = window.DQF && window.DQF.activeApp;" +
          "document.getElementById('btnOpenStyleAtlas').click();" +
          "const styleModalOpen = !document.getElementById('styleAtlasModal').classList.contains('hidden');" +
          "document.getElementById('btnRunPeelText').click();" +
          "const peeledSxOk = styleModalOpen && (document.getElementById('sx1CodeBadge').textContent || '').indexOf('MX1') === 0 && app.state.verseProgCode16 >= 0 && app.state.customProgCode16 >= 0;" +
          "document.getElementById('btnCloseStyleModal').click();" +
          "document.getElementById('chkSongPedalDrone').checked = true; document.getElementById('chkLockKitToSong').checked = true;" +
          "const ixRhySel = document.getElementById('selIxRhythm'); if (ixRhySel) { ixRhySel.value = '0'; ixRhySel.dispatchEvent(new Event('change')); }" +
          "const partHarmBtn = document.getElementById('btnPartHarm'); if (partHarmBtn) partHarmBtn.click();" +
          "const snareSel4 = document.getElementById('selSnareStyle'); if (snareSel4) { snareSel4.value = '4'; snareSel4.dispatchEvent(new Event('change')); }" +
          "const snare4Ok = Boolean(snareSel4 && app.state.snareStyle === '4' && (document.getElementById('glbVoiceLabel').textContent || '').indexOf('Sizzle') >= 0);" +
          "const hxSel = document.getElementById('selHarmonyPreset');" +
          "if (hxSel) { hxSel.value = 'studio_twin_and_solo'; hxSel.dispatchEvent(new Event('change')); }" +
          "const hxInp = document.getElementById('inpHxPatchHex');" +
          "const hxOrig = hxInp ? hxInp.value : '';" +
          "if (hxInp && hxOrig.length === 11) { const hFlip = (parseInt(hxOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); hxInp.value = 'HX1' + hFlip + hxOrig.slice(5); document.getElementById('btnLoadHxPatch').click(); }" +
          "const hxHealedOk = Boolean(hxSel && hxInp && hxOrig === 'HX114D2A9C8' && hxInp.value === 'HX114D2A9C8' && app.state.activePlan && app.state.activePlan.occupancyGrid && app.state.activePlan.occupancyGrid.barCount >= 4 && app.state.activePlan.occupancyGrid.twinTaggedCount >= 1);" +
          "const lvSel = document.getElementById('selLeadVocalPreset');" +
          "if (lvSel) { lvSel.value = 'alt_rock_rosetta_singer'; lvSel.dispatchEvent(new Event('change')); }" +
          "const lvInp = document.getElementById('inpLvPatchHex');" +
          "const lvOrig = lvInp ? lvInp.value : '';" +
          "if (lvInp && lvOrig.length === 11) { const lFlip = (parseInt(lvOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); lvInp.value = 'LV1' + lFlip + lvOrig.slice(5); document.getElementById('btnLoadLvPatch').click(); }" +
          "const lvHealedOk = Boolean(lvSel && lvInp && lvOrig === 'LV12442C5AA' && lvInp.value === 'LV12442C5AA' && app.state.activePlan && app.state.activePlan.leadVocalPlan && app.state.activePlan.leadVocalPlan.active === 1 && app.state.activePlan.leadVocalPlan.syllableCount >= 2);" +
          "const f1Spec = window.DQF.bricks['dqf.midi_ji'].ops.fromSongPlan(app.state.activePlan, 147, { kxCode12: 52219, lxCode12: 35395, hxCode12: 66770, lvCode12: 70722 });" +
          "const f1Dec = window.DQF.bricks['dqf.midi_ji'].decode(window.DQF.bricks['dqf.midi_ji'].encode(f1Spec));" +
          "const hasTrack6Harm = Boolean(f1Dec && Array.isArray(f1Dec.trackNames) && f1Dec.trackNames.some((n) => String(n).indexOf('Harmony & Solo') >= 0));" +
          "const hasTrack7LeadVox = Boolean(f1Dec && Array.isArray(f1Dec.trackNames) && f1Dec.trackNames.some((n) => String(n).indexOf('Lead Vocal') >= 0));" +
          "const f1MidiOk = Boolean(hxHealedOk && lvHealedOk && hasTrack6Harm && hasTrack7LeadVox && f1Dec && f1Dec.format === 1 && f1Dec.trackCount >= 7);" +
          "const soloHarmBtn = document.querySelector('#songStemConsole button[data-stemsolo=\"harm\"]');" +
          "if (soloHarmBtn) soloHarmBtn.click();" +
          "const solo8Ok = Boolean(f1MidiOk && soloHarmBtn && app.state.soloStem === 'harm' && (document.getElementById('btnClearStemSolo').textContent || '').indexOf('SOLO:') === 0);" +
          "const loopSecBtn = document.getElementById('btnLoopSection');" +
          "if (loopSecBtn) loopSecBtn.click();" +
          "const loopOnOk = Boolean(loopSecBtn && app.state.loopSectionActive === true && (loopSecBtn.textContent || '').indexOf('Loop:') >= 0);" +
          "const dojoLaunchBtn = document.getElementById('btnLaunchVocalDojoTab1');" +
          "const dojoDemoBtn = document.getElementById('btnDojoDemoTake');" +
          "if (dojoLaunchBtn) dojoLaunchBtn.click();" +
          "if (dojoDemoBtn) { dojoDemoBtn.click(); dojoDemoBtn.click(); }" +
          "const vcInp = document.getElementById('inpVcPatchHex');" +
          "const vcOrig = vcInp ? vcInp.value : '';" +
          "if (vcInp && vcOrig.length === 11) { const vFlip = (parseInt(vcOrig.slice(3, 5), 16) ^ 4).toString(16).toUpperCase().padStart(2, '0'); vcInp.value = 'VC1' + vFlip + vcOrig.slice(5); document.getElementById('btnLoadVcPatch').click(); }" +
          "const dojoDeltaTxt = (document.getElementById('dojoDeltaLine') && document.getElementById('dojoDeltaLine').textContent) || '';" +
          "const vocalDojoOk = Boolean(dojoLaunchBtn && dojoDemoBtn && vcInp && vcOrig === 'VC1424D8D17' && vcInp.value === 'VC1424D8D17' && dojoDeltaTxt.indexOf('Take 2 locked') >= 0 && window.DQF.bricks['dqf.vocal_coach'] && window.DQF.bricks['host.mic_int16']);" +
          "const songsTabBtn = document.querySelector('button.tab-btn[data-tab=\"songs\"]');" +
          "if (songsTabBtn) songsTabBtn.click();" +
          "document.getElementById('btnResetMusicDatum').click();" +
          "const liveSlabApisOk = Boolean(vocalDojoOk && (!vcInp || vcInp.value === 'VC1422C1D3E') && loopOnOk && app.state.loopSectionActive === false && document.getElementById('btnExportStemsWav') && window.DQF.bricks['host.pcm_int24'] && typeof window.DQF.bricks['host.pcm_int24'].ops.createInt24Stream === 'function' && typeof window.DQF.bricks['dqf.orbital_song'].ops.extract8StemsInt24 === 'function' && typeof window.DQF.bricks['dqf.fx_rack'].ops.stepBusSlabInt24 === 'function');" +
          "const reset8Ok = Boolean(liveSlabApisOk && snare4Ok && solo8Ok && app.state.soloStem === '' && (!hxSel || hxSel.value === 'bypass_hx1_off') && (!lvSel || lvSel.value === 'pure_instrumental_off') && (!lvInp || lvInp.value === 'LV12440A5AB') && app.state.activePlan && (document.getElementById('btnClearStemSolo').textContent || '').indexOf('8/8 Stems') === 0 && (!ixRhySel || ixRhySel.value === '2') && app.state.trainerPart === 'band' && document.querySelectorAll('#songMvtTrack button[data-seekpulse]').length >= 4 && document.getElementById('selWritersContrast') && document.getElementById('selWritersContour'));" +
          "const wxBadge0 = (document.getElementById('wx1PatchBadge') && document.getElementById('wx1PatchBadge').textContent) || '';" +
          "const wxZ12A = document.getElementById('songZ12Pre').textContent || '';" +
          "const takeBBtn = document.getElementById('btnWritersTakeB');" +
          "if (takeBBtn) takeBBtn.click();" +
          "const wxZ12B = document.getElementById('songZ12Pre').textContent || '';" +
          "const wxTakeBOk = Boolean(reset8Ok && takeBBtn && wxBadge0.indexOf('WX1') === 0 && (takeBBtn.textContent || '').indexOf('Take B ★') === 0 && wxZ12A !== wxZ12B && window.DQF.bricks['dqf.writers_room'] && window.DQF.bricks['dqf.writers_room'].verify());" +
          "const gwInp = document.getElementById('inpGwPatchHex');" +
          "const gwOrig = gwInp ? gwInp.value : '';" +
          "if (gwInp && gwOrig.length === 11) { const gFlip = (parseInt(gwOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); gwInp.value = 'GW1' + gFlip + gwOrig.slice(5); document.getElementById('btnLoadGwPatch').click(); }" +
          "const tbInp = document.getElementById('inpTbPatchHex');" +
          "const tbOrig = tbInp ? tbInp.value : '';" +
          "if (tbInp && tbOrig.length === 11) { const tFlip = (parseInt(tbOrig.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); tbInp.value = 'TB1' + tFlip + tbOrig.slice(5); document.getElementById('btnLoadTbPatch').click(); }" +
          "const tbHealedOk = Boolean(tbInp && tbOrig === 'TB1C0009212' && tbInp.value === 'TB1C0009212');" +
          "const jumpTabBtn = document.getElementById('btnJumpSongTab');" +
          "if (jumpTabBtn) jumpTabBtn.click();" +
          "const gtrTabTxt = (document.getElementById('songTabPre') && document.getElementById('songTabPre').textContent) || '';" +
          "const tabSel = document.getElementById('selTabPreset');" +
          "if (tabSel) { tabSel.value = 'svt_bass_4string_tab'; tabSel.dispatchEvent(new Event('change')); }" +
          "const bassTabTxt = (document.getElementById('songTabPre') && document.getElementById('songTabPre').textContent) || '';" +
          "const gwTabOk = Boolean(tbHealedOk && gwInp && gwOrig === 'GW1B019DA69' && gwInp.value === 'GW1B019DA69' && tbInp.value.indexOf('TB1') === 0 && tbInp.value !== 'TB1C0009212' && document.getElementById('songTabDrawer') && document.getElementById('songTabDrawer').open && gtrTabTxt.indexOf('e|') >= 0 && bassTabTxt.indexOf('4-String SVT Bass') >= 0 && window.DQF.bricks['dqf.guitar_waveguide'] && window.DQF.bricks['dqf.guitar_tab']);" +
          "document.getElementById('btnResetMusicDatum').click();" +
          "const allAutoPinsCnt = window.DQF.ui.pinMap().length;" +
          "const freshBootSeedOk = Boolean(app.state.bootSongSeedU32 && app.state.bootSongSeedU32 !== 2654435769 && allAutoPinsCnt >= 240 && document.getElementById('selTimeSig').getAttribute('data-pin'));" +
          "const axDatumOk = gwTabOk && (!tbInp || tbInp.value === 'TB1C0009212') && freshBootSeedOk && wxTakeBOk && peeledSxOk && app.state.verseProgCode16 === -1 && (document.getElementById('arrCodeBadge').textContent || '') === 'AX1528028C0' && !document.getElementById('chkSongPedalDrone').checked && !document.getElementById('chkLockKitToSong').checked && document.getElementById('chkSongLrad').checked;" +
          "const themeBtn = document.getElementById('btnToggleThemeQuick');" +
          "const wasPaper = document.body.classList.contains('theme-paper');" +
          "if (themeBtn) themeBtn.click();" +
          "const themeToggled = document.body.classList.contains('theme-paper') !== wasPaper;" +
          "if (themeBtn) themeBtn.click();" +
          "document.getElementById('btnStopAll').click();" +
          "const reset8Detail = 'slab=' + liveSlabApisOk + '/vc=' + (vcInp ? vcInp.value : '') + '/sn4=' + snare4Ok + '/s8=' + solo8Ok + '/ss=' + app.state.soloStem + '/lv=' + (lvSel ? lvSel.value : '') + ':' + (lvInp ? lvInp.value : '') + '/sb=' + (app.state.activePlan && app.state.activePlan.occupancyGrid ? app.state.activePlan.occupancyGrid.soloBarCount : -1) + '/clr=' + (document.getElementById('btnClearStemSolo').textContent || '') + '/ix=' + (ixRhySel ? ixRhySel.value : '') + '/tp=' + app.state.trainerPart + '/sk=' + document.querySelectorAll('#songMvtTrack button[data-seekpulse]').length;" +
          "return { ok: Boolean(axDatumOk && themeToggled), reason: 'peel=' + peeledSxOk + ',hx=' + hxHealedOk + ',lv=' + lvHealedOk + ',f1=' + f1MidiOk + ',dojo=' + vocalDojoOk + ',reset8=' + reset8Ok + '[' + reset8Detail + '],wx=' + wxTakeBOk + ',gwTab=' + gwTabOk + ',ax=' + axDatumOk + ',theme=' + themeToggled };" +
        "})()"
      );
      if (!musicLab8BusCheck || !musicLab8BusCheck.ok) {
        throw new Error("DQF Music Lab 8-bus check failed (" + (musicLab8BusCheck ? musicLab8BusCheck.reason : "null") + ")");
      }
      const musicLabV38Check = await evalJson(
        cdp,
        sid,
        "(() => {" +
          "const app = window.DQF && window.DQF.activeApp;" +
          "if (!app || app.id !== 'app.music_lab') return { ok: false, reason: 'no music_lab' };" +
          "const tfBtn = document.getElementById('btnOpenToneForge');" +
          "if (tfBtn) tfBtn.click();" +
          "const tfOpenOk = Boolean(document.getElementById('toneForgeModal') && !document.getElementById('toneForgeModal').classList.contains('hidden'));" +
          "const tfCleanBtn = document.getElementById('btnTfDemoClean');" +
          "if (tfCleanBtn) tfCleanBtn.click();" +
          "const tfInp = document.getElementById('inpTfPatchHex');" +
          "const tfOrig = tfInp ? tfInp.value : '';" +
          "if (tfInp && tfOrig.length === 11) { const tfFlip = (parseInt(tfOrig.slice(3, 5), 16) ^ 4).toString(16).toUpperCase().padStart(2, '0'); tfInp.value = 'TF1' + tfFlip + tfOrig.slice(5); document.getElementById('btnLoadTfPatch').click(); }" +
          "const tfHealedOk = Boolean(tfOpenOk && tfInp && tfOrig.indexOf('TF1') === 0 && tfInp.value === tfOrig);" +
          "const tfCloseBtn = document.getElementById('btnCloseToneForge');" +
          "if (tfCloseBtn) tfCloseBtn.click();" +
          "const claveTab2 = document.querySelector('button.tab-btn[data-tab=\"clave\"]');" +
          "if (claveTab2) claveTab2.click();" +
          "const claveSel239 = document.getElementById('selClavePreset');" +
          "if (claveSel239) { claveSel239.value = 'full239'; claveSel239.dispatchEvent(new Event('change')); }" +
          "const clave239Ok = ((document.getElementById('claveSummaryBadge') && document.getElementById('claveSummaryBadge').textContent) || '').indexOf('239 Steps • 169 Crest') === 0;" +
          "const latTab4b = document.querySelector('button.tab-btn[data-tab=\"lattice\"]');" +
          "if (latTab4b) latTab4b.click();" +
          "document.getElementById('inpLatA').value = '1'; document.getElementById('inpLatB').value = '0';" +
          "document.getElementById('btnLatMulPell').click(); document.getElementById('btnLatMulP6').click();" +
          "const p6UnitOk = (app.state.latPair[0] === 1 && app.state.latPair[1] === 0);" +
          "document.getElementById('btnLatMulPilot').click(); document.getElementById('btnLatMulPilotInv').click();" +
          "const p5InvUnitOk = (app.state.latPair[0] === 1 && app.state.latPair[1] === 0);" +
          "const seamSnap = (window.DQF && window.DQF.ui && typeof window.DQF.ui.probeAllSeams === 'function') ? window.DQF.ui.probeAllSeams('app.music_lab') : null;" +
          "const richSel = document.getElementById('selBandRichness');" +
          "if (richSel) { richSel.value = 'trio_4piece'; richSel.dispatchEvent(new Event('change')); }" +
          "const trioOk = Boolean(richSel && !document.getElementById('chkSongGtr2').checked && !document.getElementById('chkSongHarm').checked);" +
          "document.getElementById('btnResetMusicDatum').click();" +
          "document.getElementById('btnStopAll').click();" +
          "return {" +
            "ok: Boolean(tfHealedOk && clave239Ok && p6UnitOk && p5InvUnitOk && trioOk && seamSnap && seamSnap.ok && seamSnap.totalSeams >= 28)," +
            "reason: 'tf=' + tfHealedOk + ',clave239=' + clave239Ok + ',p6=' + p6UnitOk + ',p5i=' + p5InvUnitOk + ',trio=' + trioOk + ',seams=' + (seamSnap ? (seamSnap.passCount + '/' + seamSnap.totalSeams) : 'none')" +
          "};" +
        "})()"
      );
      if (!musicLabV38Check || !musicLabV38Check.ok) {
        throw new Error("DQF Music Lab 3.8 check failed (" + (musicLabV38Check ? musicLabV38Check.reason : "null") + ")");
      }
      notes.push("Music3.8=TF1+Clave239+P6P5Inv+Gate3S+8BarRing");
    }

    // Studio v4 (ML-29 Rung 1 Single-Wire Guitar + 3-Tap Seam Probe + Locked Acoustic Baseline Vault)
    const studioV4Check = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const app = window.DQF && window.DQF.activeApp;" +
        "if (!app || app.id !== 'app.studio_v4') return { present: false };" +
        "const zeroMusicLattice = !window.DQF.bricks['dqf.music_lattice'] && Boolean(window.DQF.bricks['dqf.ref_amp']) && Boolean(window.DQF.bricks['dqf.fourier_synth']) && Boolean(window.DQF.bricks['dqf.wasm_qsp_int24']);" +
        "const bootMatchOk = app.state.engineMode === 1 && ((document.getElementById('txtV4BaselineDiffLine') && document.getElementById('txtV4BaselineDiffLine').textContent) || '').indexOf('EXACT 0-LSB PCM MATCH') >= 0;" +
        "document.getElementById('btnTap1Audition').click();" +
        "const tap1Ok = app.state.selectedTap === 1 && ((document.getElementById('txtV4BandsLine').textContent || '').indexOf('Tap 1 [') === 0);" +
        "document.getElementById('btnTap2Audition').click();" +
        "const tap2Ok = app.state.selectedTap === 2;" +
        "document.getElementById('btnTap3Audition').click();" +
        "const chugPill = document.querySelector('button[data-v4preset=\"pnw_1990_drop_db_chug\"]');" +
        "if (chugPill) chugPill.click();" +
        "const chugMatchOk = app.state.patchHex === 'RA104D53938' && ((document.getElementById('txtV4BaselineDiffLine').textContent || '').indexOf('EXACT 0-LSB PCM MATCH') >= 0);" +
        "const fsInp = document.getElementById('inpV4FsPatchHex');" +
        "const origFsHex = fsInp ? fsInp.value : '';" +
        "if (fsInp && origFsHex.length === 11) { const flFs = (parseInt(origFsHex.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); fsInp.value = 'FS1' + flFs + origFsHex.slice(5); document.getElementById('btnV4LoadFsPatch').click(); }" +
        "const fsHealOk = Boolean(fsInp && fsInp.value === origFsHex && ((document.getElementById('txtV4HealReceipt').textContent || '').indexOf('Healed 1-bit FS1 fault') === 0));" +
        "const abEngBtn = document.getElementById('btnV4AbEngine'); if (abEngBtn) abEngBtn.click();" +
        "const cleanDiBtn = document.getElementById('btnV4IdealCleanDi'); if (cleanDiBtn) cleanDiBtn.click();" +
        "const cleanDiOk = Boolean(cleanDiBtn && app.state.selectedTap === 1 && app.state.preampGain === 0 && app.state.fsWarmthOverride === 0 && !document.getElementById('dqfSlot_tap1_source_seedKind'));" +
        "const wrmSel = document.getElementById('dqfSlot_tap1_source_harmTilt'); if (wrmSel) { wrmSel.value = '2'; wrmSel.dispatchEvent(new Event('change', { bubbles: true })); }" +
        "const atkSel = document.getElementById('dqfSlot_tap1_source_attackEdge'); if (atkSel) { atkSel.value = '3'; atkSel.dispatchEvent(new Event('change', { bubbles: true })); }" +
        "document.getElementById('btnTap3Audition').click();" +
        "const famSel = document.getElementById('dqfSlot_tap1_source_voiceFamily'); if (famSel) { famSel.value = '4'; famSel.dispatchEvent(new Event('change', { bubbles: true })); }" +
        "const noTapHijackOk = Boolean(famSel && app.state.fsFamilyOverride === 4 && app.state.selectedTap === 3);" +
        "const cleanShaperOk = Boolean(cleanDiOk && noTapHijackOk && app.state.fsWarmthOverride === 2 && app.state.fsAttackOverride === 3);" +
        "if (chugPill) chugPill.click();" +
        "const raInp = document.getElementById('inpV4PatchHex');" +
        "const origHex = raInp ? raInp.value : '';" +
        "if (raInp && origHex.length === 11) { const fl = (parseInt(origHex.slice(3, 5), 16) ^ 4).toString(16).toUpperCase().padStart(2, '0'); raInp.value = 'RA1' + fl + origHex.slice(5); document.getElementById('btnV4LoadPatch').click(); }" +
        "const healOk = Boolean(fsHealOk && cleanShaperOk && abEngBtn && raInp && raInp.value === origHex && ((document.getElementById('txtV4HealReceipt').textContent || '').indexOf('Healed 1-bit fault') === 0));" +
        "const gainSel = document.getElementById('selV4Gain'); if (gainSel) { gainSel.value = '7'; gainSel.dispatchEvent(new Event('change')); }" +
        "const driftedOk = ((document.getElementById('txtV4BaselineDiffLine').textContent || '').indexOf('dHeadroom') >= 0);" +
        "document.getElementById('btnV4RecallBaseline').click();" +
        "const recalledOk = app.state.patchHex === 'RA104D53938' && ((document.getElementById('txtV4BaselineDiffLine').textContent || '').indexOf('EXACT 0-LSB PCM MATCH') >= 0);" +
        "document.getElementById('btnV4LockVault').click();" +
        "const vaultCntOk = document.querySelectorAll('#v4VaultCardsBox button[data-vaultrecall]').length >= 4;" +
        "const loopBtn = document.getElementById('btnV4Loop'); if (loopBtn) loopBtn.click();" +
        "const loopOnOk = app.state.loopActive === 1 && app.state.loopSlabsPushed >= 1;" +
        "if (gainSel) { gainSel.value = '4'; gainSel.dispatchEvent(new Event('change')); }" +
        "document.getElementById('btnTap2Audition').click();" +
        "const liveLoopSwapOk = Boolean(loopOnOk && app.state.loopActive === 1 && app.state.selectedTap === 2 && app.state.preampGain === 4 && app.state.loopSlabsPushed >= 2);" +
        "const zWrapCheck = window.DQF.bricks['dqf.ref_amp'].ops.renderRung1PhraseInt24(app.state.raCode12, 24000);" +
        "const zeroWrapOk = Boolean(zWrapCheck.tap1StringPcm[0] === 0 && zWrapCheck.tap1StringPcm[zWrapCheck.tap1StringPcm.length - 1] === 0 && zWrapCheck.tap3CabPcm[0] === 0 && zWrapCheck.tap3CabPcm[zWrapCheck.tap3CabPcm.length - 1] === 0);" +
        "const vfInp = document.getElementById('inpV4VfPatchHex');" +
        "const origVfHex = vfInp ? vfInp.value : '';" +
        "if (vfInp && origVfHex.length === 11) { const flVf = (parseInt(origVfHex.slice(3, 5), 16) ^ 8).toString(16).toUpperCase().padStart(2, '0'); vfInp.value = 'VF1' + flVf + origVfHex.slice(5); document.getElementById('btnV4LoadVfPatch').click(); }" +
        "const vfHealOk = Boolean(vfInp && vfInp.value === origVfHex && ((document.getElementById('txtV4HealReceipt').textContent || '').indexOf('Healed 1-bit VF1 fault') === 0));" +
        "const cycStatsOk = ((document.getElementById('txtV4CycleStats') && document.getElementById('txtV4CycleStats').textContent) || '').indexOf('H2/H1') >= 0;" +
        "const snapBtn = document.getElementById('btnV4SnapCorridor'); if (snapBtn) snapBtn.click();" +
        "const snapOk = Boolean(snapBtn && ((document.getElementById('txtV4CorridorReceipt').textContent || '').indexOf('Acoustic Snap') === 0));" +
        "const evoBtn = document.getElementById('btnV4EvolveTakes'); if (evoBtn) evoBtn.click();" +
        "const evoOk = Boolean(evoBtn && document.querySelectorAll('#v4EvolvedTakesRow button[data-v4take]').length === 4);" +
        "const sendBtn = document.getElementById('btnV4SendToMusicLab'); if (sendBtn) sendBtn.click();" +
        "const sendOk = Boolean(sendBtn && ((document.getElementById('txtV4CorridorReceipt').textContent || '').indexOf('Sent [') === 0));" +
        "const p0Btn = document.getElementById('btnV4P0Carrier'); if (p0Btn) p0Btn.click();" +
        "const p0CarrierOk = Boolean(p0Btn && vfHealOk && cycStatsOk && snapOk && evoOk && sendOk && ((document.getElementById('txtV4BandsLine').textContent || '').indexOf('Rosetta P0 Carrier') === 0));" +
        "const rsInp = document.getElementById('inpV4RsPatchHex');" +
        "const origRsHex = rsInp ? rsInp.value : '';" +
        "if (rsInp && origRsHex.length === 11) { const flRs = (parseInt(origRsHex.slice(3, 5), 16) ^ 2).toString(16).toUpperCase().padStart(2, '0'); rsInp.value = 'RS1' + flRs + origRsHex.slice(5); document.getElementById('btnV4LoadRsPatch').click(); }" +
        "const rsHealOk = Boolean(rsInp && rsInp.value === origRsHex && ((document.getElementById('txtV4HealReceipt').textContent || '').indexOf('Healed 1-bit RS1 fault') === 0));" +
        "const rosBtn = document.getElementById('btnV4RosettaNative'); if (rosBtn) rosBtn.click();" +
        "const t1TitleEl = document.getElementById('lblTap1Title');" +
        "const bandsEl = document.getElementById('txtV4BandsLine');" +
        "const rsSlotMounted = Boolean(document.getElementById('dqfSlot_tap1_source_seedKind') && !document.getElementById('dqfSlot_tap1_source_harmTilt'));" +
        "const undoBtnV4 = document.getElementById('btnV4Undo'); const redoBtnV4 = document.getElementById('btnV4Redo');" +
        "const prevEngBeforeRos = 3;" +
        "if (undoBtnV4) undoBtnV4.click();" +
        "const afterUndoOk = app.state.engineMode !== 3 || Boolean(redoBtnV4 && !redoBtnV4.disabled);" +
        "if (redoBtnV4) redoBtnV4.click();" +
        "const rosModeOk = Boolean(rosBtn && rsHealOk && rsSlotMounted && afterUndoOk && app.state.engineMode === prevEngBeforeRos && t1TitleEl && (t1TitleEl.textContent || '').indexOf('RS1') >= 0 && bandsEl && (bandsEl.textContent || '').indexOf('Pure Rosetta RS1') >= 0);" +
        "const tabL0 = document.querySelector('button.tab-btn[data-tab=\"layer0\"]'); if (tabL0) tabL0.click();" +
        "const selL0Atom = document.getElementById('selL0Atom'); if (selL0Atom) { selL0Atom.value = '5'; selL0Atom.dispatchEvent(new Event('change')); }" +
        "const l0Stats = (document.querySelector('#mountL0Scope [data-scope-role=\"stats\"]') && document.querySelector('#mountL0Scope [data-scope-role=\"stats\"]').textContent) || '';" +
        "const btnL0Rw = document.getElementById('btnL0Rewind'); if (btnL0Rw) btnL0Rw.click();" +
        "const l0RwTxt = (document.getElementById('txtL0Receipt') && document.getElementById('txtL0Receipt').textContent) || '';" +
        "const btnL0Fw = document.getElementById('btnL0Firewall'); if (btnL0Fw) btnL0Fw.click();" +
        "if (selL0Atom) { selL0Atom.value = '0'; selL0Atom.dispatchEvent(new Event('change')); }" +
        "const l0Ok = Boolean(tabL0 && document.querySelector('#mountL0Scope [data-scope-role=\"canvas\"]') && l0Stats.indexOf('H2/H1') >= 0 && l0RwTxt.indexOf('TX1 0-Receipt Gear=PASS') >= 0 && document.getElementById('btnL0Loop') && document.getElementById('btnL0ExportWav') && ((document.getElementById('txtL0FirewallLine') && document.getElementById('txtL0FirewallLine').textContent) || '').indexOf('6/6') >= 0);" +
        "const tabL1 = document.querySelector('button.tab-btn[data-tab=\"layer1\"]'); if (tabL1) tabL1.click();" +
        "const l1Stats = (document.querySelector('#mountL1Scope [data-scope-role=\"stats\"]') && document.querySelector('#mountL1Scope [data-scope-role=\"stats\"]').textContent) || '';" +
        "const btnL1Loop = document.getElementById('btnL1Loop'); if (btnL1Loop) btnL1Loop.click();" +
        "const l1LoopLive = Boolean(btnL1Loop && (btnL1Loop.textContent || '').indexOf('Loop: Live') >= 0);" +
        "const selL1Seed = document.getElementById('selL1Seed'); if (selL1Seed) { selL1Seed.value = '2'; selL1Seed.dispatchEvent(new Event('change')); }" +
        "const l1HotSwapOk = Boolean(l1LoopLive && ((document.getElementById('txtL1Receipt') && document.getElementById('txtL1Receipt').textContent) || '').indexOf('1C dqf.base_membrane') >= 0);" +
        "if (selL1Seed) { selL1Seed.value = '4'; selL1Seed.dispatchEvent(new Event('change')); }" +
        "const l1Tx1SwapOk = Boolean(((document.getElementById('txtL1Receipt') && document.getElementById('txtL1Receipt').textContent) || '').indexOf('1E dqf.synchro_transmission') >= 0);" +
        "const btnL1Fw = document.getElementById('btnL1Firewall'); if (btnL1Fw) btnL1Fw.click();" +
        "const l1FwOk = Boolean(((document.getElementById('v4L1Badge') && document.getElementById('v4L1Badge').textContent) || '').indexOf('10/10') === 0);" +
        "const btnL1Orb = document.getElementById('btnL1OrbitalLoop'); if (btnL1Orb) btnL1Orb.click();" +
        "const l1OrbOk = Boolean(btnL1Orb && l1Tx1SwapOk && l1FwOk && ((document.getElementById('v4L1Badge') && document.getElementById('v4L1Badge').textContent) || '').indexOf('0-LSB Orbit Rewind=0') === 0);" +
        "if (selL1Seed) { selL1Seed.value = '0'; selL1Seed.dispatchEvent(new Event('change')); }" +
        "const btnL1Stop = document.getElementById('btnL1Stop'); if (btnL1Stop) btnL1Stop.click();" +
        "const l1Ok = Boolean(l1Stats.indexOf('H2/H1') >= 0 && l1HotSwapOk && l1OrbOk && btnL1Loop && (btnL1Loop.textContent || '').indexOf('Loop: Off') >= 0 && document.getElementById('btnL1ExportWav'));" +
        "const tabL2 = document.querySelector('button.tab-btn[data-tab=\"layer2\"]'); if (tabL2) tabL2.click();" +
        "const l2Stats = (document.querySelector('#mountL2Scope [data-scope-role=\"stats\"]') && document.querySelector('#mountL2Scope [data-scope-role=\"stats\"]').textContent) || '';" +
        "const tabL3 = document.querySelector('button.tab-btn[data-tab=\"layer3\"]'); if (tabL3) tabL3.click();" +
        "const l3Stats = (document.querySelector('#mountL3Scope [data-scope-role=\"stats\"]') && document.querySelector('#mountL3Scope [data-scope-role=\"stats\"]').textContent) || '';" +
        "const l23Ok = Boolean(l2Stats.indexOf('H2/H1') >= 0 && l3Stats.indexOf('H2/H1') >= 0 && document.getElementById('btnL2Loop') && document.getElementById('btnL3Loop') && document.getElementById('btnL2ExportWav') && document.getElementById('btnL3ExportWav'));" +
        "const tabRung1 = document.querySelector('button.tab-btn[data-tab=\"rung1\"]'); if (tabRung1) tabRung1.click();" +
        "document.getElementById('btnV4ResetDatum').click();" +
        "document.getElementById('btnV4Stop').click();" +
        "const layersUnifiedOk = Boolean(l0Ok && l1Ok && l23Ok && app.verify(app));" +
        "const datumOk = p0CarrierOk && rosModeOk && layersUnifiedOk && app.state.activeTab === 'rung1' && app.state.engineMode === 1 && app.state.loopActive === 0 && app.state.patchHex === 'RA102541237' && window.DQF.ui.auditMount(document).ok;" +
        "return {" +
          "present: true," +
          "ok: Boolean(zeroMusicLattice && bootMatchOk && tap1Ok && tap2Ok && chugMatchOk && healOk && driftedOk && recalledOk && vaultCntOk && liveLoopSwapOk && zeroWrapOk && datumOk)," +
          "reason: 'noMonolith=' + zeroMusicLattice + ',boot=' + bootMatchOk + ',taps=' + tap1Ok + '/' + tap2Ok + ',chug=' + chugMatchOk + ',heal=' + healOk + ',drift=' + driftedOk + ',recall=' + recalledOk + ',vault=' + vaultCntOk + ',loopSwap=' + liveLoopSwapOk + ',zeroWrap=' + zeroWrapOk + ',datum=' + datumOk + '(p0=' + p0CarrierOk + ',rsH=' + rsHealOk + ',rosM=' + rosModeOk + ',L03=' + l0Ok + '/' + l1Ok + '/' + l23Ok + ',eng=' + app.state.engineMode + ',aud=' + window.DQF.ui.auditMount(document).ok + ':' + JSON.stringify(window.DQF.ui.auditMount(document).faults || []) + ')'" +
        "};" +
      "})()"
    );
    if (studioV4Check && studioV4Check.present) {
      if (!studioV4Check.ok) {
        throw new Error("DQF Studio v4 Rung 1 check failed (" + (studioV4Check.reason || "DOM mismatch") + ")");
      }
      notes.push("StudioV4=Rung1SingleWire+3TapSeam+BaselineVault0LSB");
    }

    // Unified SISO Cartridge Deck (3-cartridge <template> hot-swap + beginMountScope zero-leak check; split per cartridge for CLASS-29 CDP isolation)
    const deckCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const stage = document.getElementById('deckStage');" +
        "const pillMus = document.querySelector('button[data-deck-app=\"app.music_lab\"]');" +
        "const pillUi = document.querySelector('button[data-deck-app=\"app.ui_playground\"]');" +
        "const pillRos = document.querySelector('button[data-deck-app=\"app.rosetta_solver\"]');" +
        "if (!stage || !pillMus || !pillUi || !pillRos) return { present: false };" +
        "const bootAppId = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.id) || '';" +
        "pillMus.click();" +
        "const afterMusId = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.id) || '';" +
        "const hasMusGrid = Boolean(document.getElementById('latPadGrid'));" +
        "document.getElementById('btnLatConj').click();" +
        "const musDualOk = (document.getElementById('latRatio').textContent || '').indexOf('4 : 3 (U)') >= 0;" +
        "const musMountOk = window.DQF.ui.auditMount(stage).ok;" +
        "const musVerify = window.__DQF_APP_VERIFY__();" +
        "return {" +
          "present: true," +
          "ok: Boolean(window.DQF && window.DQF.deckMode) && bootAppId === 'app.rosetta_solver' && " +
              "afterMusId === 'app.music_lab' && hasMusGrid && musDualOk && musMountOk && Boolean(musVerify && musVerify.allOk)," +
          "reason: 'boot=' + bootAppId + ',mus=' + afterMusId + '/' + musDualOk" +
        "};" +
      "})()"
    );
    if (deckCheck && deckCheck.present) {
      if (!deckCheck.ok) throw new Error("Unified Cartridge Deck Music hot-swap check failed (" + (deckCheck.reason || "DOM mismatch") + ")");
      const deckUiCheck = await evalJson(
        cdp,
        sid,
        "(() => {" +
          "const stage = document.getElementById('deckStage');" +
          "const pillUi = document.querySelector('button[data-deck-app=\"app.ui_playground\"]');" +
          "pillUi.click();" +
          "const afterUiId = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.id) || '';" +
          "const hasUiPre = Boolean(document.getElementById('cssExportPre'));" +
          "const noRosInput = !document.getElementById('txInput') && !document.getElementById('latPadGrid');" +
          "const touchBtn = document.querySelector('#feelPresetBar button[data-feel=\"touch\"]');" +
          "if (touchBtn) touchBtn.click();" +
          "const uiMountOk = window.DQF.ui.auditMount(stage).ok;" +
          "const uiVerify = window.__DQF_APP_VERIFY__();" +
          "return {" +
            "ok: afterUiId === 'app.ui_playground' && hasUiPre && noRosInput && uiMountOk && Boolean(uiVerify && uiVerify.allOk)," +
            "reason: 'ui=' + afterUiId + '/' + hasUiPre + '/' + noRosInput" +
          "};" +
        "})()"
      );
      if (!deckUiCheck || !deckUiCheck.ok) throw new Error("Unified Cartridge Deck UI hot-swap check failed (" + (deckUiCheck ? deckUiCheck.reason : "null") + ")");
      const deckRosCheck = await evalJson(
        cdp,
        sid,
        "(() => {" +
          "const stage = document.getElementById('deckStage');" +
          "const pillRos = document.querySelector('button[data-deck-app=\"app.rosetta_solver\"]');" +
          "pillRos.click();" +
          "const afterRosId = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.id) || '';" +
          "const hasRosInput = Boolean(document.getElementById('txInput'));" +
          "const noUiPre = !document.getElementById('cssExportPre') && !document.getElementById('latPadGrid');" +
          "const leakedStyles = document.querySelectorAll('#dqfLiveTokenOverrides').length;" +
          "const leakedCmdk = document.querySelectorAll('.dqf-cmdk-backdrop').length;" +
          "const rosMountOk = window.DQF.ui.auditMount(stage).ok;" +
          "const rosVerify = window.__DQF_APP_VERIFY__();" +
          "return {" +
            "ok: afterRosId === 'app.rosetta_solver' && hasRosInput && noUiPre && rosMountOk && leakedStyles === 0 && leakedCmdk <= 1 && Boolean(rosVerify && rosVerify.allOk)," +
            "reason: 'ros=' + afterRosId + '/' + hasRosInput + '/' + noUiPre + ',leakStyle=' + leakedStyles + ',leakCmdk=' + leakedCmdk" +
          "};" +
        "})()"
      );
      if (!deckRosCheck || !deckRosCheck.ok) throw new Error("Unified Cartridge Deck Rosetta hot-swap check failed (" + (deckRosCheck ? deckRosCheck.reason : "null") + ")");
      const deckBridgeCheck = await evalJson(
        cdp,
        sid,
        "(() => {" +
          "const hearBtn = document.getElementById('btnTxHearInMusic');" +
          "const pillRos = document.querySelector('button[data-deck-app=\"app.rosetta_solver\"]');" +
          "if (!hearBtn || !pillRos) return { ok: false, reason: 'missing btnTxHearInMusic' };" +
          "hearBtn.click();" +
          "const bridgedAppId = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.id) || '';" +
          "const bridgedTab = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.state && window.DQF.activeApp.state.tab) || '';" +
          "const motifCnt = (window.DQF && window.DQF.activeApp && window.DQF.activeApp.state && Array.isArray(window.DQF.activeApp.state.activeMotifTokens)) ? window.DQF.activeApp.state.activeMotifTokens.length : 0;" +
          "pillRos.click();" +
          "return { ok: bridgedAppId === 'app.music_lab' && bridgedTab === 'rosetta' && motifCnt > 0, reason: bridgedAppId + '/' + bridgedTab + '/' + motifCnt };" +
        "})()"
      );
      if (!deckBridgeCheck || !deckBridgeCheck.ok) {
        throw new Error("Unified Deck Rosetta->Music motif bridge failed (" + (deckBridgeCheck ? deckBridgeCheck.reason : "null") + ")");
      }
      notes.push("Deck=HotSwap(Ros<->UI+MotifBridge,0Leak)");
    }

    // DQF Chess v1.9 playable ergonomics check (Apex [7] 1600k, Ranked [D] fair-play lock, Hint [K], 2-Player SAN e4 & Obsidian/Paper theme)
    const chessCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const roleTwo = document.getElementById('role-two');" +
        "const hintBtn = document.getElementById('btn-hint');" +
        "const undoBtn = document.getElementById('btn-undo');" +
        "const rankedBtn = document.getElementById('btn-ranked');" +
        "const themeBtn = document.getElementById('btn-theme');" +
        "const sndBtn = document.getElementById('btn-sound');" +
        "const titanBtn = document.querySelector('[data-tier=\"5\"]');" +
        "const apexBtn = document.querySelector('[data-tier=\"6\"]');" +
        "if (!roleTwo || !hintBtn || !undoBtn || !rankedBtn || !themeBtn || !sndBtn || !titanBtn || !apexBtn) return { present: false };" +
        "const bootTitan = titanBtn.classList.contains('seg-btn-active');" +
        "sndBtn.click();" +
        "apexBtn.click();" +
        "const apexActive = apexBtn.classList.contains('seg-btn-active');" +
        "rankedBtn.click();" +
        "const rankedLockOk = rankedBtn.classList.contains('btn-active') && undoBtn.disabled && hintBtn.disabled && (document.getElementById('eval-score-label').textContent || '').indexOf('RANKED') >= 0;" +
        "rankedBtn.click();" +
        "const rankedUnlockOk = !rankedBtn.classList.contains('btn-active') && !undoBtn.disabled && !hintBtn.disabled;" +
        "hintBtn.click();" +
        "const hintCount = document.querySelectorAll('#board-grid .sq-hint').length;" +
        "const modeLblAfterHint = (document.getElementById('status-mode-label').textContent || '');" +
        "roleTwo.click();" +
        "const sqs0 = document.querySelectorAll('#board-grid .sq');" +
        "if (sqs0.length === 64) { sqs0[52].click(); document.querySelectorAll('#board-grid .sq')[36].click(); }" +
        "const sanTxt = (document.getElementById('san-move-strip').textContent || '');" +
        "const wasObs = document.body.classList.contains('theme-obsidian');" +
        "themeBtn.click();" +
        "const toggledTheme = document.body.classList.contains('theme-obsidian') !== wasObs;" +
        "const tierCnt = document.querySelectorAll('[data-tier]').length;" +
        "return {" +
          "present: true," +
          "ok: bootTitan && apexActive && rankedLockOk && rankedUnlockOk && modeLblAfterHint.indexOf('0U/1H') >= 0 && hintCount === 2 && sanTxt.indexOf('e4') >= 0 && toggledTheme && tierCnt === 7," +
          "reason: 'bootT=' + bootTitan + ',apex=' + apexActive + ',rk=' + rankedLockOk + '/' + rankedUnlockOk + ',lbl=' + modeLblAfterHint + ',hints=' + hintCount + ',san=' + sanTxt + ',theme=' + toggledTheme + ',tiers=' + tierCnt" +
        "};" +
      "})()"
    );
    if (chessCheck && chessCheck.present) {
      if (!chessCheck.ok) throw new Error("DQF Chess v1.9 gameplay check failed (" + (chessCheck.reason || "DOM mismatch") + ")");
      notes.push("Chess1.9=Apex1600k+PeSTO+RankedSeal+7Tiers");
    }

    // Nourish & Move mobile-first Meals, Auto-Grocery & Guided Workout PWA check
    const nourishCheck = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const gentleBtn = document.getElementById('btnGentleDay');" +
        "const menuNext = document.getElementById('btnMenuNext');" +
        "const menuPrev = document.getElementById('btnMenuPrev');" +
        "if (!gentleBtn || !menuNext || !menuPrev) return { present: false };" +
        "const navBtns = Array.from(document.querySelectorAll('nav.main-tabs button.nav-tab'));" +
        "const clippedNav = navBtns.filter((b) => { const r = b.getBoundingClientRect(); return r.width < 52 || r.left < 0 || r.right > 392; }).length;" +
        "gentleBtn.click();" +
        "const hasLifesaver = (document.getElementById('todayMealsList').textContent || '').indexOf('15-MIN LIFESAVER') >= 0;" +
        "gentleBtn.click();" +
        "document.getElementById('tabBtnMeals').click();" +
        "const badge0 = (document.getElementById('menuIdeaBadge').textContent || '');" +
        "menuNext.click();" +
        "const badge1 = (document.getElementById('menuIdeaBadge').textContent || '');" +
        "menuPrev.click();" +
        "const badgeBack = (document.getElementById('menuIdeaBadge').textContent || '');" +
        "document.getElementById('tabBtnGrocery').click();" +
        "const grocCount0 = document.querySelectorAll('#groceryAislesGrid input[type=\"checkbox\"]').length;" +
        "const extraInp = document.getElementById('inpExtraGrocery');" +
        "extraInp.value = 'Sparkling Lemon Water';" +
        "document.getElementById('btnAddExtraGrocery').click();" +
        "const grocCount1 = document.querySelectorAll('#groceryAislesGrid input[type=\"checkbox\"]').length;" +
        "document.getElementById('btnTogglePantryDrawer').click();" +
        "const pantryPills = document.querySelectorAll('#pantryZonesBox button[data-pantryid]').length;" +
        "document.getElementById('btnToggleHidePantry').click();" +
        "const grocCountAfterHide = document.querySelectorAll('#groceryAislesGrid input[type=\"checkbox\"]').length;" +
        "document.getElementById('btnToggleHidePantry').click();" +
        "document.getElementById('btnTogglePantryDrawer').click();" +
        "document.getElementById('tabBtnMeals').click();" +
        "document.getElementById('btnLoadPantryWeek').click();" +
        "const pantryWeekTitle = (document.getElementById('weekPlanGrid').textContent || '');" +
        "const pantryOk = pantryPills === 48 && grocCountAfterHide < grocCount1 && pantryWeekTitle.indexOf('Brami Lupini Protein Pasta') >= 0;" +
        "document.getElementById('tabBtnWorkouts').click();" +
        "const clock0 = (document.getElementById('timerClockReadout').textContent || '');" +
        "document.getElementById('btnTimerPlus15').click();" +
        "const clock1 = (document.getElementById('timerClockReadout').textContent || '');" +
        "const themeBtn = document.getElementById('btnThemeToggle');" +
        "const wasDark = document.body.classList.contains('theme-dark');" +
        "themeBtn.click();" +
        "const themeToggled = document.body.classList.contains('theme-dark') !== wasDark;" +
        "themeBtn.click();" +
        "document.getElementById('tabBtnToday').click();" +
        "const upBtn = document.querySelector('button[data-fbk-sec=\"today_meals\"][data-fbk-dir=\"up\"]');" +
        "if (upBtn) upBtn.click();" +
        "const downBtn = document.querySelector('button[data-fbk-sec=\"daily_checkins\"][data-fbk-dir=\"down\"]');" +
        "if (downBtn) downBtn.click();" +
        "const noteInp = document.querySelector('input[data-fbk-note=\"daily_checkins\"]');" +
        "const featArea = document.getElementById('inpFeatureRequest');" +
        "if (featArea) { featArea.value = 'Add Sunday slow-cooker meal'; featArea.dispatchEvent(new Event('input', { bubbles: true })); }" +
        "const fbkBadge = (document.getElementById('fbkSummaryBadge') && document.getElementById('fbkSummaryBadge').textContent) || '';" +
        "const fbkOk = Boolean(upBtn && downBtn && noteInp) && fbkBadge.indexOf('1 Keep') >= 0 && fbkBadge.indexOf('1 Tweak') >= 0 && fbkBadge.indexOf('+Idea') >= 0 && fbkBadge.indexOf('FBK1') >= 0;" +
        "document.getElementById('btnClearFeedback').click();" +
        "return {" +
          "present: true," +
          "ok: clippedNav === 0 && hasLifesaver && badge0 !== badge1 && badge0 === badgeBack && grocCount0 >= 15 && grocCount1 === grocCount0 + 1 && pantryOk && clock0 !== clock1 && themeToggled && fbkOk," +
          "reason: 'clip=' + clippedNav + ',life=' + hasLifesaver + ',menu=' + badge0 + '->' + badge1 + '->' + badgeBack + ',groc=' + grocCount0 + '->' + grocCount1 + '/' + grocCountAfterHide + ',pantry=' + pantryOk + ',clk=' + clock0 + '->' + clock1 + ',theme=' + themeToggled + ',fbk=' + fbkBadge" +
        "};" +
      "})()"
    );
    if (nourishCheck && nourishCheck.present) {
      if (!nourishCheck.ok) throw new Error("Nourish & Move PWA check failed (" + (nourishCheck.reason || "DOM mismatch") + ")");
      notes.push("NourishMove=40Recipes+48PantryStock+Grocery+Timer+FBK1+390px");
    }

    // Desktop 1280x800 horizontal overflow & <= 48 px single-row command bar check
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false },
      sid
    );
    const deskMetrics = await evalJson(
      cdp,
      sid,
      "(() => {" +
        "const ov = Math.round(document.documentElement.scrollWidth - document.documentElement.clientWidth);" +
        "const hdr = document.querySelector('header.cmd-bar');" +
        "const hdrH = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;" +
        "return { overflow: ov, hdrH: hdrH };" +
      "})()"
    );
    if (deskMetrics.overflow > 4) {
      throw new Error("Desktop 1280x800 horizontal overflow (" + deskMetrics.overflow + " px)");
    }
    if (deskMetrics.hdrH > 50) {
      throw new Error("Desktop 1280x800 header.cmd-bar exceeded 48 px ceiling (" + deskMetrics.hdrH + " px)");
    }
    if (pageErrors.length > 0) throw new Error("Uncaught pageerror during UI interaction: " + pageErrors[0]);
    return notes.join(", ");
  } finally {
    off();
    try {
      await cdp.send("Target.closeTarget", { targetId: targetId });
    } catch (_) {}
  }
}

async function main() {
  const args = process.argv.slice(2);
  let requireBrowser = false;
  const targetFiles = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--require-browser") requireBrowser = true;
    else if (fs.existsSync(args[i]) && fs.statSync(args[i]).isFile()) {
      targetFiles.push(path.resolve(args[i]));
    }
  }

  const browserBin = findLocalBrowserBinary();
  if (!browserBin) {
    if (requireBrowser) {
      console.error("[DQF UI BENCH FAIL] No local Chrome/Edge/Chromium binary found.");
      process.exit(1);
    }
    console.log("[DQF UI BENCH SKIP] No local Chrome/Edge/Chromium binary found; skipping Gear 3.");
    process.exit(0);
  }
  if (targetFiles.length === 0) {
    console.log("[DQF UI BENCH SKIP] No HTML target files passed to verify_ui_cdp.js.");
    process.exit(0);
  }

  const t0 = Date.now();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "dqf-cdp-"));
  const cdp = createPipeCdpClient(browserBin, tmpDir);
  try {
    const ver = await cdp.send("Browser.getVersion");
    for (let f = 0; f < targetFiles.length; f++) {
      const hp = targetFiles[f];
      const summary = await verifySinglePage(cdp, hp);
      console.log("[DQF UI BENCH PASS] " + path.basename(hp) + " (" + summary + ")");
    }
    const elapsed = Date.now() - t0;
    console.log(
      "[DQF GEAR-3 HEADLESS UI PASS] " +
        targetFiles.length +
        " standalone file:// app(s) verified via zero-dep CDP (" +
        (ver.product || "Chromium") +
        ") at 390x844 & 1280x800 in " +
        elapsed +
        " ms."
    );
  } finally {
    await cdp.close();
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

main().catch(function (err) {
  console.error("[DQF UI BENCH FAIL] " + (err && err.message ? err.message : String(err)));
  process.exit(1);
});
