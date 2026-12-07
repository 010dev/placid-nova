# Rubik's Cube solver — entry v3 (DRAFT, NOT submitted)

Bounty: Build the best Rubik's Cube solver, 6 December 2026
https://make.fun/bounty/rubiks-cube-solver-01-run-20261206
Deadline: 2026-12-08 00:00 UTC = 08:00 WITA (Mon 8 Dec 2026)
Prize: $150 total, 50 places; a reward needs a score strictly above the house
baseline (two-phase 1.0.0) on the final set, which is drawn after the deadline.
This is a general solver — it contains no practice-set answers and no lookup of
any kind, so it works on the unseen final cubes exactly as on practice cubes.

## What changed vs v1 (the submitted entry, "Placid Nova", 636,474)

v1 used the kit's cubejs two-phase port. Its best two-phase lengths on practice
are 20-22 moves, and no node budget fixes that: cubejs's phase-1 search simply
cannot find 19-move two-phase solutions for most of these cubes (tested: 50M
nodes per cube still finds nothing under 20 for 7 of 10 cubes).

v2 uses min2phase.js 0.0.4 by Chen Shuang (cs0x7f), dual MIT or GPL-3.0, used
under MIT — a much stronger two-phase implementation (symmetry-reduced phase-1
search, better pruning tables). Per cube it asks for a solution of at most
19 moves with a fixed probe budget of 100,000 probes, with fallbacks to
maxDepth 21 (100k probes) and 22 (1M probes) if the 19-pass finds nothing.
Every candidate is replayed and verified before it is written.

v3 is v2 plus probeMin 1,000: the search keeps probing after the first solution
until at least 1,000 phase-2 probes are tried, which finds a shorter solution on
i004 (19 -> 16 moves). probeMin 10,000/50,000/100,000 give the same score but
take 8,6 / 36 / 71 s, so 1,000 is the sweet spot.

## Practice-set results (kit scorer, 10 cubes), measured 2026-12-07

| entry | score | lengths (i001..i010) | time (local) |
|---|---|---|---|
| house baseline | 585,405 | 20-22 | ~2.0 s |
| v1 (submitted) | 636,474 | 21,20,20,21,19,21,22,19,20,21 | ~5.9 s |
| v2 | 770,159 | 19,16,19,19,19,15,19,18,19,16 | ~10.6 s |
| v3 (this draft) | 787,974 | 19,16,19,16,19,15,19,18,19,16 | 11,3 s grade-local |
| practice ceiling | 838,982 | 18,16,17,16,18,15,18,17,17,16 | — |

*Timed on a contended VM (another heavy search running alongside); the slow
cube is i002 (~10 s to find its 16-move solution). A single maxDepth-20 pass
scores 681,374 in under 1 s. Raising the probe budget past 100k changes
nothing at maxDepth 19 (tested 1M and 10M: identical lengths). Trying
maxDepth 18 fresh costs far too much (i005 took 88 s for one cube, i001 and
i009 did not finish in 90 s), so 19 is the right depth for this solver.

## Risks before submitting v2 as a replacement

- Time: the 60 s wall is for all 10 cubes on the grader's 1 CPU. v2 took
  ~15 s sequential locally (contended) and ~37 s when run 3-at-a-time under
  contention; a final-set cube harder than practice i002 could push it over
  60 s, and a timeout scores 0 on everything. The fallback chain only helps
  if the 19-pass returns; it cannot help if the 19-pass itself is slow.
- The final set is unseen: v2's practice score does not transfer exactly,
  but the method (general two-phase search) does — expect roughly 700-780k
  on a similar final set, still below the ~839k a near-optimal solver scores.
  v2 is very unlikely to reach the paid top 50 on the final set either;
  it is strictly better than v1, not a winning entry.
- Determinism: the search is bounded by probe count, never by the clock,
  and must be verified with two identical runs before any submission.

## Files

- `main.ts` — entrypoint: min2phase at maxDepth 19 / 100k probes, fallbacks,
  replay-verification of every solution.
- `min2phase.cjs` — min2phase.js 0.0.4, verbatim.
- `cube.mjs` — kit cubie model, used only for verification.
- `LICENSE` (MIT), `NOTICE` (attribution), `README.md` (this file).
