// Aurora Observatory — level 3 scene, painted twice (original / alt).
import { PW, PH, circle, ellipse, rr, poly, line, grad, scatter, pine } from './draw-common.js';

export function drawAurora(ctx, alt, t) {
  // Night sky, stars (diff 0), aurora bands
  ctx.fillStyle = grad(ctx, 0, PH, [[0, '#101c3a'], [0.55, '#1d3358'], [1, '#2c4a6e']]);
  ctx.fillRect(0, 0, PW, PH);
  scatter(ctx, 83, 110, [0, 6, PW, 240], 0.7, 1.9, '#ffffff', 0.9);
  if (!alt) {
    circle(ctx, 118, 58, 4.5, '#fff7d0');
    line(ctx, 106, 58, 130, 58, 'rgba(255,247,208,.8)', 2);
    line(ctx, 118, 46, 118, 70, 'rgba(255,247,208,.8)', 2);
  }
  const bands = [['rgba(84,230,160,.34)', 66], ['rgba(64,200,220,.26)', 102], ['rgba(150,120,240,.20)', 138]];
  bands.forEach(([color, base], bi) => {
    ctx.beginPath();
    for (let x = -10; x <= PW + 10; x += 14) {
      const y = base + Math.sin(x / 90 + bi * 1.7 + t / 2400) * 20;
      x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    for (let x = PW + 10; x >= -10; x -= 14) {
      const y = base + 44 + Math.sin(x / 90 + bi * 1.7 + t / 2400) * 20;
      ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  });

  // Moon (diff 1: crater)
  circle(ctx, 486, 70, 27, '#f4ecd2');
  circle(ctx, 476, 60, 6, '#ddd2ae'); circle(ctx, 498, 82, 4.5, '#ddd2ae');
  if (!alt) circle(ctx, 492, 56, 5, '#d3c69c');

  // Snow hills and ground
  ellipse(ctx, 110, 360, 280, 110, '#cfe0f2');
  ellipse(ctx, 470, 350, 280, 120, '#dceaf8');
  ctx.fillStyle = grad(ctx, 330, PH, [[0, '#e8f2fc'], [1, '#c4daf0']]);
  ctx.fillRect(0, 352, PW, PH - 352);
  scatter(ctx, 89, 60, [0, 360, PW, 464], 1, 2.4, '#ffffff', 0.9);

  // Pine forest backdrop
  for (const [x, s] of [[36, 1.1], [74, 0.85], [262, 0.95], [296, 1.2], [530, 1.05], [500, 0.8]]) {
    pine(ctx, x, 352, s, '#1e4a3a');
    poly(ctx, [[x - 12 * s, 352 - 62 * s], [x + 12 * s, 352 - 62 * s], [x, 352 - 78 * s]], 'rgba(255,255,255,.85)');
  }

  // Observatory (right): tower, dome, slit (diff 2)
  rr(ctx, 356, 252, 104, 104, 5, '#d8dee8');
  for (const x of [356, 398, 440]) rr(ctx, x, 252, 7, 104, 2, '#aebdd0');
  rr(ctx, 396, 306, 26, 50, 4, '#5a6b84');
  circle(ctx, 416, 332, 3, '#ffd968');
  rr(ctx, 368, 272, 22, 26, 3, '#ffe9a8'); rr(ctx, 430, 272, 22, 26, 3, '#ffe9a8');
  ctx.beginPath(); ctx.arc(408, 254, 58, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#7d94b4'; ctx.fill();
  ctx.beginPath(); ctx.arc(408, 254, 58, Math.PI, 0);
  ctx.strokeStyle = '#5f789a'; ctx.lineWidth = 4; ctx.stroke();
  const slitX = alt ? 428 : 388;
  rr(ctx, slitX, 198, 20, 58, 8, '#16263f');
  // Telescope peeking from the slit
  line(ctx, slitX + 10, 226, slitX + (alt ? 34 : -14), 192, '#e8c56a', 9);
  circle(ctx, slitX + (alt ? 36 : -16), 190, 6, '#c9a24b');
  rr(ctx, 402, 190, 12, 10, 3, '#5f789a');

  // Cabin (left): logs, roof, windows (diff 3), chimney smoke (diff 4)
  rr(ctx, 96, 252, 128, 92, 4, '#8a5f42');
  for (let y = 264; y < 344; y += 13) line(ctx, 98, y, 222, y, 'rgba(0,0,0,.16)', 3);
  poly(ctx, [[84, 256], [236, 256], [196, 212], [124, 212]], '#5f4230');
  poly(ctx, [[124, 212], [196, 212], [206, 222], [114, 222]], '#ffffff');
  rr(ctx, 186, 196, 20, 34, 3, '#7a6a60');
  const puffs = alt ? [[196, 182, 10], [206, 164, 13]] : [[196, 182, 10], [206, 164, 13], [220, 144, 16]];
  for (const [x, y, r] of puffs) circle(ctx, x, y, r, 'rgba(240,246,252,.88)');
  rr(ctx, 136, 268, 30, 30, 3, alt ? '#33455e' : '#ffd968');
  line(ctx, 151, 268, 151, 298, '#5f4230', 3); line(ctx, 136, 283, 166, 283, '#5f4230', 3);
  rr(ctx, 184, 268, 26, 30, 3, '#ffd968');
  line(ctx, 197, 268, 197, 298, '#5f4230', 3);
  rr(ctx, 106, 288, 26, 56, 3, '#6b4630');
  circle(ctx, 126, 318, 3, '#e8c56a');
  // String lights under the eaves
  for (let i = 0; i < 7; i++) {
    const x = 100 + i * 20, y = 262 + Math.sin(i * 1.1) * 4;
    circle(ctx, x, y, 4, ['#ffd968', '#f28bb4', '#7fe0c0'][i % 3]);
  }

  // Owl on a branch (diff 5: eyes open / asleep)
  line(ctx, 262, 272, 338, 258, '#4a3628', 7);
  line(ctx, 300, 266, 322, 240, '#4a3628', 5);
  ellipse(ctx, 300, 242, 17, 21, '#8a6a4f');
  ellipse(ctx, 300, 250, 11, 13, '#e8d8bc');
  poly(ctx, [[286, 226], [292, 214], [298, 226]], '#8a6a4f');
  poly(ctx, [[302, 226], [308, 214], [314, 226]], '#8a6a4f');
  if (alt) {
    line(ctx, 289, 238, 297, 238, '#33241a', 2.6);
    line(ctx, 303, 238, 311, 238, '#33241a', 2.6);
  } else {
    circle(ctx, 293, 238, 5, '#fff'); circle(ctx, 307, 238, 5, '#fff');
    circle(ctx, 293, 238, 2.6, '#221a12'); circle(ctx, 307, 238, 2.6, '#221a12');
  }
  poly(ctx, [[296, 244], [304, 244], [300, 250]], '#e8a13c');
  line(ctx, 292, 262, 292, 268, '#e8a13c', 3); line(ctx, 308, 262, 308, 268, '#e8a13c', 3);

  // Snowman (diff 6: scarf)
  circle(ctx, 96, 416, 27, '#ffffff'); circle(ctx, 96, 374, 19, '#ffffff'); circle(ctx, 96, 344, 14, '#ffffff');
  circle(ctx, 91, 340, 2.2, '#223'); circle(ctx, 101, 340, 2.2, '#223');
  poly(ctx, [[96, 344], [112, 348], [96, 350]], '#e8734a');
  rr(ctx, 80, 354, 32, 9, 4, alt ? '#2e9e9e' : '#d94f6a');
  rr(ctx, 102, 360, 9, 24, 4, alt ? '#2e9e9e' : '#d94f6a');
  circle(ctx, 96, 380, 2.6, '#334'); circle(ctx, 96, 394, 2.6, '#334');
  line(ctx, 78, 380, 52, 362, '#6e4a33', 4); line(ctx, 114, 380, 140, 364, '#6e4a33', 4);

  // Sled (diff 7: paint)
  const sled = alt ? '#2e8b8b' : '#c94f4f';
  for (const y of [392, 404]) rr(ctx, 296, y, 74, 8, 4, sled);
  for (const x of [304, 326, 348]) rr(ctx, x, 392, 7, 20, 3, '#8a5f42');
  ctx.beginPath(); ctx.moveTo(292, 424); ctx.lineTo(376, 424);
  ctx.quadraticCurveTo(392, 424, 390, 408);
  ctx.strokeStyle = '#7a6a60'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
  line(ctx, 306, 412, 306, 424, '#7a6a60', 4); line(ctx, 356, 412, 356, 424, '#7a6a60', 4);
  rr(ctx, 316, 372, 34, 22, 4, '#e8c56a'); // gift box on the sled
  line(ctx, 333, 372, 333, 394, '#c94f6a', 5); line(ctx, 316, 383, 350, 383, '#c94f6a', 5);

  // Path lanterns (diff 8: one dark)
  const lantern = (x, y, lit) => {
    line(ctx, x, y + 26, x, y, '#4a3628', 4);
    rr(ctx, x - 9, y - 16, 18, 20, 4, lit ? '#ffd968' : '#5a6b84');
    poly(ctx, [[x - 12, y - 16], [x + 12, y - 16], [x, y - 26]], '#ffffff');
    if (lit) circle(ctx, x, y - 6, 17, 'rgba(255,217,104,.28)');
  };
  lantern(252, 392, true); lantern(470, 374, !alt); lantern(160, 430, true);

  // Footprints (diff 9)
  const prints = alt ? [[222, 424], [252, 436]] : [[222, 424], [238, 430], [252, 436]];
  for (const [x, y] of prints) {
    ellipse(ctx, x, y, 6, 10, '#b9d2ea', 0.5);
    ellipse(ctx, x + 13, y + 4, 6, 10, '#b9d2ea', 0.5);
  }
  pine(ctx, 40, 448, 0.9, '#24503e'); pine(ctx, 524, 452, 1, '#24503e');
}
