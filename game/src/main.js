// Gobble Run: The Great Turkey Escape — game state and loop.
// A Thanksgiving runner: you are the turkey. Cross 1,000 metres of
// farm before the farmer, the ovens and one dangling carving knife
// turn you into dinner.

import {
  VIEW_W, VIEW_H, GROUND_Y, PX_PER_METER, TARGET_METERS,
  GRAVITY, JUMP_VELOCITY, JUMP_CUT, DUCK_FALL_BOOST,
  START_SPEED, MAX_SPEED, SPEED_PER_METER,
  START_LIVES, INVULNERABLE_SECS,
  FARMER_START_GAP, FARMER_MAX_GAP, FARMER_RECOVER_PER_SEC, FARMER_HIT_GAIN, FARMER_CORN_LOSS,
  CORN_SCORE, LIFE_SCORE, ESCAPE_BONUS, TURKEY_X,
} from './config.js';
import { World } from './world.js';
import { Input } from './input.js';
import { SoundBank } from './audio.js';
import { drawWorld, drawHUD, drawTitle, drawEnd, drawPaused, turkeyBox } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = new Input(canvas);
const sound = new SoundBank();

const params = new URLSearchParams(location.search);
const shotKind = params.get('shot');
const seed = Number(params.get('seed') ?? 7) || 7;

function loadBest() {
  try {
    return Number(localStorage.getItem('gobble-run-best') ?? 0) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem('gobble-run-best', String(value));
  } catch {
    /* private mode: the best score just lives for the session */
  }
}

function newRun(runSeed) {
  return {
    screen: 'title',
    time: 0,
    world: new World(runSeed),
    distance: 0,
    meters: 0,
    score: 0,
    cornCount: 0,
    lives: START_LIVES,
    speed: START_SPEED,
    farmerGap: FARMER_START_GAP,
    turkey: { lift: 0, vy: 0, ducking: false, runPhase: 0, invuln: 0 },
    endKind: null,
    paused: false,
    muted: false,
    best: loadBest(),
    gobbleTimer: 2.5,
  };
}

let state = newRun(seed);
state.world.update(0, 1800);

function startRun() {
  const best = state.best;
  state = newRun(seed + Math.floor(Math.random() * 100000));
  state.best = best;
  state.screen = 'play';
  state.world.update(0, 1800);
  sound.unlock();
  sound.gobble();
}

function endRun(kind) {
  state.screen = 'end';
  state.endKind = kind;
  if (kind === 'escaped') {
    state.score += ESCAPE_BONUS + state.lives * LIFE_SCORE;
    sound.win();
  } else {
    sound.lose();
  }
  if (state.score > state.best) {
    state.best = state.score;
    saveBest(state.best);
  }
}

function obstacleBox(ob, screenX) {
  if (ob.type === 'knife') {
    // The blade hangs with its tip 58px above the ground (see render).
    return { x: screenX + 3, y: GROUND_Y - 182, w: ob.w - 6, h: 124 };
  }
  return { x: screenX + 5, y: GROUND_Y - ob.h + 5, w: ob.w - 10, h: ob.h - 5 };
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function stumble(ob) {
  const t = state.turkey;
  if (t.invuln > 0 || ob.stumbled) return;
  ob.stumbled = true;
  state.lives -= 1;
  t.invuln = INVULNERABLE_SECS;
  state.farmerGap = Math.max(0, state.farmerGap - FARMER_HIT_GAIN);
  sound.stumble();
  sound.squawk();
  if (state.lives <= 0) endRun('roasted');
  else if (state.farmerGap <= 24) endRun('caught');
}

function updatePlay(dt) {
  const t = state.turkey;
  state.meters = Math.floor(state.distance / PX_PER_METER);
  state.speed = Math.min(MAX_SPEED, START_SPEED + state.meters * SPEED_PER_METER);
  state.distance += state.speed * dt;
  state.score = state.meters + state.cornCount * CORN_SCORE;
  state.world.update(state.distance, 1500);

  // Turkey physics: run, jump (variable height), duck, fall fast.
  t.ducking = input.held.duck;
  if (input.consume('jump') && t.lift === 0) {
    t.vy = JUMP_VELOCITY;
    sound.jump();
  }
  if (input.jumpReleased() && t.vy > 320) t.vy *= JUMP_CUT;
  const gravity = GRAVITY * (t.ducking && t.lift > 0 ? DUCK_FALL_BOOST : 1);
  t.vy -= gravity * dt;
  t.lift += t.vy * dt;
  if (t.lift <= 0) {
    t.lift = 0;
    t.vy = 0;
  }
  t.runPhase += dt * (4 + state.speed * 0.028);
  if (t.invuln > 0) t.invuln -= dt;

  // The farmer: he tires on a clean run and surges on a stumble.
  state.farmerGap = Math.min(FARMER_MAX_GAP, state.farmerGap + FARMER_RECOVER_PER_SEC * dt);
  if (state.farmerGap <= 24) return endRun('caught');

  // Occasional encouragement, turkey-style.
  state.gobbleTimer -= dt;
  if (state.gobbleTimer <= 0) {
    state.gobbleTimer = 3.5 + Math.random() * 3;
    if (Math.random() < 0.4) sound.gobble();
  }

  const tBox = turkeyBox(t);
  for (const ob of state.world.obstacles) {
    const screenX = ob.x - state.distance + TURKEY_X;
    if (screenX < -160 || screenX > VIEW_W + 160) continue;
    if (overlaps(tBox, obstacleBox(ob, screenX))) stumble(ob);
    if (state.screen !== 'play') return;
  }
  const turkeyCx = TURKEY_X + 4;
  const turkeyCy = GROUND_Y - t.lift - 30;
  for (const corn of state.world.corns) {
    const screenX = corn.x - state.distance + TURKEY_X;
    if (Math.abs(screenX - turkeyCx) < 34 && Math.abs(corn.y - turkeyCy) < 48) {
      corn.taken = true;
      state.cornCount += 1;
      state.farmerGap = Math.min(FARMER_MAX_GAP, state.farmerGap + FARMER_CORN_LOSS);
      sound.corn();
    }
  }

  if (state.meters >= TARGET_METERS) endRun('escaped');
}

function update(dt) {
  state.time += dt;
  if (input.consume('mute')) {
    state.muted = !state.muted;
    sound.muted = state.muted;
  }
  if (state.screen === 'title') {
    // The farm scrolls gently behind the title.
    state.distance += 40 * dt;
    state.world.update(state.distance, 1500);
    state.turkey.runPhase += dt * 5;
    if (input.consume('confirm') || input.consume('jump')) startRun();
  } else if (state.screen === 'play') {
    if (input.consume('pause')) state.paused = !state.paused;
    if (!state.paused) updatePlay(dt);
  } else if (state.screen === 'end') {
    state.turkey.runPhase += dt * 3;
    if (input.consume('restart') || input.consume('confirm')) startRun();
  }
  input.clearPresses();
}

function render() {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (state.screen === 'title') drawTitle(ctx, state);
  else if (state.screen === 'end') drawEnd(ctx, state);
  else {
    drawWorld(ctx, state);
    drawHUD(ctx, state);
    if (state.paused) drawPaused(ctx, state);
  }
}

if (shotKind) {
  // Screenshot mode: pose the scene, step it deterministically, freeze.
  stageShot(state, shotKind);
  const step = 1 / 60;
  for (let i = 0; i < 45; i++) {
    state.time += step;
    state.turkey.runPhase += step * 6;
  }
  render();
  window.__shotReady = true;
} else {
  let last = performance.now();
  let acc = 0;
  const STEP = 1 / 120;
  function frame(now) {
    acc += Math.min(0.1, (now - last) / 1000);
    last = now;
    while (acc >= STEP) {
      update(STEP);
      acc -= STEP;
    }
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
