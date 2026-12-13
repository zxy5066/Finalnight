// Dritte Item-Ladung als Baukasten: Strahlwaffen, Wurfgranaten, Tränke, Begleiter, Aufstellbares, Bewegung.
import * as THREE from 'three';
import { Gadgets } from './gadgets.js';
import { GFAM, GITEMS, gOwned } from './items.js';
import { Collider } from './collision.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const bm = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
const sm = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o });

function makePet(d) {
  const g = new THREE.Group(), s = d.size;
  const body = sm(d.color, d.id === 'ghostpet' ? { transparent: true, opacity: 0.75, emissive: '#555' } : d.id === 'robot' ? { metalness: 0.6 } : {});
  const eye = bm(d.id === 'robot' ? '#ff3b3b' : '#111');
  if (d.kind === 'ground') {
    const tor = new THREE.Mesh(new THREE.BoxGeometry(0.5 * s, 0.45 * s, 0.9 * s), body); tor.position.y = 0.6 * s;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42 * s, 0.4 * s, 0.4 * s), body); head.position.set(0, 0.85 * s, 0.55 * s);
    g.add(tor, head);
    for (const x of [-0.1, 0.1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.045 * s, 6, 6), eye); e.position.set(x * s, 0.92 * s, 0.76 * s); g.add(e); }
    if (d.id === 'cat') for (const x of [-0.12, 0.12]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.16 * s, 4), body); ear.position.set(x * s, 1.1 * s, 0.5 * s); g.add(ear); }
    if (d.id === 'dino') { const tail = new THREE.Mesh(new THREE.ConeGeometry(0.18 * s, 0.8 * s, 6), body); tail.rotation.x = -Math.PI / 2; tail.position.set(0, 0.6 * s, -0.8 * s); g.add(tail); }
    if (d.id === 'robot') { const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3 * s), bm('#333')); ant.position.set(0, 1.15 * s, 0.5 * s); g.add(ant); }
    const legs = [];
    for (const [x, z] of [[-0.15, 0.3], [0.15, 0.3], [-0.15, -0.3], [0.15, -0.3]]) {
      const p = new THREE.Group(); p.position.set(x * s, 0.45 * s, z * s);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.12 * s, 0.45 * s, 0.12 * s), body); l.position.y = -0.22 * s;
      p.add(l); g.add(p); legs.push(p);
    }
    g.userData.legs = legs;
  } else {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.35 * s, 12, 10), body); b.scale.set(1, 0.8, 1.3);
    g.add(b);
    for (const x of [-0.12, 0.12]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 6, 6), eye); e.position.set(x * s, 0.08 * s, 0.4 * s); g.add(e); }
    const wings = [];
    if (d.id !== 'ghostpet') for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.7 * s, 0.04, 0.35 * s), body); w.position.set(sx * 0.45 * s, 0.05, 0); g.add(w); wings.push(w); }
    g.userData.wings = wings;
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}

const G3 = {
  init3() {
    this.objs3 = []; this.pets = []; this.buffs = {};
  },

  owned3(id) { return gOwned(this.save, id); },

  update3(dt, inp, alive, press, hold) {
    const G = this.game, P = G.player, w = G.weapon, d = GFAM[w];
    if (!this.objs3) this.init3();
    for (const k in this.buffs) if (this.buffs[k] > 0) this.buffs[k] -= dt;
    if (!alive) this.buffs = {};
    const B = this.buffs;

    if (d && alive && !P.balloon && !P.ride) {
      const ready = !(this.cd['f_' + w] > 0);
      if (d.fam === 'beam' && hold && ready) { this.cd['f_' + w] = d.rate; this.fireBeam(d); }
      if (d.fam === 'meteor' && press && ready) { this.cd['f_' + w] = 1.2; this.callMeteor(); }
      if (d.fam === 'throw' && press && ready) { this.cd['f_' + w] = d.cd || 1.2; this.throw3(d); }
      if (d.fam === 'place' && press) { if (!ready) G.ui.toast(`${d.icon} Lädt noch ${Math.ceil(this.cd['f_' + w])} s`, 0.8); else { this.cd['f_' + w] = d.cd || 1; this.place3(d); } }
      if (d.fam === 'move' && press && ready) { this.cd['f_' + w] = d.cd; this.move3(d); }
    }
    // Tränke
    if (B.jump > 0) P.jumpMul = (this.passiveOn('shoes') ? 1.7 : 1) * 1.9; else P.jumpMul = this.passiveOn('shoes') ? 1.7 : 1;
    if (B.bolt > 0) P.speedMul *= 2.5;
    if (B.fly > 0 && inp.jumpHeld) { P.vel.y = Math.max(P.vel.y, 8); P.grounded = false; }
    this.auraT = (this.auraT || 0) - dt;
    if ((B.fireaura > 0 || B.iceaura > 0 || B.spin > 0) && this.auraT <= 0) {
      this.auraT = 0.3;
      const r = B.spin > 0 ? 3 : 4;
      for (const e of G.enemies) {
        if (!e.alive || Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) > r + e.scale * 0.5) continue;
        if (B.spin > 0) this.kill(e, V(e.pos.x - P.pos.x, 3, e.pos.z - P.pos.z));
        if (B.fireaura > 0) { this.damage(e, null, e.isBoss ? 60 : 3, V()); G.particles.puff(e.pos.clone().add(V(0, 1, 0)), V(0, 2, 0), 0.4, 0.4, '#ff8c2b'); }
        if (B.iceaura > 0) { if (e.isBoss) e.slowT = Math.max(e.slowT, 1); else e.frozenT = Math.max(e.frozenT, 2); }
      }
    }
    if (B.fireaura > 0 && Math.random() < 0.5) G.particles.puff(P.pos.clone().add(V((Math.random() - 0.5) * 2, 0.5, (Math.random() - 0.5) * 2)), V(0, 3, 0), 0.3, 0.4, '#ff8c2b');
    if (B.iceaura > 0 && Math.random() < 0.4) G.particles.puff(P.pos.clone().add(V((Math.random() - 0.5) * 2, 0.5, (Math.random() - 0.5) * 2)), V(0, 1, 0), 0.25, 0.5, '#bff3ff');
    if (B.spin > 0) P.model.rotation.y += dt * 25;

    this.syncPets();
    this.updatePets(dt);
    this.updateObjs3(dt);
  },

  hudParts3() {
    const N = { jump: '🦘', fireaura: '❤️‍🔥', spin: '🌀', armor: '🐢', fly: '🕊️', bolt: '🌩️', iceaura: '❄️' };
    return Object.entries(this.buffs || {}).filter(([, t]) => t > 0).map(([k, t]) => `${N[k] || k} ${Math.ceil(t)} s`);
  },

  clear3() {
    const G = this.game;
    for (const o of this.objs3 || []) { G.scene.remove(o.mesh); if (o.col) G.world.collision.remove(o.col); }
    this.objs3 = [];
    for (const p of this.pets || []) G.scene.remove(p.mesh);
    this.pets = [];
    this.buffs = {};
  },

  drink3(id) {
    const G = this.game, P = G.player, d = GFAM[id];
    if (!d || d.fam !== 'buff') return false;
    if (d.buff === 'fullheal') { P.hearts = P.maxHearts; G.ui.toast('💖 Alle Herzen voll!', 1.5); return true; }
    if (d.buff === 'random') {
      const pool = GITEMS.filter((g) => g.type === 'use' && g.id !== 'lucky');
      const got = [];
      for (let i = 0; i < 3; i++) { const g = pool[(Math.random() * pool.length) | 0]; G.save['g_' + g.id] = (G.save['g_' + g.id] || 0) + 1; got.push(g.icon); }
      G.persist();
      G.particles.confetti(P.center(), 50, 6, ['#ff4d6d', '#ffd23f', '#4dabff', '#69db7c']);
      G.ui.toast(`🎁 Du bekommst: ${got.join(' ')}`, 2.5);
      return true;
    }
    this.buffs[d.buff] = d.dur;
    G.ui.toast(`${d.icon} ${d.name}: ${d.dur} s`, 1.5);
    return true;
  },

  armorMul() { return this.buffs && this.buffs.armor > 0 ? 0.5 : 1; },

  projHit3(p, e, c) {
    const d = GFAM[p.weapon], G = this.game;
    if (p.weapon === 'turretshot' || p.weapon === 'petshot') { this.damage(e, null, e.isBoss ? 60 : (p.petN || 2), V()); return true; }
    if (!d || d.fam !== 'beam') return false;
    const from = V(p.vel.x, 0, p.vel.z).setLength(4);
    if (d.boom) { G.explode(p.pos.clone(), d.boom, d.boss); return true; }
    if (d.effect === 'freeze') { if (e.isBoss) e.slowT = Math.max(e.slowT, 2); else e.frozenT = Math.max(e.frozenT, 2); }
    if (d.effect === 'slow') e.slowT = Math.max(e.slowT, 3);
    if (d.effect === 'push') { e.pos.add(V(p.vel.x, 0, p.vel.z).setLength(e.isBoss ? 0.5 : 4)); }
    if (d.effect === 'lift' && !e.isBoss) { G.particles.puff(e.pos.clone().add(V(0, 2, 0)), V(0, 6, 0), 0.8, 0.8, '#d6f4ff'); this.kill(e, V(0, 12, 0)); return true; }
    if (p.weapon === 'candy') G.particles.confetti(p.pos, 12, 4, ['#ff7ad9', '#ffd23f', '#4dabff']);
    if (d.n < 99) this.damage(e, c, e.isBoss ? d.boss : d.n, from);
    return true;
  },

  // ---------------------------------------------------------------- Strahl
  fireBeam(d) {
    const G = this.game;
    const pr = G.projectiles;
    if (!pr.energyMats[d.id]) pr.energyMats[d.id] = bm(d.color);
    const n = d.pellets || 1;
    for (let i = 0; i < n; i++) {
      const f = G.cam.forward.clone();
      const sp = d.spread || 0.01;
      f.x += (Math.random() - 0.5) * sp * 2; f.y += (Math.random() - 0.5) * sp * 2; f.z += (Math.random() - 0.5) * sp * 2;
      const p = this.shootEnergy(d.id, d.id, f, d.speed);
      if (d.life) p.life = d.life;
      if (d.id === 'bubble' || d.id === 'fish' || d.id === 'candy' || d.id === 'baseball') p.mesh.scale.setScalar(d.id === 'bubble' ? 3 : 1.8);
    }
  },

  callMeteor() {
    const G = this.game, C = G.world.collision, P = G.player;
    const o = G.cam.cam.position.clone(), f = G.cam.forward.clone();
    let hit = null;
    const d0 = o.distanceTo(P.pos) + 1;
    for (let d = d0; d < d0 + 120; d += 1) { const q = o.clone().addScaledVector(f, d); if (C.pointBlocked(q.x, q.y, q.z)) { hit = q; break; } }
    if (!hit) { G.ui.toast('☄️ Zu weit weg', 0.8); return; }
    const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1), sm('#5a3d2b', { emissive: '#ff5a1f', emissiveIntensity: 0.6 }));
    mesh.position.set(hit.x + 8, hit.y + 45, hit.z + 4);
    G.scene.add(mesh);
    this.objs3.push({ kind: 'meteor', mesh, pos: mesh.position, target: hit, t: 0 });
  },

  // ---------------------------------------------------------------- Werfen
  throw3(d, from, vel, small) {
    const G = this.game, P = G.player;
    const f = G.cam.forward.clone();
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(small ? 0.12 : d.id === 'melon' ? 0.32 : 0.2, 12, 10), sm(d.color, d.id === 'blackhole' ? { emissive: '#7c3cff', emissiveIntensity: 0.6 } : {}));
    if (d.id === 'melon') mesh.scale.set(1, 0.85, 1.25);
    mesh.position.copy(from || G.cam.cam.position.clone().addScaledVector(f, 1.0));
    G.scene.add(mesh);
    const v = vel || f.multiplyScalar(d.speed || 24).add(V(0, d.id === 'snowball' ? 3 : 5, 0)).add(V(P.vel.x * 0.5, 0, P.vel.z * 0.5));
    this.objs3.push({ kind: 'throw', d, mesh, pos: mesh.position, vel: v, t: 0, small });
    if (!from) { P.fireT = 0.4; G.audio.click(); }
  },

  land(o) {
    const G = this.game, d = o.d, at = o.pos.clone(), P = G.player;
    const arr = at.toArray().map((v) => +v.toFixed(2));
    const R = o.small ? 3 : d.r;
    const inR = (e) => e.alive && e.pos.distanceTo(at) < R + e.scale * 0.5;
    const puffs = (c, n = 18) => { for (let i = 0; i < n; i++) G.particles.puff(at, V((Math.random() - 0.5) * R * 1.6, Math.random() * 4, (Math.random() - 0.5) * R * 1.6), 0.5, 0.8, c); };
    switch (o.small ? 'explode' : d.fx) {
      case 'explode': G.explode(at, R, d.boss || 10); this.sendFx({ p: arr, r: R, d: 40, fx: 'boom' }); if (d.id === 'melon') G.particles.confetti(at, 40, 6, ['#e03131', '#2f9e44', '#111']); break;
      case 'slow': for (const e of G.enemies) if (inR(e)) e.slowT = Math.max(e.slowT, d.dur); puffs(d.color); this.sendFx({ p: arr, r: R, freeze: 1 }); break;
      case 'freeze': for (const e of G.enemies) if (inR(e)) { if (e.isBoss) e.slowT = Math.max(e.slowT, d.dur); else e.frozenT = Math.max(e.frozenT, d.dur); } puffs(d.id === 'vines' ? '#2f9e44' : '#e7f8ff'); this.sendFx({ p: arr, r: R, freeze: Math.min(3, d.dur) }); G.audio.pop(0); break;
      case 'stun': for (const e of G.enemies) if (inR(e)) { if (e.isBoss) e.slowT = Math.max(e.slowT, d.dur); else e.frozenT = Math.max(e.frozenT, d.dur); } puffs(d.id === 'stink' ? '#8a9a3a' : '#fff3bf', 30); this.sendFx({ p: arr, r: R, freeze: 2, flash: d.id === 'bell' ? 1 : 0 }); G.audio.boom(at.distanceTo(P.pos) + 20); break;
      case 'lift': for (const e of G.enemies) if (inR(e)) { G.particles.puff(e.pos.clone().add(V(0, 2, 0)), V(0, 8, 0), 0.8, 0.8, '#b197fc'); this.kill(e, V(0, 14, 0)); } puffs('#b197fc'); this.sendFx({ p: arr, r: R, d: 15, lift: 1 }); break;
      case 'heal': puffs('#69db7c', 25); if (P.pos.distanceTo(at) < R) { P.hearts = Math.min(P.maxHearts, P.hearts + 40); G.ui.toast('💚 +40 Herzen', 1.2); } break;
      case 'cluster':
        G.explode(at, R, d.boss); this.sendFx({ p: arr, r: R, d: 40, fx: 'boom' });
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; this.throw3(d, at.clone().add(V(0, 0.5, 0)), V(Math.cos(a) * 7, 9, Math.sin(a) * 7), true); }
        break;
      case 'blackhole': {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(1.2, 20, 14), bm('#000000'));
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.25, 8, 30), bm('#9b5cff', { transparent: true, opacity: 0.7 }));
        ring.rotation.x = Math.PI / 2; mesh.add(ring);
        mesh.position.copy(at).add(V(0, 1.5, 0)); G.scene.add(mesh);
        this.objs3.push({ kind: 'hole', mesh, pos: mesh.position, t: 0, R, remoteCd: 0 });
        break;
      }
    }
  },

  // ---------------------------------------------------------------- Aufstellen
  place3(d) {
    const G = this.game, P = G.player, C = G.world.collision;
    const fwd = V(-Math.sin(G.cam.yaw), 0, -Math.cos(G.cam.yaw));
    const pos = P.pos.clone().addScaledVector(fwd, d.what === 'campfire' ? 2.5 : 3);
    pos.y = C.groundAt(pos.x, pos.z, P.pos.y + 1.5, 3).h;
    const g = new THREE.Group(); g.position.copy(pos);
    const o = { kind: d.what, mesh: g, pos: g.position, t: 0, life: 30, shotT: 0, uses: 10 };
    if (d.what === 'turret') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.65, 1.2, 10), sm('#495057', { metalness: 0.5 })); base.position.y = 0.6;
      const head = new THREE.Group(); head.position.y = 1.4;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.6), sm('#343a40', { metalness: 0.5 }));
      const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 8), sm('#212529')); gun.rotation.x = Math.PI / 2; gun.position.z = 0.5;
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), bm('#ff3b3b')); led.position.set(0, 0.22, 0.2);
      head.add(box, gun, led); g.add(base, head); o.head = head;
    } else if (d.what === 'campfire') {
      for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1, 6), sm('#6b4423')); l.rotation.z = Math.PI / 2; l.rotation.y = i * Math.PI / 4; l.position.y = 0.1; g.add(l); }
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 8), bm('#ff8c2b', { transparent: true, opacity: 0.85 })); fl.position.y = 0.5; g.add(fl); o.flame = fl;
    } else if (d.what === 'trampo') {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.15, 20), sm('#4dabff')); pad.position.y = 0.55;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.08, 6, 24), sm('#1c1c1c')); rim.rotation.x = Math.PI / 2; rim.position.y = 0.6;
      for (let i = 0; i < 4; i++) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.55), sm('#1c1c1c')); const a = i * Math.PI / 2; leg.position.set(Math.cos(a), 0.27, Math.sin(a)); g.add(leg); }
      g.add(pad, rim);
      g.userData.wobble = 0;
      o.col = C.add(new Collider(pos.x - 1.2, pos.y, pos.z - 1.2, pos.x + 1.2, pos.y + 0.6, pos.z + 1.2, { tag: 'trampoline', data: { mesh: g } }));
      o.life = 120;
    } else if (d.what === 'spikes') {
      for (let i = -3; i <= 3; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 5), sm('#2b8a3e')); sp.position.set(i * 0.35, 0.35, 0); g.add(sp); }
      g.rotation.y = G.cam.yaw; o.life = 60;
    } else if (d.what === 'mine') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.12, 12), sm('#5c5f66', { metalness: 0.6 })); m.position.y = 0.06;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), bm('#ff3b3b')); b.position.y = 0.14; g.add(m, b); o.led = b; o.life = 600;
    }
    G.scene.add(g);
    this.objs3.push(o);
    const n = this.objs3.filter((q) => q.kind === d.what);
    if (n.length > 15) { const old = n[0]; old.dead = true; }
    G.audio.click();
  },

  // ---------------------------------------------------------------- Bewegung
  move3(d) {
    const G = this.game, P = G.player;
    if (d.what === 'dash') {
      const f = G.cam.forward.clone(); f.y = 0; f.normalize();
      P.vel.x = f.x * 45; P.vel.z = f.z * 45; P.vel.y = Math.max(P.vel.y, 3);
      P.dashT = 0.35; G.dashHit = new Set();
      for (let i = 0; i < 8; i++) G.particles.puff(P.pos.clone().add(V(0, 1, 0)), V(-f.x * 5, 1, -f.z * 5), 0.4, 0.4, '#9be7ff');
    } else {
      P.vel.y = 32; P.grounded = false; P.jumps = 1;
      G.particles.dust(P.pos, 12, '#ffffff');
      G.audio.boing ? G.audio.boing() : G.audio.jump();
    }
  },

  // ---------------------------------------------------------------- Begleiter
  syncPets() {
    const G = this.game, P = G.player;
    const want = this.active && !G.duel ? GITEMS.filter((g) => g.fam === 'pet' && this.passiveOn(g.id)) : [];
    for (const p of this.pets) if (!want.includes(p.d)) { G.scene.remove(p.mesh); p.dead = true; }
    this.pets = this.pets.filter((p) => !p.dead);
    for (const d of want) {
      if (this.pets.some((p) => p.d === d)) continue;
      const mesh = makePet(d); mesh.position.copy(P.pos).add(V((Math.random() - 0.5) * 4, d.kind === 'fly' ? 3 : 0, (Math.random() - 0.5) * 4));
      G.scene.add(mesh);
      this.pets.push({ d, mesh, pos: mesh.position, t: Math.random() * 10, hitT: 0, shotT: 0 });
    }
  },

  updatePets(dt) {
    const G = this.game, P = G.player, C = G.world.collision;
    this.pets.forEach((pt, idx) => {
      const d = pt.d;
      pt.t += dt; pt.hitT -= dt; pt.shotT -= dt;
      const tgt = this.nearestEnemy(P.pos, d.shoot ? 32 : 26);
      const side = (idx % 2 ? 1 : -1) * (1.5 + idx * 0.5);
      let goal;
      if (tgt && !d.shoot) goal = tgt.pos.clone().add(V(0, d.kind === 'fly' ? tgt.scale : 0, 0));
      else goal = P.pos.clone().add(V(Math.cos(P.yaw) * side, d.kind === 'fly' ? 3 + Math.sin(pt.t * 2) * 0.3 : 0, -Math.sin(P.yaw) * side)).add(V(Math.sin(P.yaw) * -1.5, 0, Math.cos(P.yaw) * -1.5));
      const dv = goal.clone().sub(pt.pos); if (d.kind === 'ground') dv.y = 0;
      const L = dv.length();
      const stop = tgt && !d.shoot ? 1.1 + tgt.scale * 0.5 : 0.4;
      const moving = L > stop;
      if (moving) pt.pos.addScaledVector(dv.normalize(), Math.min(L - stop, d.speed * dt * (tgt ? 1 : (L > 6 ? 1.3 : 0.7))));
      if (P.pos.distanceTo(pt.pos) > 45) pt.pos.copy(P.pos).add(V(2, d.kind === 'fly' ? 3 : 0, 0));
      if (d.kind === 'ground') pt.pos.y = C.groundAt(pt.pos.x, pt.pos.z, Math.max(pt.pos.y, P.pos.y) + 2, 4).h;
      const look = tgt ? tgt.pos : goal;
      pt.mesh.rotation.y = Math.atan2(look.x - pt.pos.x, look.z - pt.pos.z);
      if (pt.mesh.userData.legs) pt.mesh.userData.legs.forEach((l, i) => { l.rotation.x = moving ? Math.sin(pt.t * 14 + (i % 2 ? Math.PI : 0)) * 0.6 : 0; });
      if (pt.mesh.userData.wings) pt.mesh.userData.wings.forEach((wg, i) => { wg.rotation.z = Math.sin(pt.t * 12) * 0.5 * (i ? -1 : 1); });
      if (!tgt) return;
      if (d.shoot) {
        if (pt.shotT <= 0) {
          pt.shotT = 0.5;
          if (!G.projectiles.energyMats['pet_' + d.id]) G.projectiles.energyMats['pet_' + d.id] = bm(d.shoot);
          const from = pt.pos.clone().add(V(0, d.kind === 'fly' ? 0 : 0.9 * d.size, 0));
          const aim = tgt.pos.clone().add(V(0, tgt.scale * 1.1, 0));
          if (C.segmentFree(from.x, from.y, from.z, aim.x, aim.y, aim.z, 10) > 0.95) {
            const p = this.shootEnergy('petshot', 'pet_' + d.id, aim.sub(from), 80, from);
            p.petN = d.n;
          }
        }
      } else if (!moving && pt.hitT <= 0) {
        pt.hitT = 0.6;
        if (d.stun) { if (tgt.isBoss) tgt.slowT = Math.max(tgt.slowT, 2); else tgt.frozenT = Math.max(tgt.frozenT, 3); G.particles.puff(tgt.pos.clone().add(V(0, 2, 0)), V(0, 1, 0), 0.5, 0.6, '#ffffff'); }
        else this.damage(tgt, null, tgt.isBoss ? (d.boss || 40) : d.n, V(Math.sin(pt.mesh.rotation.y), 0.3, Math.cos(pt.mesh.rotation.y)).multiplyScalar(4));
      }
    });
  },

  // ---------------------------------------------------------------- Objekte
  updateObjs3(dt) {
    const G = this.game, C = G.world.collision, P = G.player;
    for (const o of this.objs3) {
      o.t += dt;
      if (o.kind === 'throw') {
        o.vel.y -= 22 * dt;
        const prev = o.pos.clone();
        o.pos.addScaledVector(o.vel, dt);
        o.mesh.rotation.x += dt * 6;
        const hitE = G.enemies.find((e) => e.alive && e.testHit(o.pos, 0.6));
        const hitR = G.duel && G.remote && G.remote.alive && o.pos.distanceTo(G.remote.center()) < 1;
        if (hitE || hitR || C.pointBlocked(o.pos.x, o.pos.y, o.pos.z) || o.t > 6 || (o.pos.y < -20)) { if (!hitE && !hitR) o.pos.copy(prev); o.dead = true; this.land(o); }
        continue;
      }
      if (o.kind === 'meteor') {
        const dv = o.target.clone().sub(o.pos);
        if (dv.length() < 1.5) {
          o.dead = true;
          G.explode(o.target.clone(), 6, 5);
          this.sendFx({ p: o.target.toArray().map((v) => +v.toFixed(2)), r: 6, d: 50, fx: 'boom' });
          continue;
        }
        o.pos.addScaledVector(dv.normalize(), 55 * dt);
        o.mesh.rotation.x += dt * 4; o.mesh.rotation.z += dt * 3;
        G.particles.puff(o.pos.clone(), V(0, 2, 0), 0.8, 0.5, Math.random() < 0.5 ? '#ff8c2b' : '#555');
        continue;
      }
      if (o.kind === 'hole') {
        o.mesh.rotation.y += dt * 4;
        const k = Math.min(1, o.t * 2); o.mesh.scale.setScalar(k);
        for (const e of G.enemies) {
          if (!e.alive) continue;
          const dv = V(o.pos.x - e.pos.x, 0, o.pos.z - e.pos.z), L = dv.length();
          if (L > o.R) continue;
          if (!e.isBoss) { e.frozenT = Math.max(e.frozenT, 0.2); e.pos.addScaledVector(dv.normalize(), Math.min(L, 9 * dt)); if (L < 1.5) this.kill(e, V(0, 2, 0)); }
          else e.slowT = Math.max(e.slowT, 0.5);
        }
        if (G.duel && G.remote && G.remote.alive && G.remote.pos.distanceTo(o.pos) < o.R && (o.remoteCd -= dt) <= 0) { o.remoteCd = 1; const dv = o.pos.clone().sub(G.remote.pos).setLength(6); this.sendFx({ p: G.remote.pos.toArray(), r: 99, d: 8, push: [dv.x, dv.z] }); }
        if (Math.random() < 0.8) { const a = Math.random() * 6.28; G.particles.puff(o.pos.clone().add(V(Math.cos(a) * o.R * 0.7, 0, Math.sin(a) * o.R * 0.7)), V(-Math.cos(a) * 8, 0.5, -Math.sin(a) * 8), 0.3, 0.5, '#9b5cff'); }
        if (o.t > 4) { o.dead = true; for (const e of G.enemies) if (e.isBoss && e.alive && e.pos.distanceTo(o.pos) < o.R) this.damage(e, null, 4, V()); G.particles.confetti(o.pos, 60, 10, ['#9b5cff', '#000000', '#ffffff']); G.audio.boom(o.pos.distanceTo(P.pos)); }
        continue;
      }
      // Aufgestellte Dinge
      if (o.t > o.life) { o.dead = true; continue; }
      if (o.kind === 'turret') {
        o.shotT -= dt;
        const tgt = this.nearestEnemy(o.pos, 38);
        if (tgt) {
          const from = o.pos.clone().add(V(0, 1.4, 0));
          const aim = tgt.pos.clone().add(V(0, tgt.scale * 1.1, 0));
          o.head.rotation.y = Math.atan2(aim.x - from.x, aim.z - from.z);
          if (o.shotT <= 0 && C.segmentFree(from.x, from.y, from.z, aim.x, aim.y, aim.z, 10) > 0.95) {
            o.shotT = 0.3;
            if (!G.projectiles.energyMats.turretshot) G.projectiles.energyMats.turretshot = bm('#ffd43b');
            this.shootEnergy('turretshot', 'turretshot', aim.clone().sub(from), 100, from.clone().add(aim.clone().sub(from).setLength(0.8)));
            G.audio.shoot(0.06);
          }
        }
      } else if (o.kind === 'campfire') {
        o.flame.scale.set(1 + Math.sin(o.t * 12) * 0.15, 1 + Math.sin(o.t * 9) * 0.2, 1);
        if (Math.random() < 0.4) G.particles.puff(o.pos.clone().add(V(0, 0.8, 0)), V(0, 2, 0), 0.25, 0.6, '#ffb347');
        o.healT = (o.healT || 0) - dt;
        if (P.alive && P.pos.distanceTo(o.pos) < 4.5 && o.healT <= 0) { o.healT = 0.25; P.hearts = Math.min(P.maxHearts, P.hearts + 1); }
      } else if (o.kind === 'trampo') {
        const w = o.mesh.userData.wobble || 0;
        if (w > 0) { o.mesh.userData.wobble = Math.max(0, w - dt * 2.5); o.mesh.scale.y = 1 - Math.sin(w * 20) * w * 0.25; }
      } else if (o.kind === 'spikes' || o.kind === 'mine') {
        if (o.led) o.led.visible = Math.sin(o.t * 6) > 0;
        for (const e of G.enemies) {
          if (!e.alive || Math.hypot(e.pos.x - o.pos.x, e.pos.z - o.pos.z) > (o.kind === 'spikes' ? 1.6 : 1.2) + e.scale * 0.3) continue;
          if (o.kind === 'mine') { o.dead = true; G.explode(o.pos.clone(), 4, 8); break; }
          this.kill(e, V(0, 6, 0)); if (--o.uses <= 0) { o.dead = true; break; }
        }
        if (!o.dead && G.duel && G.remote && G.remote.alive && Math.hypot(G.remote.pos.x - o.pos.x, G.remote.pos.z - o.pos.z) < 1.3) {
          o.dead = true; this.sendFx({ p: o.pos.toArray(), r: 99, d: o.kind === 'mine' ? 50 : 25, fx: o.kind === 'mine' ? 'boom' : undefined });
          if (o.kind === 'mine') G.explode(o.pos.clone(), 4, 8);
        }
      }
    }
    for (const o of this.objs3) if (o.dead) { G.scene.remove(o.mesh); if (o.col) C.remove(o.col); }
    this.objs3 = this.objs3.filter((o) => !o.dead);
  },
};

Object.assign(Gadgets.prototype, G3);
