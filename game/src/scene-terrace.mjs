// Level 3 painter: a midnight terrace above the town.
// The hardest set: differences hide inside patterns — balloon stripes, a
// constellation, globe paint, string lights — rather than whole objects.

import {
  AMBER, BRASS, BRASS_LIGHT, CREAM, INK, PARCHMENT, RUBY, TEAL, VIOLET,
  crescentMoon, disc, hangingLantern, litWindows, pottedPlant, roundRect,
  skyGradient, starField, stoneParapet, strokeLine,
} from './paint-primitives.mjs';

function lyreConstellation(ctx, altered) {
  const stars = [[104, 52], [128, 38], [148, 58], [164, 42], [188, 66], [168, 92], [132, 88]];
  ctx.strokeStyle = 'rgba(159,216,232,0.65)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  ctx.setLineDash([]);
  stars.forEach(([x, y], i) => {
    // The bright heart star of the lyre is missing on the altered panel.
    if (altered && i === 2) return;
    disc(ctx, x, y, i === 2 ? 5 : 3.4, '#dff3ff');
    ctx.globalAlpha = 0.4;
    disc(ctx, x, y, i === 2 ? 10 : 7, '#9fd8e8');
    ctx.globalAlpha = 1;
  });
  ctx.fillStyle = 'rgba(223,243,255,0.75)';
  ctx.font = 'italic 700 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('the Lyre', 148, 116);
}

function farBalloon(ctx, altered) {
  ctx.save();
  ctx.translate(458, 86);
  const stripes = altered
    ? [TEAL, CREAM, VIOLET, CREAM, TEAL]
    : [RUBY, CREAM, AMBER, CREAM, RUBY];
  ctx.beginPath();
  ctx.ellipse(0, -8, 30, 36, 0, 0, Math.PI * 2);
  ctx.clip();
  stripes.forEach((colour, i) => {
    ctx.fillStyle = colour;
    ctx.fillRect(-30 + i * 12, -46, 12, 78);
  });
  ctx.restore();
  ctx.save();
  ctx.translate(458, 86);
  ctx.beginPath();
  ctx.ellipse(0, -8, 30, 36, 0, 0, Math.PI * 2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  strokeLine(ctx, -16, 22, -9, 40, INK, 2);
  strokeLine(ctx, 16, 22, 9, 40, INK, 2);
  ctx.fillStyle = '#7a5230';
  roundRect(ctx, -12, 40, 24, 16, 3);
  ctx.fill();
  ctx.strokeStyle = '#54371e';
  ctx.stroke();
  disc(ctx, 0, 36, 5, AMBER);
  ctx.restore();
}

function celestialGlobe(ctx, altered) {
  // Stand first, then the painted sphere with its brass meridian ring.
  ctx.fillStyle = '#4a341e';
  ctx.beginPath();
  ctx.moveTo(246, 344);
  ctx.lineTo(318, 344);
  ctx.lineTo(300, 318);
  ctx.lineTo(264, 318);
  ctx.closePath();
  ctx.fill();
  strokeLine(ctx, 282, 318, 282, 292, BRASS, 7);
  disc(ctx, 282, 232, 58, '#27407a', INK, 3);
  ctx.save();
  ctx.beginPath();
  ctx.arc(282, 232, 58, 0, Math.PI * 2);
  ctx.clip();
  const lands = [
    { x: 252, y: 204, rx: 26, ry: 17, c: '#4c9464' },
    { x: 306, y: 196, rx: 20, ry: 13, c: '#c9a45c' },
    { x: 318, y: 248, rx: 24, ry: 18, c: '#4c9464' },
    { x: 258, y: 262, rx: 18, ry: 12, c: '#7a9a4c' },
  ];
  lands.forEach((land, i) => {
    // One continent is gilded on the altered panel.
    ctx.fillStyle = altered && i === 3 ? AMBER : land.c;
    ctx.beginPath();
    ctx.ellipse(land.x, land.y, land.rx, land.ry, i * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(land.x + 10, land.y + 8, land.rx * 0.55, land.ry * 0.6, 0.4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = 'rgba(223,243,255,0.4)';
  ctx.lineWidth = 1.6;
  for (const off of [-36, -18, 0, 18, 36]) {
    ctx.beginPath();
    ctx.ellipse(282, 232, Math.abs(off) + 8, 58, 0, 0, Math.PI * 2);
    ctx.stroke();
    strokeLine(ctx, 224, 232 + off, 340, 232 + off, 'rgba(223,243,255,0.3)', 1.4);
  }
  for (let i = 0; i < 14; i += 1) {
    disc(ctx, 238 + (i * 37) % 92, 192 + (i * 23) % 82, 1.8, '#fff6dd');
  }
  ctx.restore();
  ctx.save();
  ctx.translate(282, 232);
  ctx.rotate(-0.42);
  ctx.beginPath();
  ctx.ellipse(0, 0, 66, 20, 0, 0, Math.PI * 2);
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();
  disc(ctx, 282, 168, 6, BRASS_LIGHT, BRASS, 2);
}

function astrolabe(ctx) {
  ctx.save();
  ctx.translate(150, 226);
  strokeLine(ctx, 0, 58, -30, 118, '#5d4326', 7);
  strokeLine(ctx, 0, 58, 30, 118, '#5d4326', 7);
  strokeLine(ctx, 0, 58, 0, 120, '#4a341e', 6);
  disc(ctx, 0, 0, 56, '#2c2350', BRASS, 6);
  for (const r of [44, 33, 22]) disc(ctx, 0, 0, r, null, 'rgba(232,196,118,0.65)', 2);
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    strokeLine(ctx, Math.cos(a) * 48, Math.sin(a) * 48, Math.cos(a) * 54, Math.sin(a) * 54, BRASS_LIGHT, 2);
  }
  ctx.save();
  ctx.rotate(-0.6);
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.lineTo(0, -7);
  ctx.lineTo(52, 0);
  ctx.lineTo(0, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  disc(ctx, 0, 0, 9, BRASS_LIGHT, INK, 2);
  for (const [x, y] of [[-30, -24], [24, -32], [34, 20], [-22, 30]]) disc(ctx, x, y, 3.4, CREAM);
  ctx.restore();
}

function teaTable(ctx, altered) {
  ctx.fillStyle = '#4a341e';
  ctx.fillRect(384, 316, 104, 10);
  strokeLine(ctx, 396, 326, 390, 350, '#3a2814', 6);
  strokeLine(ctx, 476, 326, 482, 350, '#3a2814', 6);
  ctx.fillStyle = PARCHMENT;
  ctx.beginPath();
  ctx.ellipse(436, 316, 54, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Teapot: deep teal, or crimson on the altered panel.
  ctx.save();
  ctx.translate(432, 288);
  ctx.fillStyle = altered ? RUBY : TEAL;
  ctx.beginPath();
  ctx.ellipse(0, 8, 27, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-24, 2);
  ctx.quadraticCurveTo(-44, -6, -40, -18);
  ctx.quadraticCurveTo(-30, -12, -20, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(29, 6, 12, -1.1, 1.2);
  ctx.strokeStyle = altered ? RUBY : TEAL;
  ctx.lineWidth = 6;
  ctx.stroke();
  disc(ctx, 0, -13, 8, BRASS_LIGHT, INK, 2);
  disc(ctx, 0, -20, 4, BRASS);
  ctx.strokeStyle = 'rgba(255,246,221,0.75)';
  ctx.lineWidth = 2.4;
  for (const dx of [-8, 4]) {
    ctx.beginPath();
    ctx.moveTo(dx, -26);
    ctx.quadraticCurveTo(dx - 6, -36, dx, -46);
    ctx.stroke();
  }
  ctx.restore();
  for (const x of [392, 472]) {
    ctx.fillStyle = CREAM;
    roundRect(ctx, x - 11, 300, 22, 14, 4);
    ctx.fill();
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#8a5a2e';
    ctx.fillRect(x - 9, 302, 18, 5);
  }
  // Plate of star biscuits.
  ctx.fillStyle = '#d9c9a3';
  ctx.beginPath();
  ctx.ellipse(436, 330, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const dx of [-12, 0, 12]) disc(ctx, 436 + dx, 326, 6, '#c9973f', '#8a6224', 1.6);
}

function stringLights(ctx, altered, t) {
  const spans = [[30, 96, 196, 128], [196, 128, 362, 104], [362, 104, 532, 132]];
  const colours = [AMBER, RUBY, TEAL, BRASS_LIGHT, VIOLET];
  let bulbIndex = 0;
  for (const [x1, y1, x2, y2] of spans) {
    ctx.strokeStyle = 'rgba(16,12,38,0.85)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 30, x2, y2);
    ctx.stroke();
    for (let i = 1; i < 6; i += 1) {
      const u = i / 6;
      const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
      const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 30) + u * u * y2;
      bulbIndex += 1;
      // One bulb on the middle span is dark on the altered panel.
      const dark = altered && bulbIndex === 9;
      strokeLine(ctx, x, y, x, y + 7, INK, 2);
      if (!dark) {
        ctx.globalAlpha = 0.35 + 0.2 * Math.sin(t * 0.004 + bulbIndex);
        disc(ctx, x, y + 13, 11, colours[bulbIndex % colours.length]);
        ctx.globalAlpha = 1;
      }
      disc(ctx, x, y + 13, 5.5, dark ? '#3a3554' : colours[bulbIndex % colours.length], INK, 1.4);
    }
  }
}

export function paintTerrace(ctx, altered, t = 0) {
  skyGradient(ctx, [[0, '#100d2e'], [0.55, '#1d1850'], [0.85, '#33265e'], [1, '#45306e']]);
  starField(ctx, 3307, 150, 300, t);
  crescentMoon(ctx, 66, 56, 22);
  lyreConstellation(ctx, altered);
  farBalloon(ctx, altered);
  // Sleeping town below the balustrade.
  ctx.fillStyle = '#1a1440';
  for (const [x, y, w, h] of [[0, 292, 90, 60], [470, 288, 90, 64], [356, 306, 70, 46]]) {
    ctx.fillRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 4, y);
    ctx.lineTo(x + w / 2, y - 18);
    ctx.lineTo(x + w + 4, y);
    ctx.closePath();
    ctx.fill();
  }
  litWindows(ctx, 71, 14, 306, 4, 2, 18, 18, 7, 9);
  litWindows(ctx, 72, 484, 302, 4, 2, 18, 18, 7, 9);
  stringLights(ctx, altered, t);
  stoneParapet(ctx, 348, 23);
  // Balusters above the parapet line.
  ctx.fillStyle = '#453d73';
  for (let x = 18; x < 560; x += 42) {
    roundRect(ctx, x, 322, 10, 28, 4);
    ctx.fill();
  }
  ctx.fillRect(0, 316, 560, 8);
  astrolabe(ctx);
  celestialGlobe(ctx, altered);
  teaTable(ctx, altered);
  // Potted blooms change colour; cushions lose their moon.
  pottedPlant(ctx, 96, 300, altered ? '#e88ca0' : VIOLET, 1.05);
  pottedPlant(ctx, 516, 306, RUBY, 0.85);
  ctx.save();
  ctx.translate(188, 350);
  roundRect(ctx, -34, -16, 68, 32, 12);
  ctx.fillStyle = '#5a3a7d';
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  if (!altered) crescentMoon(ctx, 0, 0, 11, BRASS_LIGHT);
  else disc(ctx, 0, 0, 4, BRASS_LIGHT);
  for (const dx of [-22, 22]) disc(ctx, dx, 0, 3, CREAM);
  ctx.restore();
  hangingLantern(ctx, 356, 300, AMBER, 0.9);
  strokeLine(ctx, 356, 348, 356, 272, INK, 5);
  // A rug and an open atlas on the terrace floor.
  ctx.fillStyle = '#6e2f4a';
  ctx.beginPath();
  ctx.ellipse(300, 382, 150, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2;
  ctx.stroke();
}
