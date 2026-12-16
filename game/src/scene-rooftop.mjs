// Level 1 painter: the observatory roof at dusk.
// `altered` paints the right-hand panel; each branch below is one of the
// seven promised differences, everything else is shared stroke for stroke.

import {
  AMBER, BRASS, BRASS_LIGHT, CREAM, INK, PARCHMENT, RUBY, TEAL,
  cloudBand, crescentMoon, disc, hangingLantern, litWindows, pottedPlant,
  roundRect, scrollRoll, skyGradient, starField, stoneParapet, strokeLine,
} from './paint-primitives.mjs';

function distantTown(ctx, altered) {
  ctx.fillStyle = '#2c2454';
  const roofs = [[218, 262, 44, 78], [258, 240, 36, 100], [398, 252, 52, 88], [446, 268, 40, 72], [500, 246, 60, 94]];
  for (const [x, y, w, h] of roofs) {
    ctx.fillRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 4, y);
    ctx.lineTo(x + w / 2, y - 20);
    ctx.lineTo(x + w + 4, y);
    ctx.closePath();
    ctx.fill();
  }
  litWindows(ctx, 41, 226, 276, 3, 3, 13, 18);
  litWindows(ctx, 42, 406, 266, 3, 3, 15, 18);
  litWindows(ctx, 43, 508, 262, 3, 3, 16, 18);
  // The far clock tower stands clear of the telescope, its hands the
  // second difference.
  const cx = 438;
  ctx.fillStyle = '#332a63';
  ctx.fillRect(cx - 24, 128, 48, 212);
  ctx.beginPath();
  ctx.moveTo(cx - 30, 130);
  ctx.lineTo(cx, 84);
  ctx.lineTo(cx + 30, 130);
  ctx.closePath();
  ctx.fillStyle = '#241d4e';
  ctx.fill();
  disc(ctx, cx, 82, 5, BRASS_LIGHT);
  strokeLine(ctx, cx, 82, cx, 64, BRASS, 2.5);
  ctx.fillStyle = RUBY;
  ctx.beginPath();
  ctx.moveTo(cx, 64);
  ctx.lineTo(cx + 18, 69);
  ctx.lineTo(cx, 75);
  ctx.closePath();
  ctx.fill();
  disc(ctx, cx, 148, 21, CREAM, BRASS, 4);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, cx + Math.cos(a) * 16, 148 + Math.sin(a) * 16, 1.6, INK);
  }
  const hourAngle = altered ? -Math.PI * 0.08 : -Math.PI * 0.62;
  const minuteAngle = altered ? Math.PI * 0.72 : Math.PI * 0.18;
  strokeLine(ctx, cx, 148, cx + Math.cos(hourAngle) * 11, 148 + Math.sin(hourAngle) * 11, INK, 3.5);
  strokeLine(ctx, cx, 148, cx + Math.cos(minuteAngle) * 16, 148 + Math.sin(minuteAngle) * 16, INK, 2.5);
  disc(ctx, cx, 148, 3, BRASS);
  litWindows(ctx, 44, cx - 12, 190, 2, 2, 16, 26, 8, 13);
}

function domeHouse(ctx, altered) {
  ctx.fillStyle = '#4a3f7d';
  ctx.fillRect(36, 238, 184, 104);
  ctx.fillStyle = '#554a8c';
  for (let x = 48; x < 212; x += 28) ctx.fillRect(x, 238, 3, 104);
  ctx.fillStyle = '#3b3268';
  ctx.fillRect(28, 230, 200, 14);
  // Open dome: a ribbed half shell with a dark slit to the sky.
  ctx.beginPath();
  ctx.arc(128, 232, 86, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#6b5aa8';
  ctx.fill();
  ctx.strokeStyle = 'rgba(27,23,48,0.5)';
  ctx.lineWidth = 3;
  for (const lean of [-64, -34, 34, 64]) {
    ctx.beginPath();
    ctx.moveTo(128 + lean, 232);
    ctx.quadraticCurveTo(128 + lean * 0.72, 168, 128, 146);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(112, 232);
  ctx.quadraticCurveTo(118, 168, 140, 148);
  ctx.lineTo(162, 158);
  ctx.quadraticCurveTo(140, 190, 142, 232);
  ctx.closePath();
  ctx.fillStyle = '#14102e';
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 4;
  ctx.stroke();
  disc(ctx, 128, 142, 7, BRASS_LIGHT, BRASS, 2);
  strokeLine(ctx, 128, 142, 128, 118, BRASS, 3);
  ctx.fillStyle = TEAL;
  ctx.beginPath();
  ctx.moveTo(128, 118);
  ctx.lineTo(152, 124);
  ctx.lineTo(128, 131);
  ctx.closePath();
  ctx.fill();
  // Arched window under the dome; dark on the altered panel.
  ctx.beginPath();
  ctx.moveTo(110, 276);
  ctx.lineTo(110, 240);
  ctx.arc(128, 240, 18, Math.PI, 0);
  ctx.lineTo(146, 276);
  ctx.closePath();
  ctx.fillStyle = altered ? '#1d183e' : AMBER;
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 4;
  ctx.stroke();
  strokeLine(ctx, 128, 224, 128, 276, BRASS, 3);
  strokeLine(ctx, 110, 252, 146, 252, BRASS, 3);
  // Door, step and a crate of star atlases.
  roundRect(ctx, 62, 282, 38, 60, 16);
  ctx.fillStyle = '#2e2658';
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.stroke();
  disc(ctx, 92, 314, 3.5, BRASS_LIGHT);
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(162, 308, 44, 34);
  ctx.strokeStyle = '#54371e';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(162, 308, 44, 34);
  strokeLine(ctx, 162, 308, 206, 342, '#54371e', 2.5);
  strokeLine(ctx, 206, 308, 162, 342, '#54371e', 2.5);
  scrollRoll(ctx, 184, 300, RUBY, -0.12);
}

function brassTelescope(ctx, altered) {
  strokeLine(ctx, 296, 268, 258, 342, '#5d4326', 7);
  strokeLine(ctx, 296, 268, 336, 342, '#5d4326', 7);
  strokeLine(ctx, 296, 268, 298, 344, '#4a341e', 6);
  strokeLine(ctx, 270, 310, 326, 310, BRASS, 3);
  disc(ctx, 296, 264, 13, BRASS, INK, 2.5);
  ctx.save();
  ctx.translate(302, 208);
  ctx.rotate(-0.72);
  roundRect(ctx, -78, -17, 156, 34, 15);
  const tube = ctx.createLinearGradient(0, -17, 0, 17);
  tube.addColorStop(0, BRASS_LIGHT);
  tube.addColorStop(0.55, BRASS);
  tube.addColorStop(1, '#8a6224');
  ctx.fillStyle = tube;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (const bx of [-58, -18, 34, 66]) {
    ctx.fillStyle = '#6e4f1e';
    ctx.fillRect(bx, -18, 7, 36);
  }
  // The ruby band that only the altered telescope wears.
  if (altered) {
    ctx.fillStyle = RUBY;
    ctx.fillRect(-8, -19, 15, 38);
    disc(ctx, 0, 0, 5, '#e88ca0');
  }
  roundRect(ctx, 72, -21, 22, 42, 7);
  ctx.fillStyle = '#3a2c58';
  ctx.fill();
  ctx.strokeStyle = BRASS_LIGHT;
  ctx.lineWidth = 3;
  ctx.stroke();
  disc(ctx, 88, 0, 13, '#9fd8e8');
  disc(ctx, 84, -4, 4, '#ffffff');
  roundRect(ctx, -98, -8, 22, 16, 6);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();
  // Observer's stool and an open notebook.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(226, 316, 40, 8);
  strokeLine(ctx, 232, 324, 228, 344, '#54371e', 5);
  strokeLine(ctx, 260, 324, 264, 344, '#54371e', 5);
  ctx.save();
  ctx.translate(246, 308);
  ctx.rotate(-0.08);
  ctx.fillStyle = PARCHMENT;
  ctx.fillRect(-20, -7, 40, 14);
  ctx.strokeStyle = '#b89b62';
  ctx.strokeRect(-20, -7, 40, 14);
  strokeLine(ctx, 0, -7, 0, 7, '#b89b62', 1.6);
  ctx.restore();
}

function chartEasel(ctx, altered) {
  strokeLine(ctx, 408, 292, 396, 344, '#5d4326', 6);
  strokeLine(ctx, 462, 292, 476, 344, '#5d4326', 6);
  strokeLine(ctx, 435, 296, 435, 344, '#4a341e', 5);
  ctx.save();
  ctx.translate(435, 258);
  ctx.rotate(0.03);
  roundRect(ctx, -42, -40, 84, 76, 5);
  ctx.fillStyle = PARCHMENT;
  ctx.fill();
  ctx.strokeStyle = '#8a6224';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(122,95,176,0.55)';
  ctx.lineWidth = 1.4;
  for (const r of [13, 23, 32]) {
    ctx.beginPath();
    ctx.arc(0, -2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const stars = [[-24, -22], [-10, -8], [4, -18], [16, -4], [8, 12], [-14, 16], [-26, 4]];
  ctx.strokeStyle = '#5a4a8c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  stars.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of stars) disc(ctx, x, y, 3, '#3b3268');
  // One extra charted star appears on the altered panel.
  if (altered) {
    disc(ctx, -3, 2, 5, RUBY);
    disc(ctx, -3, 2, 2, '#ffd9e2');
  }
  ctx.fillStyle = '#5a4a8c';
  ctx.font = '700 9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LYRA', 0, 30);
  ctx.restore();
}

function parapetCat(ctx) {
  ctx.save();
  ctx.translate(472, 318);
  ctx.scale(1.18, 1.18);
  ctx.fillStyle = '#332a63';
  ctx.beginPath();
  ctx.ellipse(0, 8, 17, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, -4, -12, 12, '#332a63');
  for (const ear of [-13, 4]) {
    ctx.beginPath();
    ctx.moveTo(ear, -19);
    ctx.lineTo(ear + 4, -31);
    ctx.lineTo(ear + 9, -19);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#332a63';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(14, 16);
  ctx.quadraticCurveTo(34, 12, 30, -8);
  ctx.stroke();
  disc(ctx, -8, -13, 2.2, AMBER);
  disc(ctx, 1, -13, 2.2, AMBER);
  ctx.strokeStyle = RUBY;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(-4, -4, 9, 0.25, Math.PI - 0.25);
  ctx.stroke();
  disc(ctx, -4, 5, 3, BRASS_LIGHT);
  ctx.restore();
}

export function paintRooftop(ctx, altered, t = 0) {
  skyGradient(ctx, [[0, '#221b4e'], [0.45, '#51386e'], [0.78, '#b85f4e'], [1, '#e08a52']]);
  starField(ctx, 1201, 90, 210, t);
  // First difference: crescent moon here, full moon there.
  if (altered) {
    disc(ctx, 492, 56, 24, '#f7e7bb', 'rgba(247,231,187,0.5)', 2);
    disc(ctx, 484, 48, 5, '#e3cd96');
    disc(ctx, 500, 64, 4, '#e3cd96');
    disc(ctx, 494, 44, 3, '#e3cd96');
  } else {
    crescentMoon(ctx, 492, 56, 24);
  }
  cloudBand(ctx, 60, 74, 150, 'rgba(64,48,110,0.75)');
  cloudBand(ctx, 300, 44, 120, 'rgba(64,48,110,0.6)');
  cloudBand(ctx, 150, 128, 110, 'rgba(90,58,110,0.55)');
  ctx.strokeStyle = 'rgba(20,16,44,0.8)';
  ctx.lineWidth = 2.2;
  for (const [x, y] of [[238, 92], [268, 78], [212, 112]]) {
    ctx.beginPath();
    ctx.arc(x - 7, y, 7, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(x + 7, y, 7, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  distantTown(ctx, altered);
  domeHouse(ctx, altered);
  brassTelescope(ctx, altered);
  chartEasel(ctx, altered);
  stoneParapet(ctx, 340, 11);
  // Lantern post: amber flame, or sea-green on the altered panel.
  strokeLine(ctx, 92, 342, 92, 262, INK, 6);
  strokeLine(ctx, 92, 266, 112, 266, INK, 4);
  hangingLantern(ctx, 92, 298, altered ? TEAL : AMBER, 1.05);
  hangingLantern(ctx, 524, 292, AMBER, 0.85);
  strokeLine(ctx, 524, 342, 524, 262, INK, 5);
  pottedPlant(ctx, 352, 306, RUBY, 0.9);
  if (!altered) parapetCat(ctx);
}
