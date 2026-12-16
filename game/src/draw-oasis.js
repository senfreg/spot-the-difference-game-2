// Desert Oasis Camp — level 2 scene, painted twice (original / alt).
import { PW, PH, circle, ellipse, rr, poly, line, grad, scatter, rng, flower } from './draw-common.js';

export function drawOasis(ctx, alt, t) {
  // Dusk sky, moon (diff 0), first stars
  ctx.fillStyle = grad(ctx, 0, PH, [[0, '#3b3f6e'], [0.42, '#b45a6e'], [0.66, '#f0a05a'], [1, '#f7cf8e']]);
  ctx.fillRect(0, 0, PW, PH);
  scatter(ctx, 53, 60, [0, 8, PW, 150], 0.8, 2, '#ffffff', 0.8);
  circle(ctx, 84, 66, 26, '#fdf3d0');
  circle(ctx, alt ? 72 : 97, 58, 22, '#454a78'); // crescent flips side
  circle(ctx, 492, 52, 3, '#fff'); circle(ctx, 300, 34, 2.4, '#fff');

  // Far dunes and sun glow
  ellipse(ctx, 110, 330, 300, 110, '#d98e54');
  ellipse(ctx, 470, 320, 280, 120, '#e2a05e');
  circle(ctx, 282, 252, 34, 'rgba(255,190,110,.85)');

  // Sand foreground
  ctx.fillStyle = grad(ctx, 300, PH, [[0, '#eebd7d'], [1, '#dda35c']]);
  ctx.fillRect(0, 318, PW, PH - 318);
  ctx.beginPath(); ctx.ellipse(180, 322, 320, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f2c98a'; ctx.fill();
  scatter(ctx, 59, 70, [0, 330, PW, 464], 1, 2.4, '#c98d4a', 0.6);

  // Oasis pool (diff 8: duck)
  ellipse(ctx, 478, 420, 86, 34, '#4fa8b8');
  ellipse(ctx, 478, 414, 74, 27, '#6fc3cf');
  scatter(ctx, 61, 22, [420, 396, 540, 440], 1, 2.2, '#ffffff', 0.55);
  if (alt) {
    ellipse(ctx, 478, 412, 15, 9, '#f7e8b0');
    circle(ctx, 490, 402, 7, '#f7e8b0');
    poly(ctx, [[496, 402], [506, 405], [496, 408]], '#e8734a');
    circle(ctx, 492, 400, 1.8, '#223');
  }
  for (const x of [408, 420, 536, 546]) {
    line(ctx, x, 428, x - 4, 392, '#4f8f57', 4);
    ellipse(ctx, x - 5, 390, 5, 11, '#7a5a35');
  }

  // Palm tree (diff 1: coconuts)
  ctx.beginPath(); ctx.moveTo(452, 330);
  ctx.quadraticCurveTo(438, 230, 452, 140);
  ctx.strokeStyle = '#8a623f'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    const ex = 452 + Math.cos(a) * 92, ey = 138 - Math.sin(a) * 52 + 26;
    ctx.beginPath(); ctx.moveTo(452, 138);
    ctx.quadraticCurveTo(452 + Math.cos(a) * 55, 138 - Math.sin(a) * 58, ex, ey);
    ctx.strokeStyle = i % 2 ? '#3f8f57' : '#4fae67'; ctx.lineWidth = 7; ctx.stroke();
  }
  const nuts = alt ? [[440, 140], [464, 140]] : [[440, 140], [452, 148], [464, 140]];
  for (const [x, y] of nuts) circle(ctx, x, y, 9, '#7a5a35');
  // Small palm, left distance
  line(ctx, 116, 318, 108, 252, '#8a623f', 9);
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (0.15 + i * 0.18);
    line(ctx, 108, 250, 108 + Math.cos(a) * 52, 250 - Math.sin(a) * 34 + 14, '#4fae67', 5);
  }

  // Cactus (diff 5: flower)
  rr(ctx, 56, 252, 20, 96, 10, '#3f8f57');
  rr(ctx, 34, 278, 14, 40, 7, '#3f8f57'); rr(ctx, 34, 306, 30, 13, 6, '#3f8f57');
  rr(ctx, 84, 266, 14, 46, 7, '#357a4b'); rr(ctx, 70, 300, 28, 13, 6, '#357a4b');
  scatter(ctx, 67, 18, [58, 258, 76, 340], 0.8, 1.4, '#d8f0d0', 0.8);
  if (!alt) flower(ctx, 66, 248, 10, '#f28bb4', '#ffd968');

  // Tent with flag (diff 2)
  poly(ctx, [[150, 348], [238, 176], [326, 348]], '#c96f4a');
  poly(ctx, [[238, 176], [326, 348], [268, 348]], '#b55f3d');
  poly(ctx, [[210, 348], [238, 252], [266, 348]], '#5a3428');
  poly(ctx, [[238, 252], [266, 348], [244, 348]], '#7a4a34');
  line(ctx, 238, 176, 238, 140, '#6e4630', 4);
  poly(ctx, [[238, 140], [272, 150], [238, 162]], alt ? '#2e9e9e' : '#d94f6a');
  for (const [x, y] of [[186, 300], [292, 300], [238, 214]]) {
    poly(ctx, [[x, y - 11], [x + 10, y], [x, y + 11], [x - 10, y]], '#f2d492');
  }
  line(ctx, 150, 348, 118, 366, '#8a623f', 3); line(ctx, 326, 348, 356, 366, '#8a623f', 3);

  // Camel (diff 6: blanket)
  ellipse(ctx, 398, 318, 44, 24, '#c99a63');
  circle(ctx, 384, 296, 17, '#c99a63'); circle(ctx, 414, 296, 15, '#c99a63');
  rr(ctx, 374, 282, 48, 26, 6, alt ? '#2e8b8b' : '#a83a5e');
  for (let i = 0; i < 4; i++) rr(ctx, 380 + i * 11, 286, 6, 18, 2, '#f2d492');
  ctx.beginPath(); ctx.moveTo(436, 306); ctx.quadraticCurveTo(456, 282, 452, 258);
  ctx.strokeStyle = '#c99a63'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, 458, 252, 15, 10, '#d4a870', 0.4);
  circle(ctx, 462, 248, 2.4, '#33241a');
  line(ctx, 446, 240, 440, 228, '#b5854f', 4);
  for (const x of [368, 388, 416, 432]) {
    rr(ctx, x, 334, 9, 42, 4, '#b5854f');
    ellipse(ctx, x + 5, 378, 9, 4, '#a5763f');
  }
  line(ctx, 356, 310, 344, 344, '#b5854f', 5); // tail

  // Rug (diff 7: diamond)
  poly(ctx, [[196, 388], [316, 388], [338, 430], [174, 430]], '#a83a5e');
  poly(ctx, [[206, 394], [306, 394], [322, 424], [190, 424]], '#c94f72');
  const diamonds = alt ? [222, 290] : [222, 256, 290];
  for (const x of diamonds) poly(ctx, [[x, 398], [x + 13, 409], [x, 420], [x - 13, 409]], '#f2d492');

  // Clay jars (diff 3: stripe)
  const jar = (x, y, s, stripe) => {
    ellipse(ctx, x, y, 17 * s, 21 * s, '#b56545');
    rr(ctx, x - 8 * s, y - 27 * s, 16 * s, 10 * s, 3, '#a5573a');
    if (stripe) { ctx.beginPath(); ctx.ellipse(x, y - 2 * s, 16 * s, 6 * s, 0, 0, Math.PI); ctx.strokeStyle = '#f2d492'; ctx.lineWidth = 4 * s; ctx.stroke(); }
  };
  jar(150, 356, 1, !alt); jar(182, 366, 0.75, true); jar(122, 368, 0.6, true);

  // Campfire and kettle (diff 4)
  ellipse(ctx, 316, 378, 34, 9, 'rgba(0,0,0,.16)');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    circle(ctx, 316 + Math.cos(a) * 30, 374 + Math.sin(a) * 8, 6, '#8b8f94');
  }
  line(ctx, 296, 372, 336, 362, '#6e4630', 7); line(ctx, 336, 372, 296, 362, '#7c5238', 7);
  const flick = Math.sin(t / 140) * 3;
  poly(ctx, [[316, 326 + flick], [334, 362], [298, 362]], '#f08a3c');
  poly(ctx, [[316, 340 + flick], [327, 362], [305, 362]], '#ffc95e');
  if (!alt) {
    line(ctx, 292, 332, 340, 332, '#5a4030', 4);
    line(ctx, 292, 332, 292, 368, '#5a4030', 4); line(ctx, 340, 332, 340, 368, '#5a4030', 4);
    ellipse(ctx, 316, 352, 13, 10, '#4a4f57');
    circle(ctx, 316, 343, 4, '#33373d');
  }
  scatter(ctx, 71, 14, [296, 300, 338, 350], 1, 2.2, '#ffd968', 0.9);

  // Grass tufts by the pool
  const rand = rng(73);
  for (let i = 0; i < 18; i++) {
    const x = 380 + rand() * 170, y = 396 + rand() * 52;
    line(ctx, x, y, x - 4, y - 12, '#4f8f57', 2.6);
    line(ctx, x, y, x + 4, y - 14, '#5da653', 2.6);
  }
}
