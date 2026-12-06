// Verbündete Soldaten: folgen dem Helden und greifen Gegner in der Nähe im Nahkampf an.
import * as THREE from 'three';
import { makeSoldier } from './models.js';
import { lerpAngle } from './player.js';

const HIT_CD = 0.9, REACH = 2.0;
const NAMES = ['Lina', 'Bruno', 'Mara', 'Jonas', 'Elif'];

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
    this.pos = pos.clone();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.cd = Math.random() * HIT_CD;
    this.swing = 0;
    this.t = Math.random() * 10;
    game.scene.add(this.root);
  }

  remove() { this.game.scene.remove(this.root); }

  update(dt) {
    const g = this.game, P = g.player, C = g.world.collision;
    this.t += dt;
    this.cd -= dt;
    // Ziel: nächster Gegner nahe beim Verbündeten und nicht zu weit vom Helden
    let target = null, bd = 24;
    for (const e of g.enemies) {
      if (!e.alive || e.state === 'flee') continue;
      const d = Math.hypot(e.pos.x - this.pos.x, e.pos.z - this.pos.z);
      if (d < bd && Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) < 40) { bd = d; target = e; }
    }
    let gx, gz, speed;
    if (target) {
      gx = target.pos.x; gz = target.pos.z; speed = 8.5;
    } else {
      // Formation hinter dem Helden
      // seitlich neben dem Helden, damit die Kamera frei bleibt
      const side = this.i % 2 ? 1 : -1;
      const a = P.yaw + side * (1.35 + Math.floor(this.i / 2) * 0.4);
      const d = 3.5 + Math.floor(this.i / 2) * 1.8;
      gx = P.pos.x + Math.sin(a) * d; gz = P.pos.z + Math.cos(a) * d;
      speed = Math.hypot(gx - this.pos.x, gz - this.pos.z) > 12 ? 14 : 9;
    }
    // Zu weit weg (oder hängen geblieben): neben den Helden springen
    if (Math.hypot(P.pos.x - this.pos.x, P.pos.z - this.pos.z) > 55 || Math.abs(P.pos.y - this.pos.y) > 25) {
      this.pos.set(P.pos.x + Math.sin(this.i * 1.7) * 3, P.pos.y + 0.5, P.pos.z + Math.cos(this.i * 1.7) * 3);
      this.vel.set(0, 0, 0);
      g.particles.puff(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3(0, 1, 0), 0.6, 0.5, '#ffffff');
    }
    const dx = gx - this.pos.x, dz = gz - this.pos.z, dist = Math.hypot(dx, dz);
    const stop = target ? REACH * 0.8 + 0.5 * target.scale : 0.8;
    let mvx = 0, mvz = 0;
    if (dist > stop) { mvx = (dx / dist) * speed; mvz = (dz / dist) * speed; }
    this.vel.x += (mvx - this.vel.x) * Math.min(1, dt * 8);
    this.vel.z += (mvz - this.vel.z) * Math.min(1, dt * 8);
    this.vel.y -= 30 * dt;
    this.pos.addScaledVector(this.vel, dt);
    C.resolveCylinder(this.pos, 0.4, 2, this.vel, 0.6);
    const gr = C.groundAt(this.pos.x, this.pos.z, this.pos.y, 0.6);
    if (this.pos.y <= gr.h + 0.05) { this.pos.y = gr.h; this.vel.y = 0; this.grounded = true; } else this.grounded = false;
    // über Hindernisse hüpfen, wenn blockiert
    if (this.grounded && dist > stop + 1 && Math.hypot(this.vel.x, this.vel.z) < speed * 0.3) this.vel.y = 9;
    if (this.pos.y < -6) this.pos.y = -6; // schwimmen
    const face = target ? Math.atan2(dx, dz) : (Math.hypot(this.vel.x, this.vel.z) > 0.5 ? Math.atan2(this.vel.x, this.vel.z) : this.yaw);
    this.yaw = lerpAngle(this.yaw, face, Math.min(1, dt * 10));

    // Angriff
    if (target && dist < REACH + 0.55 * target.scale && this.cd <= 0) {
      this.cd = HIT_CD;
      this.swing = 0.3;
      const c = target.chambers.find((k) => k.alive);
      if (c) {
        // normale Gegner: 6 Treffer, Bosse: 40 Treffer über alle Kammern
        const hits = target.isBoss ? Math.max(1, Math.round(40 / target.chambers.length)) : 6;
        target.applyHit(c, c.maxHp / hits + 1e-4, new THREE.Vector3(dx, 0, dz).normalize().multiplyScalar(5));
      }
    }

    // Animation
    const u = this.u, hs = Math.hypot(this.vel.x, this.vel.z);
    const sw = Math.sin(this.t * (4 + hs)) * Math.min(1, hs / 5) * 0.8;
    u.legL.rotation.x = sw; u.legR.rotation.x = -sw; u.armL.rotation.x = -sw * 0.6;
    if (this.swing > 0) { this.swing -= dt; const p = 1 - this.swing / 0.3; u.armR.rotation.x = -2.6 + p * 3.2; }
    else u.armR.rotation.x = sw * 0.6;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
  }
}
