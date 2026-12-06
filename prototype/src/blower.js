import * as THREE from 'three';
import { makeRideBlower } from './models.js';
import { WATER_Y } from './world.js';

// Profi-Laubbläser mit Kabel-/Benzinmotor (kein Akku = läuft ewig).
// Man stellt ihn hin, steigt drauf und schwebt auf dem Luftstrahl durch die Welt.
export class Blower {
  constructor(game) {
    this.game = game;
    this.model = makeRideBlower();
    game.scene.add(this.model);
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.occupied = false;
    this.t = 0;
    this.ring = new THREE.Mesh(new THREE.RingGeometry(1.3, 1.6, 32), new THREE.MeshBasicMaterial({ color: '#ff8a1f', transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    this.ring.rotation.x = -Math.PI / 2;
    game.scene.add(this.ring);
  }

  place(x, y, z, yaw) {
    const g = this.game.world.collision.groundAt(x, z, y + 2, 4);
    this.pos.set(x, g.h, z);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
  }

  floor() {
    const g = this.game;
    let f = g.world.collision.groundAt(this.pos.x, this.pos.z, this.pos.y + 0.6, 0.8).h;
    if (g.world.isInWater(this.pos.x, WATER_Y - 0.5, this.pos.z)) f = Math.max(f, WATER_Y);
    return f;
  }

  update(dt, input, camYaw) {
    const g = this.game, col = g.world.collision;
    this.t += dt;
    let thrust = false;
    if (this.occupied && input) {
      const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
      const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
      let mx = rx * input.moveX + fx * input.moveY, mz = rz * input.moveX + fz * input.moveY;
      const ml = Math.hypot(mx, mz);
      if (ml > 1) { mx /= ml; mz /= ml; }
      const sp = input.sprint ? 30 : 18;
      const k = Math.min(1, dt * 3);
      this.vel.x += (mx * sp - this.vel.x) * k;
      this.vel.z += (mz * sp - this.vel.z) * k;
      thrust = ml > 0.1;
      let d = camYaw + Math.PI - this.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * Math.min(1, dt * 6);
      // Leertaste/A = höher, C/B = tiefer, sonst Höhe halten (schwebt)
      const vy = input.ascend ? 10 : input.descend ? -10 : 0;
      this.vel.y += (vy - this.vel.y) * Math.min(1, dt * 4);
      if (input.ascend) thrust = true;
    } else {
      this.vel.x *= 1 - Math.min(1, dt * 4);
      this.vel.z *= 1 - Math.min(1, dt * 4);
      this.vel.y -= 30 * dt;
    }
    this.pos.addScaledVector(this.vel, dt);
    this.pos.x = Math.max(-410, Math.min(410, this.pos.x));
    this.pos.z = Math.max(-290, Math.min(290, this.pos.z));
    if (this.pos.y > 140) { this.pos.y = 140; this.vel.y = Math.min(0, this.vel.y); }
    col.resolveCylinder(this.pos, 0.8, 2.6, this.vel, 0.6);
    const f = this.floor() + (this.occupied ? 0.5 : 0);
    if (this.pos.y < f) { this.pos.y = f; if (this.vel.y < 0) this.vel.y = 0; }

    // Darstellung: leichtes Wackeln im Luftstrom
    const hover = this.occupied ? Math.sin(this.t * 7) * 0.04 : 0;
    this.model.position.set(this.pos.x, this.pos.y + hover, this.pos.z);
    this.model.rotation.set(this.occupied ? -Math.hypot(this.vel.x, this.vel.z) * 0.006 : 0, this.yaw, this.occupied ? Math.sin(this.t * 5) * 0.03 : 0);
    const u = this.model.userData;
    u.fan.rotation.z += dt * (this.occupied ? 70 : 0);
    if (this.occupied) {
      g.audio.blowerSound(true, thrust ? 1 : 0.5);
      if (Math.random() < 0.8) {
        this.model.updateMatrixWorld(true);
        const nz = u.nozzleLocal.clone().applyMatrix4(this.model.matrixWorld);
        g.particles.puff(nz, new THREE.Vector3((Math.random() - 0.5) * 3, -6, (Math.random() - 0.5) * 3), 0.35, 0.4, '#f1faee');
        if (Math.random() < 0.12) g.particles.confetti(nz, 1, 4, ['#7cb518', '#f6aa1c', '#bc3908']);
      }
    }
    this.ring.visible = !this.occupied;
    this.ring.position.set(this.pos.x, this.pos.y + 0.05, this.pos.z);
    this.ring.material.opacity = 0.5 + Math.sin(this.t * 4) * 0.3;
  }

  seat(out) { return out.set(this.model.position.x, this.model.position.y + 0.62, this.model.position.z); }

  remove() {
    this.game.scene.remove(this.model);
    this.game.scene.remove(this.ring);
  }
}
