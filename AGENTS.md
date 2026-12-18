---
trigger: always_on
description: "Require agents to work on dedicated feature branches and protect main/master."
---

# Git Branching & Sync Rules

1. **Protect default branches:** Before editing files or committing, check the active branch (`git branch --show-current`). Do not commit or push directly to `main`, `master`, or `production`.
2. **Create a scoped feature branch:** If currently on a default branch, pull the latest upstream changes (`git pull --ff-only`) and switch to a new descriptive branch (`git switch -c <type>/<short-description>` using prefixes like `feat/`, `fix/`, `refactor/`, or `chore/`).
3. **Make atomic checkpoint commits:** Stage only files related to the current task and write concise, present-tense commit messages so individual steps remain easy to review or revert.
4. **Avoid destructive Git commands:** Before pushing, check `git status` and review diffs. Do not run `git push --force` or `git reset --hard` without explicit confirmation, and push to the feature branch for a Pull Request rather than merging directly into `main`.
5. **Cross-device & cross-repo handoff:** At session start, read `HANDOFF.md` (if present) for recent mobile/PC changes, cross-repo state (`dqf-private`, `dqf`, `dqf-research` / local `research_private/`), and open PRs; update `HANDOFF.md` before pushing a cross-device handoff checkpoint.
