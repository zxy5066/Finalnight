import * as THREE from 'three';
import { makeWichtel, makeSoldier, makeDinghy, makeBlimp } from './models.js';
import { WATER_Y, currentAt, terrainHeight } from './world.js';
import { G_PROJ } from './projectiles.js';
import { lerpAngle } from './player.js';

// Nahkampf: Ausholzeit (Zeit zum Ausweichen) und Pause zwischen Schlägen
const MELEE_WIND = 0.55, MELEE_CD = 1.4;

const ARMOR = ['#c9b26b', '#d98c3a', '#b84a3a', '#8a9a5b', '#d9c48a', '#a3763d', '#9b5d8a', '#c2563d'];
const HATS = ['#56603a', '#6b5d3f', '#4a5560', '#5e4b3a', '#3f4a3a'];
const CLOTH = ['#5d6b3f', '#7a6a48', '#55606b', '#6b5440', '#4b5a48'];

// Grundtypen. Herzen/Schaden kommen aus dem Level (scaling).
export const TYPES = {
  kleinwichtel: { scale: 0.6, speed: 8.3, range: 0, cd: [9, 9], shots: 1, heartMul: 0.5, stars: 1 },
  wichtel: { scale: 1.0, speed: 5.1, range: 42, cd: [2.2, 3.6], shots: 1, heartMul: 1, stars: 1 },
  flitzer: { scale: 0.8, speed: 10.4, range: 36, cd: [1.6, 2.6], shots: 1, heartMul: 0.7, stars: 1 },
  dicker: { scale: 1.35, speed: 3.2, range: 46, cd: [3.0, 4.2], shots: 3, heartMul: 1.8, stars: 2 },
  gitarrist: { scale: 1.05, speed: 6.0, range: 0, cd: [9, 9], shots: 1, heartMul: 1.3, stars: 3 },
  spaeher: { scale: 0.9, speed: 5.8, range: 70, cd: [1.8, 2.8], shots: 1, heartMul: 0.8, stars: 2 },
  boss: { scale: 2.3, speed: 4.2, range: 90, cd: [1.1, 1.9], shots: 5, heartMul: 2, stars: 10 },
};

// Herz-Anzeige über dem Kopf (Canvas-Sprite)
function heartSprite() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.renderOrder = 10;
  sp.scale.set(2.4, 0.6, 1);
  sp.userData = { c, tex, last: -1 };
  return sp;
}

function drawHearts(sp, hearts, max) {
  const u = sp.userData;
  const key = hearts * 1000 + max;
  if (u.last === key) return;
  u.last = key;
  const g = u.c.getContext('2d');
  g.clearRect(0, 0, 256, 64);
  const heart = (x, y, s, fill) => {
    g.beginPath();
    g.moveTo(x, y + s * 0.3);
    g.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
    g.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
    g.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
    g.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
    g.fillStyle = fill; g.fill();
    g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.stroke();
  };
  if (max <= 8) {
    const s = 26, w = max * (s + 4);
    for (let i = 0; i < max; i++) {
      const x = 128 - w / 2 + i * (s + 4) + s / 2;
      heart(x, 14, s, i < Math.ceil(hearts) ? (i < Math.floor(hearts) ? '#ff2e63' : '#ff9eb5') : 'rgba(60,60,60,0.5)');
    }
  } else {
    heart(80, 10, 40, '#ff2e63');
    g.font = 'bold 40px sans-serif';
    g.fillStyle = '#ffffff'; g.strokeStyle = '#000'; g.lineWidth = 6;
    const txt = `${Math.ceil(hearts)}/${max}`;
    g.strokeText(txt, 108, 46); g.fillText(txt, 108, 46);
  }
  u.tex.needsUpdate = true;
}

export class Enemy {
  constructor(game, type, pos, opts = {}) {
    this.game = game;
    this.type = type;
    this.cfg = TYPES[type];
    this.isBoss = type === 'boss';
    this.mega = this.isBoss && !!opts.mega;
    const sc = game.scaling;
    // Jeder Treffer kostet 5 Herzen (von 150)
    this.damage = 5;
    // Alle schiessen mit Pistolen – ausser Gitarrist und Boss (Nahkampf)
    this.gunner = type !== 'gitarrist' && type !== 'boss';
    this.accuracy = sc.accuracy;
    const r = Math.random;
    const baseHearts = Math.max(1, Math.round(sc.enemyHearts * this.cfg.heartMul));
    let chambers;
    if (this.isBoss) {
      const n = opts.chambers || 3;
      const all = [
        { pos: [0, 0.85, 0.15], r: 0.62 },                // Bauch
        { pos: [0, 1.05, -0.5], r: 0.5 },                  // Rücken (nur mit Kurve gut erreichbar)
        { pos: [-0.62, 1.2, 0], r: 0.36 },                 // Schulter links
        { pos: [0.62, 1.2, 0], r: 0.36 },                  // Schulter rechts
        { pos: [0, 2.25, 0], r: 0.33 },                    // Hutballon
        { pos: [0, 0.45, -0.45], r: 0.35 },                // Hinten unten
      ];
      chambers = all.slice(0, n).map((c, i) => ({ ...c, color: this.mega ? ['#ffd23f', '#2b2b2b'][i % 2] : ARMOR[(i * 3) % ARMOR.length], hp: baseHearts * (this.mega ? 2 : 1) }));
    } else {
      chambers = [{ pos: [0, 0.82, 0], r: 0.6, hp: baseHearts, color: ARMOR[(r() * ARMOR.length) | 0] }];
    }
    this.root = makeSoldier({
      chambers,
      helmet: this.mega ? '#1a1a1a' : this.isBoss ? '#b8962e' : HATS[(r() * HATS.length) | 0],
      cloth: this.mega ? '#2a2a2e' : this.isBoss ? '#6b1f2a' : CLOTH[(r() * CLOTH.length) | 0],
      pants: this.mega ? '#141416' : undefined,
      plume: this.mega ? '#ffd23f' : this.isBoss ? '#e63946' : null,
      foam: this.mega ? '#ff2f2f' : undefined,
      guitar: type === 'gitarrist',
      pistol: type !== 'gitarrist' && type !== 'boss',
    });
    this.scale = this.cfg.scale * (opts.scale || 1);
    this.root.scale.setScalar(this.scale);
    this.u = this.root.userData;
    this.chambers = this.u.chambers;
    this.maxHearts = this.chambers.reduce((a, c) => a + c.maxHp, 0);
    game.scene.add(this.root);

    // Eisblock (sichtbar, wenn eingefroren)
    this.ice = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.5, 1.6), new THREE.MeshStandardMaterial({ color: '#bdf0ff', transparent: true, opacity: 0.45, roughness: 0.05, metalness: 0.1 }));
    this.ice.position.y = 1.15;
    this.ice.visible = false;
    this.root.add(this.ice);
    this.frozenT = 0;
    this.slowT = 0;

    this.hp = heartSprite();
    game.scene.add(this.hp);
    if (this.isBoss) this.hp.visible = false;

    this.pos = pos.clone();
    this.home = pos.clone();
    this.vel = new THREE.Vector3();
    this.yaw = r() * Math.PI * 2;
    this.mode = opts.mode || 'walk';
    this.cooldown = 1.5 + r() * 2;
    this.state = 'idle';
    this.t = r() * 10;
    this.flinch = 0;
    this.fleeT = 0;
    this.removed = false;
    this.strafe = r() < 0.5 ? 1 : -1;
    this.minionT = 8;
    this.opts = opts;

    if (this.mode === 'boat') {
      this.vehicle = makeDinghy(ARMOR[(r() * ARMOR.length) | 0]);
      game.scene.add(this.vehicle);
      this.riverS = opts.riverS ?? 0;
      this.riverDir = 1;
    } else if (this.mode === 'fly') {
      this.vehicle = makeBlimp();
      game.scene.add(this.vehicle);
      this.flyCenter = pos.clone();
      this.flyR = opts.flyR || 45;
      this.flyH = opts.flyH || 38;
      this.flyA = 0;
    }
  }

  get alive() { return this.state !== 'flee' && this.state !== 'gone'; }

  get hearts() { return this.chambers.reduce((a, c) => a + Math.max(0, c.hp), 0); }

  chamberWorld(c, out) {
    return c.mesh.getWorldPosition(out);
  }

  // Treffer-Test für einen Punkt (Geschoss). Gibt die Kammer zurück.
  // Treffer-Test: liefert { chamber, zone } mit zone = 'head' | 'body' | 'legs'.
  // Kopf und Beine werden zuerst geprüft (sie ragen aus der Gummi-Rüstung).
  testHit(p, extra = 0.7) {
    if (!this.alive) return null;
    if (p.distanceToSquared(this.pos) > 64 * this.scale * this.scale) return null;
    const tmp = this._tmp || (this._tmp = new THREE.Vector3());
    const local = this.root.worldToLocal(tmp.copy(p));
    const firstAlive = () => {
      let best = null, bd = Infinity;
      const w = new THREE.Vector3();
      for (const c of this.chambers) {
        if (!c.alive) continue;
        const d = this.chamberWorld(c, w).distanceToSquared(p);
        if (d < bd) { bd = d; best = c; }
      }
      return best;
    };
    const ex = extra / this.scale;
    // Kopf (lokal y≈1.3, r≈0.27)
    const hx = local.x, hy = local.y - 1.32, hz = local.z;
    if (hx * hx + hy * hy + hz * hz < (0.3 + ex) * (0.3 + ex)) { const c = firstAlive(); return c ? { chamber: c, zone: 'head' } : null; }
    // Beine (lokal y < 0.42, schmal)
    if (local.y > -0.1 && local.y < 0.42 && Math.hypot(local.x, local.z) < 0.32 + ex) { const c = firstAlive(); return c ? { chamber: c, zone: 'legs' } : null; }
    // Bauch / Rüstungskammern
    for (const c of this.chambers) {
      if (!c.alive) continue;
      this.chamberWorld(c, tmp);
      const rr = c.r * this.scale * c.mesh.scale.x + extra;
      if (tmp.distanceToSquared(p) < rr * rr) return { chamber: c, zone: 'body' };
    }
    return null;
  }

  applyHit(chamber, dmg, from) {
    const g = this.game;
    // General Goliath: doppelt so viele Herzen -> jeder Treffer zählt nur halb
    if (this.mega) dmg *= 0.5;
    chamber.hp -= dmg;
    chamber.wobble = 1;
    this.flinch = 0.35;
    this.state = 'fight';
    const wp = this.chamberWorld(chamber, new THREE.Vector3());
    const dist = wp.distanceTo(g.player.pos);
    if (chamber.hp <= 0) {
      chamber.alive = false;
      chamber.mesh.visible = false;
      g.particles.confetti(wp, this.isBoss ? 140 : 90, this.isBoss ? 12 : 9, [chamber.mat.color.getStyle(), '#ffffff', '#ffe74c', '#ff70a6', '#35a7ff']);
      g.audio.pop(dist);
      g.input.rumble(0.4, 0.8, 140);
      if (!this.chambers.some((c) => c.alive)) this.defeat(from);
    } else {
      g.audio.squeak(dist);
      g.audio.hiss(dist);
      for (let i = 0; i < 6; i++) g.particles.puff(wp, new THREE.Vector3((Math.random() - 0.5) * 3, 1 + Math.random() * 2, (Math.random() - 0.5) * 3), 0.2, 0.5);
    }
    if (from) {
      const k = from.clone().setY(0).normalize().multiplyScalar(this.isBoss ? 1 : 4);
      this.vel.x += k.x; this.vel.z += k.z;
    }
  }

  defeat() {
    this.state = 'flee';
    this.fleeT = this.isBoss ? 3 : 2.2;
    this.hp.visible = false;
    this.game.onEnemyDefeated(this);
  }

  update(dt) {
    const g = this.game;
    // Unsichtbarkeitstrank: Gegner sehen den Helden nicht
    const player = g.invisT > 0 ? { pos: g.player.pos, alive: false } : g.player;
    if (g.invisT > 0 && this.state === 'fight') this.state = 'idle';
    this.t += dt;
    if (this.state === 'gone') return;

    // Kammern: Luftstand anzeigen (je weniger Herzen, desto schlaffer)
    for (const c of this.chambers) {
      if (!c.alive) continue;
      const infl = 0.55 + 0.45 * Math.max(0, c.hp) / c.maxHp;
      c.wobble = Math.max(0, c.wobble - dt * 3);
      const w = Math.sin(c.wobble * 20) * c.wobble * 0.15;
      c.mesh.scale.set(infl * (1 + w), infl * 0.92 * (1 - w), infl * (1 + w));
    }

    const toP = new THREE.Vector3().subVectors(player.pos, this.pos);
    const dist = toP.length();
    const flatDist = Math.hypot(toP.x, toP.z);

    if (this.state === 'flee') {
      // Verdutzt davonrennen, dann *puff*
      this.fleeT -= dt;
      const away = Math.atan2(-toP.x, -toP.z);
      this.yaw = lerpAngle(this.yaw, away, dt * 8);
      if (this.mode === 'walk' || this.mode === 'static') {
        this.pos.x += Math.sin(this.yaw) * 7 * dt;
        this.pos.z += Math.cos(this.yaw) * 7 * dt;
        g.world.collision.resolveCylinder(this.pos, 0.5 * this.scale, 1.6 * this.scale, null, 0.5);
        const gr = g.world.collision.groundAt(this.pos.x, this.pos.z, this.pos.y + 0.5, 0.6);
        if (gr.h < this.pos.y - 0.1) this.pos.y = Math.max(gr.h, this.pos.y - 9 * dt); else this.pos.y = gr.h;
      } else if (this.mode === 'fly') {
        this.pos.y += dt * 6;
        this.vehicle.position.copy(this.pos).add(new THREE.Vector3(0, -0.2, 0));
        this.vehicle.userData.hull.scale.y = Math.max(0.2, this.vehicle.userData.hull.scale.y - dt * 0.3);
      }
      this.u.armL.rotation.z = -2.6 + Math.sin(this.t * 25) * 0.3;
      this.u.armR.rotation.z = 2.6 - Math.sin(this.t * 25) * 0.3;
      this.animateLegs(dt, 7);
      if (this.fleeT <= 0) {
        for (let i = 0; i < 18; i++) g.particles.puff(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6), 0.6, 0.8);
        this.remove();
        return;
      }
      this.sync();
      return;
    }

    // Eis: komplett still
    if (this.frozenT > 0) {
      this.frozenT -= dt;
      this.ice.visible = true;
      this.sync();
      return;
    }
    this.ice.visible = false;
    // Netzkanone: im Netz gefangen, zappelt nur
    if (this.netT > 0) {
      this.netT -= dt;
      if (!this.netMesh) {
        this.netMesh = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), new THREE.MeshBasicMaterial({ color: '#e8d49a', wireframe: true }));
        this.netMesh.scale.set(1, 1.45, 1); this.netMesh.position.y = 1.0;
        this.root.add(this.netMesh);
      }
      this.netMesh.visible = true;
      this.u.armL.rotation.z = -0.3 + Math.sin(this.t * 14) * 0.25;
      this.u.armR.rotation.z = 0.3 - Math.sin(this.t * 14) * 0.25;
      this.sync();
      return;
    }
    if (this.netMesh && this.netMesh.visible) { this.netMesh.visible = false; this.u.armL.rotation.z = -0.5; this.u.armR.rotation.z = 0.5; }
    // Geblendet (Energiewaffen): torkelt herum, greift nicht an
    if (this.blindT > 0) {
      this.blindT -= dt;
      if (!this.stars) {
        this.stars = new THREE.Group();
        const sm = new THREE.MeshBasicMaterial({ color: '#fff35c' });
        for (let k = 0; k < 4; k++) {
          const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), sm);
          st.position.set(Math.cos(k * Math.PI / 2) * 0.42, 0, Math.sin(k * Math.PI / 2) * 0.42);
          this.stars.add(st);
        }
        this.stars.position.y = 1.85;
        this.root.add(this.stars);
      }
      this.stars.visible = true;
      this.stars.rotation.y += dt * 7;
      this.windT = 0;
      const st = this.state;
      this.state = 'idle';
      if (this.mode === 'walk') this.walk(dt * 1.6, toP, flatDist);
      this.state = st;
      this.yaw += Math.sin(this.t * 9) * dt * 3;
      this.u.armL.rotation.z = -1.2 + Math.sin(this.t * 12) * 0.4;
      this.u.armR.rotation.z = 1.2 - Math.sin(this.t * 12) * 0.4;
      this.sync();
      return;
    }
    if (this.stars && this.stars.visible) { this.stars.visible = false; this.u.armL.rotation.z = -0.5; this.u.armR.rotation.z = 0.5; }
    // Klebestein: halbe Geschwindigkeit
    let slow = 1;
    if (this.slowT > 0) {
      this.slowT -= dt;
      slow = 0.5;
      if (Math.random() < 0.15) g.particles.puff(this.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.8 * this.scale, 0.2, (Math.random() - 0.5) * 0.8 * this.scale)), new THREE.Vector3(0, -0.5, 0), 0.18, 0.6, '#f2a33a');
    }
    const mdt = dt * slow;

    const aggro = this.isBoss ? 110 : 60;
    if (dist < aggro && player.alive) this.state = 'fight';

    // Bewegung
    if (this.mode === 'walk') this.walk(mdt, toP, flatDist);
    else if (this.mode === 'static') {
      if (this.state === 'fight') this.yaw = lerpAngle(this.yaw, Math.atan2(toP.x, toP.z), mdt * 5);
      else this.yaw += mdt * 0.3;
    } else if (this.mode === 'boat') this.boat(mdt, toP);
    else if (this.mode === 'fly') this.fly(mdt, toP);

    if (this.flinch > 0) this.flinch -= dt;

    // Nahkampf (laufende Gegner): ausholen, dann mit der Gummikeule zuschlagen
    const melee = this.mode === 'walk' && !this.gunner;
    if (melee && this.state === 'fight' && player.alive) {
      this.meleeCd = (this.meleeCd || 0) - mdt;
      const reach = this.meleeReach();
      const dy = Math.abs(player.pos.y - this.pos.y);
      if (this.windT > 0) {
        this.windT -= mdt;
        this.u.armR.rotation.x = -2.8;
        if (this.windT <= 0) {
          this.throwT = 1;
          this.meleeCd = MELEE_CD / g.scaling.fireRate;
          if (flatDist < reach + 0.4 && dy < 1.8 * this.scale) {
            g.hurtPlayer(this.damage, player.center());
            const gt = this.type === 'gitarrist';
            const k = new THREE.Vector3(toP.x, 0, toP.z).normalize().multiplyScalar(gt ? 12 : 7);
            player.vel.x += k.x; player.vel.z += k.z; player.vel.y += gt ? 6 : 4;
            if (gt) { g.audio.guitar && g.audio.guitar(); g.ui.toast('🎸 KLONG!', 0.8); }
          }
          g.audio.squeak(dist);
        }
      } else if (this.meleeCd <= 0 && flatDist < reach && dy < 1.8 * this.scale && this.flinch <= 0) {
        this.windT = MELEE_WIND;
      }
    }

    // Werfen nur, wer nicht laufen kann (Boss auf Turm, Boot oder Luftschiff)
    if (this.state === 'fight' && player.alive && (!melee || this.isBoss)) {
      if (melee) { /* Boss: nur Helfer rufen */ }
      else if (this.gunner) this.pistolTick(mdt, dist);
      else {
        this.cooldown -= mdt * (this.flinch > 0 ? 0.3 : 1);
        if (this.cooldown <= 0 && dist < this.cfg.range * (g.scaling.rangeMul || 1)) {
          if (this.tryShoot(dist)) this.cooldown = this.cfg.cd[0] + Math.random() * (this.cfg.cd[1] - this.cfg.cd[0]);
          else this.cooldown = 0.5;
          this.cooldown /= g.scaling.fireRate;
        }
      }
      // Boss ruft Helfer
      if (this.isBoss && this.opts.minions) {
        this.minionT -= dt;
        if (this.minionT <= 0) {
          this.minionT = 14;
          if (g.enemies.filter((e) => e.alive && !e.isBoss).length < 6) {
            for (let i = 0; i < 2; i++) {
              const p = this.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 8, 0, (Math.random() - 0.5) * 8));
              if (this.mode !== 'walk') p.copy(g.world.spots.street[(Math.random() * g.world.spots.street.length) | 0]);
              p.y = g.world.collision.groundAt(p.x, p.z, p.y + 3, 3).h;
              g.spawnEnemy('flitzer', p);
            }
          }
        }
      }
    }
    // Arm-Animation beim Werfen / Zuschlagen
    this.throwT = Math.max(0, (this.throwT || 0) - dt * 3);
    if (!(this.windT > 0)) this.u.armR.rotation.x = -this.throwT * 2.5;
    this.sync();
  }

  meleeReach() { return 1.3 + 0.55 * this.scale; }

  animateLegs(dt, speed) {
    const s = Math.sin(this.t * (4 + speed * 1.5)) * Math.min(1, speed / 3) * 0.8;
    this.u.legL.rotation.x = s;
    this.u.legR.rotation.x = -s;
  }

  walk(dt, toP, flatDist) {
    const g = this.game;
    let tx = 0, tz = 0;
    const speed = this.cfg.speed * (g.scaling.speedMul || 1);
    if (this.state === 'fight') {
      const dirx = toP.x / (flatDist || 1), dirz = toP.z / (flatDist || 1);
      // Nahkampf: direkt auf den Helden zu
      const pref = this.meleeReach() * 0.8;
      let f = 0;
      if (flatDist > pref) f = 1; else if (flatDist < pref * 0.5) f = -0.5;
      if (Math.sin(this.t * 0.4) > 0.9) this.strafe *= -1;
      const st = flatDist > 6 ? this.strafe * 0.35 : 0;
      tx = dirx * f + -dirz * st;
      tz = dirz * f + dirx * st;
      this.yaw = lerpAngle(this.yaw, Math.atan2(toP.x, toP.z), dt * 6);
      // nicht zu weit von zu Hause weg (bleibt in seinem Viertel)
      const hx = this.home.x - this.pos.x, hz = this.home.z - this.pos.z;
      if (Math.hypot(hx, hz) > (this.isBoss ? 40 : 30)) { tx = hx; tz = hz; }
    } else {
      // gemütlich herumschlendern
      const a = Math.sin(this.t * 0.3 + this.home.x) * Math.PI;
      tx = Math.cos(a) * 0.3; tz = Math.sin(a) * 0.3;
      const hx = this.home.x - this.pos.x, hz = this.home.z - this.pos.z;
      if (Math.hypot(hx, hz) > 6) { tx = hx * 0.1; tz = hz * 0.1; }
      if (Math.hypot(tx, tz) > 0.05) this.yaw = lerpAngle(this.yaw, Math.atan2(tx, tz), dt * 3);
    }
    const l = Math.hypot(tx, tz);
    if (l > 1) { tx /= l; tz /= l; }
    const sp = this.state === 'fight' ? speed : speed * 0.4;
    this.vel.x += (tx * sp - this.vel.x) * Math.min(1, dt * 5);
    this.vel.z += (tz * sp - this.vel.z) * Math.min(1, dt * 5);
    this.vel.y -= 30 * dt;
    this.pos.addScaledVector(this.vel, dt);
    const col = g.world.collision;
    col.resolveCylinder(this.pos, 0.55 * this.scale, 1.7 * this.scale, this.vel, 0.5);
    const gr = col.groundAt(this.pos.x, this.pos.z, this.pos.y, 0.55);
    if (this.pos.y <= gr.h + 0.3 && this.vel.y <= 0) { this.pos.y = gr.h; this.vel.y = 0; }
    // In der Aare: Gummi schwimmt
    if (g.world.isInWater(this.pos.x, this.pos.y + 0.5, this.pos.z) && this.pos.y < WATER_Y) {
      this.pos.y = WATER_Y - 0.4 + Math.sin(this.t * 2) * 0.1;
      this.vel.y = 0;
      const [cx, cz] = currentAt(this.pos.x, this.pos.z);
      this.pos.x += cx * dt; this.pos.z += cz * dt;
      this.home.copy(this.pos);
    }
    this.animateLegs(dt, Math.hypot(this.vel.x, this.vel.z));
  }

  boat(dt, toP) {
    // Fährt auf der Aare hin und her (Südarm, zwischen sMin und sMax)
    const o = this.opts;
    this.riverS += dt * 5 * this.riverDir;
    if (this.riverS > (o.sMax ?? 120)) this.riverDir = -1;
    if (this.riverS < (o.sMin ?? -120)) this.riverDir = 1;
    const z0 = o.side ?? 95;
    const wob = Math.sin(this.t * 0.5) * 5;
    this.pos.set(this.riverS, WATER_Y + 0.4, z0 + wob);
    this.vehicle.position.set(this.pos.x, WATER_Y - 0.1 + Math.sin(this.t * 2) * 0.1, this.pos.z);
    this.vehicle.rotation.y = this.riverDir > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.vehicle.rotation.z = Math.sin(this.t * 1.7) * 0.05;
    this.yaw = lerpAngle(this.yaw, Math.atan2(toP.x, toP.z), dt * 5);
    this.u.legL.rotation.x = this.u.legR.rotation.x = 0;
  }

  fly(dt, toP) {
    this.flyA += dt * (this.isBoss ? 0.12 : 0.18);
    const c = this.flyCenter;
    this.pos.set(c.x + Math.cos(this.flyA) * this.flyR, this.flyH + Math.sin(this.t * 0.7) * 4, c.z + Math.sin(this.flyA) * this.flyR * 0.7);
    this.vehicle.position.set(this.pos.x, this.pos.y - 0.2, this.pos.z);
    this.vehicle.rotation.y = -this.flyA;
    this.yaw = lerpAngle(this.yaw, Math.atan2(toP.x, toP.z), dt * 5);
    this.u.legL.rotation.x = this.u.legR.rotation.x = 0;
  }

  // Pistole: gerader, schneller Schuss, nur bei freier Sicht
  pistolTick(dt, dist) {
    const g = this.game;
    this.cooldown -= dt * (this.flinch > 0 ? 0.3 : 1);
    if (this.cooldown > 0) return;
    const range = (this.isBoss ? 90 : 45) * (g.scaling.rangeMul || 1);
    if (dist > range) { this.cooldown = 0.4; return; }
    const from = this.pos.clone().add(new THREE.Vector3(0, 1.3 * this.scale, 0));
    const target = g.player.center();
    const col = g.world.collision;
    if (col.segmentFree(from.x, from.y, from.z, target.x, target.y, target.z, 30) < 0.97) { this.cooldown = 0.5; return; }
    const err = (0.3 + dist * 0.03) * this.accuracy;
    target.x += (Math.random() - 0.5) * err; target.y += (Math.random() - 0.5) * err * 0.6; target.z += (Math.random() - 0.5) * err;
    const dir = target.sub(from).normalize();
    const n = this.isBoss ? 3 : 1;
    for (let k = 0; k < n; k++) {
      const d = dir.clone();
      if (n > 1) d.applyAxisAngle(new THREE.Vector3(0, 1, 0), (k - 1) * 0.06);
      const p = g.projectiles.spawn('enemy', from.clone().addScaledVector(d, 0.6), d.multiplyScalar(45), 0, 0);
      g.projectiles.setEnergy(p, 'enemy', 0);
      p.damage = this.damage;
    }
    g.audio.enemyShoot(dist);
    this.throwT = 0.6;
    this.cooldown = (this.cfg.cd[0] + Math.random() * (this.cfg.cd[1] - this.cfg.cd[0])) / g.scaling.fireRate;
  }

  // Wurfbahn berechnen: direkte Bahn, sonst hoher Bogen. Gibt true zurück, wenn geworfen.
  tryShoot(dist) {
    const g = this.game;
    const col = g.world.collision;
    const from = this.pos.clone().add(new THREE.Vector3(0, 1.3 * this.scale + 0.6, 0));
    const target = g.player.center();
    // Vorhalten
    const lead = Math.min(1.2, dist / 25);
    target.addScaledVector(g.player.vel.clone().setY(0), lead * 0.6);
    const err = (0.6 + dist * 0.045) * this.accuracy;
    const tryT = [Math.max(0.4, dist / 28), Math.max(0.9, dist / 14), Math.max(1.5, dist / 8)];
    for (const T of tryT) {
      const tg = target.clone().add(new THREE.Vector3((Math.random() - 0.5) * err, (Math.random() - 0.5) * err * 0.5, (Math.random() - 0.5) * err));
      const v = new THREE.Vector3().subVectors(tg, from).divideScalar(T);
      v.y += 0.5 * G_PROJ * T;
      // Bahn grob prüfen
      let ok = true;
      for (let i = 1; i < 10; i++) {
        const t = (T * i) / 10;
        const x = from.x + v.x * t, y = from.y + v.y * t - 0.5 * G_PROJ * t * t, z = from.z + v.z * t;
        if (col.pointBlocked(x, y, z)) { ok = false; break; }
      }
      if (!ok) continue;
      const n = this.cfg.shots;
      for (let k = 0; k < n; k++) {
        const vv = v.clone();
        if (n > 1) {
          const spread = (k - (n - 1) / 2) * 0.09;
          const c = Math.cos(spread), s = Math.sin(spread);
          vv.set(v.x * c - v.z * s, v.y, v.x * s + v.z * c);
        }
        const p = g.projectiles.spawn('enemy', from, vv, 0);
        p.damage = this.damage;
      }
      g.audio.enemyShoot(dist);
      this.throwT = 1;
      return true;
    }
    return false;
  }

  sync() {
    this.root.position.copy(this.pos);
    if (this.mode === 'boat') this.root.position.y = this.vehicle.position.y + 0.15;
    if (this.mode === 'fly') this.root.position.y = this.vehicle.position.y + 0.1;
    this.root.rotation.y = this.yaw;
    const fl = this.flinch > 0 ? Math.sin(this.flinch * 30) * 0.1 : 0;
    this.u.inner.rotation.z = fl;
    this.u.inner.position.y = Math.abs(Math.sin(this.t * 3)) * 0.05;
    this.hp.position.set(this.pos.x, this.root.position.y + (this.isBoss ? 3.2 : 2.3) * this.scale, this.pos.z);
    drawHearts(this.hp, this.hearts, this.maxHearts);
    this.root.updateMatrixWorld(true);
  }

  remove() {
    if (this.removed) return;
    this.removed = true;
    this.state = 'gone';
    const s = this.game.scene;
    s.remove(this.root);
    s.remove(this.hp);
    if (this.vehicle) s.remove(this.vehicle);
  }
}
