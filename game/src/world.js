// World generation: the run's obstacles, corn and scenery, all laid
// out from one seeded RNG so a seed always builds the same farm.
// Obstacles are placed in patterns with fair gaps — the faster the
// turkey runs, the more room each pattern leaves behind it.

import { GROUND_Y } from './config.js';
import { makeRng, randInt, randRange, pick } from './random.js';

export const OBSTACLE_DEFS = {
  oven: { w: 68, h: 80, label: 'oven' },
  fence: { w: 76, h: 54, label: 'fence' },
  hay: { w: 60, h: 48, label: 'hay bale' },
  knife: { w: 30, h: 124, label: 'carving knife' }, // hangs from a rope; duck!
};

const GROUND_TYPES = ['oven', 'fence', 'hay'];

export class World {
  constructor(seed) {
    this.rng = makeRng(seed);
    this.obstacles = [];
    this.corns = [];
    this.nextSpawnX = 1150; // a calm opening stretch before the first hazard
    this.bands = new Map(); // scenery cache, keyed by band index
  }

  // Generate everything up to `distance + ahead`, and forget whatever
  // has scrolled far behind the turkey.
  update(distance, ahead) {
    while (this.nextSpawnX < distance + ahead) this.spawnPattern(this.nextSpawnX);
    const cutoff = distance - 420;
    this.obstacles = this.obstacles.filter((o) => o.x + o.w > cutoff);
    this.corns = this.corns.filter((c) => !c.taken && c.x > cutoff);
  }

  spawnPattern(x) {
    const rng = this.rng;
    const roll = rng();
    if (roll < 0.34) {
      // One ground obstacle, sometimes with a corn arc over the top.
      const type = pick(rng, GROUND_TYPES);
      const def = OBSTACLE_DEFS[type];
      this.obstacles.push({ type, x, w: def.w, h: def.h, stumbled: false });
      if (rng() < 0.55) this.cornArc(x + def.w / 2, def.h);
      this.nextSpawnX = x + def.w + randInt(rng, 340, 560);
    } else if (roll < 0.52) {
      // The hanging carving knife: duck, and snack on the corn below.
      const def = OBSTACLE_DEFS.knife;
      this.obstacles.push({ type: 'knife', x, w: def.w, h: def.h, stumbled: false });
      for (let i = 0; i < 3; i++) this.corns.push({ x: x - 26 + i * 42, y: GROUND_Y - 24, taken: false, phase: rng() * 6.28 });
      this.nextSpawnX = x + def.w + randInt(rng, 330, 520);
    } else if (roll < 0.72) {
      // A pair of ground obstacles with one honest jump between them.
      const first = pick(rng, GROUND_TYPES);
      const second = pick(rng, GROUND_TYPES);
      const d1 = OBSTACLE_DEFS[first];
      const d2 = OBSTACLE_DEFS[second];
      this.obstacles.push({ type: first, x, w: d1.w, h: d1.h, stumbled: false });
      this.obstacles.push({ type: second, x: x + d1.w + 215, w: d2.w, h: d2.h, stumbled: false });
      this.nextSpawnX = x + d1.w + 215 + d2.w + randInt(rng, 360, 560);
    } else if (roll < 0.88) {
      // A low corn trail — free points, and a breath between hazards.
      const n = randInt(rng, 4, 6);
      for (let i = 0; i < n; i++) this.corns.push({ x: x + i * 46, y: GROUND_Y - 24, taken: false, phase: rng() * 6.28 });
      this.nextSpawnX = x + n * 46 + randInt(rng, 300, 480);
    } else {
      // A high corn trail that pays only if the turkey jumps for it.
      const n = randInt(rng, 3, 5);
      for (let i = 0; i < n; i++) this.corns.push({ x: x + i * 46, y: GROUND_Y - 118, taken: false, phase: rng() * 6.28 });
      this.nextSpawnX = x + n * 46 + randInt(rng, 320, 500);
    }
  }

  cornArc(centerX, obstacleH) {
    const topY = GROUND_Y - obstacleH - 66;
    for (let i = -2; i <= 2; i++) {
      const lift = (2 - Math.abs(i)) * 13;
      this.corns.push({ x: centerX + i * 44, y: topY - lift + 26, taken: false, phase: this.rng() * 6.28 });
    }
  }

  // Deterministic scenery for one 1200px band of world, per layer.
  // layer 0: clouds · 1: far trees & hills · 2: near fence & corn rows
  sceneryBand(layer, bandIndex) {
    const key = `${layer}:${bandIndex}`;
    if (this.bands.has(key)) return this.bands.get(key);
    const rng = makeRng(bandIndex * 7919 + layer * 131 + 17);
    const base = bandIndex * 1200;
    const items = [];
    if (layer === 0) {
      for (let i = 0, n = randInt(rng, 1, 3); i < n; i++) {
        items.push({ kind: 'cloud', x: base + randRange(rng, 0, 1100), y: randRange(rng, 28, 130), s: randRange(rng, 0.7, 1.5) });
      }
    } else if (layer === 1) {
      for (let i = 0, n = randInt(rng, 2, 4); i < n; i++) {
        items.push({ kind: 'tree', x: base + randRange(rng, 0, 1150), s: randRange(rng, 0.8, 1.4) });
      }
      if (bandIndex % 5 === 2) items.push({ kind: 'barn', x: base + 260, s: 1 });
      if (bandIndex % 7 === 4) items.push({ kind: 'windmill', x: base + 700, s: 1 });
    } else {
      for (let x = base; x < base + 1200; x += 150) items.push({ kind: 'post', x, s: 1 });
      for (let i = 0, n = randInt(rng, 3, 6); i < n; i++) {
        items.push({ kind: 'cornstalk', x: base + randRange(rng, 0, 1180), s: randRange(rng, 0.8, 1.25) });
      }
    }
    this.bands.set(key, items);
    return items;
  }
}
