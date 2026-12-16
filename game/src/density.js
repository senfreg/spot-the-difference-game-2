// Density layer + per-plate "slips".
// Every plate gets a seeded scatter of ~90 small props (petals, grass,
// stones, stars, bubbles, shells...) so no scene has flat empty areas,
// plus five seeded slip objects whose forgery version is altered
// (gone / repainted / swapped / shrunk / multiplied). The slip list is
// exported so scenes.js can register exactly the same hotspots the
// painter draws — art and rules cannot drift apart.

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const SCENE_SEED = { garden: 1103, oasis: 2207, aurora: 3313, reef: 4421 };

// Small prop palettes per scene: [kind, colors]
const PROPS = {
  garden: [
    ['petal', ['#f7b8c8', '#f28bb4', '#ffd9e4']],
    ['grass', ['#5da85f', '#3f8f4f', '#7cc47f']],
    ['flower', ['#e56b8c', '#ffd968', '#ffffff']],
    ['stone', ['#b9c4bb', '#93a598']],
    ['leaf', ['#4e9a51', '#6fbf73']],
  ],
  oasis: [
    ['sand', ['#e8b96f', '#d99e4e', '#f4d194']],
    ['grass', ['#b5a04e', '#8f9a4a']],
    ['stone', ['#c98f5f', '#a9744a']],
    ['flower', ['#e56b8c', '#ffd968']],
    ['leaf', ['#5da85f', '#3f8f4f']],
  ],
  aurora: [
    ['star', ['#ffffff', '#cfe8ff', '#ffe9a8']],
    ['snow', ['#ffffff', '#e6f2fb']],
    ['pine', ['#2c5f4a', '#1f4a39']],
    ['stone', ['#aebfd0', '#8ba3ba']],
    ['grass', ['#7fa8c9', '#5d87ad']],
  ],
  reef: [
    ['bubble', ['rgba(255,255,255,.75)', 'rgba(190,235,255,.8)']],
    ['shell', ['#ffd9c2', '#f7b8c8', '#fff3d6']],
    ['grass', ['#2fae7d', '#1f8f66']],
    ['flower', ['#ff8fab', '#ffb84d', '#c39bff']],
    ['stone', ['#7fb3c9', '#5d93ad']],
  ],
};

const SLIP_KINDS = [
  { kind: 'gem', type: 'REPAINTED', noun: 'a cut gem', colors: ['#e83e6b', '#3aa6c9'] },
  { kind: 'coin', type: 'GONE', noun: 'a gold coin', colors: ['#f2b63c', '#f2b63c'] },
  { kind: 'flag', type: 'SWAPPED', noun: 'a pennant flag', colors: ['#e56b8c', '#4fc08d'] },
  { kind: 'star', type: 'SHRUNK', noun: 'a brass star', colors: ['#ffd968', '#ffd968'] },
  { kind: 'key', type: 'COUNT', noun: 'a brass key', colors: ['#d9a441', '#d9a441'] },
];

/** The five seeded slip hotspots for one plate (panel space 560x470). */
export function plateSlips(sceneId, variant) {
  const rand = rng(SCENE_SEED[sceneId] * 97 + variant * 131 + 7);
  const slips = [];
  let guard = 0;
  while (slips.length < 5 && guard++ < 400) {
    const x = 46 + rand() * 468;
    const y = 52 + rand() * 380;
    if (slips.some((s) => Math.hypot(s.x - x, s.y - y) < 96)) continue;
    const def = SLIP_KINDS[slips.length];
    slips.push({
      x: Math.round(x), y: Math.round(y), r: 34,
      kind: def.kind, type: def.type, colors: def.colors,
      clue: `Check ${def.noun} the forger touched`,
      log: `${def.noun[2].toUpperCase()}${def.noun.slice(3)} — ${def.type.toLowerCase()} by the forger`,
    });
  }
  return slips;
}

function prop(ctx, kind, x, y, s, color, rand) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  if (kind === 'petal' || kind === 'leaf') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rand() * Math.PI);
    ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (kind === 'grass') {
    ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 3, y);
      ctx.quadraticCurveTo(x + i * 5, y - s * 0.7, x + i * 7, y - s); ctx.stroke();
    }
  } else if (kind === 'flower') {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * s * 0.55, y + Math.sin(a) * s * 0.55, s * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath(); ctx.arc(x, y, s * 0.34, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'stone' || kind === 'shell') {
    ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(x, y, s * 0.6, s * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
  } else if (kind === 'star' || kind === 'snow') {
    ctx.beginPath(); ctx.arc(x, y, s * 0.32, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 1.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s, y); ctx.lineTo(x + s, y);
    ctx.moveTo(x, y - s); ctx.lineTo(x, y + s);
    ctx.stroke();
  } else if (kind === 'pine') {
    ctx.beginPath();
    ctx.moveTo(x, y - s * 1.6); ctx.lineTo(x - s * 0.8, y); ctx.lineTo(x + s * 0.8, y);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(x - 1.6, y, 3.2, s * 0.5);
  } else if (kind === 'bubble') {
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(x, y, s * 0.7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - s * 0.25, y - s * 0.25, s * 0.18, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'sand') {
    ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - s, y);
    ctx.quadraticCurveTo(x, y - s * 0.5, x + s, y); ctx.stroke();
  }
}

function slipObject(ctx, slip, alt) {
  const { x, y, kind } = slip;
  const color = slip.colors[alt ? 1 : 0];
  if (alt && slip.type === 'GONE') {
    // Faint dust outline where the coin sat in the original.
    ctx.save();
    ctx.strokeStyle = 'rgba(90,70,40,.55)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    return;
  }
  const scale = alt && slip.type === 'SHRUNK' ? 0.45 : 1;
  const copies = alt && slip.type === 'COUNT' ? 2 : 1;
  for (let c = 0; c < copies; c++) {
    const ox = x + c * 26, oy = y + c * 8;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(scale, scale);
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
    ctx.fillStyle = color; ctx.strokeStyle = color;
    if (kind === 'gem') {
      ctx.beginPath();
      ctx.moveTo(0, -16); ctx.lineTo(13, -4); ctx.lineTo(0, 17); ctx.lineTo(-13, -4);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.65)';
      ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(6, -4); ctx.lineTo(-6, -4);
      ctx.closePath(); ctx.fill();
    } else if (kind === 'coin') {
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b97f1e'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#8a5d10'; ctx.font = '800 13px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('§', 0, 1);
    } else if (kind === 'flag') {
      ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-8, 18); ctx.lineTo(-8, -18); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-8, -18); ctx.lineTo(16, -11); ctx.lineTo(-8, -3);
      ctx.closePath(); ctx.fill();
    } else if (kind === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
        const rad = i % 2 ? 7 : 16;
        const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#b97f1e'; ctx.lineWidth = 1.6; ctx.stroke();
    } else if (kind === 'key') {
      ctx.lineWidth = 4.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-8, 0, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(12, 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 10); ctx.stroke();
    }
    ctx.restore();
  }
}

/**
 * Paint the density layer for one panel: seeded props in three depth
 * bands, a variant tint, foreground corner framing, then the slips.
 */
export function drawDensity(ctx, sceneId, variant, alt) {
  const rand = rng(SCENE_SEED[sceneId] * 57 + variant * 911 + 3);
  const kinds = PROPS[sceneId];
  // Back band: tiny texture everywhere (kills flat colour fields).
  for (let i = 0; i < 115; i++) {
    const [kind, colors] = kinds[Math.floor(rand() * kinds.length)];
    ctx.save(); ctx.globalAlpha = 0.5 + rand() * 0.4;
    prop(ctx, kind, rand() * 560, rand() * 470, 4 + rand() * 6,
      colors[Math.floor(rand() * colors.length)], rand);
    ctx.restore();
  }
  // Mid band: readable props, denser toward the ground line.
  for (let i = 0; i < 46; i++) {
    const [kind, colors] = kinds[Math.floor(rand() * kinds.length)];
    const y = 120 + Math.pow(rand(), 0.7) * 340;
    ctx.save(); ctx.globalAlpha = 0.85;
    prop(ctx, kind, 14 + rand() * 532, y, 7 + rand() * 9,
      colors[Math.floor(rand() * colors.length)], rand);
    ctx.restore();
  }
  // Foreground framing: soft dark corners + a few big silhouettes.
  const vg = ctx.createRadialGradient(280, 235, 240, 280, 235, 430);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(20,14,8,.28)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, 560, 470);
  for (let i = 0; i < 7; i++) {
    const [kind, colors] = kinds[Math.floor(rand() * kinds.length)];
    const edge = rand();
    const x = edge < 0.5 ? rand() * 60 : 500 + rand() * 60;
    ctx.save(); ctx.globalAlpha = 0.9;
    prop(ctx, kind, x, 380 + rand() * 84, 13 + rand() * 10,
      colors[Math.floor(rand() * colors.length)], rand);
    ctx.restore();
  }
  for (const slip of plateSlips(sceneId, variant)) slipObject(ctx, slip, alt);
}
