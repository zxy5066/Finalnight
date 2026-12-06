// Verbündete Soldaten: folgen dem Helden und kämpfen mit derselben Waffe wie er.
// Nahkampfwaffen (Schwert, Sense): hinlaufen und zuschlagen. Fernwaffen: auf Abstand bleiben und schiessen.
import * as THREE from 'three';
import { makeSoldier, makeSword, makeScythe, makeSlingshot, makeEnergyRifle, makeEnergyPistol, makeHyperRifle, makeFartCannon, makeGigaPistol, makeHyperSniper, makeHyperRPG } from './models.js';
import { lerpAngle } from './player.js';

const REACH = 2.6;
const NAMES = ['Lina', 'Bruno', 'Mara', 'Jonas', 'Elif'];
const MELEE = { sword: 0.45, scythe: 0.45 };
// Schusspause der Verbündeten je Waffe (Pistolen gedrosselt, sonst wie beim Helden)
const FIRE_CD = { hsniper: 1.1, rpg: 1.5, fart: 0.45, giga: 0.15, sling: 0.4, sniper: 1.2, ar: 0.14, blitz: 0.3, pistols: 0.05, ear: 0.1 };
const RANGE = { hsniper: 110, rpg: 70, fart: 55, giga: 90, sling: 60, sniper: 90, ar: 40, blitz: 55, pistols: 40, ear: 90 };

export class Ally {
  constructor(game, pos, i) {
    this.game = game;
    this.i = i;
    this.name = NAMES[i % NAMES.length];
    this.root = makeSoldier({ cloth: '#2f5fbf', pants: '#24395f', helmet: '#e8edf3', foam: '#5fd1ff', skin: ['#e9b48f', '#c98d68', '#f1c9a5', '#8d5b3e', '#e0a982'][i % 5] });
    this.u = this.root.userData;
    // Fähnchen auf dem Helm zur Unterscheidung
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.16), new THREE.MeshLambertMaterial({ color: '#4cd964', side: THREE.DoubleSide }));
    flag.position.set(0.12, 0.42, 0); this.u.hat.add(flag);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.4, 5), new THREE.MeshLambertMaterial({ color: '#333' }));
    pole.position.set(0, 0.25, 0); this.u.hat.add(pole);
    // Waffen wie beim Helden (Schlagstock wird ausgeblendet)
    this.u.armR.children.forEach((c) => { if (c.isGroup) c.visible = false; });
    const hand = (m, arm = 'armR', rx = Math.PI / 2) => { m.position.set(0, -0.52, 0.04); m.rotation.x = rx; this.u[arm].add(m); return m; };
    this.w = {
      sword: hand(makeSword(), 'armR', 0.52), scythe: hand(makeScythe(), 'armR', 0.4), sling: hand(makeSlingshot(), 'armR', 0),
      blitz: hand(makeEnergyRifle()), ear: hand(makeHyperRifle()), pistolR: hand(makeEnergyPistol('#ff4fd8')), pistolL: hand(makeEnergyPistol('#3ee8ff'), 'armL'), fart: hand(makeFartCannon()), giga: hand(makeGigaPistol()), hsniper: hand(makeHyperSniper()), rpg: hand(makeHyperRPG()),
    };
    this.pos = pos.clone();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.cd = Math.random() * 0.5;
    this.swing = 0;
    this.aimT = 0;
    this.t = Math.random() * 10;
    game.scene.add(this.root);
  }

  remove() { this.game.scene.remove(this.root); }

  showWeapon(wp) {
    const w = this.w;
    w.sword.visible = wp === 'sword'; w.scythe.visible = wp === 'scythe';
    w.sling.visible = wp === 'sling' || wp === 'sniper' || wp === 'ar';
    w.blitz.visible = wp === 'blitz'; w.ear.visible = wp === 'ear';
    w.pistolR.visible = w.pistolL.visible = wp === 'pistols';
    w.fart.visible = wp === 'fart'; w.giga.visible = wp === 'giga';
    w.hsniper.visible = wp === 'hsniper'; w.rpg.visible = wp === 'rpg';
  }

  update(dt) {
    const g = this.game, P = g.player, C = g.world.collision;
    const wp = g.weapon || 'sword';
    const melee = !!MELEE[wp];
    const range = melee ? 24 : RANGE[wp] || 50;
    this.showWeapon(wp);
    this.t += dt;
    this.cd -= dt;
    this.aimT -= dt;
    // Ziel: nächster Gegner nahe beim Verbündeten und nicht zu weit vom Helden
    let target = null, bd = range;
    for (const e of g.enemies) {
      if (!e.alive || e.state === 'flee') continue;
      const d = Math.hypot(e.pos.x - this.pos.x, e.pos.z - this.pos.z);
      if (d < bd && Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) < 60) { bd = d; target = e; }
    }
    // Fernkampf: Sichtlinie zum Ziel?
    const eye = new THREE.Vector3(this.pos.x, this.pos.y + 1.45, this.pos.z);
    let aimPt = null, clear = false;
    if (target && !melee) {
      const c = target.chambers.find((k) => k.alive);
      if (c) {
        aimPt = target.chamberWorld(c, new THREE.Vector3());
        clear = C.segmentFree(eye.x, eye.y, eye.z, aimPt.x, aimPt.y, aimPt.z, 24) > 0.97;
      }
    }
    let gx, gz, speed;
    if (target && (melee || !clear || bd > range * 0.7)) {
      gx = target.pos.x; gz = target.pos.z; speed = 8.5;
    } else if (target && !melee) {
      gx = this.pos.x; gz = this.pos.z; speed = 0; // stehen bleiben und schiessen
    } else {
      // seitlich neben dem Helden, damit die Kamera frei bleibt
      const side = this.i % 2 ? 1 : -1;
      const a = P.yaw + side * (1.35 + Math.floor(this.i / 2) * 0.4);
      const d = 3.5 + Math.floor(this.i / 2) * 1.8;
      gx = P.pos.x + Math.sin(a) * d; gz = P.pos.z + Math.cos(a) * d;
      speed = Math.hypot(gx - this.pos.x, gz - this.pos.z) > 12 ? 14 : 9;
    }
    // Zu weit weg (oder hängen geblieben): neben den Helden springen
    if (Math.hypot(P.pos.x - this.pos.x, P.pos.z - this.pos.z) > 70 || Math.abs(P.pos.y - this.pos.y) > 25) {
      this.pos.set(P.pos.x + Math.sin(this.i * 1.7) * 3, P.pos.y + 0.5, P.pos.z + Math.cos(this.i * 1.7) * 3);
      this.vel.set(0, 0, 0);
      g.particles.puff(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3(0, 1, 0), 0.6, 0.5, '#ffffff');
    }
    let dx = gx - this.pos.x, dz = gz - this.pos.z;
    const dist = Math.hypot(dx, dz);
    // Hängen geblieben? Kurz seitlich ausweichen, notfalls neben das Ziel springen
    if (speed > 0 && dist > 3) {
      this.prog = (this.prog || 0) + dt;
      if (this.lastDist === undefined || dist < this.lastDist - 0.6) { this.lastDist = dist; this.prog = 0; this.stuck = 0; }
      if (this.prog > 0.8 && !(this.detour > 0)) { this.detour = 0.8; this.side = Math.random() < 0.5 ? 1 : -1; this.stuck = (this.stuck || 0) + 1; this.prog = 0; }
      if (this.stuck >= 4 && target) {
        this.pos.set(target.pos.x - (dx / dist) * 2, target.pos.y + 0.3, target.pos.z - (dz / dist) * 2);
        this.vel.set(0, 0, 0); this.stuck = 0; this.lastDist = undefined;
        g.particles.puff(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3(0, 1, 0), 0.6, 0.5, '#ffffff');
      }
    } else { this.lastDist = undefined; this.prog = 0; this.stuck = 0; }
    if (this.detour > 0) { this.detour -= dt; const ox = dx; dx = -dz * this.side + dx * 0.3; dz = ox * this.side + dz * 0.3; }
    const stop = target && melee ? REACH * 0.8 + 0.5 * target.scale : 0.8;
    let mvx = 0, mvz = 0;
    if (speed > 0 && dist > stop) { const l = Math.hypot(dx, dz) || 1; mvx = (dx / l) * speed; mvz = (dz / l) * speed; }
    this.vel.x += (mvx - this.vel.x) * Math.min(1, dt * 8);
    this.vel.z += (mvz - this.vel.z) * Math.min(1, dt * 8);
    this.vel.y -= 30 * dt;
    this.pos.addScaledVector(this.vel, dt);
    C.resolveCylinder(this.pos, 0.4, 2, this.vel, 0.6);
    const gr = C.groundAt(this.pos.x, this.pos.z, this.pos.y, 0.6);
    if (this.pos.y <= gr.h + 0.05) { this.pos.y = gr.h; this.vel.y = 0; this.grounded = true; } else this.grounded = false;
    // über Hindernisse hüpfen, wenn blockiert
    if (this.grounded && speed > 0 && dist > stop + 1 && Math.hypot(this.vel.x, this.vel.z) < speed * 0.3) this.vel.y = 9;
    if (this.pos.y < -6) this.pos.y = -6; // schwimmen
    const tx = target ? target.pos.x - this.pos.x : 0, tz = target ? target.pos.z - this.pos.z : 0;
    const face = target ? Math.atan2(tx, tz) : (Math.hypot(this.vel.x, this.vel.z) > 0.5 ? Math.atan2(this.vel.x, this.vel.z) : this.yaw);
    this.yaw = lerpAngle(this.yaw, face, Math.min(1, dt * 10));

    // Angriff
    if (target && this.cd <= 0) {
      if (melee && Math.hypot(tx, tz) < REACH + 0.55 * target.scale) {
        this.cd = MELEE[wp];
        this.swing = 0.3;
        g.meleeHit(target); // gleicher Schaden wie beim Helden
      } else if (!melee && clear && aimPt) {
        this.cd = FIRE_CD[wp] || 0.3;
        this.aimT = 0.5;
        const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
        const origin = eye.clone().addScaledVector(fwd, 0.6);
        g.allyShoot(wp, origin, aimPt);
      }
    }

    // Animation
    const u = this.u, hs = Math.hypot(this.vel.x, this.vel.z);
    const sw = Math.sin(this.t * (4 + hs)) * Math.min(1, hs / 5) * 0.8;
    u.legL.rotation.x = sw; u.legR.rotation.x = -sw;
    if (this.swing > 0) { this.swing -= dt; const p = 1 - this.swing / 0.3; u.armR.rotation.set(-2.6 + p * 3.2, 0, 0.2); u.armL.rotation.set(-sw * 0.6, 0, -0.35); }
    else if (!melee && this.aimT > 0) {
      u.armR.rotation.set(-Math.PI / 2 + 0.05, 0, 0.05);
      u.armL.rotation.set(-Math.PI / 2 + (wp === 'pistols' ? 0.05 : 0.3), 0, wp === 'pistols' ? -0.05 : -0.45);
    } else { u.armR.rotation.set(sw * 0.6, 0, 0.35); u.armL.rotation.set(-sw * 0.6, 0, -0.35); }
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
  }
}
