// Staged scenes for the entry's screenshots. The screenshot harness
// loads the game with ?shot=<name>&seed=7; main.js builds a normal run,
// hands it here to pose, advances it in fixed steps and freezes it.
// Every pose is a real game state — the same code a player runs.

import { GROUND_Y, TURKEY_X } from './config.js';

function placeAhead(state, type, aheadPx, h) {
  state.world.obstacles.push({ type, x: state.distance + aheadPx, w: type === 'knife' ? 30 : 68, h, stumbled: false });
}

export function stageShot(state, kind) {
  const w = state.world;
  if (kind === 'title') {
    state.screen = 'title';
    state.distance = 900;
    w.update(state.distance, 1600);
    state.turkey.runPhase = 2.2;
    return;
  }
  if (kind === 'chase') {
    // Mid-run: the farmer is right on the turkey's tail, an oven looms.
    state.screen = 'play';
    state.distance = 12400;
    w.update(state.distance, 1600);
    state.meters = 248;
    state.cornCount = 6;
    state.score = 248 + 6 * 25;
    state.farmerGap = 118;
    state.turkey.runPhase = 4.4;
    placeAhead(state, 'oven', 330, 80);
    w.corns.push({ x: state.distance + 210, y: GROUND_Y - 24, taken: false, phase: 1 });
    w.corns.push({ x: state.distance + 256, y: GROUND_Y - 24, taken: false, phase: 2 });
    return;
  }
  if (kind === 'oven') {
    // The turkey mid-leap over a lit oven, chasing the corn arc.
    state.screen = 'play';
    state.distance = 26800;
    w.update(state.distance, 1600);
    state.meters = 536;
    state.cornCount = 11;
    state.score = 536 + 11 * 25;
    state.farmerGap = 205;
    state.turkey.lift = 108;
    state.turkey.vy = 120;
    state.turkey.runPhase = 1.2;
    placeAhead(state, 'oven', 66, 80);
    for (let i = -1; i <= 2; i++) {
      w.corns.push({ x: state.distance + 66 + i * 46, y: GROUND_Y - 196 + Math.abs(i) * 12, taken: false, phase: i });
    }
    return;
  }
  if (kind === 'end') {
    state.screen = 'end';
    state.endKind = 'escaped';
    state.distance = 50000;
    w.update(state.distance, 1600);
    state.meters = 1000;
    state.cornCount = 23;
    state.lives = 2;
    state.score = 1000 + 23 * 25 + 500 + 2 * 100;
    state.best = state.score;
    state.farmerGap = 260;
    state.turkey.runPhase = 3.1;
    return;
  }
  // Unknown shot name: fall back to the title pose.
  state.screen = 'title';
}
