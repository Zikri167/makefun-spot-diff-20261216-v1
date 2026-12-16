// Shared painting primitives: the observatory palette, seeded scatter for
// stars and stonework, and the small brass-and-ink shapes every scene reuses.
// Everything here draws with plain canvas paths; no image ever loads.

export const INK = '#1b1730';
export const INDIGO = '#2a2456';
export const INDIGO_DEEP = '#171233';
export const BRASS = '#c9973f';
export const BRASS_LIGHT = '#e8c476';
export const AMBER = '#f2b04e';
export const CREAM = '#f4e8cf';
export const PARCHMENT = '#e9d9b4';
export const TEAL = '#3fa7a0';
export const RUBY = '#c6455c';
export const VIOLET = '#7a5fb0';

// Deterministic scatter: same seed, same stars, on both panels and every run.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, stops, height = 400) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 560, height);
}

export function starField(ctx, seed, count, maxY, twinkle = 0) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i += 1) {
    const x = rand() * 560;
    const y = rand() * maxY;
    const r = 0.7 + rand() * 1.5;
    const glow = 0.45 + 0.55 * Math.abs(Math.sin(twinkle * 0.001 + i * 1.7));
    ctx.globalAlpha = (0.35 + rand() * 0.6) * glow;
    ctx.fillStyle = '#fff6dd';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 1.8) {
      ctx.globalAlpha *= 0.5;
      ctx.fillRect(x - r * 3, y - 0.6, r * 6, 1.2);
      ctx.fillRect(x - 0.6, y - r * 3, 1.2, r * 6);
    }
  }
  ctx.globalAlpha = 1;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function disc(ctx, x, y, r, fill, stroke = null, width = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width = 2) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function crescentMoon(ctx, x, y, r, colour = '#f7e7bb') {
  // Two arcs make a true crescent path, so the sky behind stays painted.
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.32, Math.PI * 1.68, false);
  ctx.arc(x + r * 0.42, y, r * 0.82, Math.PI * 1.55, Math.PI * 0.45, true);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.strokeStyle = 'rgba(247,231,187,0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

export function litWindows(ctx, seed, x, y, cols, rows, dx, dy, w = 7, h = 10) {
  const rand = seededRandom(seed);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const lit = rand() > 0.42;
      ctx.fillStyle = lit ? 'rgba(242,176,78,0.92)' : 'rgba(20,16,44,0.85)';
      ctx.fillRect(x + col * dx, y + row * dy, w, h);
    }
  }
}

export function gear(ctx, x, y, r, teeth, body, hub, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = body;
  for (let i = 0; i < teeth; i += 1) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.11, -r * 1.16, r * 0.22, r * 0.3);
    ctx.restore();
  }
  disc(ctx, 0, 0, r, body);
  disc(ctx, 0, 0, r * 0.72, null, 'rgba(27,23,48,0.45)', r * 0.1);
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    disc(ctx, Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48, r * 0.16, 'rgba(27,23,48,0.55)');
  }
  disc(ctx, 0, 0, r * 0.3, hub, INK, 2);
  disc(ctx, 0, 0, r * 0.11, INK);
  ctx.restore();
}

export function hangingLantern(ctx, x, y, flame, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
  halo.addColorStop(0, 'rgba(242,176,78,0.5)');
  halo.addColorStop(1, 'rgba(242,176,78,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  strokeLine(ctx, 0, -30, 0, -14, INK, 2.5);
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.moveTo(-13, -12);
  ctx.lineTo(13, -12);
  ctx.lineTo(8, -19);
  ctx.lineTo(-8, -19);
  ctx.closePath();
  ctx.fill();
  roundRect(ctx, -11, -12, 22, 27, 4);
  ctx.fillStyle = 'rgba(244,232,207,0.9)';
  ctx.fill();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 2, 5, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = flame;
  ctx.fill();
  ctx.fillStyle = BRASS;
  ctx.fillRect(-9, 15, 18, 4);
  ctx.restore();
}

export function pottedPlant(ctx, x, y, bloom, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#3d7a52';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const lean of [-18, -9, 0, 10, 19]) {
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.quadraticCurveTo(lean * 0.5, -16, lean, -30 - Math.abs(lean) * -0.4);
    ctx.stroke();
    disc(ctx, lean, -32 + Math.abs(lean) * 0.35, 6, '#4c9464');
    disc(ctx, lean, -32 + Math.abs(lean) * 0.35, 3.4, bloom);
  }
  ctx.fillStyle = '#a85b3c';
  ctx.beginPath();
  ctx.moveTo(-17, 6);
  ctx.lineTo(17, 6);
  ctx.lineTo(12, 34);
  ctx.lineTo(-12, 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c06a45';
  ctx.fillRect(-19, 0, 38, 9);
  ctx.restore();
}

export function scrollRoll(ctx, x, y, ribbon, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  roundRect(ctx, -34, -9, 68, 18, 9);
  ctx.fillStyle = PARCHMENT;
  ctx.fill();
  ctx.strokeStyle = '#b89b62';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  disc(ctx, -34, 0, 9, '#dcc491', '#b89b62', 1.6);
  disc(ctx, -34, 0, 4, '#b89b62');
  ctx.fillStyle = ribbon;
  ctx.fillRect(-4, -10, 8, 20);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(-7, 22);
  ctx.lineTo(0, 18);
  ctx.lineTo(7, 22);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function stoneParapet(ctx, y, seed = 7) {
  ctx.fillStyle = '#37305e';
  ctx.fillRect(0, y, 560, 400 - y);
  ctx.fillStyle = '#453d73';
  ctx.fillRect(0, y, 560, 12);
  const rand = seededRandom(seed);
  ctx.strokeStyle = 'rgba(18,14,40,0.55)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    const yy = y + 14 + row * 22;
    strokeLine(ctx, 0, yy, 560, yy, 'rgba(18,14,40,0.55)', 2);
    for (let x = (row % 2) * 34 + rand() * 8; x < 560; x += 68) {
      strokeLine(ctx, x, yy, x, yy + 22, 'rgba(18,14,40,0.45)', 2);
    }
  }
  for (let x = 14; x < 560; x += 56) {
    roundRect(ctx, x, y - 8, 34, 14, 3);
    ctx.fillStyle = '#4d4480';
    ctx.fill();
  }
}

export function cloudBand(ctx, x, y, w, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 18], [w * 0.28, -7, 24], [w * 0.55, -2, 20], [w * 0.8, 2, 15]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y + dy, r * 1.7, r * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
