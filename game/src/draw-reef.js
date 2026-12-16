// Coral Reef Cove — level 4 scene, painted twice (original / alt).
import { PW, PH, circle, ellipse, rr, poly, line, grad, scatter, rng } from './draw-common.js';

function fish(ctx, x, y, s, color, flip = 1) {
  ellipse(ctx, x, y, 15 * s, 8 * s, color);
  poly(ctx, [[x - 13 * s * flip, y], [x - 24 * s * flip, y - 8 * s], [x - 24 * s * flip, y + 8 * s]], color);
  circle(ctx, x + 8 * s * flip, y - 2 * s, 2 * s, '#17303a');
  ctx.beginPath(); ctx.arc(x + 3 * s * flip, y, 6 * s, -1.1, 1.1);
  ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 2 * s; ctx.stroke();
}

function coral(ctx, x, y, s, color, tips) {
  ctx.strokeStyle = color; ctx.lineCap = 'round';
  const branch = (bx, by, len, ang, w, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey);
    ctx.lineWidth = w; ctx.stroke();
    if (depth === 0) { if (tips) circle(ctx, ex, ey, w * 0.75, '#ffd9e8'); return; }
    branch(ex, ey, len * 0.72, ang - 0.45, w * 0.72, depth - 1);
    branch(ex, ey, len * 0.72, ang + 0.4, w * 0.72, depth - 1);
  };
  branch(x, y, 34 * s, -Math.PI / 2, 9 * s, 3);
}

export function drawReef(ctx, alt, t) {
  // Water, light rays, sandy floor
  ctx.fillStyle = grad(ctx, 0, PH, [[0, '#7fd4e8'], [0.5, '#3fa8c9'], [1, '#22779e']]);
  ctx.fillRect(0, 0, PW, PH);
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffffff';
  for (const x of [60, 190, 330, 460]) poly(ctx, [[x, 0], [x + 44, 0], [x + 96, 330], [x + 30, 330]], '#ffffff');
  ctx.restore();
  ellipse(ctx, 280, 486, 360, 84, '#f2dfae');
  scatter(ctx, 97, 70, [0, 404, PW, 466], 1, 2.6, '#d9bd7d', 0.8);

  // Bubbles (diff 7: big bubble count)
  const bubble = (x, y, r) => {
    circle(ctx, x, y, r, 'rgba(255,255,255,.28)');
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.8; ctx.stroke();
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,.9)');
  };
  bubble(340, 118, 7); bubble(368, 96, 5);
  if (!alt) bubble(356, 76, 10);
  bubble(120, 190, 6); bubble(492, 210, 7); bubble(470, 182, 4.5);

  // Jellyfish (diff 1)
  const jelly = (x, y, s, color) => {
    ctx.beginPath(); ctx.arc(x, y, 24 * s, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
    circle(ctx, x - 8 * s, y - 12 * s, 4 * s, 'rgba(255,255,255,.55)');
    ctx.strokeStyle = color; ctx.lineWidth = 3.4 * s; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 9 * s, y);
      ctx.bezierCurveTo(x + i * 9 * s - 6, y + 18 * s, x + i * 9 * s + 6, y + 30 * s, x + i * 9 * s, y + 46 * s);
      ctx.stroke();
    }
  };
  if (!alt) jelly(96, 96, 1, 'rgba(242,139,180,.85)');
  jelly(196, 66, 0.65, 'rgba(150,140,240,.8)');

  // Fish school (diff 2)
  const school = [[430, 104], [466, 88], [452, 128], [492, 112], [414, 132]];
  school.forEach(([x, y], i) => {
    if (alt && i === 1) return;
    fish(ctx, x, y, 0.95, ['#ffb84d', '#ff8a5e', '#ffd968'][i % 3], -1);
  });
  fish(ctx, 84, 300, 1.15, '#4fc0a8', 1);
  fish(ctx, 500, 250, 0.8, '#f28bb4', -1);

  // Turtle (diff 0: shell spots)
  ellipse(ctx, 212, 196, 26, 11, '#5da67e', -0.7); // rear flipper
  ellipse(ctx, 348, 196, 26, 11, '#5da67e', 0.7);
  ellipse(ctx, 282, 152, 74, 46, '#3f8f6e');
  ellipse(ctx, 282, 146, 62, 37, '#57ab82');
  const spots = alt
    ? [[252, 132], [312, 132], [282, 164], [238, 156], [326, 156]]
    : [[252, 132], [282, 124], [312, 132], [282, 164], [238, 156], [326, 156]];
  for (const [x, y] of spots) {
    poly(ctx, [[x, y - 13], [x + 12, y - 6], [x + 12, y + 8], [x, y + 14], [x - 12, y + 8], [x - 12, y - 6]], '#2e7355');
  }
  circle(ctx, 368, 140, 19, '#6dbb92');
  circle(ctx, 375, 134, 3.2, '#17303a');
  ctx.beginPath(); ctx.arc(372, 146, 7, 0.2, 1.5);
  ctx.strokeStyle = '#2e7355'; ctx.lineWidth = 2.4; ctx.stroke();
  ellipse(ctx, 232, 108, 24, 10, '#5da67e', -0.9);

  // Crab (diff 8: raised claw)
  ellipse(ctx, 176, 272, 27, 17, '#e86a4a');
  line(ctx, 166, 258, 162, 244, '#e86a4a', 4); line(ctx, 186, 258, 190, 244, '#e86a4a', 4);
  circle(ctx, 162, 242, 4.5, '#17303a'); circle(ctx, 190, 242, 4.5, '#17303a');
  circle(ctx, 140, 256, 13, '#f07f5e'); circle(ctx, 133, 248, 8, '#f79b7e');
  if (!alt) { circle(ctx, 214, 240, 13, '#f07f5e'); circle(ctx, 221, 232, 8, '#f79b7e'); }
  else { circle(ctx, 214, 268, 13, '#f07f5e'); circle(ctx, 221, 260, 8, '#f79b7e'); }
  for (let i = 0; i < 3; i++) {
    line(ctx, 152, 282 + i * 5, 132, 292 + i * 6, '#d95a3e', 4.5);
    line(ctx, 200, 282 + i * 5, 220, 292 + i * 6, '#d95a3e', 4.5);
  }

  // Seaweed (diff 6: frond count)
  const weed = (x, h, sway, color) => {
    ctx.beginPath(); ctx.moveTo(x, 440);
    ctx.bezierCurveTo(x - sway, 440 - h * 0.4, x + sway, 440 - h * 0.7, x + sway * 0.4, 440 - h);
    ctx.strokeStyle = color; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  };
  weed(28, 130, 16, '#2e8f6e'); weed(48, 96, -12, '#3fae82');
  weed(488, 104, 14, '#2e8f6e');
  if (!alt) weed(510, 142, -16, '#3fae82');
  weed(532, 88, 10, '#2e8f6e');

  // Corals (diff 3: pale tips)
  coral(ctx, 122, 416, 1.15, '#f27d9d', !alt);
  coral(ctx, 178, 428, 0.8, '#ff9e6e', true);
  coral(ctx, 330, 432, 0.9, '#c39bd8', true);
  for (const [x, y] of [[86, 424], [104, 434], [356, 440]]) {
    ellipse(ctx, x, y, 20, 13, '#f2a65e');
    scatter(ctx, x, 8, [x - 14, y - 8, x + 14, y + 6], 1.4, 2.6, '#c97a3a', 0.9);
  }

  // Treasure chest (diff 4: gold spill)
  rr(ctx, 382, 378, 84, 48, 6, '#8a5f42');
  ctx.beginPath(); ctx.arc(424, 380, 42, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#9c6f4d'; ctx.fill();
  for (const x of [392, 418, 444]) rr(ctx, x, 344, 9, 82, 3, '#6e4630');
  rr(ctx, 382, 378, 84, 9, 3, '#6e4630');
  rr(ctx, 415, 392, 18, 22, 4, '#e8c56a');
  circle(ctx, 424, 401, 4, '#8a6a2a');
  const coins = alt ? [[368, 430], [384, 438], [470, 434]] : [[368, 430], [384, 438], [402, 444], [452, 442], [470, 434], [424, 448]];
  for (const [x, y] of coins) { circle(ctx, x, y, 8, '#ffd968'); circle(ctx, x, y, 5, '#f2c94c'); }
  if (!alt) { circle(ctx, 424, 356, 9, '#ffd968'); circle(ctx, 406, 364, 7, '#ffd968'); circle(ctx, 442, 364, 7, '#ffd968'); }

  // Starfish (diff 5) and shell (diff 9)
  const star = (x, y, r, color) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 ? r * 0.48 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
    circle(ctx, x, y, r * 0.2, 'rgba(255,255,255,.6)');
  };
  star(250, 420, 24, alt ? '#8a7fe0' : '#f28b4d');
  star(140, 448, 15, '#f2c94c');
  // Shell: closed fan vs open with pearl
  if (alt) {
    ellipse(ctx, 64, 436, 22, 12, '#f7d9c8');
    ellipse(ctx, 64, 422, 22, 12, '#f2c4a8', -0.5);
    circle(ctx, 64, 430, 8, '#ffffff'); circle(ctx, 61, 427, 3, '#ffe9f2');
  } else {
    ctx.beginPath(); ctx.arc(64, 440, 22, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#f2c4a8'; ctx.fill();
    for (let i = -2; i <= 2; i++) line(ctx, 64, 440, 64 + i * 9, 422, '#d99a76', 2.6);
  }
  // Pebbles and a small anchor silhouette in the sand
  const rand = rng(101);
  for (let i = 0; i < 16; i++) ellipse(ctx, 20 + rand() * 520, 430 + rand() * 32, 6 + rand() * 8, 4 + rand() * 4, '#cbb27e');
}
