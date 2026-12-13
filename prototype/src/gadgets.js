// Alle Gadgets / Items: Enterhaken, Klebegranate, Schildtrank, Sprungschuhe, Radar, Bogen, Frostkanone,
// Wirbelsturm, Magnet-Handschuh, Heiltrank, Begleiter-Wolf, Mini-Drohne, Teleport-Perle, Hoverboard.
import * as THREE from 'three';
import { GITEMS, GBYID, GSHIFT, gOwned } from './items.js';
import { WATER_Y } from './world.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

function basic(c, extra = {}) { return new THREE.MeshBasicMaterial({ color: c, ...extra }); }
function std(c, extra = {}) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...extra }); }

function makeWolf() {
  const g = new THREE.Group();
  const fur = std('#8d939c'), dark = std('#4a4f57'), eye = basic('#ffd54a');
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.42, 1.0), fur); body.position.y = 0.62;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.38), fur); head.position.set(0, 0.86, 0.6);
  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.24), dark); snout.position.set(0, 0.8, 0.86);
  const earL = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.18, 4), dark); earL.position.set(-0.11, 1.08, 0.56);
  const earR = earL.clone(); earR.position.x = 0.11;
  const eL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.02), eye); eL.position.set(-0.09, 0.92, 0.8);
  const eR = eL.clone(); eR.position.x = 0.09;
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.5), fur); tail.position.set(0, 0.78, -0.65); tail.rotation.x = -0.6;
  g.add(body, head, snout, earL, earR, eL, eR, tail);
  const legs = [];
  for (const [x, z] of [[-0.15, 0.35], [0.15, 0.35], [-0.15, -0.35], [0.15, -0.35]]) {
    const p = new THREE.Group(); p.position.set(x, 0.48, z);
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.48, 0.12), dark); l.position.y = -0.24;
    p.add(l); g.add(p); legs.push(p);
  }
  g.userData.legs = legs;
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function makeDrone() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.34), std('#2c3440', { metalness: 0.5 }));
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), basic('#7dff7a')); eye.position.set(0, -0.04, 0.17);
  g.add(body, eye);
  const rotors = [];
  for (const [x, z] of [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.04), std('#2c3440')); arm.position.set(x, 0.05, z);
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.01, 0.04), basic('#c8d0da')); r.position.set(x, 0.09, z);
    g.add(arm, r); rotors.push(r);
  }
  g.userData.rotors = rotors;
  return g;
}

function makeBoard() {
  const g = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 1.5), std('#1b1f2a', { metalness: 0.4 }));
  const glow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.02, 1.4), basic('#4ff0ff')); glow.position.y = -0.05;
  g.add(deck, glow);
  g.position.y = 0.1;
  return g;
}

function makeTornado() {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: '#c9ced6', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
  for (let i = 0; i < 6; i++) {
    const r0 = 0.4 + i * 0.45, r1 = 0.4 + (i + 1) * 0.45;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, 1.0, 14, 1, true), mat);
    m.position.y = 0.5 + i * 1.0;
    g.add(m);
  }
  return g;
}

export class Gadgets {
  constructor(game) {
    this.game = game;
    this.objs = [];          // geworfene Dinge (Klebegranaten, Perlen, Wirbelstürme)
    this.cd = {};
    this.hook = null;
    this.radarT = 0;
    this.shieldHp = 0; this.shieldT = 0;
    this.bowT = 0;
    this.magnetE = null;
    this.hoverOn = false;
    this.wolf = null; this.drone = null;
    this.beacons = [];
    this.gxCd = 0;
    const s = game.scene;
    // Seil
    this.rope = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(), V()]), new THREE.LineBasicMaterial({ color: '#d9c38a' }));
    this.rope.frustumCulled = false; this.rope.visible = false; s.add(this.rope);
    // Schutzfeld
    this.bubble = new THREE.Mesh(new THREE.SphereGeometry(1.4, 20, 14), new THREE.MeshBasicMaterial({ color: '#4fb8ff', transparent: true, opacity: 0.22, depthWrite: false }));
    this.bubble.visible = false; s.add(this.bubble);
    // Hoverboard unter den Füssen
    this.board = makeBoard(); this.board.visible = false; game.player.model.add(this.board);
    if (this.init2) this.init2();
  }

  get save() { return this.game.save; }
  owned(id) { return gOwned(this.save, id); }
  isGadget(w) { return !!GBYID[w]; }
  label(w) { const g = GBYID[w]; return g ? `${g.icon} ${g.name} (${g.key})` : null; }
  passiveOn(id) { return this.owned(id) && !(this.save.gOff || {})[id]; }

  // Waffen-Zyklus: Werkzeuge und Tränke
  ownedTools() { return GITEMS.filter((g) => g.type !== 'passive' && this.owned(g.id)).map((g) => g.id); }

  // Shift+Taste
  select(i) {
    const G = this.game, g = GBYID[typeof i === 'number' ? GSHIFT[i] : i];
    if (!g) return;
    if (!this.owned(g.id)) { G.ui.toast(`${g.icon} ${g.name} im Shop kaufen (${g.cost.toLocaleString('de-CH')} ⭐)`, 1.5); return; }
    if ((G.save.chest || []).includes(g.id)) { G.ui.toast('🧰 Liegt in der Truhe', 1.5); return; }
    if (g.type === 'passive') {
      const off = G.save.gOff || (G.save.gOff = {});
      off[g.id] = !off[g.id];
      G.persist();
      G.ui.toast(`${g.icon} ${g.name}: ${off[g.id] ? 'aus' : 'an'}`, 1.5);
      this.syncPassive();
      return;
    }
    G.weapon = g.id; G.tension = 0;
    G.ui.toast(`${g.icon} ${g.name}`, 1);
    G.audio.click();
  }

  // ------------------------------------------------------------ Level
  levelStart() {
    this.clear();
    this.active = true;
    this.syncPassive();
  }

  clear() {
    this.active = false;
    if (this.clear2) this.clear2();
    if (this.clear3) this.clear3();
    for (const o of this.objs) this.game.scene.remove(o.mesh);
    this.objs = [];
    this.endHook();
    this.radarT = 0; this.shieldHp = 0; this.shieldT = 0; this.bubble.visible = false;
    this.magnetE = null; this.bowT = 0;
    this.setHover(false);
    for (const b of this.beacons) this.game.scene.remove(b);
    this.beacons = [];
    if (this.wolf) { this.game.scene.remove(this.wolf.mesh); this.wolf = null; }
    if (this.drone) { this.game.scene.remove(this.drone.mesh); this.drone = null; }
  }

  syncPassive() {
    const G = this.game, P = G.player;
    P.jumpMul = this.passiveOn('shoes') ? 1.7 : 1;
    this.starMul = this.passiveOn('magnetstar') ? 1.25 : 1;
    const inLevel = this.active && !G.duel;
    if (this.passiveOn('wolf') && inLevel && !this.wolf) {
      const mesh = makeWolf(); mesh.position.copy(P.pos).add(V(2, 0, 2)); G.scene.add(mesh);
      this.wolf = { mesh, pos: mesh.position, target: null, biteT: 0, t: 0 };
    } else if (!this.passiveOn('wolf') && this.wolf) { G.scene.remove(this.wolf.mesh); this.wolf = null; }
    if (this.passiveOn('drone') && inLevel && !this.drone) {
      const mesh = makeDrone(); mesh.position.copy(P.pos).add(V(0.8, 2.6, 0)); G.scene.add(mesh);
      this.drone = { mesh, pos: mesh.position, shotT: 0, t: 0 };
    } else if (!this.passiveOn('drone') && this.drone) { G.scene.remove(this.drone.mesh); this.drone = null; }
  }

  setHover(on) {
    this.hoverOn = on;
    const P = this.game.player;
    P.hover = on;
    this.board.visible = on;
  }

  // ------------------------------------------------------------ Schaden-Hooks
  // Schutzfeld fängt Schaden ab; gibt den Rest zurück
  absorb(dmg) {
    if (this.shrinkT > 0 && dmg < 1e5 && Math.random() < 0.5) return 0; // zu klein zum Treffen
    if (dmg < 1e5 && this.armorMul) dmg *= this.armorMul();
    if (this.shieldHp <= 0 || dmg >= 1e5) return dmg;
    const take = Math.min(this.shieldHp, dmg);
    this.shieldHp -= take;
    this.game.particles.puff(this.game.player.center(), V(0, 1, 0), 0.5, 0.3, '#4fb8ff');
    if (this.shieldHp <= 0) { this.bubble.visible = false; this.game.ui.toast('🛡️ Schutzfeld kaputt!', 1.5); }
    return dmg - take;
  }

  onDeath() {
    this.endHook();
    this.setHover(false);
    this.shieldHp = 0; this.bubble.visible = false;
    this.magnetE = null; this.bowT = 0;
  }

  // Treffer eines Gadget-Geschosses an einem Gegner (Frost, Drohne). true = Geschoss weg
  projHit(p, e, c) {
    const G = this.game;
    if (p.weapon === 'frost') {
      if (e.isBoss) e.slowT = Math.max(e.slowT, 3); else e.frozenT = Math.max(e.frozenT, 3);
      G.particles.puff(p.pos, V(0, 1, 0), 0.6, 0.5, '#bff3ff');
      G.audio.pop(0);
      return true;
    }
    if (this.projHit3 && this.projHit3(p, e, c)) return true;
    if (this.projHit2(p, e, c)) return true;
    if (p.weapon === 'drone') {
      this.damage(e, c, e.isBoss ? 60 : 4, V().copy(p.vel).setLength(4));
      return true;
    }
    return false;
  }

  // Gegner treffen: n = so viele Treffer braucht ein Soldat (bzw. Boss insgesamt)
  damage(e, c, n, from = V()) {
    if (!e.alive) return;
    if (!c) c = e.chambers.find((k) => k.alive);
    if (!c) return;
    if (e.isBoss) {
      let dmg = e.chambers.reduce((a, k) => a + k.maxHp, 0) / n + 1e-4;
      for (const k of e.chambers) { if (!k.alive || dmg <= 0) continue; const t = Math.min(dmg, k.hp + 1e-4); dmg -= t; e.applyHit(k, t, from); }
    } else e.applyHit(c, c.maxHp / n + 1e-4, from);
  }

  kill(e, from) {
    if (!e.alive) return;
    if (e.isBoss) { this.damage(e, null, 20, from); return; }
    for (const c of e.chambers) if (c.alive && e.alive) e.applyHit(c, c.maxHp + 1, from);
  }

  // Effekt vom Bruder (Klebegranate, Wirbelsturm, …)
  remoteEffect(m) {
    const G = this.game, P = G.player;
    const at = V(m.p[0], m.p[1], m.p[2]);
    if (m.fx === 'boom') { G.particles.puff(at, V(0, 3, 0), 2.5, 0.8, '#ffb347'); G.audio.boom(at.distanceTo(P.pos)); }
    if (!P.alive) return;
    if (m.r < 90 && P.center().distanceTo(at) > m.r) return;
    if (m.d) G.hurtPlayer(m.d, at);
    if (m.lift) { P.vel.y = 18; P.grounded = false; }
    if (m.push) { P.vel.x += m.push[0]; P.vel.z += m.push[1]; P.vel.y = Math.max(P.vel.y, 5); }
    if (m.flash) G.ui.hurtFlash();
    if (m.freeze) { P.netT = Math.max(P.netT || 0, m.freeze); G.ui.toast('❄️ Eingefroren!', 1.5); }
  }

  sendFx(m) { if (this.game.duel) this.game.net.send({ t: 'gx', ...m }); }

  // ------------------------------------------------------------ jedes Bild
  update(dt, inp, alive) {
    const G = this.game, P = G.player, w = G.weapon;
    for (const k in this.cd) this.cd[k] -= dt;
    const press = alive && inp.fire && !G.fireHeld && !P.balloon && !P.ride;
    const hold = alive && inp.fire && !P.balloon && !P.ride;
    if (!alive) this.onDeath();
    this.update2(dt, inp, alive, press, hold);
    if (this.update3) this.update3(dt, inp, alive, press, hold);

    // Shift + Taste
    if (inp.gadgetKey >= 0) this.select(inp.gadgetKey);

    if (press && w === 'hook') { if (this.hook) this.endHook(); else this.shootHook(); }
    if (press && w === 'sticky' && !(this.cd.sticky > 0)) { this.throwObj('sticky'); this.cd.sticky = 1.2; }
    if (press && w === 'pearl' && !(this.cd.pearl > 0)) { this.throwObj('pearl'); this.cd.pearl = 1.2; }
    if (press && w === 'tornado' && !(this.cd.tornado > 0)) { this.spawnTornado(); this.cd.tornado = 3; }
    if (press && w === 'shieldp') this.drink('shieldp');
    if (press && w === 'healp') this.drink('healp');
    if (press && GBYID[w] && GBYID[w].type === 'use' && w !== 'shieldp' && w !== 'healp') this.drink(w);
    if (press && w === 'hover') { this.setHover(!this.hoverOn); G.ui.toast(this.hoverOn ? '🛹 Aufs Hoverboard!' : '🛹 Abgestiegen', 1); G.audio.click(); }
    if (press && w === 'radar') {
      if (this.cd.radar > 0) G.ui.toast(`📡 Radar lädt noch ${Math.ceil(this.cd.radar)} s`, 1.2);
      else { this.radarT = 20; this.cd.radar = 65; G.ui.toast('📡 Radar an – 20 Sekunden', 1.5); G.audio.pickup(); }
    }
    // Granatwerfer: 2 Granaten/s im Bogen
    if (hold && w === 'glauncher' && !(this.cd.gl > 0)) { this.shootGrenade(); this.cd.gl = 0.5; }
    // Frostkanone: 4 Schuss/s
    if (hold && w === 'frost' && !(this.cd.frost > 0)) { this.shootEnergy('frost', 'frost', G.cam.forward.clone(), 120); this.cd.frost = 0.25; }
    // Bogen: halten = spannen, loslassen = schiessen
    if (w === 'bow') {
      if (hold) { this.bowT = Math.min(1, this.bowT + dt); G.tension = this.bowT; }
      else if (this.bowT > 0) { this.shootArrow(this.bowT); this.bowT = 0; G.tension = 0; }
    } else this.bowT = 0;
    // Magnet
    if (w === 'magnet' && hold) this.magnetPull(dt);
    else if (this.magnetE) this.magnetThrow();

    this.updateHook(dt);
    this.updateObjs(dt);
    this.updateRadar(dt);
    this.updateCompanions(dt);
    // Schutzfeld
    if (this.shieldT > 0) {
      this.shieldT -= dt;
      if (this.shieldT <= 0 || this.shieldHp <= 0) { this.shieldT = 0; this.shieldHp = 0; this.bubble.visible = false; }
      else { this.bubble.visible = true; this.bubble.position.copy(P.pos).add(V(0, 1.1, 0)); this.bubble.material.opacity = 0.16 + Math.sin(G.time * 5) * 0.05; }
    }
    // Hoverboard: Leuchten pulsieren
    if (this.hoverOn && Math.random() < 0.3) G.particles.puff(P.pos.clone().add(V(0, 0.05, 0)), V(0, -0.3, 0), 0.15, 0.3, '#4ff0ff');
  }

  hudText() {
    const G = this.game, w = G.weapon, g = GBYID[w];
    const parts = this.hudParts2().concat(this.hudParts3 ? this.hudParts3() : []);
    if (this.shieldT > 0) parts.push(`🛡️ ${Math.ceil(this.shieldHp)} (${Math.ceil(this.shieldT)} s)`);
    if (this.radarT > 0) parts.push(`📡 ${Math.ceil(this.radarT)} s`);
    if (this.hoverOn && w !== 'hover') parts.push('🛹');
    if (!g) return parts.length ? parts.join(' · ') + ' · ' : '';
    let t = `${g.icon} ${g.name}`;
    if (g.type === 'use') t += ` ×${this.save['g_' + w] || 0} (Klick = trinken)`;
    if (w === 'radar' && this.cd.radar > 0 && this.radarT <= 0) t += ` (lädt ${Math.ceil(this.cd.radar)} s)`;
    if (w === 'hover') t += this.hoverOn ? ' (an – Klick = absteigen)' : ' (Klick = aufsteigen)';
    if (w === 'hook') t += this.hook ? ' (Klick = loslassen)' : ' (Klick = schiessen)';
    if (w === 'bow') t += ' (halten = spannen)';
    if (w === 'magnet') t += this.magnetE ? ' (loslassen = schleudern)' : ' (halten = heranziehen)';
    return (parts.length ? parts.join(' · ') + ' · ' : '') + `GADGET:${t}`;
  }

  // ------------------------------------------------------------ Tränke
  drink(id) {
    const G = this.game, P = G.player, k = 'g_' + id;
    if (!(G.save[k] > 0)) return;
    G.save[k]--; G.persist();
    if ((this.drink3 && this.drink3(id)) || this.drink2(id)) { G.audio.pickup(); if (G.save[k] <= 0) G.weapon = 'sling'; return; }
    if (id === 'healp') {
      P.hearts = Math.min(P.maxHearts, P.hearts + 50);
      G.particles.confetti(P.center(), 30, 4, ['#ff4d6d', '#ffffff', '#ffb3c1']);
      G.ui.toast('❤️ +50 Herzen', 1.5);
    } else {
      this.shieldHp = 50; this.shieldT = 30;
      G.ui.toast('🛡️ Schutzfeld für 30 Sekunden (50 Herzen)', 2);
    }
    G.audio.pickup();
    if (G.save[k] <= 0) G.weapon = 'sling';
  }

  // ------------------------------------------------------------ Enterhaken
  shootHook() {
    const G = this.game, C = G.world.collision;
    const o = G.cam.cam.position.clone(), f = G.cam.forward.clone();
    let hit = null;
    const d0 = o.distanceTo(G.player.pos) + 1;
    for (let d = d0; d <= d0 + 70; d += 0.5) {
      const p = o.clone().addScaledVector(f, d);
      if (C.pointBlocked(p.x, p.y, p.z)) { hit = o.clone().addScaledVector(f, d - 0.6); break; }
    }
    if (!hit) { G.ui.toast('🪝 Zu weit weg (max. 70 m)', 1); return; }
    this.hook = { to: hit, t: 2.5 };
    this.rope.visible = true;
    G.audio.click();
  }

  endHook() {
    if (!this.hook) return;
    this.hook = null;
    this.rope.visible = false;
    const P = this.game.player;
    P.hookPull = null;
    if (P.vel.y < 6) P.vel.y = 6;
  }

  updateHook(dt) {
    if (!this.hook) return;
    const P = this.game.player, h = this.hook;
    h.t -= dt;
    const from = P.pos.clone().add(V(0, 1.2, 0));
    const d = h.to.clone().sub(from);
    if (d.length() < 1.6 || h.t <= 0 || !P.alive) { this.endHook(); return; }
    P.hookPull = d.setLength(30);
    const pos = this.rope.geometry.attributes.position;
    pos.setXYZ(0, from.x, from.y + 0.3, from.z); pos.setXYZ(1, h.to.x, h.to.y, h.to.z); pos.needsUpdate = true;
  }

  // ------------------------------------------------------------ Geschosse
  shootEnergy(weapon, mat, dir, speed, origin) {
    const G = this.game;
    const o = origin || G.cam.cam.position.clone().addScaledVector(G.cam.forward, 1.2);
    const p = G.projectiles.spawn('player', o, dir.normalize().multiplyScalar(speed), 0, 0);
    p.weapon = weapon;
    G.projectiles.setEnergy(p, mat, 0);
    p.gadget = true;
    if (!origin) { G.player.fireT = 0.4; G.audio.shoot(0.25); }
    return p;
  }

  shootGrenade() {
    const G = this.game, f = G.cam.forward.clone();
    const o = G.cam.cam.position.clone().addScaledVector(f, 1.2);
    const v = f.multiplyScalar(34).add(V(0, 5, 0));
    const p = G.projectiles.spawn('player', o, v, 0, 18);
    p.weapon = 'grenade';
    G.projectiles.setGrenade(p, 1.5);
    G.player.fireT = 0.4;
    G.audio.shoot(0.5);
    G.cam.shake = Math.max(G.cam.shake, 0.12);
  }

  shootArrow(k) {
    const G = this.game;
    const o = G.cam.cam.position.clone().addScaledVector(G.cam.forward, 1.2);
    const p = G.projectiles.spawn('player', o, G.cam.forward.clone().multiplyScalar(25 + 65 * k), 0, 9);
    p.weapon = 'bow';
    G.projectiles.setRocket(p);
    p.life = 6;
    G.player.fireT = 0.4;
    G.audio.shoot(0.4);
  }

  // ------------------------------------------------------------ Wurfobjekte
  throwObj(kind) {
    const G = this.game, P = G.player;
    const f = G.cam.forward.clone();
    const o = G.cam.cam.position.clone().addScaledVector(f, 1.0);
    const mesh = kind === 'sticky'
      ? new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), new THREE.MeshStandardMaterial({ color: '#e63946', emissive: '#550000', roughness: 0.4 }))
      : new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), new THREE.MeshBasicMaterial({ color: '#b07cff' }));
    mesh.position.copy(o); G.scene.add(mesh);
    const vel = f.multiplyScalar(kind === 'pearl' ? 30 : 22).add(V(0, 4, 0)).add(V(P.vel.x * 0.5, 0, P.vel.z * 0.5));
    this.objs.push({ kind, mesh, pos: mesh.position, vel, t: 0, stuck: null, fixed: false });
    P.fireT = 0.4;
    G.audio.click();
  }

  spawnTornado() {
    const G = this.game, P = G.player;
    const f = G.cam.forward.clone(); f.y = 0; f.normalize();
    const mesh = makeTornado();
    mesh.position.copy(P.pos).addScaledVector(f, 2.5);
    G.scene.add(mesh);
    this.objs.push({ kind: 'tornado', mesh, pos: mesh.position, vel: f.multiplyScalar(12), t: 0, hitCd: new Map(), remoteCd: 0 });
    G.audio.boom(20);
  }

  updateObjs(dt) {
    const G = this.game, C = G.world.collision, P = G.player;
    for (const o of this.objs) {
      o.t += dt;
      if (o.kind === 'tornado') {
        o.pos.addScaledVector(o.vel, dt);
        o.pos.y = C.groundAt(o.pos.x, o.pos.z, o.pos.y + 3, 4).h;
        o.mesh.rotation.y += dt * 9;
        for (const e of G.enemies) {
          if (!e.alive) continue;
          if (Math.hypot(e.pos.x - o.pos.x, e.pos.z - o.pos.z) > 3 + e.scale * 0.5) continue;
          const last = o.hitCd.get(e) || -9;
          if (o.t - last < 0.5) continue;
          o.hitCd.set(e, o.t);
          G.particles.puff(e.pos.clone().add(V(0, 2, 0)), V(0, 8, 0), 0.8, 0.8, '#c9ced6');
          this.kill(e, V(0, 14, 0));
        }
        if (G.duel && G.remote && G.remote.alive && o.remoteCd <= 0 && Math.hypot(G.remote.pos.x - o.pos.x, G.remote.pos.z - o.pos.z) < 3) {
          this.sendFx({ p: [G.remote.pos.x, G.remote.pos.y, G.remote.pos.z], r: 99, d: 20, lift: 1 }); o.remoteCd = 1;
        }
        o.remoteCd -= dt;
        if (Math.random() < 0.5) G.particles.puff(o.pos.clone().add(V((Math.random() - 0.5) * 3, Math.random() * 5, (Math.random() - 0.5) * 3)), V(0, 3, 0), 0.4, 0.5, '#b9bec6');
        if (o.t > 5) o.dead = true;
        continue;
      }
      // Klebegranate / Perle
      if (o.stuck && o.stuck.e) {
        const e = o.stuck.e;
        o.pos.copy(e.pos).add(o.stuck.off);
      } else if (o.stuck === 'remote' && G.remote) {
        o.pos.copy(G.remote.pos).add(V(0, 1.2, 0));
      } else if (!o.fixed) {
        o.vel.y -= 22 * dt;
        const prev = o.pos.clone();
        o.pos.addScaledVector(o.vel, dt);
        if (o.kind === 'sticky') {
          for (const e of G.enemies) {
            if (e.alive && e.testHit(o.pos, 0.3)) { o.stuck = { e, off: o.pos.clone().sub(e.pos) }; break; }
          }
          if (!o.stuck && G.duel && G.remote && G.remote.alive && o.pos.distanceTo(G.remote.center()) < 1.0) o.stuck = 'remote';
        }
        const water = o.pos.y < WATER_Y && G.world.isInWater(o.pos.x, o.pos.y, o.pos.z);
        if (!o.stuck && (C.pointBlocked(o.pos.x, o.pos.y, o.pos.z) || water || o.t > 6)) {
          o.pos.copy(prev); o.fixed = true; o.vel.set(0, 0, 0);
          if (o.kind === 'pearl') { this.teleport(o.pos, water); o.dead = true; continue; }
        }
      }
      if (o.kind === 'sticky') {
        o.mesh.material.emissive.set(Math.sin(o.t * (6 + o.t * 8)) > 0 ? '#ff2020' : '#330000');
        if (o.t >= 3) {
          o.dead = true;
          G.explode(o.pos.clone(), 5, 8);
          this.sendFx({ p: [o.pos.x, o.pos.y, o.pos.z].map((v) => +v.toFixed(2)), r: o.stuck === 'remote' ? 99 : 5, d: 40, fx: 'boom' });
        }
      }
    }
    for (const o of this.objs) if (o.dead) G.scene.remove(o.mesh);
    this.objs = this.objs.filter((o) => !o.dead);
  }

  teleport(at, water) {
    const G = this.game, P = G.player;
    G.particles.confetti(P.center(), 30, 5, ['#b07cff', '#e3d4ff']);
    const y = water ? WATER_Y - 0.5 : G.world.collision.groundAt(at.x, at.z, at.y + 1, 2).h;
    P.pos.set(at.x, Math.max(y, at.y - 1), at.z);
    P.vel.set(0, 0, 0);
    G.particles.confetti(P.center(), 30, 5, ['#b07cff', '#e3d4ff']);
    G.audio.pickup();
  }

  // ------------------------------------------------------------ Magnet
  magnetPull(dt) {
    const G = this.game, P = G.player;
    if (!this.magnetE || !this.magnetE.alive) {
      this.magnetE = null;
      const o = G.cam.cam.position, f = G.cam.forward;
      let best = null, bs = -1;
      for (const e of G.enemies) {
        if (!e.alive) continue;
        const d = V(e.pos.x - o.x, e.pos.y + e.scale - o.y, e.pos.z - o.z);
        const L = d.length();
        if (L > 45) continue;
        const dot = d.divideScalar(L).dot(f);
        if (dot > 0.93 && dot > bs) { bs = dot; best = e; }
      }
      this.magnetE = best;
      if (!best) return;
      G.audio.click();
    }
    const e = this.magnetE;
    P.fireT = 0.3;
    if (e.isBoss) { e.slowT = Math.max(e.slowT, 0.3); return; }
    e.frozenT = Math.max(e.frozenT, 0.2);
    const d = V(P.pos.x - e.pos.x, 0, P.pos.z - e.pos.z);
    const L = d.length();
    if (L > 2.6) { e.pos.addScaledVector(d.normalize(), Math.min(L - 2.6, 16 * dt)); e.pos.y = G.world.collision.groundAt(e.pos.x, e.pos.z, e.pos.y + 2, 3).h; }
    if (Math.random() < 0.4) G.particles.puff(e.pos.clone().add(V(0, 1.5, 0)), V(0, 0.5, 0), 0.2, 0.3, '#9ad0ff');
  }

  magnetThrow() {
    const G = this.game, e = this.magnetE;
    this.magnetE = null;
    if (!e || !e.alive) return;
    const f = G.cam.forward.clone().multiplyScalar(20);
    if (e.isBoss) this.damage(e, null, 10, f); else this.kill(e, f);
    G.audio.shoot(0.4);
  }

  // ------------------------------------------------------------ Radar
  updateRadar(dt) {
    const G = this.game;
    if (this.radarT > 0) this.radarT -= dt;
    const on = this.radarT > 0 && !G.duel;
    const list = on ? G.enemies.filter((e) => e.alive) : [];
    while (this.beacons.length < list.length) {
      const b = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 4), new THREE.MeshBasicMaterial({ color: '#ff3b3b', depthTest: false, transparent: true }));
      b.rotation.x = Math.PI; b.renderOrder = 999; G.scene.add(b); this.beacons.push(b);
    }
    this.beacons.forEach((b, i) => {
      const e = list[i];
      b.visible = !!e;
      if (e) { b.position.set(e.pos.x, e.pos.y + 3.2 * e.scale + Math.sin(G.time * 4) * 0.2, e.pos.z); b.scale.setScalar(e.isBoss ? 2 : 1); }
    });
  }

  // ------------------------------------------------------------ Begleiter
  nearestEnemy(pos, r) {
    let best = null, bd = r;
    for (const e of this.game.enemies) {
      if (!e.alive) continue;
      const d = e.pos.distanceTo(pos);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  updateCompanions(dt) {
    const G = this.game, P = G.player, C = G.world.collision;
    const W = this.wolf;
    if (W) {
      W.t += dt; W.biteT -= dt;
      const tgt = this.nearestEnemy(P.pos, 28);
      let goal, speed = 12;
      if (tgt) goal = tgt.pos;
      else {
        const back = V(Math.sin(P.yaw), 0, Math.cos(P.yaw)).multiplyScalar(-2.5);
        goal = P.pos.clone().add(back).add(V(1.5, 0, 0));
        speed = P.pos.distanceTo(W.pos) > 6 ? 16 : 9;
      }
      const d = V(goal.x - W.pos.x, 0, goal.z - W.pos.z), L = d.length();
      const stop = tgt ? 1.3 + tgt.scale * 0.6 : 0.5;
      let moving = false;
      if (L > stop) { W.pos.addScaledVector(d.normalize(), Math.min(L - stop, speed * dt)); moving = true; }
      if (L > 0.1) W.mesh.rotation.y = Math.atan2(goal.x - W.pos.x, goal.z - W.pos.z);
      if (P.pos.distanceTo(W.pos) > 40) W.pos.copy(P.pos).add(V(2, 0, 0));
      W.pos.y = C.groundAt(W.pos.x, W.pos.z, Math.max(W.pos.y, P.pos.y) + 2, 4).h;
      W.mesh.userData.legs.forEach((l, i) => { l.rotation.x = moving ? Math.sin(W.t * 14 + (i % 2 ? Math.PI : 0)) * 0.6 : 0; });
      if (tgt && L <= stop + 0.3 && W.biteT <= 0) {
        W.biteT = 0.6;
        this.damage(tgt, null, tgt.isBoss ? 40 : 2, V(Math.sin(W.mesh.rotation.y), 0.3, Math.cos(W.mesh.rotation.y)).multiplyScalar(4));
        G.particles.puff(tgt.pos.clone().add(V(0, 1, 0)), V(0, 1, 0), 0.3, 0.3, '#ffffff');
      }
    }
    const D = this.drone;
    if (D) {
      D.t += dt; D.shotT -= dt;
      const goal = P.pos.clone().add(V(Math.cos(P.yaw) * 0.9, 2.7 + Math.sin(D.t * 2) * 0.15, -Math.sin(P.yaw) * 0.9));
      D.pos.lerp(goal, Math.min(1, dt * 5));
      for (const r of D.mesh.userData.rotors) r.rotation.y += dt * 40;
      const tgt = this.nearestEnemy(D.pos, 35);
      if (tgt) {
        const aim = tgt.pos.clone().add(V(0, tgt.scale * 1.1, 0));
        D.mesh.lookAt(aim.x, D.pos.y, aim.z);
        if (D.shotT <= 0 && G.world.collision.segmentFree(D.pos.x, D.pos.y, D.pos.z, aim.x, aim.y, aim.z, 12) > 0.95) {
          D.shotT = 0.6;
          this.shootEnergy('drone', 'drone', aim.clone().sub(D.pos), 90, D.pos.clone());
          G.audio.shoot(0.08);
        }
      } else D.mesh.rotation.y = P.yaw;
    }
  }
}
