// Zweite Item-Ladung: Flammenwerfer, Tesla, Bumerang, Fallen, Festung, Ballon-Pack, Jetpack, Riesen-Pilz,
// Schrumpftrank, Zeitlupe, Regenbogen-Bombe, Eis-Granate, Bienen, Zielsuch-Raketen, UFO, Wasserwerfer,
// Blendgranate, Dynamit, Speed-Trank, Doppel-Sterne, Glücksklee, Gleitschirm, Sternen-Magnet.
import * as THREE from 'three';
import { Gadgets } from './gadgets.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
const smat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o });

const THROW = {
  rainbow: { color: '#ff4fd8', r: 0.22 },
  icenade: { color: '#9ee8ff', r: 0.17 },
  flashbang: { color: '#f4f4f4', r: 0.15 },
  dynamite: { color: '#d62828', r: 0.12, stick: true },
};

const G2 = {
  update2(dt, inp, alive, press, hold) {
    const G = this.game, P = G.player, w = G.weapon;
    this.t2 = (this.t2 || 0) + dt;
    for (const k of ['floatT', 'giantT', 'shrinkT', 'slowT', 'speedT', 'dstarT']) if (this[k] > 0) this[k] -= dt;
    if (!alive) { this.floatT = 0; this.giantT = 0; this.shrinkT = 0; this.speedT = 0; }

    // Werkzeuge
    if (hold && w === 'flame' && !(this.cd.flame > 0)) { this.cd.flame = 0.05; this.shootFlame(); }
    if (hold && w === 'tesla' && !(this.cd.tesla > 0)) { this.cd.tesla = 0.35; this.zap(); }
    if (hold && w === 'water' && !(this.cd.water > 0)) { this.cd.water = 0.08; this.shootWater(); }
    if (press && w === 'boomer' && !(this.cd.boomer > 0)) { this.cd.boomer = 1.6; this.throwBoomer(); }
    if (press && (w === 'banana' || w === 'beartrap') && !(this.cd.trap > 0)) { this.cd.trap = 0.8; this.placeTrap(w); }
    if (press && w === 'fort') { if (this.cd.fort > 0) G.ui.toast(`🏰 Lädt noch ${Math.ceil(this.cd.fort)} s`, 1); else { this.cd.fort = 10; this.buildFort(); } }
    if (press && w === 'bpack' && !(this.cd.bpack > 0)) { this.cd.bpack = 8; this.floatT = 6; G.ui.toast('🎈 Hoch hinaus!', 1); G.audio.pickup(); }
    if (press && w === 'giant') { if (this.cd.giant > 0) G.ui.toast(`🍄 Lädt noch ${Math.ceil(this.cd.giant)} s`, 1); else { this.cd.giant = 40; this.giantT = 15; G.ui.toast('🍄 RIESIG!', 1.5); G.audio.boom(10); } }
    if (press && w === 'slowmo') {
      if (this.cd.slowmo > 0) G.ui.toast(`⏱️ Lädt noch ${Math.ceil(this.cd.slowmo)} s`, 1);
      else { this.cd.slowmo = 30; this.slowT = 8; for (const e of G.enemies) e.slowT = Math.max(e.slowT, 8); G.ui.toast('⏱️ Zeitlupe!', 1.5); }
    }
    if (press && THROW[w] && w !== 'rainbow' && !(this.cd['t_' + w] > 0)) { this.cd['t_' + w] = 1.5; this.throw2(w); }
    if (press && w === 'bees' && !(this.cd.bees > 0)) { this.cd.bees = 4; this.swarm('bee', 6); }
    if (press && w === 'homing' && !(this.cd.homing > 0)) { this.cd.homing = 2.5; this.swarm('rocket', 4); }
    if (hold && w === 'ufo') this.ufoBeam(dt); else if (this.ufo) this.ufo.visible = this.ufoBeamM.visible = false;

    // Jetpack
    this.fuel = Math.min(6, (this.fuel ?? 6) + (P.grounded ? dt * 1.5 : 0));
    if (hold && w === 'jetpack' && this.fuel > 0) {
      this.fuel -= dt;
      P.vel.y = Math.max(P.vel.y, 9); P.grounded = false;
      const f = G.cam.forward; P.vel.x += f.x * 8 * dt; P.vel.z += f.z * 8 * dt;
      if (Math.random() < 0.8) G.particles.puff(P.pos.clone().add(V(0, 1.0, 0)), V(0, -6, 0), 0.25, 0.3, Math.random() < 0.5 ? '#ff8c2b' : '#ffd166');
    }
    // Ballon-Pack
    if (this.floatT > 0) { P.vel.y = Math.max(P.vel.y, 4); P.grounded = false; }
    this.balloons.visible = this.floatT > 0;
    // Gleitschirm
    const gliding = this.passiveOn('glider') && alive && !P.grounded && !P.swimming && inp.jumpHeld && P.vel.y < -3 && !(this.floatT > 0);
    if (gliding) { P.vel.y = -3; const f = G.cam.forward; P.vel.x += f.x * 6 * dt; P.vel.z += f.z * 6 * dt; }
    this.chute.visible = gliding;
    // Glücksklee
    if (this.passiveOn('clover') && alive) { this.regenT = (this.regenT || 0) + dt; if (this.regenT > 2) { this.regenT = 0; P.hearts = Math.min(P.maxHearts, P.hearts + 1); } }
    // Grösse
    const sc = this.giantT > 0 ? 2 : this.shrinkT > 0 ? 0.4 : 1;
    const cur = P.model.scale.x;
    P.model.scale.setScalar(cur + (sc - cur) * Math.min(1, dt * 6));
    if (this.giantT > 0) {
      for (const e of G.enemies) if (e.alive && !e.isBoss && Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) < 2.6 + e.scale * 0.5) this.kill(e, V(e.pos.x - P.pos.x, 4, e.pos.z - P.pos.z));
    }
    // Tempo
    P.speedMul = (this.hoverOn ? 1.9 : 1) * (this.speedT > 0 ? 1.6 : 1) * (this.giantT > 0 ? 1.3 : 1);
    // Sterne
    this.starMul2 = (this.dstarT > 0 ? 2 : 1) * (this.starMul || 1);

    this.updateObjs2(dt);
    for (const z of this.zaps) { z.t -= dt; z.line.visible = z.t > 0; }
    this.zaps = this.zaps.filter((z) => { if (z.t <= 0) { G.scene.remove(z.line); return false; } return true; });
  },

  hudParts2() {
    const p = [];
    if (this.giantT > 0) p.push(`🍄 ${Math.ceil(this.giantT)} s`);
    if (this.shrinkT > 0) p.push(`🐜 ${Math.ceil(this.shrinkT)} s`);
    if (this.speedT > 0) p.push(`💨 ${Math.ceil(this.speedT)} s`);
    if (this.dstarT > 0) p.push(`💫 ×2 ${Math.ceil(this.dstarT)} s`);
    if (this.slowT > 0) p.push(`⏱️ ${Math.ceil(this.slowT)} s`);
    if (this.floatT > 0) p.push(`🎈 ${Math.ceil(this.floatT)} s`);
    if (this.game.weapon === 'jetpack') p.push(`⛽ ${Math.round((this.fuel ?? 6) / 6 * 100)}%`);
    return p;
  },

  clear2() {
    const G = this.game;
    for (const o of this.objs2 || []) G.scene.remove(o.mesh);
    this.objs2 = [];
    this.floatT = 0; this.giantT = 0; this.shrinkT = 0; this.speedT = 0; this.slowT = 0;
    if (G.player) G.player.model.scale.setScalar(1);
  },

  drink2(id) {
    const G = this.game;
    if (id === 'shrink') { this.shrinkT = 20; G.ui.toast('🐜 Winzig klein für 20 s', 1.5); return true; }
    if (id === 'speedp') { this.speedT = 30; G.ui.toast('💨 Superschnell für 30 s', 1.5); return true; }
    if (id === 'dstars') { this.dstarT = 120; G.ui.toast('💫 2 Minuten doppelte Sterne!', 1.5); return true; }
    if (id === 'rainbow') { G.save.g_rainbow++; this.throw2('rainbow'); return true; }
    return false;
  },

  projHit2(p, e, c) {
    const G = this.game;
    if (p.weapon === 'flame') { this.damage(e, null, e.isBoss ? 80 : 2, V()); if (Math.random() < 0.3) G.particles.puff(p.pos, V(0, 2, 0), 0.4, 0.4, '#ff8c2b'); return true; }
    if (p.weapon === 'water') {
      const push = V(p.vel.x, 0, p.vel.z).setLength(e.isBoss ? 0.3 : 3);
      e.pos.add(push); e.slowT = Math.max(e.slowT, 1);
      this.damage(e, c, e.isBoss ? 300 : 10, push);
      G.particles.puff(p.pos, V(0, 1, 0), 0.3, 0.3, '#7fc8ff');
      return true;
    }
    return false;
  },

  // ---------------------------------------------------------------- Strahlwaffen
  shootFlame() {
    const G = this.game, f = G.cam.forward.clone();
    f.x += (Math.random() - 0.5) * 0.06; f.y += (Math.random() - 0.5) * 0.05; f.z += (Math.random() - 0.5) * 0.06;
    const p = this.shootEnergy('flame', 'flame', f, 32);
    p.life = 0.5;
    if (Math.random() < 0.5) G.particles.puff(p.pos, f.clone().multiplyScalar(14), 0.35, 0.35, Math.random() < 0.5 ? '#ff8c2b' : '#ffd166');
  },

  shootWater() {
    const G = this.game, f = G.cam.forward.clone();
    f.x += (Math.random() - 0.5) * 0.05; f.y += (Math.random() - 0.5) * 0.05;
    const p = this.shootEnergy('water', 'water', f, 60);
    p.life = 0.6;
    if (Math.random() < 0.4) G.particles.puff(p.pos, f.clone().multiplyScalar(20), 0.2, 0.3, '#9ad8ff');
  },

  zap() {
    const G = this.game, P = G.player;
    const from = P.pos.clone().add(V(0, 1.5, 0));
    const list = G.enemies.filter((e) => e.alive && e.pos.distanceTo(P.pos) < 18).sort((a, b) => a.pos.distanceTo(P.pos) - b.pos.distanceTo(P.pos)).slice(0, 3);
    let a = from;
    for (const e of list) {
      const b = e.pos.clone().add(V(0, e.scale, 0));
      this.bolt(a, b);
      this.damage(e, null, e.isBoss ? 60 : 3, V());
      a = b;
    }
    if (G.duel && G.remote && G.remote.alive && G.remote.pos.distanceTo(P.pos) < 12) {
      this.bolt(from, G.remote.center());
      this.sendFx({ p: G.remote.pos.toArray(), r: 99, d: 8 });
    }
    if (list.length) G.audio.shoot(0.2);
    P.fireT = 0.3;
  },

  bolt(a, b) {
    const pts = [a.clone()];
    for (let i = 1; i < 6; i++) pts.push(a.clone().lerp(b, i / 6).add(V((Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.8)));
    pts.push(b.clone());
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#bff8ff' }));
    this.game.scene.add(line);
    this.zaps.push({ line, t: 0.12 });
  },

  ufoBeam(dt) {
    const G = this.game, C = G.world.collision, P = G.player;
    const o = G.cam.cam.position.clone(), f = G.cam.forward.clone();
    let hit = null;
    const d0 = o.distanceTo(P.pos) + 1;
    for (let d = d0; d < d0 + 80; d += 1) { const q = o.clone().addScaledVector(f, d); if (C.pointBlocked(q.x, q.y, q.z)) { hit = q; break; } }
    if (!hit) { this.ufo.visible = this.ufoBeamM.visible = false; return; }
    this.ufo.visible = this.ufoBeamM.visible = true;
    this.ufo.position.set(hit.x, hit.y + 14, hit.z); this.ufo.rotation.y += dt * 3;
    this.ufoBeamM.position.set(hit.x, hit.y + 7, hit.z);
    this.ufoT = (this.ufoT || 0) - dt;
    for (const e of G.enemies) {
      if (!e.alive || Math.hypot(e.pos.x - hit.x, e.pos.z - hit.z) > 3.5) continue;
      if (!e.isBoss) { e.frozenT = Math.max(e.frozenT, 0.2); e.pos.y += 8 * dt; if (e.pos.y > hit.y + 6) this.kill(e, V(0, 5, 0)); }
      else if (this.ufoT <= 0) this.damage(e, null, 30, V());
    }
    if (this.ufoT <= 0) this.ufoT = 0.5;
    if (G.duel && G.remote && G.remote.alive && Math.hypot(G.remote.pos.x - hit.x, G.remote.pos.z - hit.z) < 3.5 && !(this.cd.ufoR > 0)) {
      this.cd.ufoR = 1; this.sendFx({ p: G.remote.pos.toArray(), r: 99, d: 10, lift: 1 });
    }
    P.fireT = 0.3;
  },

  // ---------------------------------------------------------------- Bumerang, Fallen, Würfe
  throwBoomer() {
    const G = this.game, P = G.player;
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.07, 6, 12, Math.PI * 0.9), smat('#c47a2c'));
    G.scene.add(mesh);
    const f = G.cam.forward.clone();
    this.objs2.push({ kind: 'boomer', mesh, pos: mesh.position.copy(P.pos).add(V(0, 1.4, 0)), dir: f, t: 0, hits: new Map(), remoteHit: false });
    P.fireT = 0.4; G.audio.click();
  },

  placeTrap(kind) {
    const G = this.game, P = G.player;
    const traps = this.objs2.filter((o) => o.kind === 'banana' || o.kind === 'beartrap');
    if (traps.length >= 12) { G.scene.remove(traps[0].mesh); traps[0].dead = true; }
    const fwd = V(-Math.sin(G.cam.yaw), 0, -Math.cos(G.cam.yaw));
    const pos = P.pos.clone().addScaledVector(fwd, 2);
    pos.y = G.world.collision.groundAt(pos.x, pos.z, P.pos.y + 1, 2).h;
    let mesh;
    if (kind === 'banana') {
      mesh = new THREE.Group();
      for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.4), smat('#f7d64a')); m.rotation.y = i * 2.1; m.position.y = 0.03; m.position.x = Math.sin(i * 2.1) * 0.15; m.position.z = Math.cos(i * 2.1) * 0.15; mesh.add(m); }
    } else {
      mesh = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 6, 16), smat('#5d6470', { metalness: 0.8 })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.05;
      mesh.add(ring);
      for (let i = 0; i < 10; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.16, 4), smat('#b8bec8', { metalness: 0.8 })); const a = i / 10 * Math.PI * 2; t.position.set(Math.cos(a) * 0.45, 0.12, Math.sin(a) * 0.45); mesh.add(t); }
    }
    mesh.position.copy(pos); G.scene.add(mesh);
    this.objs2.push({ kind, mesh, pos: mesh.position, t: 0 });
    G.audio.click();
  },

  buildFort() {
    const G = this.game, P = G.player, B = G.builder, S = 3;
    const cx0 = Math.round(P.pos.x / S) * S, cz0 = Math.round(P.pos.z / S) * S;
    const base = G.world.collision.groundAt(cx0, cz0, P.pos.y + 1.5, 3).h;
    const plans = [
      { id: 'wall', cx: cx0 + 1.5, cz: cz0, base, alongX: true, dirX: 1, dirZ: 0 },
      { id: 'wall', cx: cx0 - 1.5, cz: cz0, base, alongX: true, dirX: -1, dirZ: 0 },
      { id: 'wall', cx: cx0, cz: cz0 + 1.5, base, alongX: false, dirX: 0, dirZ: 1 },
      { id: 'wall', cx: cx0, cz: cz0 - 1.5, base, alongX: false, dirX: 0, dirZ: -1 },
    ];
    // Spieler in die Mitte der Festung
    P.pos.x = cx0; P.pos.z = cz0;
    for (const pl of plans) B.place(pl);
    G.ui.toast('🏰 Festung steht!', 1.5);
  },

  throw2(kind) {
    const G = this.game, P = G.player, cfg = THROW[kind];
    if (kind === 'rainbow') { if (!(G.save.g_rainbow > 0)) return; G.save.g_rainbow--; G.persist(); if (G.save.g_rainbow <= 0) G.weapon = 'sling'; }
    const f = G.cam.forward.clone();
    const mesh = kind === 'dynamite'
      ? new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.4, 8), smat(cfg.color))
      : new THREE.Mesh(new THREE.SphereGeometry(cfg.r, 12, 10), kind === 'rainbow' ? smat(cfg.color, { emissive: '#7a1d6b' }) : smat(cfg.color));
    mesh.position.copy(G.cam.cam.position).addScaledVector(f, 1.0);
    G.scene.add(mesh);
    const vel = f.multiplyScalar(24).add(V(0, 5, 0)).add(V(P.vel.x * 0.5, 0, P.vel.z * 0.5));
    this.objs2.push({ kind, mesh, pos: mesh.position, vel, t: 0, fixed: false });
    P.fireT = 0.4; G.audio.click();
  },

  swarm(kind, n) {
    const G = this.game, P = G.player;
    const targets = G.enemies.filter((e) => e.alive).sort((a, b) => a.pos.distanceTo(P.pos) - b.pos.distanceTo(P.pos));
    for (let i = 0; i < n; i++) {
      const mesh = kind === 'bee'
        ? new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), smat('#ffd23f', { emissive: '#5a4300' }))
        : new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.35, 3, 8), mat('#ff7bf2'));
      mesh.position.copy(P.pos).add(V((Math.random() - 0.5) * 1.5, 2 + Math.random(), (Math.random() - 0.5) * 1.5));
      G.scene.add(mesh);
      const e = targets.length ? targets[i % targets.length] : null;
      const f = G.cam.forward.clone();
      this.objs2.push({ kind, mesh, pos: mesh.position, vel: f.multiplyScalar(kind === 'bee' ? 10 : 20).add(V(0, 4, 0)), target: e, t: 0 });
    }
    G.audio.shoot(0.3);
    P.fireT = 0.4;
  },

  updateObjs2(dt) {
    const G = this.game, C = G.world.collision, P = G.player;
    for (const o of this.objs2) {
      o.t += dt;
      if (o.kind === 'boomer') {
        // hin (0,8 s) und zurück zur Hand
        const out = o.t < 0.8;
        const goal = out ? null : P.pos.clone().add(V(0, 1.4, 0));
        if (out) o.pos.addScaledVector(o.dir, 28 * dt);
        else { const d = goal.sub(o.pos); if (d.length() < 1.2 || o.t > 4) { o.dead = true; continue; } o.pos.addScaledVector(d.normalize(), 30 * dt); }
        o.mesh.rotation.y += dt * 25; o.mesh.rotation.x = Math.PI / 2;
        for (const e of G.enemies) {
          if (!e.alive || o.hits.has(e) || !e.testHit(o.pos, 0.8)) continue;
          o.hits.set(e, 1); if (e.isBoss) this.damage(e, null, 15, o.dir.clone()); else this.kill(e, o.dir.clone().multiplyScalar(6));
        }
        if (G.duel && G.remote && !o.remoteHit && o.pos.distanceTo(G.remote.center()) < 1.2) { o.remoteHit = true; this.sendFx({ p: G.remote.pos.toArray(), r: 99, d: 25 }); }
        continue;
      }
      if (o.kind === 'banana' || o.kind === 'beartrap') {
        for (const e of G.enemies) {
          if (!e.alive || Math.hypot(e.pos.x - o.pos.x, e.pos.z - o.pos.z) > 1.3 + e.scale * 0.3) continue;
          if (o.kind === 'banana') { G.particles.puff(o.pos, V(0, 4, 0), 0.4, 0.5, '#f7d64a'); this.kill(e, V(0, 8, 0)); }
          else { if (e.isBoss) e.slowT = Math.max(e.slowT, 6); else e.frozenT = Math.max(e.frozenT, 6); }
          G.audio.pop(0);
          o.dead = true; break;
        }
        if (!o.dead && G.duel && G.remote && G.remote.alive && Math.hypot(G.remote.pos.x - o.pos.x, G.remote.pos.z - o.pos.z) < 1.2) {
          this.sendFx(o.kind === 'banana' ? { p: G.remote.pos.toArray(), r: 99, d: 20, lift: 1 } : { p: G.remote.pos.toArray(), r: 99, d: 10, freeze: 3 });
          o.dead = true;
        }
        continue;
      }
      if (o.kind === 'bee' || o.kind === 'rocket') {
        let tgt = o.target && o.target.alive ? o.target.pos.clone().add(V(0, o.target.scale, 0)) : null;
        if (!tgt && G.duel && G.remote && G.remote.alive) tgt = G.remote.center();
        if (!tgt) { const n = this.nearestEnemy(o.pos, 60); if (n) { o.target = n; tgt = n.pos.clone().add(V(0, n.scale, 0)); } }
        const speed = o.kind === 'bee' ? 14 : 28;
        if (tgt) { const want = tgt.clone().sub(o.pos).setLength(speed); o.vel.lerp(want, Math.min(1, dt * (o.kind === 'bee' ? 4 : 3))); }
        else o.vel.y -= 6 * dt;
        o.pos.addScaledVector(o.vel, dt);
        o.mesh.lookAt(o.pos.clone().add(o.vel));
        if (o.kind === 'rocket' && Math.random() < 0.6) G.particles.puff(o.pos, V(0, 0.3, 0), 0.15, 0.3, '#d9d4cc');
        const hitE = G.enemies.find((e) => e.alive && e.testHit(o.pos, 0.4));
        const hitR = G.duel && G.remote && G.remote.alive && o.pos.distanceTo(G.remote.center()) < 1;
        const wall = C.pointBlocked(o.pos.x, o.pos.y, o.pos.z);
        if (hitE || hitR || wall || o.t > 7) {
          o.dead = true;
          if (o.kind === 'rocket') { G.explode(o.pos.clone(), 3.5, 12); this.sendFx({ p: o.pos.toArray(), r: 3.5, d: 30, fx: 'boom' }); }
          else if (hitE) this.damage(hitE, null, hitE.isBoss ? 40 : 2, o.vel.clone());
          else if (hitR) this.sendFx({ p: G.remote.pos.toArray(), r: 99, d: 5 });
        }
        continue;
      }
      // Wurfobjekte
      if (!o.fixed) {
        o.vel.y -= 22 * dt;
        const prev = o.pos.clone();
        o.pos.addScaledVector(o.vel, dt);
        o.mesh.rotation.x += dt * 8;
        const hitE = G.enemies.find((e) => e.alive && e.testHit(o.pos, 0.3));
        if (C.pointBlocked(o.pos.x, o.pos.y, o.pos.z) || hitE || o.t > 6 || (G.duel && G.remote && o.pos.distanceTo(G.remote.center()) < 1)) {
          o.pos.copy(prev); o.fixed = true; o.vel.set(0, 0, 0);
          if (o.kind !== 'dynamite') o.t = 99;
        }
      }
      if (o.kind === 'dynamite' && Math.random() < 0.5) G.particles.puff(o.pos.clone().add(V(0, 0.25, 0)), V(0, 1, 0), 0.08, 0.3, '#ffd166');
      if (o.t >= (o.kind === 'dynamite' ? 4 : 99)) {
        o.dead = true;
        const at = o.pos.clone(), arr = at.toArray().map((v) => +v.toFixed(2));
        if (o.kind === 'rainbow') {
          G.explode(at, 14, 3);
          for (let i = 0; i < 4; i++) G.particles.confetti(at, 80, 14, ['#ff0000', '#ff8c00', '#ffee00', '#00c853', '#2979ff', '#aa00ff']);
          this.sendFx({ p: arr, r: 14, d: 60, fx: 'boom' });
        } else if (o.kind === 'dynamite') {
          G.explode(at, 10, 4);
          this.sendFx({ p: arr, r: 10, d: 60, fx: 'boom' });
        } else if (o.kind === 'icenade') {
          for (const e of G.enemies) if (e.alive && e.pos.distanceTo(at) < 7) { if (e.isBoss) e.slowT = Math.max(e.slowT, 5); else e.frozenT = Math.max(e.frozenT, 5); }
          for (let i = 0; i < 20; i++) G.particles.puff(at, V((Math.random() - 0.5) * 10, Math.random() * 5, (Math.random() - 0.5) * 10), 0.4, 0.7, '#bff3ff');
          this.sendFx({ p: arr, r: 7, freeze: 3 });
          G.audio.pop(0);
        } else if (o.kind === 'flashbang') {
          for (const e of G.enemies) if (e.alive && e.pos.distanceTo(at) < 12) { if (e.isBoss) e.slowT = Math.max(e.slowT, 4); else e.frozenT = Math.max(e.frozenT, 4); }
          G.particles.confetti(at, 60, 12, ['#ffffff', '#fffbe0']);
          if (at.distanceTo(P.pos) < 12) G.ui.hurtFlash();
          this.sendFx({ p: arr, r: 12, freeze: 2, flash: 1 });
          G.audio.boom(at.distanceTo(P.pos));
        }
      }
    }
    for (const o of this.objs2) if (o.dead) G.scene.remove(o.mesh);
    this.objs2 = this.objs2.filter((o) => !o.dead);
  },
};

Object.assign(Gadgets.prototype, G2);

// Zusätzliche 3D-Teile beim Start anlegen
const init = Gadgets.prototype.init2 = function init2() {
  const G = this.game, P = G.player;
  this.objs2 = []; this.zaps = [];
  // UFO
  this.ufo = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3, 0.6, 20), smat('#9aa4b2', { metalness: 0.7 }));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#7fffd4', { transparent: true, opacity: 0.7 })); dome.position.y = 0.3;
  this.ufo.add(disc, dome); this.ufo.visible = false; G.scene.add(this.ufo);
  this.ufoBeamM = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 3.6, 14, 18, 1, true), mat('#9dffb0', { transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
  this.ufoBeamM.visible = false; G.scene.add(this.ufoBeamM);
  // Ballons über dem Kopf
  this.balloons = new THREE.Group();
  ['#ff4d6d', '#4dabff', '#ffd23f'].forEach((c, i) => {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), smat(c)); b.position.set((i - 1) * 0.5, 3.6 + (i % 2) * 0.3, -0.2);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.3, 4), mat('#ffffff')); s.position.set((i - 1) * 0.25, 2.8, -0.1);
    this.balloons.add(b, s);
  });
  this.balloons.visible = false; P.model.add(this.balloons);
  // Gleitschirm
  this.chute = new THREE.Mesh(new THREE.SphereGeometry(1.8, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.3), smat('#ff8c2b', { side: THREE.DoubleSide }));
  this.chute.scale.set(1.4, 0.6, 0.8); this.chute.position.y = 3.2; this.chute.visible = false; P.model.add(this.chute);
};
export { init };
