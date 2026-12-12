// Einheitliche Eingabe: Xbox-Controller (Gamepad-API, Standard-Mapping) + Tastatur/Maus.
// Xbox-Standard-Mapping: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 View, 9 Menu,
// 10 LS-Klick, 11 RS-Klick, 12-15 D-Pad (oben, unten, links, rechts). Achsen: 0/1 LS, 2/3 RS.

import { Touch } from './touch.js';

const DEADZONE = 0.18;

function dz(x, y) {
  const m = Math.hypot(x, y);
  if (m < DEADZONE) return [0, 0];
  const s = Math.min(1, (m - DEADZONE) / (1 - DEADZONE)) / m;
  return [x * s, y * s];
}

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.keysPressed = new Set();
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.mouseButtons = new Set();
    this.mouseWheel = 0;
    this.pointerLocked = false;
    this.prevPad = [];
    this.padConnected = false;
    this.padName = '';
    this.state = this.blank();
    this.lastDevice = 'keyboard';
    this.mouseSensitivity = 0.0025;
    this.touch = new Touch();

    window.addEventListener('keydown', (e) => {
      // Tippen in Textfeldern (LAN-Code) nicht als Spieltasten werten
      if (e.target && /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
      if (!this.keys.has(e.code)) this.keysPressed.add(e.code);
      this.keys.add(e.code);
      this.lastDevice = 'keyboard';
      if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.mouseButtons.clear(); });
    canvas.addEventListener('mousedown', (e) => {
      this.mouseButtons.add(e.button);
      this.lastDevice = 'keyboard';
    });
    window.addEventListener('mouseup', (e) => this.mouseButtons.delete(e.button));
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      if (this.pointerLocked) {
        this.mouseDX += e.movementX;
        this.mouseDY += e.movementY;
      }
    });
    window.addEventListener('wheel', (e) => { this.mouseWheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === canvas;
    });
  }

  requestPointerLock() {
    if (!this.pointerLocked && this.canvas.requestPointerLock) {
      try { const p = this.canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignorieren */ }
    }
  }

  releasePointerLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  blank() {
    return {
      moveX: 0, moveY: 0, lookX: 0, lookY: 0, mouseLookX: 0, mouseLookY: 0,
      jump: false, jumpHeld: false, fire: false, aim: false,
      curveLeft: false, curveRight: false, curveReset: false, curveWheel: 0,
      interact: false, sprint: false, pause: false, ascend: false, descend: false,
      menuUp: false, menuDown: false, menuLeft: false, menuRight: false, confirm: false, back: false,
      toggleMusic: false, anyKey: false, weaponSwitch: false, weapon1: false, weapon2: false, weapon3: false, weapon4: false, weapon5: false, weapon6: false, weapon7: false, weapon8: false, weapon9: false, weapon0: false, weaponHS: false, weaponRPG: false, weaponMini: false, weaponHMini: false, weaponBS: false, weaponRev: false, weaponNet: false, weaponNun: false, weaponStar: false, weaponBuild: false, weaponGRPG: false, weaponPotion: false, weaponRAR: false, gadgetKey: -1, backpack: false, toggleView: false, reload: false, shield: false, crouch: false, placeBlower: false, grenade: false, prone: false, shopExit: false, buy: false, stoneCycle: false, wheel: false, wheelX: 0, wheelY: 0,
    };
  }

  getPad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) if (p && p.connected) return p;
    return null;
  }

  rumble(strong = 0.5, weak = 0.5, ms = 120) {
    const p = this.getPad();
    if (!p || !p.vibrationActuator) return;
    try {
      p.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak });
    } catch (e) { /* nicht unterstützt */ }
  }

  update() {
    const s = this.blank();
    const k = this.keys;
    const kp = this.keysPressed;

    // Tastatur
    s.moveX = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0);
    s.moveY = (k.has('KeyW') ? 1 : 0) - (k.has('KeyS') ? 1 : 0);
    s.lookX = (k.has('ArrowRight') ? 1 : 0) - (k.has('ArrowLeft') ? 1 : 0);
    s.lookY = (k.has('ArrowDown') ? 1 : 0) - (k.has('ArrowUp') ? 1 : 0);
    s.jump = kp.has('Space');
    s.jumpHeld = k.has('Space');
    s.fire = this.mouseButtons.has(0) || k.has('KeyJ');
    s.aim = this.mouseButtons.has(2) || k.has('KeyK');
    s.curveLeft = k.has('KeyQ');
    s.curveRight = k.has('KeyE');
    s.curveReset = kp.has('KeyR');
    s.curveWheel = this.mouseWheel;
    s.interact = kp.has('KeyF');
    s.sprint = k.has('ControlLeft') || k.has('ControlRight');
    s.crouch = k.has('ShiftLeft') || k.has('ShiftRight');
    s.pause = kp.has('Escape') || kp.has('KeyP');
    s.ascend = k.has('Space');
    s.descend = k.has('KeyC');
    s.menuUp = kp.has('ArrowUp') || kp.has('KeyW');
    s.menuDown = kp.has('ArrowDown') || kp.has('KeyS');
    s.menuLeft = kp.has('ArrowLeft') || kp.has('KeyA');
    s.menuRight = kp.has('ArrowRight') || kp.has('KeyD');
    s.confirm = kp.has('Enter') || kp.has('Space');
    s.enterKey = kp.has('Enter');
    s.back = kp.has('Escape') || kp.has('Backspace');
    s.toggleMusic = kp.has('KeyN');
    s.prone = kp.has('KeyM');
    s.shopExit = kp.has('KeyT');
    s.buy = kp.has('KeyK') || kp.has('KeyA');
    s.weaponSwitch = kp.has('Tab') || (this.pointerLocked && this.mouseWheel !== 0);
    s.weapon1 = kp.has('Digit1');
    s.weapon2 = kp.has('Digit2');
    s.weapon3 = kp.has('Digit3');
    s.weapon4 = kp.has('Digit4');
    s.weapon5 = kp.has('Digit5');
    s.weapon6 = kp.has('Digit6');
    s.weapon7 = kp.has('Digit7');
    s.weapon8 = kp.has('Digit8');
    s.weapon9 = kp.has('Digit9');
    s.weapon0 = kp.has('Digit0');
    s.grenade = kp.has('KeyG');
    s.weaponHS = kp.has('Minus') || kp.has('KeyZ');
    s.weaponRPG = kp.has('Equal') || kp.has('KeyX');
    s.weaponMini = kp.has('KeyB');
    s.weaponHMini = kp.has('KeyH');
    s.weaponBS = kp.has('KeyL');
    s.weaponRev = kp.has('KeyU');
    s.weaponNet = kp.has('KeyI');
    s.weaponNun = kp.has('KeyY');
    s.weaponStar = kp.has('Comma');
    s.weaponBuild = kp.has('Period');
    s.weaponGRPG = kp.has('Semicolon');
    s.weaponPotion = kp.has('BracketLeft');
    s.weaponRAR = kp.has('Quote');
    s.backpack = kp.has('KeyT');
    // Gadgets: Shift + 1 … 9, 0, ß, ´, Ü, +
    if (k.has('ShiftLeft') || k.has('ShiftRight')) {
      const GK = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'BracketLeft', 'BracketRight', 'Backslash'];
      const gi = GK.findIndex((c) => kp.has(c));
      if (gi >= 0) {
        s.gadgetKey = gi;
        s.weapon1 = s.weapon2 = s.weapon3 = s.weapon4 = s.weapon5 = s.weapon6 = s.weapon7 = s.weapon8 = s.weapon9 = s.weapon0 = false;
        s.weaponHS = s.weaponRPG = s.weaponPotion = false;
      }
    }
    s.toggleView = kp.has('Backquote') || kp.has('IntlBackslash');
    s.reload = kp.has('KeyR');
    s.shield = k.has('KeyC');
    s.placeBlower = kp.has('KeyO');
    // Steinrad: V halten, Richtung mit Pfeiltasten oder Maus
    s.wheel = k.has('KeyV');
    s.wheelX = (k.has('ArrowRight') ? 1 : 0) - (k.has('ArrowLeft') ? 1 : 0) + this.mouseDX * 0.05;
    s.wheelY = (k.has('ArrowDown') ? 1 : 0) - (k.has('ArrowUp') ? 1 : 0) + this.mouseDY * 0.05;
    s.anyKey = kp.size > 0;
    s.mouseLookX = this.mouseDX * this.mouseSensitivity;
    s.mouseLookY = this.mouseDY * this.mouseSensitivity;
    if (this.touch.apply(s)) { this.lastDevice = 'touch'; document.body.classList.add('touchmode'); }

    // Gamepad
    const p = this.getPad();
    this.padConnected = !!p;
    if (p) {
      this.padName = p.id;
      const b = (i) => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > 0.5));
      const prev = this.prevPad;
      const pressed = (i) => b(i) && !prev[i];
      const [lx, ly] = dz(p.axes[0] || 0, p.axes[1] || 0);
      const [rx, ry] = dz(p.axes[2] || 0, p.axes[3] || 0);
      let anyPad = false;
      for (let i = 0; i < p.buttons.length; i++) if (pressed(i)) anyPad = true;
      if (anyPad || Math.abs(lx) + Math.abs(ly) + Math.abs(rx) + Math.abs(ry) > 0.3) this.lastDevice = 'gamepad';

      if (Math.abs(lx) > Math.abs(s.moveX)) s.moveX = lx;
      if (Math.abs(ly) > Math.abs(s.moveY)) s.moveY = -ly;
      // Leichte Kurve für feines Zielen
      const curve = (v) => Math.sign(v) * Math.pow(Math.abs(v), 1.6);
      if (Math.abs(rx) > 0) s.lookX = curve(rx);
      if (Math.abs(ry) > 0) s.lookY = curve(ry);
      s.jump = s.jump || pressed(0);
      s.jumpHeld = s.jumpHeld || b(0);
      s.ascend = s.ascend || b(0);
      s.descend = s.descend || b(1);
      s.fire = s.fire || b(7);
      s.aim = s.aim || b(6);
      s.curveLeft = s.curveLeft || b(14);
      s.shield = s.shield || b(4);
      s.placeBlower = s.placeBlower || pressed(15);
      s.crouch = s.crouch || b(11);
      // Steinrad: D-Pad unten halten, rechter Stick wählt
      s.wheel = s.wheel || b(13);
      if (b(13)) { s.wheelX = p.axes[2] || 0; s.wheelY = p.axes[3] || 0; }
      s.interact = s.interact || pressed(3);
      s.sprint = s.sprint || b(10) || b(2);
      s.pause = s.pause || pressed(9);
      s.toggleMusic = s.toggleMusic || pressed(8);
      s.weaponSwitch = s.weaponSwitch || pressed(12);
      s.grenade = s.grenade || pressed(5);
      s.prone = s.prone || pressed(1);
      s.reload = s.reload || pressed(14);
      // Menü-Navigation mit Stick-Wiederholung
      const now = performance.now();
      const stickY = p.axes[1] || 0;
      const stickX = p.axes[0] || 0;
      if (!this._stickT) this._stickT = 0;
      let mUp = pressed(12), mDown = pressed(13), mLeft = pressed(14), mRight = pressed(15);
      if (Math.abs(stickY) > 0.6 || Math.abs(stickX) > 0.6) {
        if (now > this._stickT) {
          if (stickY < -0.6) mUp = true; else if (stickY > 0.6) mDown = true;
          else if (stickX < -0.6) mLeft = true; else if (stickX > 0.6) mRight = true;
          this._stickT = now + 220;
        }
      } else this._stickT = 0;
      s.menuUp = s.menuUp || mUp;
      s.menuDown = s.menuDown || mDown;
      s.menuLeft = s.menuLeft || mLeft;
      s.menuRight = s.menuRight || mRight;
      s.confirm = s.confirm || pressed(0);
      s.back = s.back || pressed(1);
      s.anyKey = s.anyKey || anyPad;
      this.prevPad = p.buttons.map((_, i) => b(i));
    } else {
      this.prevPad = [];
    }

    this.keysPressed.clear();
    this.mouseDX = 0;
    this.mouseDY = 0;
    this.mouseWheel = 0;
    this.state = s;
    return s;
  }
}
