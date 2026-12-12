import { GBYID } from './items.js';
// Touch-Steuerung (iPad ohne Controller): links virtueller Stick, rechts wischen = Kamera, Knöpfe rechts.
// Schreibt in einen Zustand, den Input.update() mit Tastatur/Controller zusammenführt.

const BUTTONS = [
  // id, Beschriftung, Position (right/bottom in px), Grösse, Art
  { id: 'fire', label: '⚔️', r: 34, b: 120, s: 96, hold: true },
  { id: 'jump', label: '⤒', r: 150, b: 40, s: 76, hold: true },
  { id: 'aim', label: '🎯', r: 150, b: 140, s: 64, hold: true },
  { id: 'weapon', label: '⇄', r: 40, b: 238, s: 60 },
  { id: 'interact', label: '🎈', r: 112, b: 238, s: 56 },
  { id: 'stone', label: '🪨', r: 236, b: 46, s: 56 },
  { id: 'curveL', label: '↶', r: 236, b: 116, s: 52, hold: true },
  { id: 'curveR', label: '↷', r: 236, b: 176, s: 52, hold: true },
  { id: 'grenade', label: '💣', r: 236, b: 116, s: 56 },
  { id: 'prone', label: '🛌', r: 236, b: 176, s: 52 },
  { id: 'shield', label: '🛡️', r: 236, b: 236, s: 56, hold: true },
  { id: 'crouch', label: '🧎', r: 300, b: 46, s: 52, hold: true },
  { id: 'blower', label: '🌬️', r: 300, b: 116, s: 52 },
  { id: 'reload', label: '🔄', r: 112, b: 300, s: 52 },
  { id: 'down', label: '⤓', r: 40, b: 30, s: 60, hold: true },
];

export class Touch {
  constructor() {
    this.enabled = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    this.held = {};
    this.pressed = new Set();
    this.move = { x: 0, y: 0 };
    this.lookDX = 0;
    this.lookDY = 0;
    this.used = false;
    if (!this.enabled) return;

    const root = document.createElement('div');
    root.id = 'touch';
    root.innerHTML = `
      <div class="tzone"></div>
      <div class="stick"><div class="knob"></div></div>
      <button class="tbtn tpause" data-id="pause">⏸</button>
      ${BUTTONS.map((b) => `<button class="tbtn" data-id="${b.id}" style="right:${b.r}px;bottom:${b.b}px;width:${b.s}px;height:${b.s}px;font-size:${Math.round(b.s * 0.42)}px">${b.label}</button>`).join('')}`;
    document.body.appendChild(root);
    this.root = root;
    this.stickEl = root.querySelector('.stick');
    this.knob = root.querySelector('.knob');

    // Knöpfe
    for (const el of root.querySelectorAll('.tbtn')) {
      const id = el.dataset.id;
      const down = (e) => {
        e.preventDefault(); e.stopPropagation();
        this.used = true;
        this.held[id] = true;
        this.pressed.add(id);
        el.classList.add('on');
        try { el.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
      };
      const up = (e) => { e.preventDefault(); this.held[id] = false; el.classList.remove('on'); };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
    }

    // Stick (linke Hälfte) und Kamera (rechte Hälfte)
    const zone = root.querySelector('.tzone');
    this.stickId = null;
    this.lookId = null;
    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.used = true;
      if (e.clientX < window.innerWidth * 0.45 && this.stickId === null) {
        this.stickId = e.pointerId;
        this.sx = e.clientX; this.sy = e.clientY;
        this.stickEl.style.left = `${e.clientX}px`;
        this.stickEl.style.top = `${e.clientY}px`;
        this.stickEl.classList.add('on');
        this.knob.style.transform = 'translate(-50%,-50%)';
      } else if (this.lookId === null) {
        this.lookId = e.pointerId;
        this.lx = e.clientX; this.ly = e.clientY;
      }
      try { zone.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.stickId) {
        let dx = e.clientX - this.sx, dy = e.clientY - this.sy;
        const R = 60, m = Math.hypot(dx, dy);
        if (m > R) { dx *= R / m; dy *= R / m; }
        this.move.x = dx / R; this.move.y = -dy / R;
        this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      } else if (e.pointerId === this.lookId) {
        this.lookDX += e.clientX - this.lx;
        this.lookDY += e.clientY - this.ly;
        this.lx = e.clientX; this.ly = e.clientY;
      }
    });
    const end = (e) => {
      if (e.pointerId === this.stickId) {
        this.stickId = null;
        this.move.x = 0; this.move.y = 0;
        this.stickEl.classList.remove('on');
      } else if (e.pointerId === this.lookId) this.lookId = null;
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    this.setVisible(false);
  }

  setVisible(v) {
    if (!this.root) return;
    if (v === this.visible) return;
    this.visible = v;
    this.root.style.display = v ? 'block' : 'none';
    if (!v) { this.held = {}; this.move.x = 0; this.move.y = 0; this.stickId = null; this.lookId = null; }
  }

  // Zeigt nur die Knöpfe, die gerade Sinn ergeben
  setContext({ weapon, balloon }) {
    if (!this.root) return;
    const key = `${weapon}|${balloon}`;
    if (key === this._ctx) return;
    this._ctx = key;
    const show = (id, on) => { const el = this.root.querySelector(`[data-id="${id}"]`); if (el) el.style.display = on ? 'flex' : 'none'; };
    const sling = weapon === 'sling';
    show('stone', sling); show('curveL', false); show('curveR', false);
    show('aim', weapon !== 'sword' && weapon !== 'cannon');
    const a = this.root.querySelector('[data-id="aim"]'); if (a) a.textContent = weapon === 'scythe' ? '🚀' : '🎯';
    show('down', !!balloon);
    show('prone', !balloon); show('grenade', !balloon); show('shield', !balloon); show('crouch', !balloon); show('blower', !balloon); show('reload', weapon === 'revolver' || weapon === 'rar');
    const f = this.root.querySelector('[data-id="fire"]');
    f.textContent = GBYID[weapon] ? GBYID[weapon].icon : weapon === 'rar' ? '🎖️' : weapon === 'potion' ? '🧪' : weapon === 'grpg' ? '🛰️' : weapon === 'build' ? '🪵' : weapon === 'nunchaku' ? '🥢' : weapon === 'spistol' ? '🌟' : weapon === 'netgun' ? '🕸️' : weapon === 'revolver' ? '🔫' : weapon === 'bsniper' ? '💥' : weapon === 'hmini' ? '💫' : weapon === 'minigun' ? '🌀' : weapon === 'hsniper' ? '🔭' : weapon === 'rpg' ? '🧨' : weapon === 'giga' ? '🔱' : weapon === 'fart' ? '💨' : weapon === 'ear' ? '✴️' : weapon === 'scythe' ? '🌙' : weapon === 'blitz' ? '🌩️' : weapon === 'pistols' ? '💠' : weapon === 'cannon' ? '💥' : weapon === 'sword' ? '⚔️' : weapon === 'sling' ? '🪃' : weapon === 'sniper' ? '🎯' : '⚡';
  }

  // In den Eingabezustand einmischen
  apply(s) {
    if (!this.enabled || !this.visible) { this.pressed.clear(); this.lookDX = 0; this.lookDY = 0; return false; }
    const h = this.held, p = this.pressed;
    if (Math.abs(this.move.x) + Math.abs(this.move.y) > 0.05) {
      s.moveX = this.move.x; s.moveY = this.move.y;
      // Stick weit hinaus = rennen
      if (Math.hypot(this.move.x, this.move.y) > 0.92) s.sprint = true;
    }
    s.mouseLookX += this.lookDX * 0.0042;
    s.mouseLookY += this.lookDY * 0.0042;
    s.fire = s.fire || !!h.fire || p.has('fire');
    s.aim = s.aim || !!h.aim || p.has('aim');
    s.jump = s.jump || p.has('jump');
    s.jumpHeld = s.jumpHeld || !!h.jump;
    s.ascend = s.ascend || !!h.jump;
    s.descend = s.descend || !!h.down;
    s.curveLeft = s.curveLeft || !!h.curveL;
    s.curveRight = s.curveRight || !!h.curveR;
    s.interact = s.interact || p.has('interact');
    s.weaponSwitch = s.weaponSwitch || p.has('weapon');
    s.stoneCycle = s.stoneCycle || p.has('stone');
    s.grenade = s.grenade || p.has('grenade');
    s.prone = s.prone || p.has('prone');
    s.shield = s.shield || !!h.shield;
    s.crouch = s.crouch || !!h.crouch;
    s.reload = s.reload || p.has('reload');
    s.placeBlower = s.placeBlower || p.has('blower');
    s.pause = s.pause || p.has('pause');
    const any = p.size > 0 || this.lookDX || this.lookDY || this.move.x || this.move.y;
    this.pressed.clear();
    this.lookDX = 0; this.lookDY = 0;
    return !!any;
  }
}
