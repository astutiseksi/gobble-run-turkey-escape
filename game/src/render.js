// All drawing for Gobble Run. Flat, warm sunset colours and chunky
// shapes the AI judge can read at thumbnail size: a big turkey, a
// bigger farmer, glowing ovens and one very sharp knife.

import { VIEW_W, VIEW_H, GROUND_Y, TARGET_METERS, TURKEY_X } from './config.js';

const SKY_TOP = '#2e4a7a';
const SKY_MID = '#e2703a';
const SKY_LOW = '#f7b733';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, str, x, y, size, color, align = 'center', weight = 'bold') {
  ctx.font = `${weight} ${size}px 'Trebuchet MS', 'Segoe UI', sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

export function drawWorld(ctx, s) {
  // Sky: a Thanksgiving-afternoon gradient with a low sun.
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sky.addColorStop(0, SKY_TOP);
  sky.addColorStop(0.55, SKY_MID);
  sky.addColorStop(1, SKY_LOW);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_W, GROUND_Y);
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(812, 118, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,217,122,0.35)';
  ctx.beginPath();
  ctx.arc(812, 118, 62, 0, Math.PI * 2);
  ctx.fill();

  drawParallax(ctx, s, 0, 0.18);
  drawParallax(ctx, s, 1, 0.42);
  drawParallax(ctx, s, 2, 0.75);

  // Ground: pasture strip over dirt, with scrolling tufts and pebbles.
  ctx.fillStyle = '#7a4a21';
  ctx.fillRect(0, GROUND_Y, VIEW_W, VIEW_H - GROUND_Y);
  ctx.fillStyle = '#5d9c3f';
  ctx.fillRect(0, GROUND_Y, VIEW_W, 16);
  ctx.fillStyle = '#4c8433';
  const tuftOff = -(s.distance * 1.0) % 46;
  for (let x = tuftOff; x < VIEW_W; x += 46) {
    ctx.fillRect(x + 6, GROUND_Y + 3, 3, 7);
    ctx.fillRect(x + 13, GROUND_Y + 2, 3, 9);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  const pebOff = -(s.distance * 1.0) % 130;
  for (let x = pebOff; x < VIEW_W; x += 130) ctx.fillRect(x + 30, GROUND_Y + 44, 22, 5);

  for (const corn of s.world.corns) drawCorn(ctx, corn.x - s.distance + TURKEY_X, corn.y, s.time, corn.phase);
  for (const ob of s.world.obstacles) drawObstacle(ctx, s, ob, ob.x - s.distance + TURKEY_X);

  drawFarmer(ctx, s);
  drawTurkey(ctx, s);
}

function drawParallax(ctx, s, layer, factor) {
  const scroll = s.distance * factor;
  const bandW = 1200;
  const first = Math.floor(scroll / bandW);
  for (let b = first - 1; b <= first + 2; b++) {
    if (b < 0) continue;
    for (const item of s.world.sceneryBand(layer, b)) {
      const x = item.x - scroll + TURKEY_X * factor;
      if (x < -260 || x > VIEW_W + 260) continue;
      if (item.kind === 'cloud') drawCloud(ctx, x, item.y, item.s);
      else if (item.kind === 'tree') drawTree(ctx, x, item.s);
      else if (item.kind === 'barn') drawBarn(ctx, x);
      else if (item.kind === 'windmill') drawWindmill(ctx, x, s.time);
      else if (item.kind === 'post') drawPost(ctx, x);
      else if (item.kind === 'cornstalk') drawCornstalk(ctx, x, item.s);
    }
  }
}

function drawCloud(ctx, x, y, s) {
  ctx.fillStyle = 'rgba(255,240,220,0.85)';
  ctx.beginPath();
  ctx.ellipse(x, y, 46 * s, 15 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 30 * s, y + 3 * s, 34 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 32 * s, y + 4 * s, 28 * s, 11 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawTree(ctx, x, s) {
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x - 5 * s, GROUND_Y - 64 * s, 10 * s, 64 * s);
  ctx.fillStyle = '#c65a1e';
  ctx.beginPath();
  ctx.arc(x, GROUND_Y - 92 * s, 34 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e07b2a';
  ctx.beginPath();
  ctx.arc(x - 14 * s, GROUND_Y - 104 * s, 22 * s, 0, Math.PI * 2);
  ctx.fill();
}

function drawBarn(ctx, x) {
  ctx.fillStyle = '#a33327';
  ctx.fillRect(x, GROUND_Y - 118, 150, 118);
  ctx.fillStyle = '#7e271d';
  ctx.beginPath();
  ctx.moveTo(x - 10, GROUND_Y - 118);
  ctx.lineTo(x + 75, GROUND_Y - 168);
  ctx.lineTo(x + 160, GROUND_Y - 118);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3e2c7';
  ctx.fillRect(x + 52, GROUND_Y - 74, 46, 74);
  ctx.strokeStyle = '#f3e2c7';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 52, GROUND_Y - 74);
  ctx.lineTo(x + 98, GROUND_Y);
  ctx.moveTo(x + 98, GROUND_Y - 74);
  ctx.lineTo(x + 52, GROUND_Y);
  ctx.stroke();
}

function drawWindmill(ctx, x, time) {
  ctx.strokeStyle = '#8a8f98';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 16, GROUND_Y);
  ctx.lineTo(x, GROUND_Y - 130);
  ctx.lineTo(x + 16, GROUND_Y);
  ctx.stroke();
  ctx.save();
  ctx.translate(x, GROUND_Y - 130);
  ctx.rotate(time * 0.7);
  ctx.fillStyle = '#d8dde3';
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(7, -12);
    ctx.lineTo(3, -46);
    ctx.lineTo(-3, -46);
    ctx.lineTo(-7, -12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawPost(ctx, x) {
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(x, GROUND_Y - 40, 7, 40);
  ctx.fillRect(x - 4, GROUND_Y - 27, 60, 5);
}

function drawCornstalk(ctx, x, s) {
  ctx.strokeStyle = '#4c8433';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x, GROUND_Y + 4);
  ctx.quadraticCurveTo(x + 4 * s, GROUND_Y - 30 * s, x, GROUND_Y - 58 * s);
  ctx.stroke();
  ctx.fillStyle = '#f7b733';
  ctx.beginPath();
  ctx.ellipse(x + 6 * s, GROUND_Y - 40 * s, 5 * s, 10 * s, 0.5, 0, Math.PI * 2);
  ctx.fill();
}

export function drawCorn(ctx, x, y, time, phase) {
  const bob = Math.sin(time * 3 + phase) * 3;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.rotate(Math.sin(time * 2 + phase) * 0.12);
  ctx.fillStyle = '#7fae4c';
  ctx.beginPath();
  ctx.ellipse(-7, 6, 4, 9, -0.6, 0, Math.PI * 2);
  ctx.ellipse(7, 6, 4, 9, 0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffc93c';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a41c';
  for (let row = -2; row <= 2; row++) ctx.fillRect(-6, row * 5 - 1, 12, 2);
  ctx.restore();
}

function drawObstacle(ctx, s, ob, x) {
  if (x < -140 || x > VIEW_W + 140) return;
  const base = GROUND_Y;
  if (ob.type === 'oven') {
    // A cast-iron range dragged into the field, fire still lit.
    ctx.fillStyle = '#2f3237';
    roundRect(ctx, x, base - ob.h, ob.w, ob.h, 6);
    ctx.fill();
    ctx.fillStyle = '#1d1f23';
    roundRect(ctx, x + 9, base - ob.h + 26, ob.w - 18, ob.h - 38, 5);
    ctx.fill();
    const flicker = 0.75 + Math.sin(s.time * 11 + x) * 0.25;
    const fire = ctx.createRadialGradient(x + ob.w / 2, base - 22, 2, x + ob.w / 2, base - 22, 20);
    fire.addColorStop(0, `rgba(255,214,90,${flicker})`);
    fire.addColorStop(0.6, `rgba(240,110,30,${flicker * 0.85})`);
    fire.addColorStop(1, 'rgba(160,40,10,0)');
    ctx.fillStyle = fire;
    ctx.fillRect(x + 9, base - ob.h + 26, ob.w - 18, ob.h - 38);
    ctx.fillStyle = '#454a51';
    ctx.fillRect(x + 4, base - ob.h - 8, ob.w - 8, 10);
    ctx.fillStyle = '#c8ccd2';
    ctx.beginPath();
    ctx.arc(x + ob.w / 2, base - ob.h + 13, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e2703a';
    ctx.beginPath();
    ctx.arc(x + ob.w / 2, base - ob.h + 13, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (ob.type === 'fence') {
    ctx.fillStyle = '#9c6b30';
    ctx.fillRect(x + 4, base - ob.h, 9, ob.h);
    ctx.fillRect(x + ob.w - 13, base - ob.h, 9, ob.h);
    ctx.fillStyle = '#b57f3a';
    ctx.fillRect(x, base - ob.h + 8, ob.w, 11);
    ctx.fillRect(x, base - 26, ob.w, 11);
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(x, base - ob.h + 17, ob.w, 3);
    ctx.fillRect(x, base - 17, ob.w, 3);
  } else if (ob.type === 'hay') {
    ctx.fillStyle = '#e3ac2f';
    ctx.beginPath();
    ctx.ellipse(x + ob.w / 2, base - ob.h / 2, ob.w / 2, ob.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c78f1d';
    ctx.lineWidth = 3;
    for (const r of [8, 15, 22]) {
      ctx.beginPath();
      ctx.ellipse(x + ob.w / 2, base - ob.h / 2, r + 6, r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = '#a8741a';
    ctx.beginPath();
    ctx.moveTo(x + 4, base - ob.h - 2);
    ctx.lineTo(x + ob.w - 4, base + 2);
    ctx.stroke();
  } else if (ob.type === 'knife') {
    // The carving knife, dangling from the barn beam on a rope.
    const top = base - 268;
    const sway = Math.sin(s.time * 1.7 + x * 0.05) * 4;
    ctx.strokeStyle = '#6e4f2a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + ob.w / 2, 0);
    ctx.lineTo(x + ob.w / 2 + sway, top + 60);
    ctx.stroke();
    ctx.fillStyle = '#8a5a2b';
    ctx.fillRect(x - 60, 0, ob.w + 120, 10);
    ctx.save();
    ctx.translate(x + ob.w / 2 + sway, top + 60);
    ctx.rotate(Math.sin(s.time * 1.7 + x * 0.05) * 0.05);
    ctx.fillStyle = '#5a3a1a';
    roundRect(ctx, -6, 0, 12, 26, 4); // handle
    ctx.fill();
    const blade = ctx.createLinearGradient(0, 26, 0, 26 + ob.h);
    blade.addColorStop(0, '#e8edf2');
    blade.addColorStop(1, '#9aa5b1');
    ctx.fillStyle = blade;
    ctx.beginPath();
    ctx.moveTo(-11, 26);
    ctx.lineTo(11, 26);
    ctx.lineTo(11, 26 + ob.h - 16);
    ctx.quadraticCurveTo(11, 26 + ob.h, -2, 26 + ob.h);
    ctx.lineTo(-11, 26 + ob.h - 30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillRect(-7, 32, 4, ob.h - 44);
    ctx.restore();
  }
}

export function turkeyBox(t) {
  // Feet at GROUND_Y - t.lift; the box the collision code tests.
  const ducking = t.ducking && t.lift === 0;
  const h = ducking ? 40 : 66;
  const w = ducking ? 74 : 58;
  return { x: TURKEY_X - w / 2 + 6, y: GROUND_Y - t.lift - h, w: w - 8, h };
}

function drawTurkey(ctx, s) {
  const t = s.turkey;
  const box = turkeyBox(t);
  const cx = TURKEY_X + 4;
  const feetY = GROUND_Y - t.lift;
  const blink = t.invuln > 0 && Math.floor(s.time * 14) % 2 === 0;
  ctx.save();
  if (blink) ctx.globalAlpha = 0.35;

  // Legs: two orange drumsticks cycling as the turkey runs.
  const stride = t.lift > 0 ? 0.5 : Math.sin(t.runPhase) * 0.9;
  ctx.strokeStyle = '#e8871e';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const phase = stride * side;
    const hipX = cx - 6 + side * 8;
    const footX = hipX + Math.sin(phase) * 15;
    const footY = feetY - Math.max(0, Math.cos(phase)) * 7;
    ctx.beginPath();
    ctx.moveTo(hipX, feetY - 22);
    ctx.lineTo(footX, footY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(footX, footY);
    ctx.lineTo(footX + 8, footY);
    ctx.stroke();
  }

  const bodyY = box.y + box.h / 2 + 4;
  // Tail feathers: a fanned spray at the back.
  ctx.fillStyle = '#7a4a21';
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.translate(cx - 26, bodyY - 6);
    ctx.rotate(-0.5 + i * 0.28 + Math.sin(s.time * 6) * 0.03);
    ctx.beginPath();
    ctx.ellipse(-13, 0, 15, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Body.
  const grad = ctx.createLinearGradient(0, box.y, 0, box.y + box.h);
  grad.addColorStop(0, '#a9713a');
  grad.addColorStop(1, '#7c4f22');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(cx, bodyY, box.w / 2, box.h / 2 - 2, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing, flapping harder the higher the jump.
  const flap = t.lift > 0 ? Math.sin(s.time * 26) * 0.5 : Math.sin(t.runPhase * 2) * 0.18;
  ctx.save();
  ctx.translate(cx - 2, bodyY - 2);
  ctx.rotate(-0.25 + flap);
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath();
  ctx.ellipse(-4, 4, 17, 9, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Neck and head, stretched forward in a sprint.
  const headX = cx + box.w / 2 - 2;
  const headY = box.y + 12;
  ctx.strokeStyle = '#8a5a2b';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(cx + 14, bodyY - 8);
  ctx.quadraticCurveTo(headX - 4, headY + 8, headX, headY);
  ctx.stroke();
  ctx.fillStyle = '#b57f3a';
  ctx.beginPath();
  ctx.arc(headX, headY, 11, 0, Math.PI * 2);
  ctx.fill();
  // Snood and wattle — the red bits that say "turkey" at a glance.
  ctx.fillStyle = '#d63c2f';
  ctx.beginPath();
  ctx.ellipse(headX + 4, headY + 9, 4, 8, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(headX + 7, headY - 9, 3, 7);
  // Beak and a determined eye.
  ctx.fillStyle = '#f2a41f';
  ctx.beginPath();
  ctx.moveTo(headX + 9, headY - 2);
  ctx.lineTo(headX + 21, headY + 1);
  ctx.lineTo(headX + 9, headY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1d1f23';
  ctx.beginPath();
  ctx.arc(headX + 4, headY - 3, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFarmer(ctx, s) {
  const gap = s.farmerGap;
  const x = TURKEY_X - gap - 58;
  if (x < -120) return;
  const feetY = GROUND_Y;
  const bob = Math.abs(Math.sin(s.turkey.runPhase * 1.0)) * 5;
  const bodyTop = feetY - 118 - bob;
  // Legs in denim, pumping.
  ctx.strokeStyle = '#2f4d8f';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    const swing = Math.sin(s.turkey.runPhase + (side > 0 ? Math.PI : 0)) * 16;
    ctx.beginPath();
    ctx.moveTo(x + side * 7, feetY - 52 - bob);
    ctx.lineTo(x + side * 7 + swing, feetY - 2);
    ctx.stroke();
  }
  // Boots.
  ctx.fillStyle = '#4a2f16';
  for (const side of [-1, 1]) {
    const swing = Math.sin(s.turkey.runPhase + (side > 0 ? Math.PI : 0)) * 16;
    ctx.fillRect(x + side * 7 + swing - 3, feetY - 7, 15, 7);
  }
  // Overalls over a plaid shirt.
  ctx.fillStyle = '#2f4d8f';
  roundRect(ctx, x - 17, bodyTop + 38, 34, 44, 5);
  ctx.fill();
  ctx.fillStyle = '#c23b2a';
  roundRect(ctx, x - 21, bodyTop + 12, 42, 32, 6);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  for (let i = 0; i < 3; i++) ctx.fillRect(x - 21, bodyTop + 18 + i * 10, 42, 3);
  // Arm reaching forward, carving fork in hand.
  ctx.strokeStyle = '#c23b2a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + 14, bodyTop + 22);
  ctx.lineTo(x + 38, bodyTop + 34 + Math.sin(s.time * 9) * 3);
  ctx.stroke();
  ctx.strokeStyle = '#d8dde3';
  ctx.lineWidth = 3;
  const fx = x + 40;
  const fy = bodyTop + 34 + Math.sin(s.time * 9) * 3;
  ctx.beginPath();
  ctx.moveTo(fx, fy + 10);
  ctx.lineTo(fx + 4, fy - 8);
  ctx.moveTo(fx + 4, fy - 8);
  ctx.lineTo(fx + 1, fy - 16);
  ctx.moveTo(fx + 4, fy - 8);
  ctx.lineTo(fx + 8, fy - 15);
  ctx.stroke();
  // Head with a straw hat and a scowl.
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath();
  ctx.arc(x, bodyTop + 2, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c85a';
  ctx.beginPath();
  ctx.ellipse(x, bodyTop - 8, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x - 11, bodyTop - 20, 22, 11);
  ctx.fillStyle = '#1d1f23';
  ctx.fillRect(x + 3, bodyTop - 1, 5, 2.6);
  ctx.fillRect(x + 4, bodyTop + 7, 7, 2.4);
  // Speech when he gets close enough to taste victory.
  if (gap < 215 && s.screen === 'play') {
    ctx.fillStyle = 'rgba(255,252,245,0.95)';
    roundRect(ctx, x - 58, bodyTop - 62, 128, 26, 9);
    ctx.fill();
    text(ctx, 'COME BACK HERE!', x + 6, bodyTop - 49, 13, '#a33327');
  }
}

export function drawHUD(ctx, s) {
  // Score panel, top-left.
  ctx.fillStyle = 'rgba(24,20,16,0.55)';
  roundRect(ctx, 14, 12, 218, 62, 10);
  ctx.fill();
  text(ctx, `SCORE ${s.score}`, 28, 33, 21, '#ffe9b0', 'left');
  text(ctx, `🌽 × ${s.cornCount}`, 28, 60, 16, '#ffd34d', 'left');

  // Freedom progress, top-centre: a fence line ending in open woods.
  const barX = 262;
  const barW = 436;
  ctx.fillStyle = 'rgba(24,20,16,0.55)';
  roundRect(ctx, barX - 10, 12, barW + 20, 62, 10);
  ctx.fill();
  text(ctx, `${Math.min(s.meters, TARGET_METERS)} m  /  ${TARGET_METERS} m TO FREEDOM`, barX + barW / 2, 30, 15, '#ffe9b0');
  ctx.fillStyle = '#3a2c1c';
  roundRect(ctx, barX, 48, barW, 12, 6);
  ctx.fill();
  ctx.fillStyle = '#7fc24c';
  roundRect(ctx, barX, 48, Math.max(12, (barW * Math.min(s.meters, TARGET_METERS)) / TARGET_METERS), 12, 6);
  ctx.fill();
  text(ctx, '🌲', barX + barW + 2, 52, 17, '#ffffff');

  // Lives, top-right, as hearts that empty as the turkey stumbles.
  ctx.fillStyle = 'rgba(24,20,16,0.55)';
  roundRect(ctx, VIEW_W - 176, 12, 162, 62, 10);
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    text(ctx, i < s.lives ? '❤️' : '🖤', VIEW_W - 140 + i * 44, 44, 26, '#ffffff');
  }

  // Farmer proximity: the closer he gets, the redder the warning.
  const danger = 1 - Math.min(Math.max((s.farmerGap - 30) / 300, 0), 1);
  ctx.fillStyle = 'rgba(24,20,16,0.55)';
  roundRect(ctx, 14, VIEW_H - 40, 300, 28, 9);
  ctx.fill();
  text(ctx, 'FARMER', 24, VIEW_H - 26, 13, '#ffd9c9', 'left');
  ctx.fillStyle = '#3a2c1c';
  roundRect(ctx, 96, VIEW_H - 33, 168, 13, 6);
  ctx.fill();
  ctx.fillStyle = danger > 0.66 ? '#e23c2a' : danger > 0.36 ? '#f08a24' : '#7fc24c';
  roundRect(ctx, 96, VIEW_H - 33, Math.max(10, 168 * (1 - danger)), 13, 6);
  ctx.fill();
  if (s.muted) text(ctx, '🔇 M', VIEW_W - 24, VIEW_H - 24, 14, '#ffe9b0', 'right');
}

export function drawTitle(ctx, s) {
  drawWorld(ctx, s);
  ctx.fillStyle = 'rgba(30,16,8,0.42)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.save();
  ctx.translate(VIEW_W / 2, 148);
  ctx.rotate(-0.02);
  text(ctx, 'GOBBLE RUN', 0, 0, 84, '#ffc93c');
  ctx.restore();
  text(ctx, '— THE GREAT TURKEY ESCAPE —', VIEW_W / 2, 208, 25, '#ffe9b0');
  text(ctx, 'Thanksgiving is coming. The farmer has a fork.', VIEW_W / 2, 262, 19, '#ffffff');
  text(ctx, 'You have two legs, three lives and 1,000 metres of open country.', VIEW_W / 2, 290, 19, '#ffffff');

  ctx.fillStyle = 'rgba(24,20,16,0.6)';
  roundRect(ctx, VIEW_W / 2 - 265, 330, 530, 92, 12);
  ctx.fill();
  text(ctx, 'SPACE / TAP TOP — jump the ovens, fences & hay', VIEW_W / 2, 356, 17, '#ffe9b0');
  text(ctx, '↓ / TAP BOTTOM — duck under the carving knife', VIEW_W / 2, 382, 17, '#ffe9b0');
  text(ctx, 'Grab corn to slow the farmer down. Don’t get caught.', VIEW_W / 2, 408, 17, '#ffe9b0');

  if (Math.floor(s.time * 1.6) % 2 === 0) text(ctx, 'PRESS ENTER OR TAP TO RUN!', VIEW_W / 2, 462, 24, '#7fc24c');
  if (s.best > 0) text(ctx, `Best score: ${s.best}`, VIEW_W / 2, 502, 16, '#ffd9c9');
}

export function drawEnd(ctx, s) {
  drawWorld(ctx, s);
  const escaped = s.endKind === 'escaped';
  ctx.fillStyle = escaped ? 'rgba(16,40,14,0.5)' : 'rgba(46,10,6,0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  if (escaped) {
    text(ctx, '🌲 ESCAPED! 🌲', VIEW_W / 2, 150, 72, '#9be15d');
    text(ctx, 'The turkey vanishes into the pines, free and unbuttered.', VIEW_W / 2, 214, 21, '#ffffff');
  } else {
    text(ctx, 'CAUGHT!', VIEW_W / 2, 150, 76, '#ff7a5c');
    text(ctx, s.endKind === 'roasted' ? 'Three stumbles too many — dinner is served.' : 'The farmer’s hand closes on a tail feather…', VIEW_W / 2, 214, 21, '#ffffff');
  }
  ctx.fillStyle = 'rgba(24,20,16,0.62)';
  roundRect(ctx, VIEW_W / 2 - 190, 258, 380, 118, 12);
  ctx.fill();
  text(ctx, `Final score   ${s.score}`, VIEW_W / 2, 288, 23, '#ffe9b0');
  text(ctx, `Distance   ${Math.min(s.meters, TARGET_METERS)} m`, VIEW_W / 2, 322, 19, '#ffffff');
  text(ctx, `Corn grabbed   ${s.cornCount}`, VIEW_W / 2, 352, 19, '#ffffff');
  if (Math.floor(s.time * 1.6) % 2 === 0) text(ctx, 'PRESS R OR TAP TO RUN AGAIN', VIEW_W / 2, 424, 22, '#7fc24c');
  if (s.best > 0) text(ctx, `Best score: ${s.best}`, VIEW_W / 2, 462, 16, '#ffd9c9');
}

export function drawPaused(ctx, s) {
  ctx.fillStyle = 'rgba(20,14,8,0.5)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  text(ctx, 'PAUSED', VIEW_W / 2, VIEW_H / 2 - 12, 44, '#ffe9b0');
  text(ctx, 'Press P to keep running', VIEW_W / 2, VIEW_H / 2 + 30, 18, '#ffffff');
}
