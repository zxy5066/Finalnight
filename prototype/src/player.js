import * as THREE from 'three';
import { makeHero, makeSlingshot, setSlingshotTension, makeSword, makeEnergyRifle, makeEnergyPistol, makeScythe, makeHyperRifle, makeFartCannon, makeGigaPistol, makeHyperSniper, makeHyperRPG, makeMinigun, makeShield, makeRevolver, makeNetGun, makeNunchaku, makeStarPistol, makePotion, makeRealAR } from './models.js';
import { WATER_Y, currentAt } from './world.js';

const GRAVITY = 30;
const JUMP_V = 10.5, DOUBLE_JUMP_V = 9.5;
const TRAMPOLINE_V = 48, TRAMPOLINE_BOOST_V = 64; // ca. 38 m bzw. 68 m hoch
export const SWING_T = 0.3;
const RADIUS = 0.45, HEIGHT = 2.2, STEP = 0.55;

export class Player {
  constructor(scene, world, audio, particles) {
    this.world = world;
    this.audio = audio;
    this.particles = particles;
    this.model = makeHero();
    scene.add(this.model);
    this.sling = makeSlingshot();
    this.model.userData.armR.add(this.sling);
    this.sling.position.set(0, -0.72, 0.06);
    this.sword = makeSword();
    this.model.userData.armR.add(this.sword);
    this.sword.position.set(0, -0.72, 0.08);
    this.sword.rotation.x = 0.52;
    this.weapon = 'sling';
    this.rifle = makeEnergyRifle();
    this.rifle.position.set(0, -0.7, 0.02); this.rifle.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.rifle);
    this.hyper = makeHyperRifle();
    this.hyper.position.set(0, -0.7, 0.02); this.hyper.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.hyper);
    this.fartGun = makeFartCannon();
    this.fartGun.position.set(0, -0.7, 0.04); this.fartGun.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.fartGun);
    this.hsniper = makeHyperSniper();
    this.hsniper.position.set(0, -0.7, 0.02); this.hsniper.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.hsniper);
    this.bsniper = makeHyperSniper(true);
    this.bsniper.position.set(0, -0.7, 0.02); this.bsniper.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.bsniper);
    this.rpg = makeHyperRPG();
    this.rpg.position.set(0, -0.7, 0.02); this.rpg.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.rpg);
    this.giga = makeGigaPistol();
    this.giga.position.set(0, -0.7, 0.04); this.giga.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.giga);
    this.minigun = makeMinigun();
    this.minigun.position.set(0, -0.7, 0.02); this.minigun.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.minigun);
    this.hminigun = makeMinigun(true);
    this.hminigun.position.set(0, -0.7, 0.02); this.hminigun.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.hminigun);
    this.miniSpin = 0;
    this.revolver = makeRevolver();
    this.revolver.position.set(0, -0.7, 0.04); this.revolver.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.revolver);
    this.netgun = makeNetGun();
    this.netgun.position.set(0, -0.7, 0.02); this.netgun.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.netgun);
    this.nunchaku = makeNunchaku();
    this.nunchaku.position.set(0, -0.7, 0.02); this.nunchaku.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.nunchaku);
    this.spistol = makeStarPistol();
    this.spistol.position.set(0, -0.7, 0.02); this.spistol.rotation.x = Math.PI / 2;
    this.model.userData.armR.add(this.spistol);
    this.rar = makeRealAR();
    this.rar.position.set(0, -0.7, 0.04); this.rar.rotation.x = Math.PI / 2; this.rar.scale.setScalar(1.25);
    this.model.userData.armR.add(this.rar);
    this.rarReload = 0;
    this.potion = makePotion();
    this.potion.position.set(0, -0.78, 0.1);
    this.model.userData.armR.add(this.potion);
    this.netT = 0;
    // Schild am linken Arm (nur sichtbar, wenn hochgehalten)
    this.shieldMesh = makeShield();
    this.shieldMesh.position.set(0, -0.72, 0.12); this.shieldMesh.scale.setScalar(1.15); this.shieldMesh.rotation.x = Math.PI;
    this.model.userData.armL.add(this.shieldMesh);
    this.shieldMesh.visible = false;
    this.shield = false;
    this.pistolR = makeEnergyPistol('#ff4fd8');
    this.pistolL = makeEnergyPistol('#3ee8ff');
    for (const [p, arm] of [[this.pistolR, 'armR'], [this.pistolL, 'armL']]) {
      p.position.set(0, -0.7, 0.04); p.rotation.x = Math.PI / 2;
      this.model.userData[arm].add(p);
    }
    this.scythe = makeScythe();
    this.model.userData.armR.add(this.scythe);
    this.scythe.position.set(0, -0.72, 0.06);
    this.scythe.rotation.x = 0.4;
    this.dashT = 0;
    this.fireT = 0;
    this.swingT = 0;
    this.maxHearts = 150;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.reset(new THREE.Vector3(), 0);
  }

  reset(pos, yaw) {
    this.pos.copy(pos);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
    this.grounded = false;
    this.jumps = 0;
    this.hearts = this.maxHearts;
    this.hurtT = 0;
    this.regenT = 0;
    this.swimming = false;
    this.dashT = 0;
    this.prone = false;
    this.balloon = null;
    this.animT = 0;
    this.dizzy = 0;
    this.squash = 0;
    this.model.visible = true;
    this.model.rotation.set(0, yaw, 0);
    this.model.userData.inner.scale.set(1, 1, 1);
  }

  get alive() { return this.hearts > 0; }

  center(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + 1.2, this.pos.z); }

  handPos(out = new THREE.Vector3()) {
    this.sling.updateWorldMatrix(true, false);
    return out.setFromMatrixPosition(this.sling.matrixWorld).add(new THREE.Vector3(0, 0.2, 0));
  }

  hit(amount = 1, iframe = 1.0) {
    if (this.hurtT > 0 || this.hearts <= 0) return false;
    this.hearts = Math.max(0, this.hearts - amount);
    this.hurtT = iframe;
    this.squash = 1;
    return true;
  }

  // Sense-Boost
  dash(vx, vy, vz, t) {
    this.vel.set(vx, Math.max(this.vel.y, vy), vz);
    this.dashT = t;
    this.grounded = false;
    this.jumps = 1;
    this.squash = 0.5;
  }

  heal(n = 1) { this.hearts = Math.min(this.maxHearts, this.hearts + n); }

  // camYaw: Kamerablickrichtung; aiming: Spieler dreht sich zur Kamera
  update(dt, input, camYaw, aiming, tension) {
    const u = this.model.userData;
    if (this.hurtT > 0) this.hurtT -= dt;
    // Keine Herzen mehr: Held dreht sich schwindlig und plumpst um (Sterne statt Blut)
    if (this.hearts <= 0) {
      this.dizzy += dt;
      const t = this.dizzy;
      this.model.rotation.y += dt * Math.max(0, 10 - t * 6);
      this.model.rotation.x = Math.min(Math.PI / 2, Math.max(0, t - 1.2) * 3);
      if (Math.random() < 0.3) this.particles.puff(new THREE.Vector3(this.pos.x + Math.sin(t * 8) * 0.5, this.pos.y + 2.3, this.pos.z + Math.cos(t * 8) * 0.5), new THREE.Vector3(0, 0.5, 0), 0.12, 0.5, '#ffe74c');
      this.model.position.copy(this.pos);
      return;
    }

    if (this.balloon || this.ride) {
      // Position wird vom Ballon / Laubbläser gesetzt
      this.crouch = false;
      this.grounded = true;
      this.vel.set(0, 0, 0);
      this.animatePose(dt, 0, aiming, tension, camYaw);
      return;
    }

    // Bewegung relativ zur Kamera
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
    const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
    let mx = rx * input.moveX + fx * input.moveY;
    let mz = rz * input.moveX + fz * input.moveY;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    let speed = (input.sprint ? 14 : 9) * (this.speedMul || 1);
    if (this.prone && (this.swimming || !this.grounded)) this.prone = false;
    if (aiming || tension > 0) speed = 6.5;
    if (this.swimming) speed = 4.5;
    if (this.prone) speed = 2.2; // robben
    if (this.shield) speed = Math.min(speed, 5);
    // Ducken (Shift): langsam, aber man fällt nirgends herunter
    this.crouch = !!input.crouch && !this.swimming && !this.prone;
    if (this.crouch) speed = Math.min(speed, 3.5);
    // Im Netz gefangen (Netzkanone des Bruders): festgehalten
    if (this.netT > 0) { this.netT -= dt; speed = 0; input = { ...input, jump: false }; }
    const accel = this.grounded || this.swimming ? 45 : 14;
    const tvx = mx * speed, tvz = mz * speed;
    if (this.dashT > 0) {
      // Boost: Schwung bleibt erhalten, danach sanft abbremsen
      this.dashT -= dt;
      if (Math.random() < 0.6) this.particles.puff(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3(0, 0.2, 0), 0.3, 0.35, '#b7a3ff');
    } else {
      const a = Math.hypot(this.vel.x, this.vel.z) > speed + 1 ? accel * 0.45 : accel;
      this.vel.x += Math.max(-a * dt, Math.min(a * dt, tvx - this.vel.x));
      this.vel.z += Math.max(-a * dt, Math.min(a * dt, tvz - this.vel.z));
    }

    // Springen (liegend: erst aufstehen)
    if (input.jump && this.prone) { this.prone = false; input = { ...input, jump: false }; }
    if (input.jump) {
      if (this.grounded || this.swimming) {
        this.vel.y = this.swimming ? 8 : JUMP_V * (this.jumpMul || 1);
        this.grounded = false;
        this.jumps = 1;
        this.audio.jump();
      } else if (this.jumps < 2) {
        this.vel.y = DOUBLE_JUMP_V * (this.jumpMul || 1);
        this.jumps = 2;
        this.audio.jump();
        this.particles.dust(this.pos, 6, '#ffffff');
      }
    }

    // Enterhaken zieht
    if (this.hookPull) { this.vel.copy(this.hookPull); this.grounded = false; this.jumps = 1; }
    else if (!this.swimming) this.vel.y -= GRAVITY * dt;
    const prevVy = this.vel.y;
    const ox = this.pos.x, oy = this.pos.y, oz = this.pos.z, edgeGuard = this.crouch && this.grounded && this.vel.y <= 0;
    this.pos.addScaledVector(this.vel, dt);

    // Weltgrenzen
    this.pos.x = Math.max(-415, Math.min(415, this.pos.x));
    this.pos.z = Math.max(-295, Math.min(295, this.pos.z));

    // Kollision mit Wänden
    this.world.collision.resolveCylinder(this.pos, RADIUS, HEIGHT, this.vel, STEP);

    // Ducken: Schritt über eine Kante (oder ins Wasser) wird verhindert
    if (edgeGuard) {
      const col = this.world.collision;
      const safe = (x, z) => {
        const h = col.groundAt(x, z, oy, STEP).h;
        if (h < oy - 0.7) return false;
        return !(h < WATER_Y && this.world.isInWater(x, WATER_Y - 0.3, z));
      };
      if (!safe(this.pos.x, this.pos.z)) {
        if (safe(this.pos.x, oz)) { this.pos.z = oz; this.vel.z = 0; }
        else if (safe(ox, this.pos.z)) { this.pos.x = ox; this.vel.x = 0; }
        else { this.pos.x = ox; this.pos.z = oz; this.vel.x = 0; this.vel.z = 0; }
      }
    }

    // Boden
    const wasGrounded = this.grounded;
    const g = this.world.collision.groundAt(this.pos.x, this.pos.z, this.pos.y, STEP);
    const snap = wasGrounded ? 0.6 : 0.02;
    if (this.vel.y <= 0 && this.pos.y <= g.h + snap) {
      this.pos.y = g.h;
      if (g.collider && g.collider.tag === 'trampoline') {
        this.vel.y = input.jumpHeld ? TRAMPOLINE_BOOST_V : TRAMPOLINE_V;
        this.grounded = false;
        this.jumps = 1;
        this.audio.boing();
        g.collider.data.mesh.userData.wobble = 1;
        this.squash = 0.8;
      } else {
        if (!wasGrounded && prevVy < -8) { this.audio.land(); this.particles.dust(this.pos, 5); this.squash = Math.min(1, -prevVy / 30); }
        this.vel.y = 0;
        this.grounded = true;
        this.jumps = 0;
      }
    } else if (this.pos.y > g.h + snap) {
      this.grounded = false;
    }

    // Hoverboard: gleitet übers Wasser
    if (this.hover && this.vel.y <= 0 && this.pos.y <= WATER_Y + 0.05 && this.world.isInWater(this.pos.x, WATER_Y - 0.3, this.pos.z)) {
      this.pos.y = WATER_Y; this.vel.y = 0; this.grounded = true; this.jumps = 0;
    }
    // Wasser: Gummi schwimmt!
    this.swimming = false;
    if (!this.hover && this.world.isInWater(this.pos.x, this.pos.y + 0.5, this.pos.z)) {
      const target = WATER_Y - 0.9;
      if (this.pos.y < target + 0.3) {
        if (!this.wasSwimming && this.vel.y < -4) { this.particles.splash(new THREE.Vector3(this.pos.x, WATER_Y, this.pos.z)); this.audio.splash(0); }
        this.swimming = true;
        this.pos.y += (target + Math.sin(this.animT * 3) * 0.08 - this.pos.y) * Math.min(1, dt * 6);
        if (this.vel.y < 0) this.vel.y *= 0.8;
        const [cx, cz] = currentAt(this.pos.x, this.pos.z);
        this.pos.x += cx * dt; this.pos.z += cz * dt;
        this.grounded = false;
        this.jumps = 0;
      }
    }
    this.wasSwimming = this.swimming;

    // Blickrichtung
    if (aiming || tension > 0 || this.prone) {
      this.yaw = lerpAngle(this.yaw, camYaw + Math.PI, Math.min(1, dt * 18));
    } else if (ml > 0.1) {
      this.yaw = lerpAngle(this.yaw, Math.atan2(mx, mz), Math.min(1, dt * 12));
    }
    this.animatePose(dt, Math.hypot(this.vel.x, this.vel.z), aiming, tension, camYaw);
  }

  animatePose(dt, hspeed, aiming, tension, camYaw) {
    const u = this.model.userData;
    this.animT += dt * (2 + hspeed * 1.6);
    const swing = this.grounded && !this.balloon ? Math.sin(this.animT) * Math.min(1, hspeed / 6) * 0.9 : 0;
    u.legL.rotation.x = swing;
    u.legR.rotation.x = -swing;
    u.armL.rotation.x = -swing * 0.6;
    if (!this.grounded && !this.swimming && !this.balloon) { u.legL.rotation.x = -0.5; u.legR.rotation.x = 0.3; }
    // Schleuderarm: beim Spannen nach vorne halten
    const energy = this.weapon === 'blitz' || this.weapon === 'pistols' || this.weapon === 'ear' || this.weapon === 'fart' || this.weapon === 'giga' || this.weapon === 'hsniper' || this.weapon === 'rpg' || this.weapon === 'minigun' || this.weapon === 'hmini' || this.weapon === 'bsniper' || this.weapon === 'revolver' || this.weapon === 'netgun' || this.weapon === 'spistol' || this.weapon === 'grpg' || this.weapon === 'rar';
    this.sword.visible = this.weapon === 'sword';
    this.scythe.visible = this.weapon === 'scythe';
    this.sling.visible = this.weapon !== 'sword' && this.weapon !== 'scythe' && this.weapon !== 'nunchaku' && this.weapon !== 'build' && !energy;
    this.rifle.visible = this.weapon === 'blitz';
    this.hyper.visible = this.weapon === 'ear';
    this.fartGun.visible = this.weapon === 'fart';
    this.giga.visible = this.weapon === 'giga';
    this.hsniper.visible = this.weapon === 'hsniper';
    this.rpg.visible = this.weapon === 'rpg' || this.weapon === 'grpg';
    this.minigun.visible = this.weapon === 'minigun';
    this.hminigun.visible = this.weapon === 'hmini';
    this.bsniper.visible = this.weapon === 'bsniper';
    this.revolver.visible = this.weapon === 'revolver';
    this.netgun.visible = this.weapon === 'netgun';
    this.spistol.visible = this.weapon === 'spistol';
    this.potion.visible = this.weapon === 'potion';
    this.rar.visible = this.weapon === 'rar';
    if (this.rar.visible) {
      // Nachlade-Animation: Gewehr kippen, Magazin fällt raus, neues kommt rein, Ladehebel ziehen
      const k = this.rarReload, u = this.rar.userData;
      this.rar.rotation.z = k > 0 ? Math.sin(Math.PI * k) * 0.7 : 0;
      let my = 0, vis = true;
      if (k > 0 && k < 0.35) my = -(k / 0.35) * 0.35;
      else if (k >= 0.35 && k < 0.55) vis = false;
      else if (k >= 0.55 && k < 0.85) my = -(1 - (k - 0.55) / 0.3) * 0.35;
      u.mag.visible = vis; u.mag.position.y = u.magY + my;
      u.bolt.position.z = u.boltZ - (k >= 0.85 ? Math.sin(Math.PI * (k - 0.85) / 0.15) * 0.08 : 0);
    }
    this.nunchaku.visible = this.weapon === 'nunchaku';
    this.nunchaku.userData.spin.rotation.y += (this.nunSpin ? 28 : 3) * dt;
    this.minigun.userData.spin.rotation.z += this.miniSpin * dt;
    this.hminigun.userData.spin.rotation.z += this.miniSpin * dt;
    this.miniSpin = Math.max(0, this.miniSpin - dt * 40);
    this.pistolR.visible = this.pistolL.visible = this.weapon === 'pistols';
    this.fireT = Math.max(0, this.fireT - dt);
    if (this.swingT > 0) {
      // Schwerthieb: von oben-hinten nach vorne-unten
      this.swingT = Math.max(0, this.swingT - dt);
      const p = 1 - this.swingT / SWING_T;
      const e = p < 0.25 ? p / 0.25 : 1 - (p - 0.25) / 0.75 * 0.4;
      u.armR.rotation.set(-2.7 + (p < 0.25 ? 0 : (p - 0.25) / 0.75) * 2.3 - (p < 0.25 ? (1 - e) * 0.3 : 0), 0, 0.25 - p * 0.4);
    } else if (this.weapon === 'sword' || this.weapon === 'scythe') {
      u.armR.rotation.set(swing * 0.6 - 0.35, 0, 0.12);
      u.armL.rotation.z = -0.12;
    } else if ((energy && (aiming || this.fireT > 0)) || (this.weapon === 'nunchaku' && this.nunSpin)) {
      // Energiewaffen im Anschlag (Pistolen: beide Arme)
      u.armR.rotation.set(-Math.PI / 2 + 0.05, 0, 0.05);
      if (this.weapon === 'pistols') u.armL.rotation.set(-Math.PI / 2 + 0.05, 0, -0.05);
      else u.armL.rotation.set(-Math.PI / 2 + 0.3, 0, -0.45);
    } else if (aiming || tension > 0) {
      u.armR.rotation.set(-Math.PI / 2 + 0.1, 0, 0.1);
      u.armL.rotation.set(-Math.PI / 2 + 0.2, 0, -0.2);
    } else {
      u.armR.rotation.set(swing * 0.6, 0, 0.12);
      u.armL.rotation.z = -0.12;
    }
    // Schild hochhalten: linker Arm vor den Körper
    this.shieldMesh.visible = this.shield;
    if (this.shield) u.armL.rotation.set(-Math.PI / 2 + 0.1, 0, -0.25);
    // Liegen: Körper nach vorne gekippt, Arme mit der Waffe nach vorne gestreckt
    const lie = this.prone ? 1 : 0;
    this.lieK = (this.lieK || 0) + (lie - (this.lieK || 0)) * Math.min(1, dt * 10);
    this.crouchK = (this.crouchK || 0) + ((this.crouch ? 1 : 0) - (this.crouchK || 0)) * Math.min(1, dt * 12);
    u.inner.rotation.x = this.lieK * Math.PI / 2 + this.crouchK * 0.35;
    u.inner.position.y = this.lieK * 0.3 - this.crouchK * 0.25;
    if (this.prone) {
      u.armR.rotation.set(-Math.PI + 0.08, 0, 0.12);
      u.armL.rotation.set(-Math.PI + 0.25, 0, -0.3);
      const crawl = Math.sin(this.animT * 1.5) * Math.min(1, hspeed / 2) * 0.35;
      u.legL.rotation.x = crawl; u.legR.rotation.x = -crawl;
    }
    setSlingshotTension(this.sling, tension);
    // Quetschen bei Landung/Treffer
    this.squash = Math.max(0, this.squash - dt * 4);
    const sq = Math.sin(this.squash * Math.PI) * 0.18;
    u.inner.scale.set(1 + sq, 1 - sq, 1 + sq);
    const blink = this.hurtT > 0 && Math.floor(this.hurtT * 14) % 2 === 0;
    for (const m of u.flashMats) m.emissive.setRGB(blink ? 0.5 : 0, blink ? 0.4 : 0, blink ? 0.1 : 0);
    // Umhang flattert
    const hv = Math.hypot(this.vel.x, this.vel.z);
    u.cape.rotation.x = 0.12 + Math.min(0.9, hv * 0.08 + (this.grounded ? 0 : 0.4)) + Math.sin(this.animT * 1.3) * 0.05;
    this.model.position.copy(this.pos);
    this.model.rotation.set(0, this.yaw, 0);
  }
}

export function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * t;
}
