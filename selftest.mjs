// Deterministic selftest for The Clockwork Observatory.
// Drives the pure hunt rules in Node: every level must promise exactly
// seven in-bounds differences, clicks must find / miss / repeat correctly,
// hints must point at something unfound, and a clean sweep must win.

import { LEVELS, PANEL_H, PANEL_W } from './game/src/levels-data.mjs';
import {
  createHunt, formatClock, pickAt, remainingCount, starsFor, useHint,
} from './game/src/hunt-state.mjs';
import { SHOT_PLANS } from './game/src/shot-director.mjs';

let checks = 0;
function expect(condition, label) {
  checks += 1;
  if (!condition) throw new Error(`selftest failed: ${label}`);
}

expect(LEVELS.length === 3, 'three levels');
for (const level of LEVELS) {
  expect(level.differences.length === 7, `${level.id} has seven differences`);
  const ids = new Set(level.differences.map((d) => d.id));
  expect(ids.size === 7, `${level.id} difference ids are unique`);
  for (const diff of level.differences) {
    expect(diff.x - diff.r >= 0 && diff.x + diff.r <= PANEL_W, `${level.id}/${diff.id} inside panel width`);
    expect(diff.y - diff.r >= 0 && diff.y + diff.r <= PANEL_H, `${level.id}/${diff.id} inside panel height`);
    expect(diff.found.length > 8, `${level.id}/${diff.id} speaks when found`);
  }
  for (let i = 0; i < level.differences.length; i += 1) {
    for (let j = i + 1; j < level.differences.length; j += 1) {
      const a = level.differences[i];
      const b = level.differences[j];
      expect(Math.hypot(a.x - b.x, a.y - b.y) > 52, `${level.id} ${a.id}/${b.id} markers stay apart`);
    }
  }
}

// Click logic: find, repeat, miss with penalty, hint, then win.
const level = LEVELS[0];
const hunt = createHunt(level);
const first = level.differences[0];
expect(pickAt(level, hunt, first.x, first.y).kind === 'found', 'centre click finds');
expect(hunt.streak === 1 && hunt.score > 0, 'find builds streak and score');
expect(pickAt(level, hunt, first.x, first.y).kind === 'already', 'repeat click is harmless');
const beforeMiss = hunt.elapsed;
expect(pickAt(level, hunt, 280, 60).kind === 'missed', 'empty sky misses');
expect(hunt.elapsed === beforeMiss + 5, 'miss adds five seconds');
expect(hunt.streak === 0 && hunt.mistakes === 1, 'miss breaks the streak');
const hinted = useHint(level, hunt);
expect(hinted && !hunt.foundIds.includes(hinted.id), 'hint points at an unfound difference');
expect(hunt.hintsLeft === level.hints - 1, 'hint spends one charge');
let last = null;
for (const diff of level.differences.slice(1)) {
  last = pickAt(level, hunt, diff.x, diff.y);
}
expect(last.kind === 'won' && hunt.finished, 'finding all seven wins');
expect(remainingCount(level, hunt) === 0, 'nothing remains after the win');
expect(starsFor(level, hunt) >= 1, 'a finished hunt earns stars');
expect(formatClock(83) === '1:23', 'clock formats minutes and seconds');

// Every staged screenshot must reference real levels and differences.
for (const [name, plan] of Object.entries(SHOT_PLANS)) {
  const shotLevel = LEVELS[plan.level];
  expect(Boolean(shotLevel), `shot ${name} level exists`);
  for (const id of plan.picks) {
    expect(shotLevel.differences.some((d) => d.id === id), `shot ${name} pick ${id} exists`);
  }
}

console.log(`selftest ok: ${checks} checks, 3 levels x 7 differences, win path verified`);
