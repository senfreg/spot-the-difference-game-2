// Plate definitions for The Forger's Ledger.
// Four hand-painted scenes, each copied by the forger six times under a
// different light (dawn, noon, dusk, rain, lamplight, festival) with a
// different seeded scatter of props and five fresh slips per copy:
// 24 plates, 10 slips each, 240 slips to catch in the ledger.
// Each slip is a hotspot in 560 x 470 panel space. Base slips are
// painted by the draw-* modules when alt = true; seeded slips come
// from density.js, which paints exactly the hotspots listed here.
import { plateSlips } from './density.js';

const SCENES = [
  {
    id: 'garden',
    name: 'Sakura Tea Garden',
    tagline: 'Blossom, koi and a quiet cup of tea',
    accent: '#c94f72',
    base: [
      { x: 448, y: 64, r: 34, type: 'GONE', clue: 'Something is missing from the morning sky', log: 'The rising sun — painted out' },
      { x: 356, y: 218, r: 32, type: 'REPAINTED', clue: 'A lantern changed its colour', log: 'Stone lantern — repainted crimson' },
      { x: 74, y: 96, r: 38, type: 'REPAINTED', clue: 'One blossom cluster turned pale', log: 'Blossom cluster — bleached pale' },
      { x: 190, y: 420, r: 36, type: 'GONE', clue: 'A koi slipped away from the pond', log: 'Orange koi — slipped away' },
      { x: 438, y: 262, r: 34, type: 'SWAPPED', clue: 'The tea-house curtain is not itself', log: 'Tea-house curtain — swapped cloth' },
      { x: 206, y: 322, r: 34, type: 'EXTRA', clue: 'Someone poured an extra cup', log: 'Extra tea cup — poured by the forger' },
      { x: 402, y: 428, r: 34, type: 'GONE', clue: 'A lily lost its flower', log: 'Lily flower — plucked' },
      { x: 280, y: 338, r: 32, type: 'GONE', clue: 'The bridge lost its golden bead', log: 'Bridge bead — pried off' },
    ],
  },
  {
    id: 'oasis',
    name: 'Desert Oasis Camp',
    tagline: 'Dusk over dunes, palms and a campfire',
    accent: '#c97a2e',
    base: [
      { x: 84, y: 66, r: 36, type: 'SHAPE', clue: 'The early moon changed its face', log: 'Early moon — reshaped' },
      { x: 452, y: 128, r: 36, type: 'COUNT', clue: 'Count the coconuts under the palm', log: 'Coconuts — one short' },
      { x: 238, y: 150, r: 32, type: 'REPAINTED', clue: 'The tent flag flies a new colour', log: 'Tent flag — new colours' },
      { x: 150, y: 348, r: 34, type: 'GONE', clue: 'A clay jar lost its stripe', log: 'Clay jar stripe — scrubbed off' },
      { x: 316, y: 356, r: 36, type: 'GONE', clue: 'The kettle left the campfire', log: 'Campfire kettle — walked off' },
      { x: 66, y: 268, r: 34, type: 'EXTRA', clue: 'The cactus is in bloom — or not', log: 'Cactus bloom — invented' },
      { x: 392, y: 296, r: 38, type: 'SWAPPED', clue: 'The camel wears a different blanket', log: 'Camel blanket — swapped weave' },
      { x: 255, y: 406, r: 36, type: 'GONE', clue: 'The rug pattern lost a diamond', log: 'Rug diamond — unpicked' },
      { x: 478, y: 412, r: 36, type: 'EXTRA', clue: 'Something ripples the oasis pool', log: 'Pool ripple — added rings' },
    ],
  },
  {
    id: 'aurora',
    name: 'Aurora Observatory',
    tagline: 'Northern lights over a snowy hilltop',
    accent: '#3f9a6d',
    base: [
      { x: 118, y: 58, r: 34, type: 'GONE', clue: 'A bright star went out', log: 'Bright star — snuffed out' },
      { x: 486, y: 70, r: 36, type: 'GONE', clue: 'The moon is missing a crater', log: 'Moon crater — filled in' },
      { x: 402, y: 196, r: 36, type: 'MOVED', clue: 'The telescope dome slit moved', log: 'Dome slit — shifted' },
      { x: 150, y: 282, r: 34, type: 'GONE', clue: 'One cabin window went dark', log: 'Cabin window — darkened' },
      { x: 208, y: 168, r: 42, type: 'SHAPE', clue: 'Chimney smoke tells a story', log: 'Chimney smoke — redrawn' },
      { x: 300, y: 252, r: 34, type: 'EXTRA', clue: 'The owl on the branch is awake — or not', log: 'Owl eyes — opened' },
      { x: 96, y: 392, r: 36, type: 'REPAINTED', clue: 'The snowman changed its scarf', log: 'Snowman scarf — repainted' },
      { x: 330, y: 404, r: 38, type: 'REPAINTED', clue: 'The sled got a fresh coat of paint', log: 'Sled — fresh paint' },
      { x: 470, y: 368, r: 34, type: 'GONE', clue: 'A path lantern lost its glow', log: 'Path lantern — unlit' },
      { x: 238, y: 428, r: 34, type: 'COUNT', clue: 'Footprints in the snow, one pair short', log: 'Footprints — one pair short' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef Cove',
    tagline: 'A turtle, a treasure chest and ten secrets',
    accent: '#2e8fb5',
    base: [
      { x: 282, y: 150, r: 42, type: 'SHAPE', clue: 'The turtle shell pattern changed', log: 'Turtle shell — pattern redrawn' },
      { x: 96, y: 104, r: 36, type: 'GONE', clue: 'A jellyfish drifted away', log: 'Jellyfish — drifted off' },
      { x: 452, y: 120, r: 38, type: 'COUNT', clue: 'One fish left the school', log: 'School fish — one missing' },
      { x: 130, y: 356, r: 38, type: 'GONE', clue: 'Coral branches lost their tips', log: 'Coral tips — snapped' },
      { x: 420, y: 382, r: 40, type: 'EXTRA', clue: 'The treasure chest spills differently', log: 'Treasure spill — extra coins' },
      { x: 250, y: 420, r: 34, type: 'REPAINTED', clue: 'A starfish changed colour', log: 'Starfish — repainted' },
      { x: 508, y: 300, r: 34, type: 'COUNT', clue: 'Seaweed sways with one frond less', log: 'Seaweed frond — cut' },
      { x: 356, y: 84, r: 34, type: 'COUNT', clue: 'Bubbles rise — count the big ones', log: 'Big bubbles — one popped' },
      { x: 202, y: 252, r: 38, type: 'MOVED', clue: 'The crab lost a claw wave', log: 'Crab claw — lowered' },
      { x: 64, y: 428, r: 34, type: 'EXTRA', clue: 'A shell on the sand opened', log: 'Sand shell — pried open' },
    ],
  },
];

export const LIGHTS = [
  { name: 'Dawn Copy', tint: 'rgba(255,150,140,.13)' },
  { name: 'Noon Copy', tint: 'rgba(255,240,190,.07)' },
  { name: 'Dusk Copy', tint: 'rgba(240,140,60,.15)' },
  { name: 'Rain Copy', tint: 'rgba(90,120,170,.17)' },
  { name: 'Lamplight Copy', tint: 'rgba(255,190,90,.16)' },
  { name: 'Festival Copy', tint: 'rgba(255,210,80,.11)' },
];

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
  'XXI', 'XXII', 'XXIII', 'XXIV'];

function buildPlates() {
  const plates = [];
  for (let variant = 0; variant < LIGHTS.length; variant++) {
    for (const scene of SCENES) {
      const start = (variant * 3) % scene.base.length;
      const base = Array.from({ length: 5 }, (_, k) => scene.base[(start + k) % scene.base.length]);
      const seeded = plateSlips(scene.id, variant)
        .map(({ x, y, r, type, clue, log }) => ({ x, y, r, type, clue, log }));
      plates.push({
        id: scene.id,
        variant,
        plate: plates.length + 1,
        roman: ROMAN[plates.length],
        name: scene.name,
        light: LIGHTS[variant].name,
        tint: LIGHTS[variant].tint,
        tagline: scene.tagline,
        accent: scene.accent,
        seconds: 170 + variant * 12,
        diffs: [...base, ...seeded],
      });
    }
  }
  return plates;
}

export const LEVELS = buildPlates();
export const TOTAL_PLATES = LEVELS.length;
export const TOTAL_SLIPS = LEVELS.reduce((n, l) => n + l.diffs.length, 0);
