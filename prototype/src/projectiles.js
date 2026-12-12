import * as THREE from 'three';
import { WATER_Y } from './world.js';
import { STONES, MAGNET_TURN } from './stones.js';
const ASSIST_TURN = 4.5; // rad/s, Zielhilfe

export const G_PROJ = 14;          // Schwerkraft für Geschosse (m/s²)
export const CURVE_ACC = 18;       // maximale seitliche Beschleunigung bei voller Bogenspannung
export const MIN_SPEED = 16, MAX_SPEED = 52;

// Ein Integrationsschritt (gemeinsam für Flug und Vorschau, damit die Vorschau exakt stimmt).
export function stepProjectile(pos, vel, curve, dt, grav = G_PROJ) {
  const hx = vel.x, hz = vel.z;
  const hl = Math.hypot(hx, hz);
  if (curve !== 0 && hl > 0.01) {
    const a = curve * CURVE_ACC;
    // rechts von der Flugrichtung: (-vz, vx)
    vel.x += (-hz / hl) * a * dt;
    vel.z += (hx / hl) * a * dt;
    // Betrag horizontal erhalten (reine Richtungsänderung -> Kreisbogen)
    const nl = Math.hypot(vel.x, vel.z);
    vel.x *= hl / nl; vel.z *= hl / nl;
  }
  vel.y -= grav * dt;
  pos.addScaledVector(vel, dt);
}

export class Projectiles {
  constructor(scene, world, particles, audio) {
    this.scene = scene;
    this.world = world;
    this.particles = particles;
    this.audio = audio;
    this.list = [];
    this.stoneGeo = new THREE.SphereGeometry(0.11, 8, 6);
    this.stoneMat = new THREE.MeshStandardMaterial({ color: '#b5b5b5', roughness: 0.8 });
    this.foamGeo = new THREE.SphereGeometry(0.26, 12, 8);
    this.foamMats = ['#ff70a6', '#ff9f1c', '#c77dff', '#70d6ff'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
    this.trailGeo = new THREE.BufferGeometry();
    this.kindMats = {};
    for (const k of Object.keys(STONES)) this.kindMats[k] = new THREE.MeshStandardMaterial({ color: STONES[k].color, roughness: k === 'eis' ? 0.1 : 0.7, emissive: k === 'kiesel' ? '#000000' : STONES[k].color, emissiveIntensity: 0.35 });
    this.energyGeo = new THREE.CapsuleGeometry(0.06, 0.7, 2, 6);
    this.energyGeo.rotateX(Math.PI / 2);
    this.energyMats = {
      blitz: new THREE.MeshBasicMaterial({ color: '#bff8ff' }),
      frost: new THREE.MeshBasicMaterial({ color: '#9ee8ff' }),
      drone: new THREE.MeshBasicMaterial({ color: '#7dff7a' }),
      flame: new THREE.MeshBasicMaterial({ color: '#ff8c2b' }),
      water: new THREE.MeshBasicMaterial({ color: '#7fc8ff' }),
      pistolR: new THREE.MeshBasicMaterial({ color: '#ff7be3' }),
      pistolL: new THREE.MeshBasicMaterial({ color: '#7ff0ff' }),
      hyper: new THREE.MeshBasicMaterial({ color: '#ffd84a' }),
      mini: new THREE.MeshBasicMaterial({ color: '#ffb347' }),
      enemy: new THREE.MeshBasicMaterial({ color: '#ff3b3b' }),
    };
    this.homing = null;
    this.assist = null; // (p) => Vector3 | null
  }

  spawn(owner, pos, vel, curve = 0, grav = G_PROJ) {
    const isPlayer = owner === 'player';
    const mesh = new THREE.Mesh(isPlayer ? this.stoneGeo : this.foamGeo,
      isPlayer ? this.stoneMat : this.foamMats[(Math.random() * this.foamMats.length) | 0]);
    mesh.castShadow = true;
    mesh.position.copy(pos);
    this.scene.add(mesh);
    const p = { owner, pos: pos.clone(), vel: vel.clone(), curve, grav, mesh, life: 6, start: pos.clone(), dead: false, trailT: 0, damage: 1 };
    this.list.push(p);
    if (isPlayer && this.newPlayer) this.newPlayer.push(p);
    return p;
  }

  // Energieschuss: leuchtender Strahl, prallt von Wänden ab
  setEnergy(p, mat, bounces) {
    p.energyMat = mat;
    p.mesh.geometry = this.energyGeo;
    p.mesh.material = this.energyMats[mat];
    p.mesh.castShadow = false;
    p.energy = true;
    p.bounces = bounces;
    p.life = 1.4;
    p.mesh.lookAt(p.pos.clone().add(p.vel));
  }

  // Handgranate: springt ab, explodiert nach der Zündzeit oder beim Treffer
  // Netzkanone: Netzknäuel, fängt beim Aufprall alle Gegner in der Nähe
  setNet(p) {
    if (!this.netGeo) {
      this.netGeo = new THREE.IcosahedronGeometry(0.35, 1);
      this.netMat = new THREE.MeshBasicMaterial({ color: '#e8d49a', wireframe: true });
    }
    p.mesh.geometry = this.netGeo;
    p.mesh.material = this.netMat;
    p.mesh.castShadow = false;
    p.rocket = true; // Aufprall über onRocket
    p.net = true;
    p.life = 3;
    p.trailColor = '#e8d49a';
  }

  setGrenade(p, fuse) {
    if (!this.grenadeGeo) {
      this.grenadeGeo = new THREE.SphereGeometry(0.16, 10, 8); this.grenadeGeo.scale(1, 1.2, 1);
      this.grenadeMat = new THREE.MeshLambertMaterial({ color: '#4f6b2e' });
    }
    p.mesh.geometry = this.grenadeGeo;
    p.mesh.material = this.grenadeMat;
    p.rocket = true;     // Explosion am Ende über onRocket
    p.grenade = true;
    p.fuse = fuse;
    p.bounces = 6;
    p.life = fuse;
    p.trailColor = '#ffd166';
  }

  // Rakete der Hyper-RPG: explodiert bei Treffer, an Wänden, im Wasser oder am Ende der Flugzeit
  setRocket(p) {
    if (!this.rocketGeo) {
      this.rocketGeo = new THREE.CapsuleGeometry(0.09, 0.45, 3, 8); this.rocketGeo.rotateX(Math.PI / 2);
      this.rocketMat = new THREE.MeshBasicMaterial({ color: '#ff7bf2' });
    }
    p.mesh.geometry = this.rocketGeo;
    p.mesh.material = this.rocketMat;
    p.mesh.castShadow = false;
    p.rocket = true;
    p.trailColor = '#d9d4cc';
    p.life = 4;
    p.mesh.lookAt(p.pos.clone().add(p.vel));
  }

  // Furzwolke: grüne, weiche Kugel mit Wolkenspur
  setFart(p) {
    if (!this.fartGeo) {
      this.fartGeo = new THREE.SphereGeometry(0.32, 10, 8);
      this.fartMat = new THREE.MeshLambertMaterial({ color: '#9bd65a', emissive: '#4f7a1e', emissiveIntensity: 0.4, transparent: true, opacity: 0.85 });
    }
    p.mesh.geometry = this.fartGeo;
    p.mesh.material = this.fartMat;
    p.mesh.castShadow = false;
    p.fart = true;
    p.trailColor = '#b5e07a';
  }

  // hitTest(p) -> true wenn etwas getroffen wurde (Gegner/Spieler)
  setStone(p, kind) {
    p.stone = kind;
    p.mesh.material = this.kindMats[kind];
    if (kind !== 'kiesel') { p.mesh.scale.setScalar(1.4); p.trailColor = STONES[kind].trail; }
  }

  update(dt, hitTest) {
    const sub = 4;
    const h = dt / sub;
    for (const p of this.list) {
      if (p.dead) continue;
      p.life -= dt;
      // Magnetstein: sanft ins nächste Ziel einlenken
      const isMag = p.stone === 'magnet' && this.homing;
      const isAssist = !isMag && p.owner === 'player' && this.assist;
      if (isMag || isAssist) {
        const t = isMag ? this.homing(p) : this.assist(p);
        if (t) {
          const speed = p.vel.length();
          const cur = p.vel.clone().normalize();
          const want = t.clone().sub(p.pos).normalize();
          const ang = cur.angleTo(want);
          const maxA = (isMag ? MAGNET_TURN : ASSIST_TURN) * dt;
          if (ang > 1e-4) {
            const k = Math.min(1, maxA / ang);
            cur.lerp(want, k).normalize();
            p.vel.copy(cur.multiplyScalar(speed));
          }
        }
      }
      for (let i = 0; i < sub && !p.dead; i++) {
        const px = p.pos.x, py = p.pos.y, pz = p.pos.z;
        stepProjectile(p.pos, p.vel, p.curve, h, p.grav);
        if (hitTest(p)) { p.dead = true; break; }
        const C = this.world.collision;
        const blocked = p.pierce ? null : C.pointBlocked(p.pos.x, p.pos.y, p.pos.z);
        if (blocked && p.bounces > 0 && blocked.tag !== 'trampoline') {
          // Abprallen: blockierte Achse(n) bestimmen und spiegeln
          const bx = C.pointBlocked(p.pos.x, py, pz), by = C.pointBlocked(px, p.pos.y, pz), bz = C.pointBlocked(px, py, p.pos.z);
          if (bx) p.vel.x = -p.vel.x;
          if (by) p.vel.y = -p.vel.y;
          if (bz) p.vel.z = -p.vel.z;
          if (!bx && !by && !bz) p.vel.multiplyScalar(-1);
          if (p.grenade) { p.vel.multiplyScalar(0.45); if (p.vel.length() < 1.5) { p.vel.set(0, 0, 0); p.grav = 0; } }
          p.pos.set(px, py, pz);
          p.bounces--;
          p.mesh.lookAt(p.pos.clone().add(p.vel));
          if (Math.random() < 0.5) this.particles.puff(p.pos, new THREE.Vector3(0, 0.5, 0), 0.12, 0.25, '#bff8ff');
          continue;
        }
        if (blocked) {
          p.dead = true;
          if (p.rocket && this.onRocket) this.onRocket(p);
          this.particles.dust(p.pos, 5);
          if (p.owner === 'player') this.audio.thud(0);
          // Trampolin wackeln lassen
          if (blocked.tag === 'trampoline' && blocked.data) blocked.data.mesh.userData.wobble = 1;
          break;
        }
        if (p.pos.y < WATER_Y && this.world.isInWater(p.pos.x, p.pos.y, p.pos.z)) {
          p.dead = true;
          if (p.rocket && this.onRocket) this.onRocket(p);
          this.particles.splash(new THREE.Vector3(p.pos.x, WATER_Y, p.pos.z));
          break;
        }
      }
      if (p.life <= 0 && !p.dead) { p.dead = true; if (p.rocket && this.onRocket) this.onRocket(p); }
      p.mesh.position.copy(p.pos);
      if (p.energy) continue;
      // Kleine Spur hinter Kurvenschüssen
      if (p.owner === 'player' && (p.curve !== 0 || p.sniper || p.trailColor)) {
        p.trailT -= dt;
        if (p.trailT <= 0) {
          p.trailT = p.sniper ? 0.008 : 0.03;
          const col = p.sniper ? '#ffffff' : p.trailColor || (p.curve > 0 ? '#ffd166' : '#8ecae6');
          this.particles.puff(p.pos, new THREE.Vector3(0, 0.3, 0), p.sniper ? 0.08 : p.fart ? 0.35 : p.rocket ? 0.3 : 0.12, p.sniper ? 0.25 : p.fart ? 0.7 : p.rocket ? 0.8 : 0.35, col);
        }
      }
    }
    for (let i = this.list.length - 1; i >= 0; i--) {
      if (this.list[i].dead) {
        this.scene.remove(this.list[i].mesh);
        this.list.splice(i, 1);
      }
    }
  }

  clear() {
    for (const p of this.list) this.scene.remove(p.mesh);
    this.list.length = 0;
  }
}

// Flugbahn-Vorschau: Punkte + Zielring.
export class AimPreview {
  constructor(scene) {
    this.n = 70;
    this.dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 4),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthTest: true }), this.n);
    this.dots.frustumCulled = false;
    this.dots.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const col = new THREE.Color();
    for (let i = 0; i < this.n; i++) this.dots.setColorAt(i, col.set('#ffffff'));
    scene.add(this.dots);
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.8, 32), new THREE.MeshBasicMaterial({ color: '#ffe74c', transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthTest: false }));
    this.ring.renderOrder = 5;
    scene.add(this.ring);
    this.visible = false;
    this.m = new THREE.Matrix4();
    this.zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this.hitEnemy = null;
    this.setVisible(false);
  }

  setVisible(v) {
    this.visible = v;
    this.dots.visible = v;
    this.ring.visible = v;
  }

  // Simuliert die Bahn mit denselben Schritten wie das echte Geschoss.
  update(origin, vel, curve, world, enemyTest, time, grav = G_PROJ) {
    const pos = origin.clone(), v = vel.clone();
    const dt = 1 / 60;
    let k = 0, step = 0;
    let hit = null;
    this.hitEnemy = null;
    const col = new THREE.Color();
    const s = 1 / 4; // 4 Teilschritte pro Punkt-Intervall
    for (step = 0; step < 300; step++) {
      for (let j = 0; j < 4; j++) stepProjectile(pos, v, curve, dt * s, grav);
      const e = enemyTest(pos);
      if (e) { hit = pos.clone(); this.hitEnemy = e; break; }
      const b = world.collision.pointBlocked(pos.x, pos.y, pos.z);
      if (b || (pos.y < WATER_Y && world.isInWater(pos.x, pos.y, pos.z))) { hit = pos.clone(); break; }
      if (step % 3 === 0 && k < this.n) {
        const phase = ((step / 3 - time * 8) % 4 + 4) % 4;
        const sc = phase < 1 ? 1.5 : 1;
        this.m.makeScale(sc, sc, sc).setPosition(pos);
        this.dots.setMatrixAt(k, this.m);
        this.dots.setColorAt(k, col.set(curve === 0 ? '#ffffff' : curve > 0 ? '#ffd166' : '#8ecae6'));
        k++;
      }
    }
    for (let i = k; i < this.n; i++) this.dots.setMatrixAt(i, this.zero);
    this.dots.instanceMatrix.needsUpdate = true;
    if (this.dots.instanceColor) this.dots.instanceColor.needsUpdate = true;
    if (hit) {
      this.ring.visible = this.visible;
      this.ring.position.copy(hit);
      const gh = world.collision.groundAt(hit.x, hit.z, hit.y + 0.3, 0.5).h;
      if (Math.abs(gh - hit.y) < 0.5) {
        this.ring.position.y = gh + 0.08;
        this.ring.rotation.set(-Math.PI / 2, 0, 0);
      } else {
        this.ring.lookAt(origin);
      }
      this.ring.material.color.set(this.hitEnemy ? '#ff3d3d' : '#ffe74c');
      const sc = this.hitEnemy ? 1.3 + Math.sin(time * 12) * 0.2 : 1;
      this.ring.scale.set(sc, sc, sc);
    } else {
      this.ring.visible = false;
    }
    return hit;
  }
}
