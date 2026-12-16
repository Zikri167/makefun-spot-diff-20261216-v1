// Observatory app: wires the hunt rules to the page.
// Paints both panels each frame, rings every find on both pictures, and
// handles mouse, keyboard reticle, magnifier, overlays and the clock.

import { LEVELS, PANEL_H, PANEL_W, differenceById } from './levels-data.mjs';
import { paintRooftop } from './scene-rooftop.mjs';
import { paintClockroom } from './scene-clockroom.mjs';
import { paintTerrace } from './scene-terrace.mjs';
import {
  createHunt, formatClock, pickAt, remainingCount, starsFor, tickHunt, useHint,
} from './hunt-state.mjs';
import { ChimeSynth } from './chime-synth.mjs';
import { applyShot, shotNameFromQuery } from './shot-director.mjs';

const PAINTERS = [paintRooftop, paintClockroom, paintTerrace];
const FROZEN_T = 4200;

const el = (id) => document.getElementById(id);
const canvasLeft = el('panel-left');
const canvasRight = el('panel-right');
const stageLeft = el('stage-left');
const stageRight = el('stage-right');
const synth = new ChimeSynth();

let levelIndex = 0;
let hunt = createHunt(LEVELS[0]);
let paused = false;
let overlayOpen = false;
let frozen = false;
let zoomOn = false;
let lens = { panel: 1, x: 330, y: 150, visible: false };
let reticle = { panel: 0, x: 280, y: 200, visible: false };
let ripples = [];
let progress = loadProgress();
let lastFrame = performance.now();

function loadProgress() {
  const blank = LEVELS.map(() => ({ stars: 0, best: 0 }));
  try {
    const saved = JSON.parse(localStorage.getItem('clockwork-observatory') || 'null');
    if (Array.isArray(saved) && saved.length === LEVELS.length) return saved;
  } catch { /* private mode: play without saving */ }
  return blank;
}

function saveProgress() {
  try {
    localStorage.setItem('clockwork-observatory', JSON.stringify(progress));
  } catch { /* saving is a courtesy, never a requirement */ }
}

function level() {
  return LEVELS[levelIndex];
}

function startLevel(index) {
  levelIndex = index;
  hunt = createHunt(level());
  paused = false;
  ripples = [];
  lens.visible = zoomOn;
  hideOverlay();
  refreshHud();
}

function refreshHud() {
  const found = hunt.foundIds.length;
  const left = remainingCount(level(), hunt);
  el('counter-main').textContent = `${found} of 7 found`;
  el('counter-left').textContent = left === 1 ? '1 left to find' : `${left} left to find`;
  el('found-pips').innerHTML = level().differences
    .map((d) => `<span class="pip${hunt.foundIds.includes(d.id) ? ' on' : ''}"></span>`)
    .join('');
  el('stat-time').textContent = formatClock(hunt.elapsed);
  el('stat-time').classList.toggle('over-par', hunt.elapsed > level().parSeconds);
  el('stat-score').textContent = String(hunt.score);
  const streakEl = el('stat-streak');
  streakEl.textContent = `x${hunt.streak}`;
  streakEl.classList.toggle('hot', hunt.streak >= 3);
  el('level-title').textContent = level().title;
  el('level-place').textContent = level().place;
  el('message').textContent = hunt.lastMessage;
  el('btn-hint').textContent = `Hint · ${hunt.hintsLeft}`;
  el('btn-hint').disabled = hunt.hintsLeft <= 0 || hunt.finished;
  el('btn-zoom').setAttribute('aria-pressed', String(zoomOn));
  el('btn-pause').textContent = paused ? 'Resume' : 'Pause';
  el('btn-sound').textContent = synth.muted ? 'Sound off' : 'Sound on';
  el('btn-sound').setAttribute('aria-pressed', String(!synth.muted));
  placeReticle();
}

function drawMarker(ctx, diff, number) {
  const r = 25;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#f2b04e';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#1b1730';
  ctx.fill();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = '700 13px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), bx, by + 0.5);
  ctx.textBaseline = 'alphabetic';
}

function drawHintGlow(ctx, t) {
  if (!hunt.hintId) return;
  const diff = differenceById(level(), hunt.hintId);
  if (!diff) return;
  const pulse = 42 + Math.sin(t * 0.006) * 6;
  const halo = ctx.createRadialGradient(diff.x, diff.y, 4, diff.x, diff.y, pulse + 18);
  halo.addColorStop(0, 'rgba(255,217,138,0.4)');
  halo.addColorStop(1, 'rgba(255,217,138,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, pulse + 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, pulse, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawRipples(ctx, panel, now) {
  ripples = ripples.filter((r) => now - r.at < 650);
  for (const ripple of ripples) {
    if (ripple.panel !== panel) continue;
    const age = (now - ripple.at) / 650;
    ctx.globalAlpha = 1 - age;
    if (ripple.kind === 'missed') {
      ctx.strokeStyle = '#ff5c7a';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const s = 13 + age * 7;
      ctx.beginPath();
      ctx.moveTo(ripple.x - s, ripple.y - s);
      ctx.lineTo(ripple.x + s, ripple.y + s);
      ctx.moveTo(ripple.x + s, ripple.y - s);
      ctx.lineTo(ripple.x - s, ripple.y + s);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, 12 + age * 34, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd98a';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}

function drawPanel(canvas, altered, panel, t, now) {
  const ctx = canvas.getContext('2d');
  PAINTERS[levelIndex](ctx, altered, t);
  if (!altered) drawHintGlow(ctx, t);
  hunt.foundIds.forEach((id, i) => {
    const diff = differenceById(level(), id);
    if (diff) drawMarker(ctx, diff, i + 1);
  });
  drawRipples(ctx, panel, now);
}

function placeMagnifier() {
  const box = el('magnifier');
  if (!zoomOn || !lens.visible) {
    box.hidden = true;
    return;
  }
  const stage = lens.panel === 0 ? stageLeft : stageRight;
  const source = lens.panel === 0 ? canvasLeft : canvasRight;
  const px = stage.offsetLeft + (lens.x / PANEL_W) * stage.clientWidth;
  const py = stage.offsetTop + (lens.y / PANEL_H) * stage.clientHeight;
  box.hidden = false;
  box.style.left = `${px - 95}px`;
  box.style.top = `${py - 95}px`;
  const crop = 92;
  const sx = Math.min(Math.max(lens.x - crop / 2, 0), PANEL_W - crop);
  const sy = Math.min(Math.max(lens.y - crop / 2, 0), PANEL_H - crop);
  const ctx = el('magnifier-canvas').getContext('2d');
  ctx.drawImage(source, sx, sy, crop, crop, 0, 0, 190, 190);
  ctx.beginPath();
  ctx.arc(95, 95, 26, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,217,138,0.9)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function placeReticle() {
  for (const panel of [0, 1]) {
    const node = el(panel === 0 ? 'reticle-left' : 'reticle-right');
    const stage = panel === 0 ? stageLeft : stageRight;
    node.hidden = !(reticle.visible && reticle.panel === panel);
    if (!node.hidden) {
      node.style.left = `${(reticle.x / PANEL_W) * stage.clientWidth}px`;
      node.style.top = `${(reticle.y / PANEL_H) * stage.clientHeight}px`;
    }
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const running = !paused && !overlayOpen && !frozen;
  tickHunt(hunt, dt, running);
  if (running) el('stat-time').textContent = formatClock(hunt.elapsed);
  const t = frozen ? FROZEN_T : now;
  drawPanel(canvasLeft, false, 0, t, now);
  drawPanel(canvasRight, true, 1, t, now);
  placeMagnifier();
  requestAnimationFrame(frame);
}

function handlePick(panel, x, y) {
  if (paused || overlayOpen || hunt.finished) return;
  synth.wake();
  const result = pickAt(level(), hunt, x, y);
  if (result.kind === 'found' || result.kind === 'won') {
    ripples.push({ panel, x: result.diff.x, y: result.diff.y, at: performance.now(), kind: 'found' });
    if (result.kind === 'won') {
      synth.fanfare();
      recordProgress();
      if (!frozen) setTimeout(showWin, 950);
    } else {
      synth.found(hunt.streak);
    }
  } else if (result.kind === 'missed') {
    ripples.push({ panel, x, y, at: performance.now(), kind: 'missed' });
    synth.missed();
    const stage = panel === 0 ? stageLeft : stageRight;
    stage.classList.remove('shake');
    void stage.offsetWidth;
    stage.classList.add('shake');
  }
  refreshHud();
}

function recordProgress() {
  const entry = progress[levelIndex];
  entry.stars = Math.max(entry.stars, starsFor(level(), hunt));
  entry.best = Math.max(entry.best, hunt.score);
  saveProgress();
}

function panelCoords(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

for (const [panel, canvas] of [[0, canvasLeft], [1, canvasRight]]) {
  canvas.addEventListener('click', (event) => {
    const { x, y } = panelCoords(canvas, event);
    reticle = { panel, x, y, visible: reticle.visible };
    handlePick(panel, x, y);
  });
  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = panelCoords(canvas, event);
    lens = { panel, x, y, visible: true };
  });
  canvas.addEventListener('mouseleave', () => {
    if (!frozen) lens.visible = false;
  });
}

function spendHint() {
  const diff = useHint(level(), hunt);
  if (diff) synth.hint();
  refreshHud();
  return diff;
}

function toggleZoom() {
  zoomOn = !zoomOn;
  lens.visible = zoomOn;
  synth.click();
  refreshHud();
}

function togglePause() {
  if (overlayOpen) return;
  paused = !paused;
  synth.click();
  if (paused) showPause();
  else hideOverlay();
  refreshHud();
}

el('btn-hint').addEventListener('click', spendHint);
el('btn-zoom').addEventListener('click', toggleZoom);
el('btn-pause').addEventListener('click', togglePause);
el('btn-restart').addEventListener('click', () => { synth.click(); startLevel(levelIndex); });
el('btn-levels').addEventListener('click', () => { synth.click(); showLevelSelect(); });
el('btn-sound').addEventListener('click', () => {
  synth.muted = !synth.muted;
  if (!synth.muted) synth.click();
  refreshHud();
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 26 : 13;
  const moves = {
    arrowleft: [-step, 0], a: [-step, 0],
    arrowright: [step, 0], d: [step, 0],
    arrowup: [0, -step], w: [0, -step],
    arrowdown: [0, step], s: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    reticle.visible = true;
    reticle.x = Math.min(PANEL_W - 8, Math.max(8, reticle.x + moves[key][0]));
    reticle.y = Math.min(PANEL_H - 8, Math.max(8, reticle.y + moves[key][1]));
    lens = { panel: reticle.panel, x: reticle.x, y: reticle.y, visible: zoomOn };
    placeReticle();
  } else if (key === 'tab') {
    event.preventDefault();
    reticle.visible = true;
    reticle.panel = reticle.panel === 0 ? 1 : 0;
    placeReticle();
  } else if (key === 'enter' || key === ' ') {
    if (overlayOpen) return;
    event.preventDefault();
    reticle.visible = true;
    handlePick(reticle.panel, reticle.x, reticle.y);
  } else if (key === 'h') spendHint();
  else if (key === 'z') toggleZoom();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'm') el('btn-sound').click();
});

function hideOverlay() {
  overlayOpen = false;
  el('overlay').hidden = true;
}

function openOverlay(title, text) {
  overlayOpen = true;
  el('overlay').hidden = false;
  el('overlay-title').textContent = title;
  el('overlay-text').textContent = text;
  el('overlay-body').innerHTML = '';
  el('overlay-actions').innerHTML = '';
}

function addAction(label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  el('overlay-actions').appendChild(button);
  return button;
}

function starRow(stars) {
  return [1, 2, 3].map((n) => (n <= stars ? '★' : '<span class="dim">★</span>')).join('');
}

function showLevelSelect() {
  const totalStars = progress.reduce((sum, p) => sum + p.stars, 0);
  openOverlay('Choose a Level', `Seven differences hide in each scene · ${totalStars} of 9 stars earned`);
  LEVELS.forEach((lvl, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card';
    const thumb = document.createElement('canvas');
    thumb.width = PANEL_W;
    thumb.height = PANEL_H;
    PAINTERS[index](thumb.getContext('2d'), false, FROZEN_T);
    card.appendChild(thumb);
    const heading = document.createElement('h3');
    heading.textContent = lvl.title;
    card.appendChild(heading);
    const place = document.createElement('p');
    place.textContent = lvl.place;
    card.appendChild(place);
    const stars = document.createElement('p');
    stars.className = 'stars';
    stars.innerHTML = starRow(progress[index].stars);
    card.appendChild(stars);
    const best = document.createElement('p');
    best.textContent = progress[index].best
      ? `Best score ${progress[index].best} · par ${formatClock(lvl.parSeconds)}`
      : `Not finished yet · par ${formatClock(lvl.parSeconds)}`;
    card.appendChild(best);
    card.addEventListener('click', () => { synth.click(); startLevel(index); });
    el('overlay-body').appendChild(card);
  });
  addAction('Back to the hunt', () => { paused = false; hideOverlay(); refreshHud(); });
}

function showWin() {
  const stars = starsFor(level(), hunt);
  openOverlay('Level Complete', level().title);
  const body = el('overlay-body');
  body.style.flexDirection = 'column';
  body.innerHTML = `
    <div class="win-stars">${starRow(stars)}</div>
    <p class="win-line">All 7 differences found in ${formatClock(hunt.elapsed)}</p>
    <p class="win-line">Score ${hunt.score} · best streak x${hunt.bestStreak} · ${hunt.mistakes} wrong clicks</p>`;
  if (levelIndex < LEVELS.length - 1) {
    addAction('Next level', () => { synth.click(); body.style.flexDirection = ''; startLevel(levelIndex + 1); });
  }
  addAction('Replay level', () => { synth.click(); body.style.flexDirection = ''; startLevel(levelIndex); });
  addAction('All levels', () => { synth.click(); body.style.flexDirection = ''; showLevelSelect(); });
}

function showPause() {
  openOverlay('Paused', 'The tower clock holds its breath.');
  addAction('Resume', () => { paused = false; hideOverlay(); refreshHud(); });
  addAction('Restart level', () => { startLevel(levelIndex); });
  addAction('All levels', () => { paused = false; showLevelSelect(); });
}

const shotApi = {
  freezeClock() { frozen = true; },
  startLevel,
  pickDifference(id) {
    const diff = differenceById(level(), id);
    if (diff) pickAt(level(), hunt, diff.x, diff.y);
  },
  setElapsed(seconds) { hunt.elapsed = seconds; },
  spendHint,
  raiseMagnifier(panel, x, y) {
    zoomOn = true;
    lens = { panel, x, y, visible: true };
  },
  seedProgress(seed) { progress = seed; },
  showLevelSelect,
  refresh: refreshHud,
};

startLevel(0);
const shot = shotNameFromQuery(window.location.search);
if (shot !== null) applyShot(shotApi, shot);
refreshHud();
requestAnimationFrame(frame);
