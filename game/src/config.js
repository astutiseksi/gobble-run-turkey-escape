// Gobble Run: The Great Turkey Escape — tuning constants.
// Every number that shapes how a run feels lives here, so the rest of
// the code can stay about behaviour instead of magic values.

export const VIEW_W = 960;
export const VIEW_H = 540;
export const GROUND_Y = 452; // top edge of the dirt strip the cast runs on

export const PX_PER_METER = 50; // world pixels that make one HUD metre
export const TARGET_METERS = 1000; // reach this and the turkey is free

export const GRAVITY = 2600; // px/s^2 pulling the turkey back to earth
export const JUMP_VELOCITY = 1010; // px/s of upward launch on a full jump
export const JUMP_CUT = 0.45; // releasing jump early keeps this much rise
export const DUCK_FALL_BOOST = 1.9; // gravity multiplier while ducking mid-air

export const START_SPEED = 330; // px/s the run opens at
export const MAX_SPEED = 660; // px/s the run never exceeds
export const SPEED_PER_METER = 0.16; // px/s gained for every metre survived

export const START_LIVES = 3;
export const INVULNERABLE_SECS = 1.3; // grace period after a stumble

export const FARMER_START_GAP = 170; // px behind the turkey at the start
export const FARMER_MAX_GAP = 330; // the farmer never trails further than this
export const FARMER_RECOVER_PER_SEC = 7; // px/s he falls back on a clean run
export const FARMER_HIT_GAIN = 115; // px he gains when the turkey stumbles
export const FARMER_CORN_LOSS = 9; // px he loses when the turkey grabs corn

export const CORN_SCORE = 25;
export const LIFE_SCORE = 100; // per spare life on a successful escape
export const ESCAPE_BONUS = 500;

export const TURKEY_X = 250; // the turkey's fixed screen position
