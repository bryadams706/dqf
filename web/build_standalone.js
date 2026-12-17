#!/usr/bin/env node
"use strict";
/* ============================================================================
 * web/build_standalone.js — Delegates directly to tools/build_standalone.py
 * so all standalone deliverables (rosetta_solver.html, dqf_core.js, and
 * DQF_v12.30_Standalone_Suite.html) compile reproducibly from modular `src/`.
 * ============================================================================ */
const { execFileSync } = require("child_process");
const path = require("path");

const pyScript = path.resolve(__dirname, "..", "tools", "build_standalone.py");
execFileSync("python", [pyScript], { stdio: "inherit" });
