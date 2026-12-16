// Shared canvas helpers for the four illustrated scenes.
// Every scene is painted in a 560 x 470 local space, twice per frame:
// once as the original (alt = false) and once with its differences
// applied (alt = true). No image files anywhere — all art is code.

export const PW = 560; // panel width
export const PH = 470; // panel height

/** Deterministic pseudo-random generator so both panels match exactly. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rr(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, pts, fill) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width;
  ctx.lineCap = 'round'; ctx.stroke();
}

export function grad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

/** A soft cloud made of overlapping puffs. */
export function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 22], [24, 4, 17], [-24, 5, 16], [8, -9, 16]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
}

/** A simple flying bird: two arcs. */
export function bird(ctx, x, y, s, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round'; ctx.stroke();
}

/** Five-petal flower with a contrasting heart. */
export function flower(ctx, x, y, r, petal, heart) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, petal);
  }
  circle(ctx, x, y, r * 0.45, heart);
}

/** Pine tree: trunk plus three stacked triangles. */
export function pine(ctx, x, y, s, green, trunk = '#5a4030') {
  rr(ctx, x - 3 * s, y - 14 * s, 6 * s, 16 * s, 2 * s, trunk);
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, top = y - (78 - i * 22) * s;
    poly(ctx, [[x - w / 2, top + 34 * s], [x + w / 2, top + 34 * s], [x, top]], green);
  }
}

/** Scattered dots (stars, snow, blossom, bubbles) from a fixed seed. */
export function scatter(ctx, seed, n, box, rMin, rMax, fill, alpha = 1) {
  const rand = rng(seed);
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill;
  for (let i = 0; i < n; i++) {
    const x = box[0] + rand() * (box[2] - box[0]);
    const y = box[1] + rand() * (box[3] - box[1]);
    const r = rMin + rand() * (rMax - rMin);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
