// Rubik's Cube solver entry for make.fun bounty rubiks-cube-solver-01-run-20261206.
// Strategy: start from the kit's own two-phase solver (cubejs 1.3.2 port, MIT — see
// NOTICE), which the house baseline runs once with first:true, maxLength 22. This
// entry first takes that same first solution, then keeps searching for a strictly
// shorter one (maxLength = current length - 1) with a fixed node budget, up to 3
// rounds. If no shorter solution is found within a round's budget, the previous
// (baseline-or-better) solution is kept, so per cube the answer is never worse
// than the house baseline. The search counts nodes, never the wall clock, so two
// executions write identical bytes (the grader requires this).
// Tested 2026-12-07 on the kit practice set (Node v24.22.1, local machine):
//   house baseline (first solution, <=22): score 585,405, ~2.0 s
//   this entry (5,000,000 nodes/round, max 3 rounds): score 636,474, ~5.9 s
//   10,000,000 nodes/round variant: score 649,939, ~10.6 s — faster-scoring but
//   closer to the 60 s wall on a slower grader CPU; 5M is the safer default.
// Repo total is ~22 KB, far under the 1 MiB limit. No network, no secrets, no
// files outside /bot, /input, /output.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const NODES_PER_ROUND = 5000000;
const MAX_ROUNDS = 3;
const MAX_LENGTH = 22;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const first = solve(cube, { maxLength: MAX_LENGTH, first: true });
  let moves = first.moves;
  for (let round = 0; round < MAX_ROUNDS && moves; round++) {
    const shorter = solve(cube, { maxLength: moves.length - 1, nodes: NODES_PER_ROUND });
    if (!shorter.moves) break;
    moves = shorter.moves;
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
