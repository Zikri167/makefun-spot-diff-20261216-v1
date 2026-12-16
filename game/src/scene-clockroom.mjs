// Level 2 painter: inside the clock tower.
// Warm lamplight, giant gears and a rose window; the altered panel changes
// seven small things a patient eye can catch among the machinery.

import {
  AMBER, BRASS, BRASS_LIGHT, CREAM, INK, PARCHMENT, RUBY, TEAL, VIOLET,
  disc, gear, hangingLantern, roundRect, scrollRoll, strokeLine,
} from './paint-primitives.mjs';

function towerWall(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, 400);
  wall.addColorStop(0, '#3a2f63');
  wall.addColorStop(0.7, '#2c2350');
  wall.addColorStop(1, '#211a40');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 560, 400);
  ctx.strokeStyle = 'rgba(16,12,38,0.5)';
  ctx.lineWidth = 2;
  for (let y = 36; y < 400; y += 36) strokeLine(ctx, 0, y, 560, y, 'rgba(16,12,38,0.4)', 2);
  for (let row = 0; row < 11; row += 1) {
    for (let x = (row % 2) * 42; x < 560; x += 84) {
      strokeLine(ctx, x, row * 36, x, row * 36 + 36, 'rgba(16,12,38,0.35)', 2);
    }
  }
  // Timber beams and a plank floor.
  ctx.fillStyle = '#4a341e';
  ctx.fillRect(0, 0, 560, 20);
  ctx.fillRect(0, 0, 18, 400);
  ctx.fillRect(542, 0, 18, 400);
  ctx.fillStyle = '#5d4326';
  ctx.fillRect(0, 362, 560, 38);
  ctx.strokeStyle = 'rgba(27,18,8,0.6)';
  for (let x = 30; x < 560; x += 62) strokeLine(ctx, x, 362, x - 12, 400, 'rgba(27,18,8,0.55)', 2.5);
  strokeLine(ctx, 0, 362, 560, 362, BRASS, 3);
}

function roseWindow(ctx, altered) {
  disc(ctx, 300, 94, 52, '#1d2a5e', BRASS, 6);
  const petalColours = [RUBY, AMBER, TEAL, VIOLET, '#4a7fc9', RUBY, AMBER, TEAL];
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const px = 300 + Math.cos(a) * 31;
    const py = 94 + Math.sin(a) * 31;
    // The top petal trades amber for ruby on the altered panel.
    const colour = altered && i === 6 ? RUBY : petalColours[i];
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = colour;
    ctx.globalAlpha = 0.88;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
    strokeLine(ctx, 300, 94, 300 + Math.cos(a) * 50, 94 + Math.sin(a) * 50, INK, 3);
  }
  disc(ctx, 300, 94, 15, AMBER, INK, 3);
  disc(ctx, 300, 94, 6, CREAM);
  // Moonlight shaft falling from the glass.
  const shaft = ctx.createLinearGradient(300, 120, 250, 362);
  shaft.addColorStop(0, 'rgba(159,216,232,0.16)');
  shaft.addColorStop(1, 'rgba(159,216,232,0)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(268, 128);
  ctx.lineTo(332, 128);
  ctx.lineTo(392, 362);
  ctx.lineTo(208, 362);
  ctx.closePath();
  ctx.fill();
}

function perchedOwl(ctx, altered) {
  strokeLine(ctx, 52, 196, 142, 196, '#5d4326', 8);
  strokeLine(ctx, 66, 196, 52, 232, '#5d4326', 6);
  ctx.save();
  ctx.translate(96, 148);
  ctx.fillStyle = '#7a5a3a';
  ctx.beginPath();
  ctx.ellipse(0, 12, 27, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#96754c';
  ctx.beginPath();
  ctx.ellipse(0, 22, 17, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58,38,18,0.6)';
  ctx.lineWidth = 2;
  for (const yy of [12, 22, 32]) {
    ctx.beginPath();
    ctx.arc(0, yy, 11, 0.3, Math.PI - 0.3);
    ctx.stroke();
  }
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#6b4c2e';
    ctx.beginPath();
    ctx.ellipse(side * 25, 14, 9, 26, side * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(side * 14, -30);
    ctx.lineTo(side * 24, -46);
    ctx.lineTo(side * 27, -26);
    ctx.closePath();
    ctx.fillStyle = '#7a5a3a';
    ctx.fill();
    disc(ctx, side * 11, -16, 11, CREAM);
    disc(ctx, side * 11, -16, 5.5, INK);
    disc(ctx, side * 9, -18, 1.8, '#ffffff');
  }
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.moveTo(-5, -6);
  ctx.lineTo(5, -6);
  ctx.lineTo(0, 2);
  ctx.closePath();
  ctx.fill();
  // A ribbon bow at the throat: ruby here, teal there.
  ctx.fillStyle = altered ? TEAL : RUBY;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.lineTo(side * 15, 1);
    ctx.lineTo(side * 15, 15);
    ctx.closePath();
    ctx.fill();
  }
  disc(ctx, 0, 8, 4, altered ? '#2b7a74' : '#93304a');
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 3;
  for (const fx of [-10, 10]) {
    strokeLine(ctx, fx, 46, fx - 5, 52, AMBER, 3);
    strokeLine(ctx, fx, 46, fx + 5, 52, AMBER, 3);
  }
  ctx.restore();
}

function spiralStairs(ctx) {
  ctx.strokeStyle = '#241d42';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(496, 362);
  ctx.quadraticCurveTo(452, 268, 492, 188);
  ctx.stroke();
  for (let i = 0; i < 8; i += 1) {
    const y = 348 - i * 24;
    const x = 486 - Math.sin(i * 0.7) * 18;
    ctx.fillStyle = i % 2 ? '#6b5aa8' : '#5a4a96';
    roundRect(ctx, x - 34, y, 68, 11, 4);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    strokeLine(ctx, x + 30, y, x + 30, y - 26, BRASS, 3);
  }
  disc(ctx, 516, 168, 8, BRASS_LIGHT, BRASS, 2.5);
  strokeLine(ctx, 516, 362, 516, 176, '#3a2c58', 8);
}

function workbench(ctx, altered) {
  ctx.fillStyle = '#6b4c2e';
  ctx.fillRect(356, 322, 168, 14);
  ctx.fillRect(366, 336, 12, 28);
  ctx.fillRect(500, 336, 12, 28);
  ctx.fillStyle = '#7d5a38';
  ctx.fillRect(356, 322, 168, 5);
  // Rolled charts, one ribbon changing colour.
  scrollRoll(ctx, 432, 340, altered ? VIOLET : RUBY, 0.04);
  scrollRoll(ctx, 420, 306, TEAL, -0.16);
  // Open ledger with gear sketches.
  ctx.save();
  ctx.translate(486, 308);
  ctx.rotate(0.06);
  ctx.fillStyle = PARCHMENT;
  ctx.fillRect(-30, -12, 60, 24);
  ctx.strokeStyle = '#b89b62';
  ctx.strokeRect(-30, -12, 60, 24);
  strokeLine(ctx, 0, -12, 0, 12, '#b89b62', 1.6);
  gear(ctx, -15, 0, 8, 8, '#b89b62', BRASS);
  ctx.strokeStyle = '#8a7a52';
  for (let i = 0; i < 4; i += 1) strokeLine(ctx, 6, -7 + i * 5, 25, -7 + i * 5, '#8a7a52', 1.4);
  ctx.restore();
  // Tools: wrench, oil can, spare cogs in a tray.
  ctx.save();
  ctx.translate(378, 308);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#9aa3b8';
  ctx.fillRect(-4, -16, 8, 30);
  disc(ctx, 0, -19, 8, '#9aa3b8');
  disc(ctx, 3, -22, 5, '#2c2350');
  ctx.restore();
  ctx.fillStyle = TEAL;
  roundRect(ctx, 392, 296, 18, 24, 4);
  ctx.fill();
  strokeLine(ctx, 406, 298, 418, 284, TEAL, 4);
  disc(ctx, 401, 294, 5, BRASS);
  gear(ctx, 462, 352, 13, 9, BRASS, INK, 0.4);
  gear(ctx, 490, 354, 9, 8, '#8a7a52', INK, 1.1);
}

function bookShelf(ctx, altered) {
  ctx.fillStyle = '#4a341e';
  ctx.fillRect(34, 356, 150, 10);
  ctx.fillRect(34, 300, 8, 62);
  ctx.fillRect(176, 300, 8, 62);
  const spines = [TEAL, RUBY, VIOLET, '#4a7fc9', AMBER, TEAL, RUBY];
  spines.forEach((colour, i) => {
    const x = 48 + i * 18;
    const h = 44 + (i % 3) * 5;
    // The middle spine swaps violet for green on the altered panel.
    ctx.fillStyle = altered && i === 2 ? '#4c9464' : colour;
    roundRect(ctx, x, 356 - h, 15, h, 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(244,232,207,0.85)';
    ctx.fillRect(x + 3, 356 - h + 7, 9, 3);
    ctx.fillRect(x + 3, 348, 9, 3);
  });
  // Jars of screws and a tiny hourglass on top.
  for (const [x, fill] of [[58, AMBER], [86, TEAL]]) {
    roundRect(ctx, x, 272, 20, 28, 5);
    ctx.fillStyle = 'rgba(200,225,235,0.35)';
    ctx.fill();
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 2;
    ctx.stroke();
    disc(ctx, x + 7, 290, 3.5, fill);
    disc(ctx, x + 13, 294, 3, fill);
    ctx.fillStyle = BRASS;
    ctx.fillRect(x + 2, 266, 16, 7);
  }
  ctx.save();
  ctx.translate(142, 284);
  ctx.fillStyle = BRASS;
  ctx.fillRect(-11, -18, 22, 4);
  ctx.fillRect(-11, 14, 22, 4);
  ctx.beginPath();
  ctx.moveTo(-8, -14);
  ctx.lineTo(8, -14);
  ctx.lineTo(0, 0);
  ctx.lineTo(8, 14);
  ctx.lineTo(-8, 14);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fillStyle = 'rgba(244,232,207,0.75)';
  ctx.fill();
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.moveTo(-5, 13);
  ctx.lineTo(5, 13);
  ctx.lineTo(0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function paintClockroom(ctx, altered, t = 0) {
  towerWall(ctx);
  roseWindow(ctx, altered);
  // Gear train: the great wheel's hub is brass, or iron on the altered side.
  gear(ctx, 182, 214, 62, 14, '#8a6224', altered ? '#4a4a5e' : BRASS_LIGHT, t * 0.00008);
  gear(ctx, 268, 268, 38, 11, '#6e4f1e', BRASS, -t * 0.00013 + 0.4);
  gear(ctx, 112, 292, 26, 9, '#7d5a20', BRASS_LIGHT, t * 0.00018);
  gear(ctx, 402, 206, 44, 12, '#75561f', BRASS, -t * 0.0001 + 0.9);
  gear(ctx, 468, 262, 24, 9, '#8a6224', BRASS_LIGHT, t * 0.00016);
  // Chains and counterweights.
  for (const x of [226, 374]) {
    ctx.strokeStyle = 'rgba(200,190,160,0.7)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    strokeLine(ctx, x, 20, x, 252, 'rgba(200,190,160,0.7)', 2);
    ctx.setLineDash([]);
    ctx.fillStyle = '#3a3a4e';
    roundRect(ctx, x - 11, 252, 22, 40, 8);
    ctx.fill();
    ctx.strokeStyle = BRASS;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  perchedOwl(ctx, altered);
  spiralStairs(ctx);
  // Pendulum: round brass bob, or a crescent on the altered panel.
  const swing = Math.sin(t * 0.0016) * 0.07;
  ctx.save();
  ctx.translate(300, 150);
  ctx.rotate(swing);
  strokeLine(ctx, 0, 0, 0, 168, BRASS, 5);
  if (altered) {
    ctx.beginPath();
    ctx.arc(0, 176, 24, Math.PI * 0.3, Math.PI * 1.7, false);
    ctx.arc(10, 176, 19, Math.PI * 1.55, Math.PI * 0.45, true);
    ctx.closePath();
    ctx.fillStyle = BRASS_LIGHT;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  } else {
    disc(ctx, 0, 176, 24, BRASS_LIGHT, INK, 2.5);
    disc(ctx, 0, 176, 15, BRASS);
    disc(ctx, -6, 168, 5, '#fff3d6');
  }
  ctx.restore();
  workbench(ctx, altered);
  bookShelf(ctx, altered);
  // Hanging lamp whose shade changes colour.
  strokeLine(ctx, 472, 20, 472, 108, INK, 3);
  hangingLantern(ctx, 472, 138, altered ? TEAL : AMBER, 1.15);
  hangingLantern(ctx, 52, 84, AMBER, 0.8);
  // Wall clock and pinned notes for clutter.
  disc(ctx, 428, 84, 24, CREAM, BRASS, 4);
  strokeLine(ctx, 428, 84, 428, 68, INK, 3);
  strokeLine(ctx, 428, 84, 440, 90, INK, 2.5);
  for (const [x, y, a] of [[150, 84, -0.08], [182, 96, 0.06], [118, 104, 0.1]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillStyle = PARCHMENT;
    ctx.fillRect(-15, -19, 30, 38);
    disc(ctx, 0, -15, 3, RUBY);
    ctx.strokeStyle = '#8a7a52';
    for (let i = 0; i < 4; i += 1) strokeLine(ctx, -10, -6 + i * 7, 10, -6 + i * 7, '#8a7a52', 1.4);
    ctx.restore();
  }
}
