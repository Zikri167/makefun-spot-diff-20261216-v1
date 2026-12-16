// Pure hunt rules for The Clockwork Observatory.
// No DOM, no canvas: the app feeds clicks in panel coordinates and this
// module answers found / missed / already, keeps score, streak, hints and
// the clock, and decides stars. The selftest drives it directly in Node.

export function createHunt(level) {
  return {
    levelId: level.id,
    foundIds: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsLeft: level.hints,
    hintsUsed: 0,
    hintId: null,
    elapsed: 0,
    penaltySeconds: 0,
    finished: false,
    lastMessage: 'Study both panels. Click a difference on either one.',
  };
}

export function remainingCount(level, hunt) {
  return level.differences.length - hunt.foundIds.length;
}

export function pickAt(level, hunt, x, y) {
  if (hunt.finished) return { kind: 'finished' };
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of level.differences) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < nearestDist) {
      nearest = diff;
      nearestDist = dist;
    }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (hunt.foundIds.includes(nearest.id)) {
      hunt.lastMessage = 'Already circled — keep hunting.';
      return { kind: 'already', diff: nearest };
    }
    hunt.foundIds.push(nearest.id);
    hunt.streak += 1;
    hunt.bestStreak = Math.max(hunt.bestStreak, hunt.streak);
    const gained = 400 + hunt.streak * 75;
    hunt.score += gained;
    if (hunt.hintId === nearest.id) hunt.hintId = null;
    hunt.lastMessage = nearest.found;
    if (hunt.foundIds.length === level.differences.length) {
      hunt.finished = true;
      const timeBonus = Math.max(0, level.parSeconds - Math.floor(hunt.elapsed)) * 5;
      hunt.score += timeBonus;
      hunt.lastMessage = 'Every difference found. The tower clock approves.';
      return { kind: 'won', diff: nearest, gained, timeBonus };
    }
    return { kind: 'found', diff: nearest, gained };
  }
  hunt.mistakes += 1;
  hunt.streak = 0;
  hunt.penaltySeconds += 5;
  hunt.elapsed += 5;
  hunt.score = Math.max(0, hunt.score - 120);
  hunt.lastMessage = 'Not a difference. The clock adds five seconds.';
  return { kind: 'missed', x, y };
}

export function useHint(level, hunt) {
  if (hunt.finished || hunt.hintsLeft <= 0) return null;
  const unfound = level.differences.filter((d) => !hunt.foundIds.includes(d.id));
  if (unfound.length === 0) return null;
  hunt.hintsLeft -= 1;
  hunt.hintsUsed += 1;
  hunt.score = Math.max(0, hunt.score - 150);
  hunt.hintId = unfound[0].id;
  hunt.lastMessage = 'A soft glow gathers where a difference hides.';
  return unfound[0];
}

export function tickHunt(hunt, seconds, running) {
  if (running && !hunt.finished) hunt.elapsed += seconds;
  return hunt.elapsed;
}

export function starsFor(level, hunt) {
  if (!hunt.finished) return 0;
  let stars = 1;
  if (hunt.mistakes <= 3 && hunt.hintsUsed <= 1) stars += 1;
  if (hunt.elapsed <= level.parSeconds && hunt.mistakes <= 1) stars += 1;
  return stars;
}

export function formatClock(totalSeconds) {
  const whole = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(whole / 60);
  const seconds = whole % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
