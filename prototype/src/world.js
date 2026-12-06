import * as THREE from 'three';
import { GeoBuilder } from './geobuilder.js';
import { Collision, Collider } from './collision.js';
import * as TX from './textures.js';
import { BaselMap, buildBasel, baselCurrent } from './basel.js';
import { buildFantasy } from './fantasyworld.js';

// Aktive Karte: Basel (echte OSM-Daten) oder das alte Bern-Modell
let MAP = null;

// ---------- Geografie: Altstadt-Halbinsel in der Aareschlaufe ----------
// x = Ost, z = Süd. Die Aare fliesst als "U" um die Halbinsel: Nordarm z=-95, Südarm z=+95,
// Schlaufe im Osten um (245,0) mit Radius 95.
export const WATER_Y = -6.5;
const LOOP_X = 245, R_RIVER = 95;
const WORLD_X = 420, WORLD_Z = 300;

export function riverDist(x, z) {
  if (x <= LOOP_X) return Math.min(Math.abs(z + R_RIVER), Math.abs(z - R_RIVER));
  return Math.abs(Math.hypot(x - LOOP_X, z) - R_RIVER);
}

export function insidePeninsula(x, z) {
  return x <= LOOP_X ? Math.abs(z) < R_RIVER : Math.hypot(x - LOOP_X, z) < R_RIVER;
}

function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }

export function terrainHeight(x, z) {
  if (MAP) return MAP.height(x, z);
  const d = riverDist(x, z);
  let h;
  if (d < 12) h = -9;
  else if (d < 17) h = -9 + ((d - 12) / 5) * 3;
  else if (d < 26) h = -6 + smooth((d - 17) / 9) * 6;
  else h = 0;
  const e = Math.max(Math.abs(x) - 385, Math.abs(z) - 255, 0);
  if (e > 0) h = Math.max(h, 0) + e * 0.7 + Math.sin(x * 0.05) * Math.min(e, 4);
  return h;
}

// Strömung der Aare (für Schwimmen / treibende Gegner)
export function currentAt(x, z) {
  if (MAP && MAP.terrain) return [2, 0];
  if (MAP) return baselCurrent(x, z);
  if (x <= LOOP_X) return z > 0 ? [2, 0] : [-2, 0];
  const dx = x - LOOP_X, dz = z, l = Math.hypot(dx, dz) || 1;
  return [(-dz / l) * 2 * -1, (dx / l) * 2 * -1];
}

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

const TINTS = ['#ffffff', '#f3ead2', '#efe0c0', '#e8eed8', '#f6e3d3', '#e9dcc6', '#f2f0e2', '#eadfb8'];
const ROOF_TINTS = ['#ffffff', '#f0d8d0', '#e6c4b4', '#ffe8de', '#d8b8a8'];
const CHEERFUL = ['#ff5964', '#ffe74c', '#38618c', '#35a7ff', '#6bf178', '#ff9f1c', '#c77dff', '#ff70a6'];

export class World {
  constructor(scene, data = null) {
    this.scene = scene;
    MAP = data ? new BaselMap(data) : null;
    this.map = MAP;
    this.collision = new Collision(terrainHeight);
    this.spots = { street: [], arcade: [], roof: [], bridge: [], bank: [], square: [], tower: [] };
    this.trampolines = [];
    this.animated = [];
    this.r = rng(1291);

    this.tex = {
      facade: TX.facadeTexture(), shop: TX.shopTexture(), roof: TX.roofTexture(),
      cobble: TX.cobbleTexture(), grass: TX.grassTexture(), wood: TX.woodTexture(),
    };
    this.mat = {
      facade: new THREE.MeshLambertMaterial({ map: this.tex.facade, vertexColors: true }),
      shop: new THREE.MeshLambertMaterial({ map: this.tex.shop, vertexColors: true }),
      roof: new THREE.MeshLambertMaterial({ map: this.tex.roof, vertexColors: true }),
      stone: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    };
    this.b = { facade: new GeoBuilder(), shop: new GeoBuilder(), roof: new GeoBuilder(), stone: new GeoBuilder() };

    this.fantasy = !!(data && data.style === 'fantasy');
    this.buildSky();
    if (MAP) {
      this.buildWater();
      if (this.fantasy) buildFantasy(this, data, MAP);
      else buildBasel(this, data, MAP);
    } else {
      this.buildTerrain();
      this.buildTown();
      this.buildTowers();
      this.buildMuenster();
      this.buildBridges();
      this.buildFountainsAndProps();
      this.buildOuterHouses();
      this.buildTrees();
    }
    this.finishMeshes();
  }

  // ---------------- Himmel, Licht, Berge, Wolken ----------------
  buildSky() {
    const s = this.scene;
    const F = this.fantasy;
    s.background = new THREE.Color(F ? '#9fd4fa' : '#8fd0ff');
    s.fog = F ? new THREE.Fog('#d3ecf8', 170, 950) : new THREE.Fog('#bfe3ff', 260, 1100);
    const skyGeo = new THREE.SphereGeometry(2000, 32, 16);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(F ? '#3d8ee8' : '#2f8cff') }, bottom: { value: new THREE.Color(F ? '#eef8ff' : '#d9f0ff') } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, pow(h,0.7)),1.0); }',
    });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.renderOrder = -10;
    s.add(this.sky);

    const hemi = F ? new THREE.HemisphereLight('#eef7ff', '#8fb06a', 1.5) : new THREE.HemisphereLight('#dff1ff', '#9a8f6a', 1.25);
    s.add(hemi);
    const sun = new THREE.DirectionalLight(F ? '#fff0d4' : '#fff4dc', F ? 2.2 : 2.4);
    sun.position.set(-120, 220, 140);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -90; sc.right = 90; sc.top = 90; sc.bottom = -90; sc.near = 10; sc.far = 600;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.6;
    s.add(sun); s.add(sun.target);
    this.sun = sun;
    this.sunOffset = sun.position.clone();

    // Sonne
    const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(60, 32), new THREE.MeshBasicMaterial({ color: '#fff7c2', fog: false }));
    sunDisc.position.copy(this.sunOffset).normalize().multiplyScalar(1800);
    sunDisc.lookAt(0, 0, 0);
    s.add(sunDisc);

    // Alpenpanorama im Süden
    const mg = new GeoBuilder();
    const r = rng(77);
    const N = 90;
    let prevH = 0;
    for (let i = 0; i < N; i++) {
      const a0 = -0.25 * Math.PI + (i / N) * 1.5 * Math.PI;
      const a1 = -0.25 * Math.PI + ((i + 1) / N) * 1.5 * Math.PI;
      const h0 = i === 0 ? 80 + r() * 120 : prevH;
      const h1 = 70 + r() * 170 + (Math.sin(i * 0.4) + 1) * 60;
      prevH = h1;
      const R = 1500;
      const p0 = [Math.sin(a0) * R, -20, Math.cos(a0) * R];
      const p1 = [Math.sin(a1) * R, -20, Math.cos(a1) * R];
      const q0 = [p0[0], h0, p0[2]], q1 = [p1[0], h1, p1[2]];
      mg.setColor(F ? '#8d9cd0' : '#7c93b8');
      mg.quad(p0, p1, [p1[0], Math.min(h0, h1) * 0.55, p1[2]], [p0[0], Math.min(h0, h1) * 0.55, p0[2]]);
      mg.setColor('#f4f8ff');
      mg.quad([p0[0], Math.min(h0, h1) * 0.55, p0[2]], [p1[0], Math.min(h0, h1) * 0.55, p1[2]], q1, q0);
    }
    const mountains = new THREE.Mesh(mg.build(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }));
    s.add(mountains);

    // Berner Oberland: Eiger, Mönch und Jungfrau als echte 3D-Gipfel im Süden (+z), davor weitere Alpengipfel
    const ALPS = [
      // [Winkel, Distanz, Radius, Höhe, Typ, Seed] – von links nach rechts: Eiger, Mönch, Jungfrau
      [-0.75, 1350, 300, 380, 'peak', 3], [-0.5, 1300, 280, 420, 'peak', 4],
      [-0.24, 1150, 300, 600, 'eiger', 5], [0.02, 1200, 330, 620, 'moench', 6], [0.3, 1220, 380, 680, 'jungfrau', 7],
      [0.58, 1320, 300, 450, 'peak', 8], [0.82, 1380, 280, 400, 'peak', 9],    ];
    for (const [ang, dist, rad, hgt, kind, seed] of ALPS) s.add(makeAlp(-Math.sin(ang) * dist, Math.cos(ang) * dist, rad, hgt, kind, seed));

    // Wolken
    const ct = TX.cloudTexture();
    this.clouds = [];
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, depthWrite: false, fog: false, opacity: 0.95 }));
      const sc2 = 120 + this.r() * 160;
      m.scale.set(sc2, sc2 * 0.5, 1);
      m.position.set((this.r() - 0.5) * 2400, 220 + this.r() * 160, (this.r() - 0.5) * 2400);
      s.add(m);
      this.clouds.push(m);
    }
  }

  // ---------------- Gelände + Aare ----------------
  buildTerrain() {
    const W = WORLD_X * 2 + 200, D = WORLD_Z * 2 + 200;
    const geo = new THREE.PlaneGeometry(W, D, 260, 190);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const cols = [];
    const grass = new THREE.Color('#7cc456'), grass2 = new THREE.Color('#a4d65e'), bank = new THREE.Color('#c9b98a'),
      town = new THREE.Color('#bdb49c'), bed = new THREE.Color('#7b8f6a');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const d = riverDist(x, z);
      if (d < 17) tmp.copy(bed).lerp(bank, Math.max(0, (d - 12) / 5));
      else if (d < 26) tmp.copy(bank).lerp(grass, (d - 17) / 9);
      else if (insidePeninsula(x, z)) tmp.copy(town);
      else tmp.copy(grass).lerp(grass2, 0.5 + 0.5 * Math.sin(x * 0.03) * Math.cos(z * 0.04));
      cols.push(tmp.r, tmp.g, tmp.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 12, pos.getZ(i) / 12);
    const terrain = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, map: this.tex.grass }));
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // Kopfsteinpflaster der Altstadt
    const cob = this.tex.cobble;
    const cobMat = new THREE.MeshLambertMaterial({ map: cob, color: '#e8e2d2', polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const rectW = LOOP_X + WORLD_X + 100;
    const rect = new THREE.PlaneGeometry(rectW, 138, 1, 1);
    rect.rotateX(-Math.PI / 2);
    rect.translate(LOOP_X - rectW / 2, 0.02, 0);
    const disc = new THREE.CircleGeometry(69, 48, -Math.PI / 2, Math.PI);
    disc.rotateX(-Math.PI / 2);
    disc.translate(LOOP_X, 0.02, 0);
    for (const g of [rect, disc]) {
      const p = g.attributes.position, u = g.attributes.uv;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 6, p.getZ(i) / 6);
      const m = new THREE.Mesh(g, cobMat);
      m.receiveShadow = true;
      this.scene.add(m);
    }

    // Wasser (türkis wie die Aare)
    const wc = document.createElement('canvas');
    wc.width = wc.height = 128;
    const wg = wc.getContext('2d');
    wg.fillStyle = '#ffffff'; wg.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 60; i++) {
      wg.strokeStyle = `rgba(160,230,240,${0.3 + Math.random() * 0.4})`;
      wg.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * 128, x = Math.random() * 128;
      wg.beginPath(); wg.moveTo(x, y); wg.quadraticCurveTo(x + 10, y - 3, x + 22, y); wg.stroke();
    }
    const wt = new THREE.CanvasTexture(wc);
    wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
    wt.colorSpace = THREE.SRGBColorSpace;
    this.waterTex = wt;
    const wgeo = new THREE.PlaneGeometry(W, D);
    wgeo.rotateX(-Math.PI / 2);
    const wu = wgeo.attributes.uv;
    for (let i = 0; i < wu.count; i++) wu.setXY(i, wu.getX(i) * W / 14, wu.getY(i) * D / 14);
    const water = new THREE.Mesh(wgeo, new THREE.MeshPhongMaterial({ color: '#3cc3c9', map: wt, transparent: true, opacity: 0.88, shininess: 90, specular: '#ffffff' }));
    water.material.userData.noToon = true;
    if (this.fantasy) { water.material.color.set('#4cc6dc'); water.material.opacity = 0.82; }
    water.position.y = WATER_Y;
    this.scene.add(water);
  }

  // Rhein-Wasserfläche (Basel)
  buildWater() {
    const wc = document.createElement('canvas');
    wc.width = wc.height = 128;
    const wg = wc.getContext('2d');
    wg.fillStyle = '#ffffff'; wg.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 60; i++) {
      wg.strokeStyle = `rgba(160,220,230,${0.3 + Math.random() * 0.4})`;
      wg.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * 128, x = Math.random() * 128;
      wg.beginPath(); wg.moveTo(x, y); wg.quadraticCurveTo(x + 10, y - 3, x + 22, y); wg.stroke();
    }
    const wt = new THREE.CanvasTexture(wc);
    wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
    wt.colorSpace = THREE.SRGBColorSpace;
    this.waterTex = wt;
    const W = 6000;
    const wgeo = new THREE.PlaneGeometry(W, W);
    wgeo.rotateX(-Math.PI / 2);
    const wu = wgeo.attributes.uv;
    for (let i = 0; i < wu.count; i++) wu.setXY(i, wu.getX(i) * W / 14, wu.getY(i) * W / 14);
    const water = new THREE.Mesh(wgeo, new THREE.MeshPhongMaterial({ color: '#3fa7b5', map: wt, transparent: true, opacity: 0.9, shininess: 90, specular: '#ffffff' }));
    water.material.userData.noToon = true;
    if (this.fantasy) { water.material.color.set('#4cc6dc'); water.material.opacity = 0.82; }
    water.position.y = WATER_Y;
    this.scene.add(water);
  }

  // ---------------- Häuserzeilen mit Lauben ----------------
  buildTown() {
    const rows = [
      { front: 9, dir: 1, depth: 11.5 }, { front: -9, dir: -1, depth: 11.5 },
      { front: 32, dir: -1, depth: 11.5 }, { front: -32, dir: 1, depth: 11.5 },
      { front: 44, dir: 1, depth: 16 }, { front: -44, dir: -1, depth: 16 },
    ];
    this.alleys = [-200, -110, -30, 40, 110, 175, 235];
    const xStart = -255, xEnd = 300;
    const r = this.r;
    for (const row of rows) {
      let x = xStart;
      while (x < xEnd) {
        let w = 7 + Math.floor(r() * 7);
        // Gasse?
        const alley = this.alleys.find((a) => a + 3 > x && a - 3 < x + w);
        if (alley !== undefined) {
          if (x < alley - 3 - 2.5) w = alley - 3 - x;
          else { x = alley + 3; continue; }
        }
        // Münsterplatz + Münster aussparen (Südseite, äussere Zeile)
        if (row.front === 44 && x + w > 40 && x < 142) { x = 142; continue; }
        // Platz für Zytglogge (x=-60) und Käfigturm (x=-150) in den inneren Zeilen
        const x1 = Math.min(x + w, xEnd);
        this.townHouse(x, x1, row);
        x = x1;
      }
    }
    // Strassen-Spots für Gegner
    for (let x = -240; x < 290; x += 9) {
      if (!this.onPlateau(x, 0)) continue;
      this.spots.street.push(new THREE.Vector3(x, 0, (r() - 0.5) * 10));
      for (const zc of [38, -38]) if (this.onPlateau(x, zc)) this.spots.street.push(new THREE.Vector3(x, 0, zc + (r() - 0.5) * 6));
    }
    for (const a of this.alleys) for (let z = -60; z <= 60; z += 10) if (this.onPlateau(a, z)) this.spots.street.push(new THREE.Vector3(a, 0, z));
  }

  onPlateau(x, z, m = 0) {
    for (const [dx, dz] of [[0, 0], [m, m], [-m, m], [m, -m], [-m, -m]]) {
      if (terrainHeight(x + dx, z + dz) < -0.01 || !insidePeninsula(x + dx, z + dz)) return false;
    }
    return true;
  }

  townHouse(x0, x1, row) {
    const r = this.r;
    const { front, dir, depth } = row;
    const back = front + dir * depth;
    const zmin = Math.min(front, back), zmax = Math.max(front, back);
    // Ecken müssen auf dem Plateau liegen
    if (!this.onPlateau(x0, zmin) || !this.onPlateau(x1, zmin) || !this.onPlateau(x0, zmax) || !this.onPlateau(x1, zmax)) return;
    const AH = 3.6, AD = 3.5; // Laubenhöhe, -tiefe
    const floors = r() < 0.15 ? 2 : r() < 0.6 ? 3 : 4;
    const FH = 3.1;
    const eave = AH + floors * FH;
    const slope = 0.85 + r() * 0.2;
    const tint = new THREE.Color(TINTS[Math.floor(r() * TINTS.length)]);
    const w = x1 - x0;
    const su = w / Math.max(1, Math.round(w / 3.4));
    const suz = depth / Math.max(1, Math.round(depth / 3.4));
    const B = this.b;

    // Obergeschosse (volle Tiefe)
    B.facade.setColor(tint);
    B.facade.box(x0, AH, zmin, x1, eave, zmax, { su, suz, sv: FH, vOff: AH, ux0: x0, uz0: zmin, faces: 'nsew' });
    // Laubendecke
    const az0 = dir > 0 ? front : front - AD, az1 = dir > 0 ? front + AD : front;
    B.stone.setColor(tint.clone().multiplyScalar(0.92));
    B.stone.box(x0, AH - 0.05, az0, x1, AH, az1, { faces: 'b' });
    // Erdgeschoss (zurückversetzt) mit Ladenfront
    const lz0 = dir > 0 ? front + AD : zmin, lz1 = dir > 0 ? zmax : front - AD;
    B.shop.setColor(tint);
    B.shop.box(x0, 0, lz0, x1, AH, lz1, { su: w, sv: AH, ux0: x0, uz0: lz0, suz: lz1 - lz0, faces: dir > 0 ? 'n' : 's' });
    B.facade.setColor(tint);
    B.facade.box(x0, 0, lz0, x1, AH, lz1, { su, suz, sv: FH, vOff: 0, ux0: x0, uz0: zmin, faces: (dir > 0 ? 's' : 'n') + 'ew' });
    // Seitenwände der Laube
    B.stone.setColor(tint.clone().multiplyScalar(0.95));
    B.stone.box(x0, 0, az0, x0 + 0.01, AH, az1, { faces: 'e' });
    B.stone.box(x1 - 0.01, 0, az0, x1, AH, az1, { faces: 'w' });

    // Pfeiler und Bögen
    const nb = Math.max(1, Math.round(w / 5.5));
    const pw = 0.9;
    const stoneCol = tint.clone().multiplyScalar(0.88);
    const fz0 = dir > 0 ? front : front - pw, fz1 = dir > 0 ? front + pw : front;
    for (let i = 0; i <= nb; i++) {
      let px = x0 + (w * i) / nb;
      const pa = Math.max(x0, px - pw / 2), pb = Math.min(x1, px + pw / 2);
      B.stone.setColor(stoneCol);
      B.stone.box(pa, 0, fz0, pb, AH, fz1, { faces: 'nsewt' });
      this.collision.add(new Collider(pa, 0, fz0, pb, AH, fz1));
      if (i < nb) {
        const qa = pb, qb = x0 + (w * (i + 1)) / nb - pw / 2;
        B.stone.setColor(stoneCol);
        B.stone.archFill(qa, Math.min(qb, x1), front, 2.5, AH, 0.85, pw, dir, 'x');
        // Spot unter der Laube
        this.spots.arcade.push(new THREE.Vector3((qa + qb) / 2, 0, front + dir * (AD * 0.55)));
      }
    }
    // Gesims
    B.stone.setColor(stoneCol);
    B.stone.box(x0, AH + 0.0, front - (dir > 0 ? 0.25 : -0.0), x1, AH + 0.35, front + (dir > 0 ? 0 : 0.25), { faces: dir > 0 ? 'nt' : 'st' });

    // Dach
    const rt = new THREE.Color(ROOF_TINTS[Math.floor(r() * ROOF_TINTS.length)]);
    B.roof.setColor(rt);
    const ridge = B.roof.gableRoof(x0, zmin, x1, zmax, eave, slope, 'z', 0.7);
    B.facade.setColor(tint);
    B.facade.gableEnds(x0, zmin, x1, zmax, eave, slope, 'z', suz, FH, AH);
    // Kamin
    if (r() < 0.6) {
      const cx = x0 + 1 + r() * (w - 3), cz = (zmin + zmax) / 2 + (r() - 0.5) * depth * 0.4;
      const top = eave + (depth / 2 - Math.abs(cz - (zmin + zmax) / 2)) * slope;
      B.stone.setColor('#b5a58a');
      B.stone.box(cx, top - 1, cz - 0.5, cx + 1, top + 1.6, cz + 0.5, { faces: 'nsewt' });
    }
    // Lukarne (Dachgaube) zur Strasse
    if (w > 8 && r() < 0.7) {
      const gx0 = x0 + w / 2 - 1.3, gx1 = x0 + w / 2 + 1.3;
      const gz = front + dir * 1.2;
      const gtop = eave + 1.2 * slope;
      const gzA = Math.min(gz, gz + dir * 2.2), gzB = Math.max(gz, gz + dir * 2.2);
      B.facade.setColor(tint);
      B.facade.box(gx0, gtop - 0.3, gzA, gx1, gtop + 2.2, gzB, { su: 2.6, sv: 2.8, vOff: gtop - 0.45, ux0: gx0, faces: dir > 0 ? 'new' : 'sew' });
      B.roof.setColor(rt);
      B.roof.gableRoof(gx0, gzA, gx1, gzB, gtop + 2.2, 0.7, 'x', 0.25);
    }

    // Kollision: Obergeschoss mit Dachfläche, Erdgeschoss
    this.collision.add(new Collider(x0, AH, zmin, x1, ridge, zmax, {
      roof: { axis: 'z', center: (zmin + zmax) / 2, half: depth / 2, eave, slope }, tag: 'house',
    }));
    this.collision.add(new Collider(x0, 0, lz0, x1, AH, lz1, { tag: 'house' }));

    // Spot auf dem First
    this.spots.roof.push(new THREE.Vector3((x0 + x1) / 2, ridge, (zmin + zmax) / 2));
  }

  // ---------------- Zytglogge & Käfigturm ----------------
  buildTowers() {
    const tower = (cx, hTop, colLow, colHigh, name) => {
      const x0 = cx - 6, x1 = cx + 6, z0 = -10, z1 = 10;
      const PH = 7, PW = 3.5;
      let h = hTop;
      const B = this.b.stone;
      // Durchgang
      B.setColor(colLow);
      B.box(x0, 0, z0, x1, PH + 0.01, -PW, { faces: 'nsewt' });
      B.box(x0, 0, PW, x1, PH + 0.01, z1, { faces: 'nsewt' });
      B.archFill(-PW, PW, x0, PH - 1.6, PH, 1.4, 12, 1, 'z');
      B.box(x0, PH, z0, x1, h * 0.45, z1, { faces: 'nsewb' });
      B.setColor(colHigh);
      B.box(x0, h * 0.45, z0, x1, h, z1, { faces: 'nsewt' });
      this.collision.add(new Collider(x0, 0, z0, x1, PH, -PW, { tag: 'tower' }));
      this.collision.add(new Collider(x0, 0, PW, x1, PH, z1, { tag: 'tower' }));
      this.collision.add(new Collider(x0, PH, z0, x1, h, z1, { tag: 'tower' }));
      // Spitzhelm
      const R = this.b.roof;
      R.setColor('#d9a090');
      // offene Turmlaube: Eckpfeiler, darüber der Helm
      const L = 6.5;
      B.setColor(colLow);
      for (const [px, pz] of [[x0, z0], [x1 - 1, z0], [x0, z1 - 1], [x1 - 1, z1 - 1]]) {
        B.box(px, h, pz, px + 1, h + L, pz + 1, { faces: 'nsew' });
        this.collision.add(new Collider(px, h, pz, px + 1, h + L, pz + 1));
      }
      B.box(x0, h + L, z0, x1, h + L + 0.6, z1, { faces: 'nsewb' });
      B.box(x0, h, z0, x0 + 0.3, h + 1.1, z1, { faces: 'nsewt' });
      B.box(x1 - 0.3, h, z0, x1, h + 1.1, z1, { faces: 'nsewt' });
      B.box(x0, h, z0, x1, h + 1.1, z0 + 0.3, { faces: 'nsewt' });
      B.box(x0, h, z1 - 0.3, x1, h + 1.1, z1, { faces: 'nsewt' });
      this.collision.add(new Collider(x0, h + L, z0, x1, h + L + 0.6, z1));
      h += L + 0.6;
      const peak = [cx, h + 14, 0];
      const c = [[x0 - 0.5, h, z0 - 0.5], [x1 + 0.5, h, z0 - 0.5], [x1 + 0.5, h, z1 + 0.5], [x0 - 0.5, h, z1 + 0.5]];
      for (let i = 0; i < 4; i++) R.tri(c[(i + 1) % 4], c[i], peak, [0, 0], [6, 0], [3, 7]);
      this.spots.tower.push(new THREE.Vector3(cx, h - L - 0.6, 0));
      // Uhren
      const clock = new THREE.Mesh(new THREE.CircleGeometry(3, 32), new THREE.MeshLambertMaterial({ map: TX.clockTexture() }));
      for (const side of [-1, 1]) {
        const m = clock.clone();
        m.position.set(cx + side * 6.05, (h - L) * 0.7, 0);
        m.rotation.y = side * Math.PI / 2;
        this.scene.add(m);
      }
      // Goldene Kugel auf der Spitze
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.8, 16, 12), new THREE.MeshStandardMaterial({ color: '#ffd23f', metalness: 0.7, roughness: 0.3 }));
      ball.position.set(cx, h + 14.5, 0);
      this.scene.add(ball);
    };
    tower(-60, 34, '#d8cfae', '#d96c3f', 'Zytglogge');
    tower(-150, 30, '#d8cfae', '#e8d7a8', 'Käfigturm');
  }

  // ---------------- Münster ----------------
  buildMuenster() {
    const B = this.b.stone;
    const col = new THREE.Color('#c9c4a2');
    // Schiff
    const nx0 = 78, nx1 = 138, nz0 = 46, nz1 = 64, nh = 20;
    this.b.facade.setColor(col);
    B.setColor(col);
    B.box(nx0, 0, nz0, nx1, nh, nz1, { faces: 'nsewt' });
    // Strebepfeiler
    for (let x = nx0 + 4; x < nx1; x += 7) {
      B.box(x, 0, nz0 - 1.5, x + 1.4, nh - 4, nz0, { faces: 'nsewt' });
      B.box(x, 0, nz1, x + 1.4, nh - 4, nz1 + 1.5, { faces: 'nsewt' });
    }
    // Spitzbogenfenster (dunkle Flächen mit buntem Glas)
    const glass = ['#4361ee', '#f72585', '#ffd60a', '#4cc9f0'];
    for (let x = nx0 + 6.5; x < nx1 - 2; x += 7) {
      B.setColor(glass[Math.floor(this.r() * glass.length)]);
      B.archFill(x - 1.5, x + 1.5, nz0 - 0.02, 5, 14, 3, 0.01, -1, 'x', 6);
      B.setColor(glass[Math.floor(this.r() * glass.length)]);
      B.archFill(x - 1.5, x + 1.5, nz1 + 0.02, 5, 14, 3, 0.01, 1, 'x', 6);
    }
    this.b.roof.setColor('#9aa7a0');
    const ridge = this.b.roof.gableRoof(nx0, nz0, nx1, nz1, nh, 1.1, 'z', 0.5);
    B.setColor(col);
    B.gableEnds(nx0, nz0, nx1, nz1, nh, 1.1, 'z');
    this.collision.add(new Collider(nx0, 0, nz0, nx1, ridge, nz1, { roof: { axis: 'z', center: (nz0 + nz1) / 2, half: (nz1 - nz0) / 2, eave: nh, slope: 1.1 }, tag: 'house' }));
    this.spots.roof.push(new THREE.Vector3(108, ridge, 55));
    // Turm
    const tx0 = 63, tx1 = 78, tz0 = 47.5, tz1 = 62.5;
    B.setColor(col);
    B.box(tx0, 0, tz0, tx1, 48, tz1, { faces: 'nsewt' });
    // Portal
    B.setColor('#5a4632');
    B.archFill(tz0 + 4, tz1 - 4, tx0 - 0.02, 0.01, 9, 8, 0.01, -1, 'z', 8);
    this.collision.add(new Collider(tx0, 0, tz0, tx1, 48, tz1, { tag: 'tower' }));
    // Achteckgeschoss
    const oct = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.5, 18, 8), new THREE.MeshLambertMaterial({ color: col }));
    oct.position.set((tx0 + tx1) / 2, 57, (tz0 + tz1) / 2);
    oct.castShadow = true;
    this.scene.add(oct);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(5.5, 32, 8), new THREE.MeshLambertMaterial({ color: '#b9b394' }));
    spire.position.set((tx0 + tx1) / 2, 82, (tz0 + tz1) / 2);
    spire.castShadow = true;
    this.scene.add(spire);
    this.collision.add(new Collider(tx0 + 2, 48, tz0 + 2, tx1 - 2, 66, tz1 - 2, { tag: 'tower' }));
    this.spots.tower.push(new THREE.Vector3(tx0 + 1.5, 48, tz0 + 1.5));
    this.spots.tower.push(new THREE.Vector3(tx1 - 1.5, 48, tz1 - 1.5));
    // Münsterplatz
    for (let x = 44; x < 60; x += 5) for (let z = 48; z < 64; z += 5) this.spots.square.push(new THREE.Vector3(x, 0, z));
    // Münsterplattform-Spots hinter dem Münster
    for (let x = 80; x < 140; x += 8) this.spots.square.push(new THREE.Vector3(x, 0, 67));
  }

  // ---------------- Brücken ----------------
  bridge(axis, a0, a1, c, width) {
    const B = this.b.stone;
    const col = new THREE.Color('#cbbf9c');
    const hw = width / 2;
    const box = (u0, y0, v0, u1, y1, v1, faces = 'nsewtb') => {
      if (axis === 'z') B.box(c + v0, y0, u0, c + v1, y1, u1, { faces });
      else B.box(u0, y0, c + v0, u1, y1, c + v1, { faces });
    };
    const coll = (u0, y0, v0, u1, y1, v1, opt) => {
      if (axis === 'z') this.collision.add(new Collider(c + v0, y0, u0, c + v1, y1, u1, opt));
      else this.collision.add(new Collider(u0, y0, c + v0, u1, y1, c + v1, opt));
    };
    B.setColor(col);
    box(a0, -1.6, -hw, a1, 0.05, hw);
    coll(a0, -1.6, -hw, a1, 0.05, hw, { tag: 'bridge' });
    // Geländer
    B.setColor('#bcb08c');
    box(a0, 0.05, -hw, a1, 1.1, -hw + 0.4, 'nsewt');
    box(a0, 0.05, hw - 0.4, a1, 1.1, hw, 'nsewt');
    coll(a0, 0, -hw, a1, 1.1, -hw + 0.4);
    coll(a0, 0, hw - 0.4, a1, 1.1, hw);
    // Pfeiler + Bögen
    const span = a1 - a0;
    const n = Math.max(2, Math.round(span / 16));
    B.setColor(col.clone().multiplyScalar(0.9));
    for (let i = 1; i < n; i++) {
      const u = a0 + (span * i) / n;
      const ground = axis === 'z' ? terrainHeight(c, u) : terrainHeight(u, c);
      if (ground > -0.5) continue;
      box(u - 1.5, ground - 1, -hw + 0.3, u + 1.5, -1.6, hw - 0.3, 'nsewt');
      coll(u - 1.5, ground - 1, -hw + 0.3, u + 1.5, -1.6, hw - 0.3);
    }
    for (let i = 0; i < n; i++) {
      const ua = a0 + (span * i) / n + 1.5, ub = a0 + (span * (i + 1)) / n - 1.5;
      const mid = (ua + ub) / 2;
      const g = Math.max(axis === 'z' ? terrainHeight(c, mid) : terrainHeight(mid, c), -9);
      if (g > -1) continue;
      for (const side of [-hw + 0.3, hw - 0.3]) {
        B.archFill(ua, ub, axis === 'z' ? c + side : c + side, g + 2, -1.6, Math.max(1, -g - 5), 0.01, 1, axis === 'z' ? 'z' : 'x', 12);
      }
    }
    // Laternen
    for (let u = a0 + 4; u < a1; u += 14) {
      for (const side of [-hw + 0.2, hw - 0.2]) {
        const p = axis === 'z' ? [c + side, 0, u] : [u, 0, c + side];
        B.setColor('#2f4858');
        B.box(p[0] - 0.12, 1.1, p[2] - 0.12, p[0] + 0.12, 4.2, p[2] + 0.12, { faces: 'nsew' });
        B.setColor('#ffe58f');
        B.box(p[0] - 0.35, 4.2, p[2] - 0.35, p[0] + 0.35, 4.9, p[2] + 0.35);
      }
    }
    for (let u = a0 + 6; u < a1 - 4; u += 10) {
      this.spots.bridge.push(axis === 'z' ? new THREE.Vector3(c + (this.r() - 0.5) * 4, 0.05, u) : new THREE.Vector3(u, 0.05, c + (this.r() - 0.5) * 4));
    }
  }

  buildBridges() {
    this.bridge('z', -126, -64, -110, 11);   // Kornhausbrücke (Nord)
    this.bridge('z', 64, 126, -30, 12);      // Kirchenfeldbrücke (Süd)
    this.bridge('x', 302, 372, 0, 10);       // Nydeggbrücke (Ost)
    this.bridge('z', -126, -64, 175, 8);     // kleiner Steg Nord
    // Uferweg-Spots
    for (let x = -300; x < 240; x += 14) {
      for (const z of [-110, 110, -80, 80]) {
        const h = terrainHeight(x, z);
        if (h > -6 && h < -2) this.spots.bank.push(new THREE.Vector3(x, h, z));
      }
    }
    for (let x = -300; x < 240; x += 12) {
      for (const z of [-140, 140]) this.spots.bank.push(new THREE.Vector3(x, 0, z));
    }
  }

  // ---------------- Brunnen, Trampoline, Marktstände ----------------
  buildFountainsAndProps() {
    const B = this.b.stone;
    const fountainX = [-215, -125, -95, 5, 72, 150, 215];
    fountainX.forEach((fx, i) => {
      const fz = i % 2 ? 4 : -4;
      // Becken (achteckig angenähert)
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.9, 8), new THREE.MeshLambertMaterial({ color: '#cfc5a3' }));
      basin.position.set(fx, 0.45, fz);
      basin.castShadow = basin.receiveShadow = true;
      this.scene.add(basin);
      const w = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.05, 8), new THREE.MeshPhongMaterial({ color: '#5fd3e0', shininess: 80 }));
      w.position.set(fx, 0.8, fz);
      this.scene.add(w);
      B.setColor('#3f7f5f');
      B.box(fx - 0.35, 0.9, fz - 0.35, fx + 0.35, 5, fz + 0.35, { faces: 'nsew' });
      // Bunte Brunnenfigur
      const fig = new THREE.Group();
      const c1 = CHEERFUL[i % CHEERFUL.length], c2 = CHEERFUL[(i + 3) % CHEERFUL.length];
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 1.6, 10), new THREE.MeshLambertMaterial({ color: c1 }));
      body.position.y = 0.8;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 10), new THREE.MeshLambertMaterial({ color: '#ffd9b3' }));
      head.position.y = 1.9;
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.8, 10), new THREE.MeshLambertMaterial({ color: c2 }));
      hat.position.y = 2.5;
      const flag = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.9), new THREE.MeshLambertMaterial({ color: c2 }));
      flag.position.set(0.6, 2.2, 0.4);
      fig.add(body, head, hat, flag);
      fig.position.set(fx, 5, fz);
      fig.traverse((o) => { o.castShadow = true; });
      this.scene.add(fig);
      this.collision.add(new Collider(fx - 2.3, 0, fz - 2.3, fx + 2.3, 0.9, fz + 2.3, { tag: 'fountain' }));
      this.collision.add(new Collider(fx - 0.5, 0.9, fz - 0.5, fx + 0.5, 7.5, fz + 0.5));
    });

    // Trampoline (zum Hochspringen auf die Dächer)
    const tramp = [
      [-230, 6], [-180, -6], [-135, 7], [-80, -6], [-15, 6], [25, -6], [55, 5], [95, -6], [130, 6], [190, -6], [255, 5],
      [-200, 38], [-110, -38], [-30, 38], [40, -38], [110, 38], [175, -38], [-175, -36], [70, 36],
      [-200, 0], [110, 0],
    ];
    const trGeo = new THREE.CylinderGeometry(1.4, 1.4, 0.15, 24);
    const legGeo = new THREE.CylinderGeometry(1.5, 1.2, 0.5, 24, 1, true);
    tramp.forEach(([tx, tz], i) => {
      const g = new THREE.Group();
      const top = new THREE.Mesh(trGeo, new THREE.MeshLambertMaterial({ color: CHEERFUL[i % CHEERFUL.length] }));
      top.position.y = 0.55;
      const ring = new THREE.Mesh(legGeo, new THREE.MeshLambertMaterial({ color: '#2b2d42', side: THREE.DoubleSide }));
      ring.position.y = 0.25;
      g.add(top, ring);
      g.position.set(tx, 0, tz);
      g.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
      this.scene.add(g);
      const c = this.collision.add(new Collider(tx - 1.4, 0, tz - 1.4, tx + 1.4, 0.6, tz + 1.4, { tag: 'trampoline', data: { mesh: top } }));
      this.trampolines.push(c);
    });

    // Marktstände (Märit) auf dem Münsterplatz und Bärenplatz
    const stalls = [[-230, -30 + 20], [-235, 18], [46, 50], [54, 58], [-245, -5]];
    stalls.forEach(([sx, sz], i) => {
      B.setColor('#8b5e34');
      B.box(sx - 1.6, 0, sz - 1, sx + 1.6, 1, sz + 1, { faces: 'nsewt' });
      for (const [px, pz] of [[-1.5, -0.9], [1.4, -0.9], [-1.5, 0.8], [1.4, 0.8]]) B.box(sx + px, 1, sz + pz, sx + px + 0.1, 2.4, sz + pz + 0.1, { faces: 'nsew' });
      B.setColor(CHEERFUL[i % CHEERFUL.length]);
      B.box(sx - 1.8, 2.4, sz - 1.2, sx + 1.8, 2.6, sz + 1.2);
      this.collision.add(new Collider(sx - 1.6, 0, sz - 1, sx + 1.6, 1, sz + 1));
      this.collision.add(new Collider(sx - 1.8, 2.4, sz - 1.2, sx + 1.8, 2.6, sz + 1.2));
    });

    // Fahnen über der Gasse (Bern-Fahnen: rot-gelb mit schwarzem Bär angedeutet)
    for (let x = -240; x < 270; x += 30) {
      for (const z of [8.5, -8.5]) {
        if (!this.onPlateau(x, z)) continue;
        B.setColor('#5b4636');
        B.box(x - 0.08, 9, z - 0.08 + (z > 0 ? -2.2 : 0), x + 0.08, 9.16, z + 0.08 + (z > 0 ? 0 : 2.2), { faces: 'nsewtb' });
        const fz = z > 0 ? z - 2.2 : z + 2.2;
        B.setColor('#e63946');
        B.quad([x, 9, fz], [x, 9, fz + (z > 0 ? 1.1 : -1.1)], [x, 6.6, fz + (z > 0 ? 1.1 : -1.1)], [x, 6.6, fz]);
        B.setColor('#ffd166');
        B.quad([x + 0.01, 9, fz + (z > 0 ? 0.55 : -0.55)], [x + 0.01, 9, fz + (z > 0 ? 1.1 : -1.1)], [x + 0.01, 6.6, fz + (z > 0 ? 1.1 : -1.1)], [x + 0.01, 6.6, fz + (z > 0 ? 0.55 : -0.55)]);
      }
    }
  }

  // ---------------- Häuser am anderen Ufer ----------------
  buildOuterHouses() {
    const r = this.r;
    let placed = 0, tries = 0;
    this.outerHouses = [];
    while (placed < 55 && tries < 2000) {
      tries++;
      const x = (r() - 0.5) * 2 * 370, z = (r() < 0.5 ? -1 : 1) * (130 + r() * 110);
      const x2 = r() < 0.3 ? 375 + r() * 5 : x;
      const w = 10 + r() * 10, d = 9 + r() * 6;
      const hx0 = x2 - w / 2, hz0 = z - d / 2, hx1 = x2 + w / 2, hz1 = z + d / 2;
      let ok = true;
      for (const [cx, cz] of [[hx0, hz0], [hx1, hz0], [hx0, hz1], [hx1, hz1]]) {
        if (Math.abs(terrainHeight(cx, cz)) > 0.01 || insidePeninsula(cx, cz) || riverDist(cx, cz) < 30) ok = false;
      }
      // Brückenköpfe freihalten
      for (const [bx, bz] of [[-110, -130], [-30, 130], [175, -130], [380, 0]]) if (Math.hypot(x2 - bx, z - bz) < 26) ok = false;
      for (const h of this.outerHouses) if (Math.abs(h[0] - x2) < (w + h[2]) / 2 + 6 && Math.abs(h[1] - z) < (d + h[3]) / 2 + 6) ok = false;
      if (!ok) continue;
      this.outerHouses.push([x2, z, w, d]);
      placed++;
      const floors = 2 + Math.floor(r() * 2);
      const eave = floors * 3.1;
      const slope = 0.8;
      const tint = new THREE.Color(TINTS[Math.floor(r() * TINTS.length)]);
      const su = w / Math.max(1, Math.round(w / 3.4)), suz = d / Math.max(1, Math.round(d / 3.4));
      this.b.facade.setColor(tint);
      this.b.facade.box(hx0, 0, hz0, hx1, eave, hz1, { su, suz, sv: 3.1, ux0: hx0, uz0: hz0, faces: 'nsew' });
      this.b.roof.setColor(ROOF_TINTS[Math.floor(r() * ROOF_TINTS.length)]);
      const ridge = this.b.roof.gableRoof(hx0, hz0, hx1, hz1, eave, slope, 'z', 0.6);
      this.b.facade.gableEnds(hx0, hz0, hx1, hz1, eave, slope, 'z', suz, 3.1, 0);
      this.collision.add(new Collider(hx0, 0, hz0, hx1, ridge, hz1, { roof: { axis: 'z', center: z, half: d / 2, eave, slope }, tag: 'house' }));
      this.spots.roof.push(new THREE.Vector3(x2, ridge, z));
    }
  }

  // ---------------- Bäume ----------------
  buildTrees() {
    const r = this.r;
    const pts = [];
    let tries = 0;
    while (pts.length < 420 && tries < 6000) {
      tries++;
      const x = (r() - 0.5) * 2 * 410, z = (r() - 0.5) * 2 * 290;
      const h = terrainHeight(x, z);
      const d = riverDist(x, z);
      if (d < 17) continue;
      if (insidePeninsula(x, z) && d > 25 && !(x < -262)) continue; // Altstadt frei
      if (x < -262 && Math.abs(z) < 60 && insidePeninsula(x, z) && r() < 0.6) continue;
      let ok = true;
      for (const hh of this.outerHouses) if (Math.abs(hh[0] - x) < hh[2] / 2 + 3 && Math.abs(hh[1] - z) < hh[3] / 2 + 3) ok = false;
      for (const [bx, bz, bw, bd] of [[-110, -95, 8, 40], [-30, 95, 8, 40], [337, 0, 40, 8], [175, -95, 6, 40]]) if (Math.abs(x - bx) < bw && Math.abs(z - bz) < bd) ok = false;
      if (!ok) continue;
      pts.push([x, h, z, 0.8 + r() * 0.7]);
    }
    const trunkGeo = new THREE.CylinderGeometry(0.25, 0.4, 3, 6);
    trunkGeo.translate(0, 1.5, 0);
    const crownGeo = new THREE.IcosahedronGeometry(2.6, 1);
    crownGeo.translate(0, 4.6, 0);
    const trunks = new THREE.InstancedMesh(trunkGeo, new THREE.MeshLambertMaterial({ color: '#7a5434' }), pts.length);
    const crowns = new THREE.InstancedMesh(crownGeo, new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), pts.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const greens = ['#5fb544', '#77c94b', '#4fa63b', '#8fd14f', '#3e9a4a'];
    const col = new THREE.Color();
    pts.forEach(([x, h, z, sc], i) => {
      p.set(x, h - 0.2, z); s.set(sc, sc, sc);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.28);
      m.compose(p, q, s);
      trunks.setMatrixAt(i, m);
      crowns.setMatrixAt(i, m);
      crowns.setColorAt(i, col.set(greens[i % greens.length]));
      this.collision.add(new Collider(x - 0.4 * sc, h - 1, z - 0.4 * sc, x + 0.4 * sc, h + 3 * sc, z + 0.4 * sc));
    });
    trunks.castShadow = crowns.castShadow = true;
    crowns.receiveShadow = true;
    this.scene.add(trunks, crowns);
  }

  finishMeshes() {
    for (const k of Object.keys(this.b)) {
      const mesh = new THREE.Mesh(this.b[k].build(), this.mat[k]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }
    this.b = null;
  }

  update(dt, focus, time) {
    this.waterTex.offset.x = (time * 0.05) % 1;
    this.waterTex.offset.y = (Math.sin(time * 0.3) * 0.02);
    for (const c of this.clouds) {
      c.position.x += dt * 4;
      if (c.position.x > 1300) c.position.x = -1300;
    }
    // Schattenkamera folgt dem Spieler
    this.sun.position.copy(focus).add(this.sunOffset);
    this.sun.target.position.copy(focus);
    this.sky.position.copy(focus);
    if (this.grassField) this.grassField.update(focus, time);
  }

  isInWater(x, y, z) {
    if (MAP) return y < WATER_Y + 0.1 && MAP.isWater(x, z);
    return y < WATER_Y + 0.1 && riverDist(x, z) < 17;
  }
}


// Ein Alpengipfel: elliptisches Netz mit Graten, Schnee oben, Fels unten, Sonnen-Schattierung und Dunst
function makeAlp(cx, cz, R, H, kind, seed) {
  const rnd = rng(seed * 101 + 7);
  const RINGS = 22, SEG = 48;
  const harm = [2, 3, 5, 7, 11].map((k) => [k, (rnd() - 0.5) * (kind === 'moench' ? 0.08 : 0.22), rnd() * Math.PI * 2]);
  const vl = Math.hypot(cx, cz), V = [-cx / vl, -cz / vl], T = [-V[1], V[0]]; // V: zur Spielwelt, T: entlang der Kette
  const SX = kind === 'jungfrau' ? 1.7 : kind === 'moench' ? 1.35 : kind === 'eiger' ? 1.25 : 1.2 + rnd() * 0.5;
  const prof = (t, th) => {
    const front = Math.cos(th), side = Math.sin(th); // front > 0: Seite zur Spielwelt
    let h;
    if (kind === 'moench') h = Math.pow(Math.cos(t * Math.PI / 2), 1.25);           // runde Schneekuppe
    else if (kind === 'jungfrau') {
      h = Math.pow(1 - t, 1.05) * (1 - 0.18 * Math.max(0, side) * t);              // breites Massiv
      h = Math.max(h, 0.82 * Math.pow(Math.max(0, 1 - Math.hypot(t * side + 0.45, t * front) / 0.55), 0.9)); // Nebengipfel
    } else if (kind === 'eiger') {
      h = Math.pow(1 - t, 0.95);
      h *= 1 - 0.32 * Math.max(0, front) * Math.min(1, t * 1.6);                   // senkrechte Nordwand
      h *= 1 + 0.18 * Math.max(0, -side) * t;                                      // langer Westgrat
    } else h = Math.pow(1 - t, 1.15 + rnd() * 0.01);
    let ridge = 0;
    for (const [k, amp, ph] of harm) ridge += amp * Math.sin(k * th + ph);
    return Math.max(0, h * (1 + ridge * t));
  };
  const pos = [], col = [], idx = [], fr = [];
  const put = (u, v, y, f) => { pos.push(cx + T[0] * u + V[0] * v, y, cz + T[1] * u + V[1] * v); col.push(1, 1, 1); fr.push(f); };
  put(0, 0, H - 30, 0);
  for (let i = 1; i <= RINGS; i++) {
    const t = i / RINGS;
    for (let j = 0; j < SEG; j++) {
      const th = (j / SEG) * Math.PI * 2;
      const rr = R * t * (1 + 0.12 * Math.sin(3 * th + seed) * t);
      put(Math.sin(th) * rr * SX, Math.cos(th) * rr, H * prof(t, th) - 30, Math.cos(th));
    }
  }
  for (let j = 0; j < SEG; j++) idx.push(0, 1 + ((j + 1) % SEG), 1 + j);
  for (let i = 1; i < RINGS; i++) for (let j = 0; j < SEG; j++) {
    const a = 1 + (i - 1) * SEG + j, b = 1 + (i - 1) * SEG + ((j + 1) % SEG), c = a + SEG, d = b + SEG;
    idx.push(a, b, c, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const n = geo.attributes.normal, P = geo.attributes.position;
  const L = new THREE.Vector3(-0.4, 0.8, 0.45).normalize();
  const snow = new THREE.Color('#f7faff'), rock = new THREE.Color('#8a90a0'), dark = new THREE.Color('#5a6070'), meadow = new THREE.Color('#86a67c'), haze = new THREE.Color('#bcd0e6');
  const snowLine = kind === 'moench' ? 0.25 : kind === 'jungfrau' ? 0.3 : kind === 'eiger' ? 0.55 : 0.45;
  const c = new THREE.Color();
  for (let k = 0; k < P.count; k++) {
    const y = (P.getY(k) + 30) / H;
    const ny = n.getY(k);
    const steep = ny < (kind === 'eiger' ? 0.7 : 0.5);
    const north = kind === 'eiger' && fr[k] > 0.3;
    if (y > snowLine + (steep ? 0.2 : 0) + (north ? 0.25 : 0) + (rnd() - 0.5) * 0.1) c.copy(snow);
    else if (y < 0.1) c.copy(meadow);
    else c.copy(steep || north ? dark : rock);
    const sh = 0.6 + 0.4 * Math.max(0, n.getX(k) * L.x + ny * L.y + n.getZ(k) * L.z);
    c.multiplyScalar(sh).lerp(haze, 0.3);
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
  m.userData.noToon = true;
  return m;
}
