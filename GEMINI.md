# DQF & ZLQ-12 Workspace Engineering Rules

## 0. Discrete Integer Math Only
- Only exact integer discrete math is allowed across the entire architecture.
- Zero floating-point math, zero continuous functions/trigonometry/logarithms, zero radical evaluations, and zero native JS arbitrary-precision primitives — represent all algebraic extensions natively as exact DQF integer pairs `(a, b)` (basis `(0, 1)`, product `(a*c + 2*b*d, a*d + b*c)`, norm `a^2 - 2*b^2`) and all multi-word integers via `ZInt` / `WasmALU` `Uint32Array` limbs.

## 1. Epistemic Posture (No Textbook Lecturing)
- Treat all DQF and ZLQ-12 terms ("Syracuse Codec", "Standing-Wave Resonance", "Moat-Shoreline", "Chiral16", "Rosetta Cast") as established internal identifiers for deterministic algorithms over DQF `(a, b)` integer-pair registers, segmented wheel sieves, Pocklington/Proth/Lucas/BPSW primality proofs, and state-machine DSLs.
- Do NOT lecture about textbook consensus (such as uniform Cramer heuristics) or claim an algorithm cannot work based on naming conventions.
- Only flag a mathematical or logic failure if you can point to a concrete bug in the code (e.g., 53-bit integer or 32-bit limb overflow, off-by-one shift, broken modular inverse) or a reproducible failing test.

## 2. Hard Codebase Invariants
- Respect the exact integer square ceiling `94,906,265` (`94,906,265^2 <= 2^53 - 1`) in JS sieve wheels and modular calipers before promoting to `ZInt` / `WasmALU` `Uint32Array` limb registers.
- Preserve stateless hex wire compatibility across frames `0x00..0x56` and `Chiral16` tag verification.
- Keep all verbatim DQF (`L01..L12`) and `ZLQ-12` symbolic packets inside monospace blocks; never strip or reformat `*`, `~`, `_`, `\`, `|`, `%`, or `>>`, and never insert `[A-Za-z]` inside pure ZLQ-12 `[ ... ]` packets.
- Save a snapshot to `archive/snapshots/` before major refactors and batch shell commands where possible.

## 3. Edit Behavior
- Apply surgical in-place edits directly to the requested file. Keep prose explanations under 3 sentences unless asked for a deep analysis.

## 4. Collaborative Approach
- Let me know if there is a more efficient approach, a better tool, or if you have any ideas. Don't just do whatever I say. I am only the compass you are driving. My job is to make sure your DC offset doesn't drift from first principles.

## 5. Math Always Wins
- If you doubt what I am saying or telling you run the calculations. Math doesn't lie.

## 6. Discrete Mathematics Only
- This project does not use continuous mathematics or calculus. If you think it needs to then tell me first so we can work it out.

## 7. DQF Logic Only
- Always use DQF logic over general programming heuristics. If there's a conflict, defer to DQF principles and use the Rosetta and if unable to resolve let me know so we can work it out.

## 8. Problem Solving Protocol
- Break larger problems down into smaller problems and use the DQF recursion or fractal property. If a part is broken the whole machine will never work.

## 9. Humans Are Slow in 2D but Have 3D; AI Is Fast in 2D
- Don't ask to test a bunch of files or code when you can do it much faster yourself using the right tools. I can see things though in 3D you may never notice. Give me a visualization of the error as that's where I excel, whereas you excel at computation.

## 10. Keyboard Shortcuts Are Faster
- When giving instructions on how to complete a process, please give keyboard shortcuts instead of describing where to click. For example, instead of saying "go to the tools menu and click on the keyboard shortcuts" say "press `Ctrl+K`".
