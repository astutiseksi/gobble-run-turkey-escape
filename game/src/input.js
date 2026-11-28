// Keyboard, mouse and touch input. The game polls `held` for ducking
// and consumes one-shot presses through `pressed`, so a held key can
// never queue up a second jump by accident.

const JUMP_KEYS = new Set(['Space', 'ArrowUp', 'KeyW']);
const DUCK_KEYS = new Set(['ArrowDown', 'KeyS']);

export class Input {
  constructor(canvas) {
    this.held = { jump: false, duck: false };
    this.pressed = { jump: false, duck: false, confirm: false, restart: false, pause: false, mute: false };
    this._jumpWasHeld = false;

    window.addEventListener('keydown', (event) => {
      if (JUMP_KEYS.has(event.code)) {
        if (!this.held.jump && !event.repeat) this.pressed.jump = true;
        this.held.jump = true;
        event.preventDefault();
      }
      if (DUCK_KEYS.has(event.code)) {
        if (!this.held.duck && !event.repeat) this.pressed.duck = true;
        this.held.duck = true;
        event.preventDefault();
      }
      if (event.code === 'Enter' && !event.repeat) this.pressed.confirm = true;
      if (event.code === 'KeyR' && !event.repeat) this.pressed.restart = true;
      if (event.code === 'KeyP' && !event.repeat) this.pressed.pause = true;
      if (event.code === 'KeyM' && !event.repeat) this.pressed.mute = true;
    });
    window.addEventListener('keyup', (event) => {
      if (JUMP_KEYS.has(event.code)) this.held.jump = false;
      if (DUCK_KEYS.has(event.code)) this.held.duck = false;
    });

    const pressAt = (clientY) => {
      // Upper half of the screen jumps, lower half ducks — big targets
      // a thumb cannot miss.
      const rect = canvas.getBoundingClientRect();
      const upper = clientY - rect.top < rect.height / 2;
      if (upper) {
        if (!this.held.jump) this.pressed.jump = true;
        this.held.jump = true;
      } else {
        if (!this.held.duck) this.pressed.duck = true;
        this.held.duck = true;
      }
      this.pressed.confirm = true;
    };
    const releaseAll = () => {
      this.held.jump = false;
      this.held.duck = false;
    };
    canvas.addEventListener('pointerdown', (event) => pressAt(event.clientY));
    window.addEventListener('pointerup', releaseAll);
    window.addEventListener('pointercancel', releaseAll);
    canvas.addEventListener('touchstart', (event) => event.preventDefault(), { passive: false });
  }

  // Variable jump height: true on the first frame the jump key is let
  // go while the turkey is still rising.
  jumpReleased() {
    const released = this._jumpWasHeld && !this.held.jump;
    this._jumpWasHeld = this.held.jump;
    return released;
  }

  consume(name) {
    const value = this.pressed[name];
    this.pressed[name] = false;
    return value;
  }

  clearPresses() {
    for (const key of Object.keys(this.pressed)) this.pressed[key] = false;
  }
}
