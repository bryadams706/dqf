/* @dqf-generated-from src/dqf/pressure_timelapse.cart.dqf — DO NOT EDIT DIRECTLY (re-compile via: python tools/dqfc.py compile src/dqf/pressure_timelapse.cart.dqf) */
/* ============================================================================
 * Auto-compiled by tools/dqfc.py (v3 Zero-Raw-JS Unsigned-Rail) from src/dqf/pressure_timelapse.cart.dqf
 * Bricks (1): dqf.pressure_timelapse
 * Invariants: BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.
 * ============================================================================ */
(function initCompiledDqfModule(root) {
  "use strict";

  function install_pressure_timelapse(DQF) {
    function cleanZero(x) {
      return x === 0 ? 0 : x;
    }
    var assertOrbitalPort = DQF.assertOrbitalPort;

    function floorShr1(x) {
      return ((x - (x & 1)) / 2) || 0;
    }

    function floorDivPow2V3(num, scalePow2) {
      var rem = scalePow2 <= 1073741824 ? (num & (scalePow2 - 1)) : (((num % scalePow2) + scalePow2) % scalePow2);
      return ((num - rem) / scalePow2) || 0;
    }

    function floorDivPosV3(num, divPos) {
      if (divPos <= 0) throw new RangeError('dqfc.v3 FLOOR_DIV requires positive divisor, got ' + divPos);
      var rem = num % divPos;
      if (rem < 0) rem += divPos;
      return ((num - rem) / divPos) || 0;
    }

    function truncDivV3(a, b) {
      if (b === 0) throw new RangeError('dqfc.v3 TRUNC_DIV division by zero');
      return cleanZero(Math.trunc(a / b));
    }

    function euclidModV3(a, m) {
      if (m <= 0) throw new RangeError('dqfc.v3 EUCLID_MOD requires positive modulus');
      if (m <= 1073741824 && (m & (m - 1)) === 0) return a & (m - 1);
      var r = a % m;
      return (r < 0 ? (r + m) : r) || 0;
    }

    function clampIntV3(v, lo, hi) {
      var n = Math.trunc(v || 0);
      return cleanZero(n < lo ? lo : (n > hi ? hi : n));
    }

    function isSafeIntV3(val) {
      return typeof val === "number" && Number.isSafeInteger(val) && !Object.is(val, -0);
    }

    function assertSafeNonNegZeroInt(val, label) {
      if (typeof val !== "number" || !Number.isSafeInteger(val) || Object.is(val, -0)) {
        throw new RangeError(label + ": expected safe non-(-0) integer, got " + String(val) + " (CLASS-39).");
      }
      return cleanZero(val);
    }

    function copyIntArray(vec) {
      var out = [];
      for (var i = 0; i < vec.length; i++) {
        out.push(assertSafeNonNegZeroInt(vec[i], "dqf vector[" + i + "]"));
      }
      return out;
    }

    function utf8EncodeV3(s) {
      var str = String(s === undefined || s === null ? "" : s);
      if (typeof TextEncoder !== "undefined") { return new TextEncoder().encode(str); }
      var bytes = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) { bytes.push(c); }
        else if (c < 2048) { bytes.push(192 | (c >>> 6), 128 | (c & 63)); }
        else if (c >= 55296 && c <= 56319 && i + 1 < str.length) {
          var c2 = str.charCodeAt(i + 1);
          if (c2 >= 56320 && c2 <= 57343) {
            var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320);
            bytes.push(240 | (cp >>> 18), 128 | ((cp >>> 12) & 63), 128 | ((cp >>> 6) & 63), 128 | (cp & 63));
            i++;
          } else { bytes.push(239, 191, 189); }
        } else if (c >= 56320 && c <= 57343) { bytes.push(239, 191, 189); }
        else { bytes.push(224 | (c >>> 12), 128 | ((c >>> 6) & 63), 128 | (c & 63)); }
      }
      return new Uint8Array(bytes);
    }
    function utf8DecodeV3(u8, strict) {
      if (typeof TextDecoder !== "undefined") {
        return strict ? new TextDecoder("utf-8", { fatal: true }).decode(u8) : new TextDecoder("utf-8").decode(u8);
      }
      var out = "";
      var len = u8 ? u8.length : 0;
      var i = 0;
      while (i < len) {
        var b0 = u8[i] & 255;
        if (b0 < 128) { out += String.fromCharCode(b0); i++; }
        else if (b0 >= 194 && b0 <= 223) {
          if (i + 1 >= len || (u8[i + 1] & 192) !== 128) {
            if (strict) throw new TypeError("Invalid 2-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 31) << 6) | (u8[i + 1] & 63)); i += 2; }
        } else if (b0 >= 224 && b0 <= 239) {
          var b1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var b2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          if (i + 2 >= len || (b1 & 192) !== 128 || (b2 & 192) !== 128 || (b0 === 224 && b1 < 160) || (b0 === 237 && b1 >= 160)) {
            if (strict) throw new TypeError("Invalid 3-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else { out += String.fromCharCode(((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63)); i += 3; }
        } else if (b0 >= 240 && b0 <= 244) {
          var q1 = i + 1 < len ? (u8[i + 1] & 255) : 0;
          var q2 = i + 2 < len ? (u8[i + 2] & 255) : 0;
          var q3 = i + 3 < len ? (u8[i + 3] & 255) : 0;
          if (i + 3 >= len || (q1 & 192) !== 128 || (q2 & 192) !== 128 || (q3 & 192) !== 128 || (b0 === 240 && q1 < 144) || (b0 === 244 && q1 >= 144)) {
            if (strict) throw new TypeError("Invalid 4-byte UTF-8 sequence.");
            out += "\uFFFD"; i++;
          } else {
            var cp4 = (((b0 & 7) << 18) | ((q1 & 63) << 12) | ((q2 & 63) << 6) | (q3 & 63)) - 65536;
            out += String.fromCharCode(55296 + (cp4 >>> 10), 56320 + (cp4 & 1023)); i += 4;
          }
        } else {
          if (strict) throw new TypeError("Invalid UTF-8 lead byte.");
          out += "\uFFFD"; i++;
        }
      }
      return out;
    }

    (function registerCartridgeScope_0() {
      var _compiledOpsRef = null;
      var _registeredBrick = DQF.defineBrick({
        id: "dqf.pressure_timelapse",
        kind: "stepper",
        requires: ["z2.p0_quadrature", "dqf.s20_damper"],
        optional: ["wire.radix5_48", "dqf.env_persona"],
        legacyAlias: "pressureTimelapse",
        pins: { in: "pressure_zone_frame", out: "pressure_zone_frame" },
        doc: {
          summary: "Irregular-cadence [S20]+u^8 time-lapse zone pressure transducer, [S73] zero-div 4-band classifier, and L01 1716-bps flavor-pilot + reachTier habit inverter with compact 0-snapshot delta receipts.",
          in: "PRESSURE_ZONE_FRAME { frameTag: 'PRESSURE_ZONE_FRAME', tickCount, lastDayIdx, cadenceDays, dcA, dcB, band, loadUnits, capUnits, nextDayDelta, nextCadenceDays, nextBlocked, nextDepleted, nextCapUnits }",
          out: "{ state: PRESSURE_ZONE_FRAME, receipt: PRESSURE_ZONE_RECEIPT } with 0-LSB stepRev(stepFwd(s)) === s across irregular dayIdx gaps",
          rosettaRef: ["KERNEL", "L01", "L04", "L12_EXT_4BAND", "S20", "S38", "S51", "S72", "S73"],
          guards: ["BigInt == 0, ContinuousMath == 0, FloatLiteral == 0, Closures == 0, RAW_BLOCK == 0.", "Normalize irregular dayIdx intervals via bounded passive amp==0 coasting ticks (max 12) packed into a single base-8 33-bit coastPacked delta integer with zero full-state snapshot fields (CLASS-21 / CLASS-39).", "Keep habit prescriptions strictly environmental and culinary (preserve 1716 bps flavorMask pilot while swapping reachTier 0 and reachTier 2 setup friction; 0 medical/clinical claims)."]
        },
        datum: function () { return {"frameTag": "PRESSURE_ZONE_FRAME", "tickCount": 0, "lastDayIdx": 0, "cadenceDays": 7, "dcA": 0, "dcB": 0, "band": 0, "loadUnits": 0, "capUnits": 16, "nextDayDelta": 7, "nextCadenceDays": 7, "nextBlocked": 2, "nextDepleted": 1, "nextCapUnits": 16}; },
        create: function (ports) {
          var z2Port = ports["z2.p0_quadrature"];
          var s20Port = ports["dqf.s20_damper"];
          var _optRef_r5Port = null;
          function _getOpt_r5Port() {
            if (_optRef_r5Port !== null) return _optRef_r5Port;
            _optRef_r5Port = ports.optional("wire.radix5_48");
            return _optRef_r5Port;
          }
          var r5Port = {
            get: _getOpt_r5Port,
            get ops() { var p = _getOpt_r5Port(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_r5Port(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_r5Port(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_r5Port(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_r5Port(); return p ? p.stepRev : null; }
          };
          var _optRef_exPort = null;
          function _getOpt_exPort() {
            if (_optRef_exPort !== null) return _optRef_exPort;
            _optRef_exPort = ports.optional("dqf.env_persona");
            return _optRef_exPort;
          }
          var exPort = {
            get: _getOpt_exPort,
            get ops() { var p = _getOpt_exPort(); return p ? p.ops : null; },
            get encode() { var p = _getOpt_exPort(); return p ? p.encode : null; },
            get decode() { var p = _getOpt_exPort(); return p ? p.decode : null; },
            get stepFwd() { var p = _getOpt_exPort(); return p ? p.stepFwd : null; },
            get stepRev() { var p = _getOpt_exPort(); return p ? p.stepRev : null; }
          };
          var ROSETTA_L01_UNITY_BPS4 = [5858, 2426, 1005, 711];
          var ROSETTA_S51_MIN_WQ24 = 65536;
          var ROSETTA_S51_Q24 = 16777216;
          function rosettaFloorDivQ24(n) {
            var r = ((n % 16777216) + 16777216) % 16777216;
            return cleanZero((n - r) / 16777216);
          }
          function rosettaStepShellQ24FwdInto(wQ24, x, y, out2) {
            var nx = cleanZero(x - rosettaFloorDivQ24(wQ24 * y));
            var ny = cleanZero(y + rosettaFloorDivQ24(wQ24 * nx));
            out2[0] = nx; out2[1] = ny;
            return out2;
          }
          function rosettaStepShellQ24RevInto(wQ24, nx, ny, out2) {
            var py = cleanZero(ny - rosettaFloorDivQ24(wQ24 * nx));
            var px = cleanZero(nx + rosettaFloorDivQ24(wQ24 * py));
            out2[0] = px; out2[1] = py;
            return out2;
          }
          /* Rosetta clause bound: S72.ConjugateGaugeFold_577 */
          /* Rosetta clause bound: S73.QuadraticL12_Direct15 */
          var MAX_COAST_TICKS = 12;
          var MAX_CAP_UNITS = 4096;
          var PILOT_BPS = 1716;
          var BUFFER_BPS = 2426;
          var BULK_BPS = 5858;
          var FLAVOR_PILOT_LABELS_6 = ["crisp-seared-edge", "chili-jalapeno-heat", "bright-pickled-acid", "sweet-heat-glaze", "savory-herb-umami", "toasted-crunch"];
          var BULK_CARRIER_SWAPS_6 = ["sheet-pan-roasted-protein-and-root-base", "charred-pepper-and-lean-skillet-bowl", "citrus-slaw-and-grilled-protein-fold", "spiced-honey-mustard-glazed-bake", "garlic-herb-broth-and-legume-skillet", "toasted-seed-and-crisp-veg-bed"];
          var SCHEMA_PRESSURE_FRAME = {"tickCount": {"kind": "int", "min": 0, "max": 1048576, "required": true}, "lastDayIdx": {"kind": "int", "min": 0, "max": 365000, "required": true}, "cadenceDays": {"kind": "int", "min": 1, "max": 365, "required": true}, "dcA": {"kind": "int", "min": -310, "max": 310, "required": true}, "dcB": {"kind": "int", "min": -204, "max": 204, "required": true}, "band": {"kind": "int", "min": 0, "max": 3, "required": true}, "loadUnits": {"kind": "int", "min": 0, "max": 4096, "required": true}, "capUnits": {"kind": "int", "min": 1, "max": 4096, "required": true}, "nextDayDelta": {"kind": "int", "min": 0, "max": 3650, "required": true}, "nextCadenceDays": {"kind": "int", "min": 1, "max": 365, "required": true}, "nextBlocked": {"kind": "int", "min": 0, "max": 512, "required": true}, "nextDepleted": {"kind": "int", "min": 0, "max": 512, "required": true}, "nextCapUnits": {"kind": "int", "min": 1, "max": 4096, "required": true}};
          var SCHEMA_PRESSURE_RECEIPT = {"dDay": {"kind": "int", "min": 0, "max": 3650, "required": true}, "dCadence": {"kind": "int", "min": -364, "max": 364, "required": true}, "dBand": {"kind": "int", "min": -3, "max": 3, "required": true}, "dLoad": {"kind": "int", "min": -4096, "max": 4096, "required": true}, "dCap": {"kind": "int", "min": -4095, "max": 4095, "required": true}, "usedAmp": {"kind": "int", "min": -20, "max": 20, "required": true}, "qAct": {"kind": "int", "min": -5, "max": 5, "required": true}, "coastCount": {"kind": "int", "min": 0, "max": 11, "required": true}, "coastPacked": {"kind": "int", "min": 0, "max": 8589934592, "required": true}};
          function floorDiv408Pt(num) {
            /* @dqf:L109 [= MESH] */
            var rem = (((num % 408) + 408) % 408);
            return cleanZero(cleanZero(Math.trunc(((num - rem)) / 408)));
          }
          function stepS20Fold1Fwd(aIn, bIn, ampIn) {
            /* @dqf:L116 [= MESH] */
            var na = cleanZero((((4 * bIn) - (2 * aIn)) + (3 * ampIn)));
            var nb = cleanZero((((2 * aIn) - (2 * bIn)) - (2 * ampIn)));
            var q = cleanZero((-floorDiv408Pt((nb + 204))));
            return { "a": cleanZero((na - (577 * q))), "b": cleanZero((nb + (408 * q))), "amp": ampIn, "q": q };
          }
          function stepS20Fold1Rev(faIn, fbIn, ampIn, qIn) {
            /* @dqf:L130 [= MESH] */
            var na = cleanZero((faIn + (577 * qIn)));
            var nb = cleanZero((fbIn - (408 * qIn)));
            return [floorShr1(((na + (2 * nb)) + ampIn)), floorShr1(((na + nb) - ampIn))];
          }
          function classifyBandS73(loadIn, capIn) {
            /* @dqf:L139 [= MESH] */
            var L = assertSafeNonNegZeroInt(loadIn, "PT.load");
            var K = assertSafeNonNegZeroInt(capIn, "PT.cap");
            if (((((L < 0) || (L > MAX_CAP_UNITS)) || (K < 1)) || (K > MAX_CAP_UNITS))) {
              throw new RangeError("dqf.pressure_timelapse.classifyBandS73: load in [0..4096], cap in [1..4096].");
            }
            if ((L <= 0)) {
              return 0;
            }
            if (((L >= K) || ((((L * L) + ((2 * L) * K)) - (K * K)) >= 0))) {
              return 3;
            }
            if (((((L * L) - ((12 * L) * K)) + ((4 * K) * K)) <= 0)) {
              return 2;
            }
            if (((((L * L) + ((8 * L) * K)) - ((2 * K) * K)) >= 0)) {
              return 1;
            }
            return 0;
          }
          function datumZoneState(optCadenceDays) {
            /* @dqf:L162 [= MESH] */
            var cad = ((optCadenceDays === undefined) ? 7 : assertSafeNonNegZeroInt(optCadenceDays, "PT.cadence"));
            if (((cad < 1) || (cad > 365))) {
              throw new RangeError("dqf.pressure_timelapse.datumZoneState: cadenceDays must be in [1..365].");
            }
            return { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": 0, "lastDayIdx": 0, "cadenceDays": cad, "dcA": 0, "dcB": 0, "band": 0, "loadUnits": 0, "capUnits": 16, "nextDayDelta": cad, "nextCadenceDays": cad, "nextBlocked": 0, "nextDepleted": 0, "nextCapUnits": 16 };
          }
          function stepZoneFwd(frameIn) {
            /* @dqf:L187 [? DAMPER] */
            assertOrbitalPort("dqf.pressure_timelapse", frameIn, "PRESSURE_ZONE_FRAME", SCHEMA_PRESSURE_FRAME);
            var f = frameIn;
            var cad = f.nextCadenceDays;
            var curDay = cleanZero((f.lastDayIdx + f.nextDayDelta));
            if ((curDay > 365000)) {
              throw new RangeError("dqf.pressure_timelapse.stepFwd: lastDayIdx ceiling 365000 exceeded.");
            }
            var loadNow = Math.min(MAX_CAP_UNITS, (f.nextBlocked + (f.nextDepleted * 2)));
            var cap = f.nextCapUnits;
            var elapsedTicks = ((f.tickCount === 0) ? 1 : clampIntV3(truncDivV3((f.nextDayDelta + floorShr1(cad)), cad), 1, MAX_COAST_TICKS));
            var coastCount = (elapsedTicks - 1);
            var curA = f.dcA;
            var curB = f.dcB;
            var coastPacked = 0;
            for (var c = 0; c < coastCount; c++) {
              var cRes = stepS20Fold1Fwd(curA, curB, 0);
              curA = cRes.a;
              curB = cRes.b;
              coastPacked = ((coastPacked * 8) + (cRes.q + 3));
            }
            var deltaLoad = (loadNow - f.loadUnits);
            var rawAmp = (truncDivV3(((loadNow * 16) + (deltaLoad * 8)), cap) - 4);
            var usedAmp = clampIntV3(rawAmp, (-20), 20);
            var actRes = stepS20Fold1Fwd(curA, curB, usedAmp);
            var bandNow = classifyBandS73(loadNow, cap);
            return { "state": { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": cleanZero((f.tickCount + 1)), "lastDayIdx": curDay, "cadenceDays": cad, "dcA": actRes.a, "dcB": actRes.b, "band": bandNow, "loadUnits": loadNow, "capUnits": cap, "nextDayDelta": f.nextDayDelta, "nextCadenceDays": f.nextCadenceDays, "nextBlocked": f.nextBlocked, "nextDepleted": f.nextDepleted, "nextCapUnits": f.nextCapUnits }, "receipt": { "frameTag": "PRESSURE_ZONE_RECEIPT", "dDay": f.nextDayDelta, "dCadence": cleanZero((cad - f.cadenceDays)), "dBand": cleanZero((bandNow - f.band)), "dLoad": cleanZero(deltaLoad), "dCap": cleanZero((cap - f.capUnits)), "usedAmp": usedAmp, "qAct": actRes.q, "coastCount": coastCount, "coastPacked": coastPacked } };
          }
          function stepZoneRev(bundleIn) {
            /* @dqf:L249 [% LEVER] */
            if (((((!bundleIn) || ((typeof (bundleIn)) !== "object")) || (!bundleIn.state)) || (!bundleIn.receipt))) {
              throw new TypeError("dqf.pressure_timelapse.stepRev expects { state, receipt }.");
            }
            assertOrbitalPort("dqf.pressure_timelapse", bundleIn.state, "PRESSURE_ZONE_FRAME", SCHEMA_PRESSURE_FRAME);
            assertOrbitalPort("dqf.pressure_timelapse", bundleIn.receipt, "PRESSURE_ZONE_RECEIPT", SCHEMA_PRESSURE_RECEIPT);
            var st = bundleIn.state;
            var rc = bundleIn.receipt;
            if ((st.tickCount < 1)) {
              throw new RangeError("dqf.pressure_timelapse.stepRev: tickCount is already at datum 0.");
            }
            var curDc = stepS20Fold1Rev(st.dcA, st.dcB, rc.usedAmp, rc.qAct);
            var remPack = rc.coastPacked;
            for (var i = 0; i < rc.coastCount; i++) {
              var qCoast = ((remPack % 8) - 3);
              remPack = cleanZero(Math.trunc((remPack) / 8));
              curDc = stepS20Fold1Rev(curDc[0], curDc[1], 0, qCoast);
            }
            var prevDay = cleanZero((st.lastDayIdx - rc.dDay));
            var prevCad = cleanZero((st.cadenceDays - rc.dCadence));
            var prevBand = cleanZero((st.band - rc.dBand));
            var prevLoad = cleanZero((st.loadUnits - rc.dLoad));
            var prevCap = cleanZero((st.capUnits - rc.dCap));
            if ((((((((prevDay < 0) || (prevCad < 1)) || (prevCad > 365)) || (prevBand < 0)) || (prevBand > 3)) || (prevLoad < 0)) || (prevCap < 1))) {
              throw new RangeError("dqf.pressure_timelapse.stepRev: delta receipt out of domain bounds.");
            }
            return { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": cleanZero((st.tickCount - 1)), "lastDayIdx": prevDay, "cadenceDays": prevCad, "dcA": curDc[0], "dcB": curDc[1], "band": prevBand, "loadUnits": prevLoad, "capUnits": prevCap, "nextDayDelta": rc.dDay, "nextCadenceDays": st.nextCadenceDays, "nextBlocked": st.nextBlocked, "nextDepleted": st.nextDepleted, "nextCapUnits": st.nextCapUnits };
          }
          function stepZoneObservation(prevStateIn, obsIn) {
            /* @dqf:L295 [= MESH] */
            if ((((!obsIn) || ((typeof (obsIn)) !== "object")) || Array.isArray(obsIn))) {
              throw new TypeError("dqf.pressure_timelapse.stepZoneObservation: expected observation object.");
            }
            var cad = ((obsIn.cadenceDays !== undefined) ? assertSafeNonNegZeroInt(obsIn.cadenceDays, "PT.obs.cadenceDays") : 7);
            var base = ((prevStateIn && (prevStateIn.frameTag === "PRESSURE_ZONE_FRAME")) ? prevStateIn : datumZoneState(cad));
            var curDay = ((obsIn.dayIdx !== undefined) ? assertSafeNonNegZeroInt(obsIn.dayIdx, "PT.obs.dayIdx") : (base.lastDayIdx + cad));
            if (((curDay < base.lastDayIdx) || ((curDay - base.lastDayIdx) > 3650))) {
              throw new RangeError("dqf.pressure_timelapse.stepZoneObservation: dayIdx gap must be in [0..3650].");
            }
            var blk = ((obsIn.blockedCount !== undefined) ? assertSafeNonNegZeroInt(obsIn.blockedCount, "PT.obs.blocked") : 0);
            var dep = ((obsIn.depletedSpares !== undefined) ? assertSafeNonNegZeroInt(obsIn.depletedSpares, "PT.obs.depleted") : 0);
            var cap = ((obsIn.capacityCount !== undefined) ? assertSafeNonNegZeroInt(obsIn.capacityCount, "PT.obs.capacity") : 16);
            return stepZoneFwd({ "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": base.tickCount, "lastDayIdx": base.lastDayIdx, "cadenceDays": base.cadenceDays, "dcA": base.dcA, "dcB": base.dcB, "band": base.band, "loadUnits": base.loadUnits, "capUnits": base.capUnits, "nextDayDelta": cleanZero((curDay - base.lastDayIdx)), "nextCadenceDays": cad, "nextBlocked": blk, "nextDepleted": dep, "nextCapUnits": cap });
          }
          function invertFlavorAndReach(specIn) {
            /* @dqf:L328 [? DAMPER] */
            var s = (specIn || {});
            var rawMask = ((s.flavorMask === undefined) ? 11 : assertSafeNonNegZeroInt(s.flavorMask, "PT.flavorMask"));
            if (((rawMask < 0) || (rawMask > 63))) {
              throw new RangeError("dqf.pressure_timelapse.invertFlavorAndReach: flavorMask must be in [0..63].");
            }
            var fMask = (rawMask & 63);
            var tier0Friction = (Array.isArray(s.tier0Triggers) ? s.tier0Triggers : []);
            var tier2Assets = (Array.isArray(s.tier2WholeStock) ? s.tier2WholeStock : []);
            var keptPilots = [];
            var carrierSwaps = [];
            for (var b = 0; b < 6; b++) {
              if (((fMask & (((1) | 0) << (b))) !== 0)) {
                keptPilots.push(FLAVOR_PILOT_LABELS_6[b]);
                if ((carrierSwaps.length < 2)) {
                  carrierSwaps.push(BULK_CARRIER_SWAPS_6[b]);
                }
              }
            }
            if ((keptPilots.length === 0)) {
              keptPilots.push(FLAVOR_PILOT_LABELS_6[0]);
              carrierSwaps.push(BULK_CARRIER_SWAPS_6[0]);
            }
            var demoteList = tier0Friction.slice(0, 3);
            var promoteList = tier2Assets.slice(0, 3);
            var wire48 = "";
            var r5Enc = r5Port.encode;
            if (((typeof (r5Enc)) === "function")) {
              wire48 = r5Enc([(PILOT_BPS + fMask), ((BUFFER_BPS + (demoteList.length * 16)) + promoteList.length)]);
            }
            return { "clash180Before": 1, "clash180After": 0, "unityBudgetBps": [BULK_BPS, BUFFER_BPS, 1005, 711], "preservedPilotBps": PILOT_BPS, "keptFlavorPilots": keptPilots, "recommendedBulkCarriers": carrierSwaps, "demoteToReachTier2": demoteList, "promoteToReachTier0": promoteList, "setupCostShift": [711, 5858], "wire48": wire48 };
          }
          function verifyCompiledBrick() {
            if (!((classifyBandS73(20, 100) === 0))) return false;
            if (!((classifyBandS73(30, 100) === 1))) return false;
            if (!((classifyBandS73(38, 100) === 2))) return false;
            if (!((classifyBandS73(42, 100) === 3))) return false;
            var st0 = datumZoneState(7);
            var cur = st0;
            var log = [];
            var prevCmds = [];
            var days = [7, 42, 56, 119, 126];
            var blocks = [2, 7, 5, 1, 0];
            var spares = [0, 3, 1, 0, 0];
            for (var i = 0; i < days.length; i++) {
              prevCmds.push([cur.nextDayDelta, cur.nextBlocked, cur.nextDepleted]);
              var stepOut = stepZoneObservation(cur, { "dayIdx": days[i], "cadenceDays": 7, "blockedCount": blocks[i], "depletedSpares": spares[i], "capacityCount": 16 });
              cur = stepOut.state;
              log.push(stepOut.receipt);
              if (!(((Math.abs(cur.dcA) <= 310) && (Math.abs(cur.dcB) <= 204)))) return false;
            }
            if (!((log[1].coastCount === 4))) return false;
            for (var r = (log.length - 1); r >= 0; r--) {
              cur = stepZoneRev({ "state": cur, "receipt": log[r] });
              cur = { "frameTag": "PRESSURE_ZONE_FRAME", "tickCount": cur.tickCount, "lastDayIdx": cur.lastDayIdx, "cadenceDays": cur.cadenceDays, "dcA": cur.dcA, "dcB": cur.dcB, "band": cur.band, "loadUnits": cur.loadUnits, "capUnits": cur.capUnits, "nextDayDelta": prevCmds[r][0], "nextCadenceDays": cur.nextCadenceDays, "nextBlocked": prevCmds[r][1], "nextDepleted": prevCmds[r][2], "nextCapUnits": cur.nextCapUnits };
            }
            if (!(DQF.deepEq(cur, st0))) return false;
            var hab = invertFlavorAndReach({ "flavorMask": 11, "tier0Triggers": ["counter-pastry-box", "front-shelf-soda"], "tier2WholeStock": ["cast-iron-skillet", "pickled-jalapeno-jar", "prepped-protein-bin"] });
            if (!((((hab.clash180Before === 1) && (hab.clash180After === 0)) && (hab.preservedPilotBps === 1716)))) return false;
            if (!(((hab.keptFlavorPilots.length === 3) && (hab.promoteToReachTier0.length === 3)))) return false;
            return true;
            return true;
          }
          var _opsObj = {
            PILOT_BPS: PILOT_BPS,
            BUFFER_BPS: BUFFER_BPS,
            BULK_BPS: BULK_BPS,
            FLAVOR_PILOT_LABELS_6: FLAVOR_PILOT_LABELS_6,
            BULK_CARRIER_SWAPS_6: BULK_CARRIER_SWAPS_6,
            classifyBandS73: classifyBandS73,
            datumZoneState: datumZoneState,
            stepZoneFwd: stepZoneFwd,
            stepZoneRev: stepZoneRev,
            stepZoneObservation: stepZoneObservation,
            invertFlavorAndReach: invertFlavorAndReach
          };
          _compiledOpsRef = _opsObj;
          var _built = {
            stepFwd: stepZoneFwd,
            stepRev: stepZoneRev,
            verify: verifyCompiledBrick,
            ops: _opsObj
          };
          return _built;
        }
      }, install_pressure_timelapse);
    })();

    return DQF;
  }

  install_pressure_timelapse._dqfInstallId = "install_pressure_timelapse";
  if (root && root.DQF && typeof root.DQF.use === "function") {
    root.DQF.use(install_pressure_timelapse);
  }
  if (root && root.DQF) {
    root.DQF.install_pressure_timelapse = install_pressure_timelapse;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { install_pressure_timelapse: install_pressure_timelapse };
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof self !== "undefined" ? self : window));
