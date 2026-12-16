// Deterministic screenshot staging.
// A ?shot=N address walks the real game rules — starting levels, clicking
// true difference centres, spending a hint, raising the magnifier — so each
// capture is an honest frame of play, frozen at a chosen moment.

export const SHOT_PLANS = {
  1: { level: 0, picks: ['moon', 'lantern', 'telescope'], elapsed: 83 },
  2: { level: 1, picks: ['owl', 'gearhub'], elapsed: 112, hint: true },
  3: {
    level: 2,
    picks: ['balloon', 'constellation', 'globe', 'teapot', 'flower'],
    elapsed: 154,
    zoom: { panel: 0, x: 320, y: 158 },
  },
  4: { level: 0, picks: [], elapsed: 0, levelSelect: true },
};

export function shotNameFromQuery(search) {
  const params = new URLSearchParams(search);
  const raw = params.get('shot');
  if (!raw) return null;
  const name = Number(raw);
  return Object.prototype.hasOwnProperty.call(SHOT_PLANS, name) ? name : null;
}

export function applyShot(api, name) {
  const plan = SHOT_PLANS[name];
  if (!plan) return false;
  api.freezeClock();
  api.startLevel(plan.level);
  for (const id of plan.picks) api.pickDifference(id);
  api.setElapsed(plan.elapsed);
  if (plan.hint) api.spendHint();
  if (plan.zoom) api.raiseMagnifier(plan.zoom.panel, plan.zoom.x, plan.zoom.y);
  if (plan.levelSelect) {
    api.seedProgress([
      { stars: 3, best: 4380 },
      { stars: 2, best: 4015 },
      { stars: 0, best: 0 },
    ]);
    api.showLevelSelect();
  }
  api.refresh();
  return true;
}
