# Rubik's Cube solver — entry draft (NOT submitted yet)

Bounty: Build the best Rubik's Cube solver, 6 December 2026
https://make.fun/bounty/rubiks-cube-solver-01-run-20261206
Deadline: 2026-12-08 00:00 UTC = 08:00 WITA (Mon 8 Dec 2026)
Prize: $150 total, 50 places ($30 / $18 / $12 ... $1); a reward needs a score
strictly above the house baseline (two-phase 1.0.0) on the scored set.

## Status on 2026-12-07 08:35 WITA
- make.fun account @wander-breeze connected; GitHub 010dev linked to it.
- BLOCKER: the public repo `010dev/makefun-rubiks-cube-solver` was NOT created
  yet — github.com/010dev/makefun-rubiks-cube-solver returns 404, and the
  browser task that was creating it has no open window. The GitHub login hit
  2FA: a recovery code was rejected, then a fresh one-time code was emailed.
  The code asked for at 00:09 UTC was never sent back in chat.
- Kit already downloaded at `../rubiks-cube-solver-01-run-20261206-kit/`.

## What is ready here
- `main.ts`, `cube.mjs`, `twophase.mjs`, `LICENSE`, `NOTICE` — a complete entry.
- Practice-set scores (kit scorer, 10 cubes), measured 2026-12-07:
  - house baseline: 585,405 (lengths 20–22, ~2.0 s)
  - this draft (5M nodes/round, ≤3 rounds): 636,474 (~5.9 s local)
  - 10M-node variant: 649,939 (~10.6 s local) — see main.ts header.
- Determinism verified: two runs on the practice set wrote byte-identical output.
- The entry can only score >= the house baseline per cube, because it keeps the
  baseline solution whenever no shorter one is found within the node budget.

## Next steps once the repo exists
1. Create the public, empty repo `010dev/makefun-rubiks-cube-solver`
   (must be created after 2026-12-06), push these files to it.
2. Submit via the kit CLI (`node cli/makefun.mjs ...`) as @wander-breeze,
   then check the entry status and fix any failed checks before the deadline.
3. Do NOT submit the kit folder itself — only the 5 files in this draft.
