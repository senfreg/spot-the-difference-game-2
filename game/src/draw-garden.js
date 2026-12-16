// Sakura Tea Garden — level 1 scene, painted twice (original / alt).
import { PW, PH, circle, ellipse, rr, poly, line, grad, cloud, bird, flower, scatter, rng } from './draw-common.js';

export function drawGarden(ctx, alt, t) {
  // Sky, sun, clouds, birds
  ctx.fillStyle = grad(ctx, 0, PH, [[0, '#bfe6f2'], [0.55, '#e8f6e9'], [1, '#fdf3d8']]);
  ctx.fillRect(0, 0, PW, PH);
  circle(ctx, 500, 56, 30, '#ffd968'); circle(ctx, 500, 56, 40, 'rgba(255,217,104,.35)');
  cloud(ctx, 120, 52, 1, 'rgba(255,255,255,.92)');
  cloud(ctx, 320, 38, 0.8, 'rgba(255,255,255,.85)');
  bird(ctx, 392, 88, 0.9, '#4a6b7a');
  if (!alt) bird(ctx, 448, 64, 1.1, '#38586a'); // diff 0: bird missing
  bird(ctx, 262, 74, 0.7, '#5d7f8f');

  // Distant hills and pagoda silhouette
  ellipse(ctx, 90, 300, 220, 90, '#a8d5a2');
  ellipse(ctx, 480, 310, 240, 100, '#93c98f');
  ctx.fillStyle = '#7a9e8e';
  for (let i = 0; i < 3; i++) {
    const y = 196 - i * 30, w = 54 - i * 10;
    poly(ctx, [[44 - w / 2, y], [44 + w / 2, y], [44 + w / 4, y - 14], [44 - w / 4, y - 14]], '#6d9282');
    rr(ctx, 44 - w / 4, y, w / 2, 18, 2, '#87ab9a');
  }
  line(ctx, 44, 104, 44, 122, '#6d9282', 3); circle(ctx, 44, 100, 4, '#c9a24b');

  // Ground
  ctx.fillStyle = grad(ctx, 300, PH, [[0, '#8fce7e'], [1, '#5da653']]);
  ctx.fillRect(0, 308, PW, PH - 308);
  scatter(ctx, 11, 90, [0, 320, PW, 462], 1, 2.6, '#4c8f43', 0.7);

  // Tea house (right)
  rr(ctx, 366, 226, 156, 112, 4, '#f6ead2');
  rr(ctx, 366, 226, 156, 112, 4, 'rgba(0,0,0,0)');
  for (const x of [366, 414, 462, 514]) rr(ctx, x, 226, 8, 112, 2, '#8a5a3b');
  rr(ctx, 366, 226, 156, 9, 2, '#8a5a3b');
  poly(ctx, [[348, 232], [540, 232], [502, 188], [386, 188]], '#b5543f');
  poly(ctx, [[386, 188], [502, 188], [488, 176], [400, 176]], '#9c4634');
  rr(ctx, 430, 158, 28, 20, 3, '#9c4634');
  // Window with curtain (diff 4)
  rr(ctx, 424, 244, 56, 44, 3, '#6b4630');
  rr(ctx, 428, 248, 48, 36, 2, '#ffe9b8');
  rr(ctx, 428, 248, 15, 36, 2, alt ? '#d9a441' : '#2e8b8b');
  rr(ctx, 461, 248, 15, 36, 2, alt ? '#d9a441' : '#2e8b8b');
  line(ctx, 452, 248, 452, 284, '#6b4630', 3);
  // Door
  rr(ctx, 484, 252, 34, 86, 3, '#7c4f33');
  circle(ctx, 490, 296, 3.5, '#e8c56a');
  // Hanging lantern (diff 1)
  line(ctx, 356, 196, 356, 206, '#5a4030', 2.5);
  ellipse(ctx, 356, 218, 13, 15, alt ? '#2e9e9e' : '#d94f4f');
  line(ctx, 345, 210, 367, 210, 'rgba(0,0,0,.18)', 2);
  line(ctx, 344, 218, 368, 218, 'rgba(0,0,0,.18)', 2);
  line(ctx, 345, 226, 367, 226, 'rgba(0,0,0,.18)', 2);
  rr(ctx, 350, 231, 12, 5, 2, '#c9a24b');

  // Sakura tree (left)
  poly(ctx, [[104, 338], [122, 338], [116, 238], [108, 238]], '#6e4a33');
  line(ctx, 112, 252, 66, 196, '#6e4a33', 9);
  line(ctx, 114, 244, 168, 192, '#6e4a33', 8);
  line(ctx, 112, 236, 118, 176, '#6e4a33', 7);
  const blobs = [[74, 96, 44], [128, 78, 50], [182, 104, 42], [104, 138, 48], [160, 150, 40], [56, 150, 34]];
  blobs.forEach(([x, y, r], i) => {
    const pale = alt && i === 0; // diff 2
    circle(ctx, x, y, r, pale ? '#fdf0f3' : '#f7b8c8');
    circle(ctx, x - r * 0.3, y - r * 0.25, r * 0.55, pale ? '#ffffff' : '#fbd0da');
  });
  scatter(ctx, 23, 70, [20, 40, 230, 200], 1.6, 3.4, '#e56b8c', 0.55);
  scatter(ctx, 29, 26, [30, 190, 300, 340], 1.8, 3.2, '#f9c9d6', 0.9); // fallen petals

  // Stone lantern + tea table
  rr(ctx, 232, 318, 12, 34, 3, '#9aa3a0');
  rr(ctx, 222, 296, 32, 24, 4, '#aeb8b4');
  rr(ctx, 230, 302, 16, 13, 2, '#ffe9a8');
  poly(ctx, [[216, 298], [260, 298], [238, 282]], '#8b9793');
  circle(ctx, 238, 278, 5, '#8b9793');
  // Table with teapot and cups (diff 5: extra cup)
  ellipse(ctx, 175, 344, 62, 10, 'rgba(0,0,0,.14)');
  rr(ctx, 118, 330, 114, 9, 4, '#8a5a3b');
  rr(ctx, 128, 339, 8, 26, 2, '#6e4630'); rr(ctx, 214, 339, 8, 26, 2, '#6e4630');
  ellipse(ctx, 148, 320, 17, 12, '#3f6d6d');
  circle(ctx, 148, 309, 5, '#2e5555');
  poly(ctx, [[163, 316], [178, 310], [164, 324]], '#3f6d6d');
  const cups = alt ? [188, 206, 224] : [188, 206];
  for (const x of cups) { rr(ctx, x - 8, 318, 16, 11, 3, '#f2f6f4'); ellipse(ctx, x, 318, 8, 3, '#a8c8a0'); }
  // Steam curls
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (const x of [142, 154]) {
    ctx.beginPath();
    ctx.moveTo(x, 300);
    ctx.bezierCurveTo(x - 5, 290, x + 5, 284, x, 274 + Math.sin(t / 600 + x) * 2);
    ctx.stroke();
  }

  // Pond, bridge, koi, lilies
  ellipse(ctx, 292, 424, 268, 52, '#7fc4d8');
  ellipse(ctx, 292, 418, 252, 44, '#9ad4e4');
  scatter(ctx, 37, 40, [60, 388, 530, 458], 1, 2.4, '#ffffff', 0.5);
  // Arched bridge
  ctx.beginPath(); ctx.arc(280, 392, 86, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = '#b5543f'; ctx.lineWidth = 13; ctx.stroke();
  ctx.beginPath(); ctx.arc(280, 392, 98, Math.PI * 1.12, Math.PI * 1.88);
  ctx.strokeStyle = '#8a4232'; ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (1.14 + i * 0.12);
    line(ctx, 280 + Math.cos(a) * 86, 392 + Math.sin(a) * 86,
      280 + Math.cos(a) * 100, 392 + Math.sin(a) * 100, '#8a4232', 4);
  }
  if (!alt) circle(ctx, 280, 338, 8, '#e8c56a'); // diff 7: golden bead
  else circle(ctx, 280, 338, 8, '#b5543f');
  // Koi (diff 3)
  const koi = (x, y, c, flip) => {
    ellipse(ctx, x, y, 17, 7, c);
    poly(ctx, [[x - 16 * flip, y], [x - 27 * flip, y - 8], [x - 27 * flip, y + 8]], c);
    circle(ctx, x + 10 * flip, y - 2, 2, '#223');
  };
  if (!alt) koi(190, 420, '#e8734a', 1);
  koi(330, 438, '#f2f2f2', -1); koi(448, 408, '#e8a13c', 1); koi(96, 442, '#d94f6a', 1);
  // Lily pads (diff 6: flower)
  for (const [x, y] of [[402, 432], [128, 404], [498, 442]]) {
    ellipse(ctx, x, y, 21, 9, '#4f9e57');
    poly(ctx, [[x, y], [x + 20, y - 5], [x + 20, y + 4]], '#9ad4e4');
  }
  if (!alt) flower(ctx, 402, 428, 9, '#f28bb4', '#ffd968');
  flower(ctx, 128, 400, 7, '#ffffff', '#ffd968');

  // Flower beds and grass tufts
  const rand = rng(41);
  for (let i = 0; i < 26; i++) {
    const x = 16 + rand() * 528, y = 344 + rand() * 26;
    if (x > 140 && x < 275) continue;
    flower(ctx, x, y, 5 + rand() * 3, ['#f28bb4', '#ffd968', '#ffffff', '#c39bd8'][i % 4], '#e8734a');
  }
}
