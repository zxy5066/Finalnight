import * as THREE from 'three';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { World } from './world.js';
import { generateWorld } from './fantasy.js';
import { toonify, addOutlines } from './toon.js';
import { Particles } from './particles.js';
import { Projectiles, AimPreview, MIN_SPEED, MAX_SPEED, G_PROJ } from './projectiles.js';
import { Player, SWING_T } from './player.js';
import { Enemy, TYPES } from './enemies.js';
import { Blower } from './blower.js';
import { Net } from './net.js';
import { Builder } from './build.js';
import { Gadgets } from './gadgets.js';
import './gadgets2.js';
import './gadgets3.js';
import { GBYID, GFAM } from './items.js';
import { Balloon } from './balloon.js';
import { FollowCamera } from './camera.js';
import { UI } from './ui.js';
import { makeHeart } from './models.js';
import { STONES, STONE_ORDER, FREEZE_T, FREEZE_BOSS_T, STICKY_T, MAGNET_RANGE } from './stones.js';
import { setAnchors, LEVEL_COUNT, levelDef, scaling, loadSave, storeSave, stoneDamage, LEVEL_CLEAR_STARS } from './levels.js';

const SNIPER_SPEED = 160, SNIPER_GRAV = 0, SNIPER_CD = 1.1;
const SNIPER_ZONE = { head: 1, body: 0.5, legs: 0.2 };
const AR_HITS_TO_POP = 8;
const BSNIPER_CD = 0.2;
const REV_CD = 0.28, REV_SPEED = 170, REV_MAG = 6, REV_RELOAD = 1.0, REV_BOSS_SHOTS = 10, NET_SPEED = 60, NET_CD = 0.9, NET_RADIUS = 4;
const GRPG_SPEED = 32, GRPG_TURN = 5;
const NUN_CD = 0.3, NUN_REACH = 2.4, NUN_REFLECT_SPEED = 90, SPISTOL_CD = 0.35, SPISTOL_SPEED = 150, SPISTOL_STARS = 10000;
const INVIS_T = 480;
const RAR_CD = 1 / 12, RAR_MAG = 30, RAR_RELOAD = 2.0, RAR_HITS = 3, RAR_BOSS_HITS = 30, RAR_SPEED = 170; // Unsichtbarkeitstrank: 8 Minuten
const MINI_CD = 1 / 30, MINI_SPEED = 180, MINI_HITS = 3, MINI_BOSS_HITS = 40;
const SWORD_CD = 0.4, SWORD_RANGE = 2.6;
// Steinschleuder: Schüsse bis zum Platzen. Level-1-Stein / Level-2-Stein
const SLING_SHOTS = { normal: [2, 1], boss: [10, 5] };
// Schleuder: schiesst gerade wie eine Sniper, mit Zielfernrohr und leichter Zielhilfe
const SLING_SPEED = 110, SLING_CD = 0.3, SLING_ASSIST_COS = Math.cos(7 * Math.PI / 180), SLING_ASSIST_RANGE = 150;
// Schwert: Hiebe bis zum Platzen
// Bordgeschütz im Ballon: normale Gegner 1 Schuss, Bosse 10
const CANNON_SPEED = 95, CANNON_CD = 0.3, CANNON_BOSS_SHOTS = 10, CANNON_ASSIST_COS = Math.cos(8 * Math.PI / 180);
// Energiewaffen: 2 Treffer (Boss 10), prallen 3x ab, blenden
const BLITZ_CD = 0.25, PISTOL_CD = 0.01, ENERGY_SPEED = { blitz: 150, pistols: 120 }, ENERGY_HITS = { normal: 2, boss: 10 };
const BLIND_T = 3, BLIND_BOSS_T = 1.5;
const SWORD_HITS = { normal: 5, boss: 10, small: 2 };
const GRENADE_CD = 1.2, GRENADE_RADIUS = 6, GRENADE_BOSS = 5, GRENADE_FUSE = 1.8;
const HSNIPER_CD = 0.9, HSNIPER_SPEED = 300, HSNIPER_BOSS_SHOTS = 3, RPG_CD = 1.0, RPG_SPEED = 70, RPG_RADIUS = 7, RPG_BOSS_SHOTS = 4;
const GIGA_BOSS_T = 2, GIGA_CONE = Math.cos(5 * Math.PI / 180), FART_SPEED = 80;
const EAR_CD = 0.085, EAR_SPEED = 220, EAR_BOSS_SHOTS = 5;
const SCYTHE_RANGE = 3.3, SCYTHE_DASH_CD = 0.9, SCYTHE_DASH_V = 34, SCYTHE_DASH_T = 0.35;
const AR_SPEED = 120, AR_GRAV = 0, AR_INTERVAL = 0.125, AR_SPREAD = 0.03;

function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

class Game {
  constructor() {
    const canvas = document.getElementById('game');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 4000);
    window.addEventListener('resize', () => {
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
    });

    this.save = loadSave();
    this.input = new Input(canvas);
    this.audio = new Audio();
    this.audio.musicOn = this.save.music;
    // Zufallswelt: bei jedem Start eine neue (?seed=123 für eine bestimmte)
    const qs = new URLSearchParams(location.search).get('seed');
    this.worldSeed = qs ? (+qs >>> 0) : ((Math.random() * 1e9) >>> 0);
    this.buildWorld(this.save.world || 'fantasy', this.worldSeed);
    this.particles = new Particles(this.scene);
    this.projectiles = new Projectiles(this.scene, this.world, this.particles, this.audio);
    this.projectiles.onRocket = (p) => this.explodeRocket(p);
    this.preview = new AimPreview(this.scene);
    this.projectiles.homing = (p) => this.magnetTarget(p);
    this.stone = 'kiesel';
    this.wheelOpen = false;
    this.wheelSel = 'kiesel';
    this.player = new Player(this.scene, this.world, this.audio, this.particles);
    this.player.model.visible = false;
    this.cam = new FollowCamera(this.camera, this.world.collision);
    this.ui = new UI(this);
    this.scaling = scaling(1);

    this.enemies = [];
    this.balloons = [];
    this.pickups = [];
    this.state = 'title';
    // LAN-Duell
    this.net = new Net();
    this.builder = new Builder(this);
    this.gadgets = new Gadgets(this);
    // Auf claude.ai: Echtzeit-Raum der Seite verwenden (geht auch auf dem iPad)
    try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('room').then((r) => { if (r) Net.useRoom(r); }).catch(() => {}); } catch (e) { /* offline */ }
    this.net.onOpen = () => this.onNetOpen();
    this.net.onMessage = (m) => this.onNet(m);
    this.net.onClose = () => this.onNetClose();
    this.net.info = () => ({ w: this.worldKind, lvl: this.duel ? 0 : (this.state === 'playing' || this.state === 'paused') && this.level ? this.level.L : 0 });
    this.duel = null;
    this.remote = null;
    this.weapon = 'sling';
    this.tension = 0;
    this.curve = 0;
    this.fireHeld = false;
    this.sniperCd = 0;
    this.time = 0;
    this.clock = new THREE.Clock();

    canvas.addEventListener('click', () => {
      this.audio.init();
      if (this.state === 'playing' && this.input.lastDevice !== 'touch') this.input.requestPointerLock();
    });

    document.getElementById('loading').remove();
    this.ui.title();
    this.loop();
  }

  persist() { storeSave(this.save); }

  // Welt (neu) aufbauen: 'fantasy' = Zufallswelt, 'selenit' = zweite Welt mit Selenitturm
  buildWorld(kind, seed) {
    if (this.builder) this.builder.clear();
    if (this._worldObjs) for (const o of this._worldObjs) this.scene.remove(o);
    const before = new Set(this.scene.children);
    const wdata = generateWorld(seed, { selenit: kind === 'selenit' });
    setAnchors(wdata.anchors);
    this.world = new World(this.scene, wdata);
    this._worldObjs = this.scene.children.filter((o) => !before.has(o));
    this.worldKind = kind; this.worldSeed = seed;
    if (this.projectiles) this.projectiles.world = this.world;
    if (this.player) this.player.world = this.world;
    if (this.remote) this.remote.world = this.world;
    if (this.cam) this.cam.col = this.world.collision;
  }

  // ---------------- Menüs ----------------
  onTitleConfirm() {
    if (this.state !== 'title') return;
    this.audio.init();
    this.audio.setMusic(this.save.music);
    this.toMenu();
  }

  toMenu() {
    if (this.duel) { this.net.send({ t: 'bye' }); this.net.close(); this.duel = null; }
    if (this.remote) this.remote.model.visible = false;
    this.state = 'menu';
    this.clearLevel();
    this.ui.showHud(false);
    this.input.releasePointerLock();
    this.ui.mainMenu();
    this.menuBack = null;
  }

  menuAction(a) {
    if (a === 'play') this.startLevel(Math.min(this.save.unlocked, LEVEL_COUNT));
    else if (a === 'levels') { this.ui.levelSelect(); this.menuBack = () => this.toMenu(); }
    else if (a === 'shop') { this.ui.shop(() => this.toMenu()); this.menuBack = () => this.toMenu(); }
    else if (a === 'controls') { this.ui.controls(); this.menuBack = () => this.toMenu(); }
    else if (a === 'music') { this.save.music = !this.save.music; this.audio.setMusic(this.save.music); this.persist(); this.ui.mainMenu(); this.ui.nav.i = 4; this.ui.nav.render(); }
    else if (a === 'settings') { this.ui.settings(); this.menuBack = () => this.toMenu(); }
    else if (a === 'world') {
      this.save.world = (this.save.world || 'fantasy') === 'fantasy' ? 'selenit' : 'fantasy'; this.persist();
      this.buildWorld(this.save.world, (Math.random() * 1e9) >>> 0);
      this.ui.mainMenu(); this.ui.nav.i = 6; this.ui.nav.render();
    }
    else if (a === 'fullscreen') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {});
    } else if (a === 'quit') { if (window.finalnightDesktop) window.finalnightDesktop.quit(); }
  }

  pauseAction(a) {
    if (a === 'resume') this.resume();
    else if (a === 'restart') { if (this.duel) { this.resume(); this.duelRespawn(); } else this.startLevel(this.level.L); }
    else if (a === 'controls') { this.ui.controls(); this.ui.nav.onSelect = () => this.ui.pause(); this.menuBack = () => this.ui.pause(); }
    else if (a === 'menu') this.toMenu();
    else if (a === 'lan') this.openLan();
    else if (a === 'mpjoin') this.mpJoin();
    else if (a === 'backpack') this.openBackpack();
    else if (a === 'view') { this.save.fp = !this.save.fp; this.persist(); this.resume(); this.ui.toast(`👁️ ${this.save.fp ? '1. Person' : '3. Person'}`, 1.2); }
  }

  // Reset: alles zurück auf Anfang (nur Schleuder, Level 1). Einstellungen bleiben.
  resetSave() {
    const keep = { music: this.save.music, mp: this.save.mp, world: this.save.world };
    storeSave({});
    this.save = Object.assign(loadSave(), keep);
    this.persist();
    this.weapon = 'sling'; this.stone = 'kiesel';
    this.ui.toast('🔄 Reset! Neustart mit Schleuder in Level 1.', 3);
  }

  // Mehrspieler an: im Hintergrund nach offenen Spielen im Heimnetz schauen und Nachricht zeigen
  mpTick(dt) {
    const idle = this.save.mp && !this.duel && !this.net.code && !this.net.conn && !this.mpJoining && this.state !== 'title';
    if (!idle) { if (this.mpInvite && (this.duel || !this.save.mp)) this.mpShow(null); return; }
    this.mpScanT = (this.mpScanT || 0) - dt;
    if (this.mpScanT > 0 || this.mpScanning) return;
    if (!Net.available()) { this.mpScanT = 1e9; return; }
    this.mpScanning = true;
    this.net.scanLan().then((list) => {
      this.mpScanning = false; this.mpScanT = Net.room ? 1 : 6;
      const g = list && list.find((x) => !x.busy);
      this.mpShow(g && !(this.mpNoT > this.time && this.mpNoId === g.id) ? g : null);
    }).catch(() => { this.mpScanning = false; this.mpScanT = 10; });
  }

  mpShow(g) {
    this.mpInvite = g;
    let el = document.getElementById('mpInvite');
    if (!el) {
      el = document.createElement('div'); el.id = 'mpInvite';
      el.innerHTML = '<span class="t"></span><span class="x" title="Später">✕</span>';
      el.addEventListener('click', (e) => {
        if (e.target.classList.contains('x')) { this.mpNoT = this.time + 60; this.mpNoId = this.mpInvite && this.mpInvite.id; this.mpShow(null); return; }
        this.mpJoin();
      });
      document.body.appendChild(el);
    }
    if (!g) { el.style.display = 'none'; return; }
    const WN = { fantasy: 'Zufallswelt', selenit: 'Selenitturm' };
    el.querySelector('.t').textContent = `📡 Dein Bruder spielt${g.w ? ' (' + (WN[g.w] || 'Welt') + ')' : ''}! Antippen zum Mitspielen${this.state === 'playing' ? ' · Enter · oder Pause → Mitspielen' : ''}`;
    el.style.display = 'flex';
  }

  mpJoin() {
    const g = this.mpInvite;
    if (!g || this.mpJoining) return;
    this.mpJoining = true;
    this.mpShow(null);
    if (this.state === 'paused') this.resume();
    this.ui.toast('👥 Verbinde mit deinem Bruder …', 6);
    this.net.joinId(g.id).catch((e) => this.ui.toast('Fehler: ' + e.message, 4)).finally(() => { this.mpJoining = false; this.mpScanT = 3; });
  }

  // Laufendes Spiel für den Bruder öffnen: er sieht es unter „LAN-Spiele“ und landet neben dir
  openLan() {
    this.resume();
    if (this.net.code) { this.ui.toast(Net.room ? '📡 Spiel ist offen – dein Bruder sieht die Nachricht' : `📡 LAN ist offen · Zahl ${this.net.code}`, 4); return; }
    if (!Net.available()) { this.ui.toast('Hier geht kein Mehrspieler.', 4); return; }
    this.ui.toast('📡 Öffne LAN …', 3);
    this.net.hostRoom().then((c) => this.ui.toast(Net.room ? '📡 Offen! Dein Bruder: Spiel auf claude.ai öffnen, Einstellungen → „Mehrspieler: an“ → Nachricht antippen' : `📡 LAN offen! Dein Bruder: Einstellungen → „LAN-Spiele“ (oder Zahl ${c})`, 7))
      .catch((e) => this.ui.toast('LAN-Fehler: ' + e.message, 5));
  }

  resultAction(a) {
    const L = this.level.L;
    if (a === 'next') { if (L >= LEVEL_COUNT) this.toMenu(); else this.startLevel(L + 1); }
    else if (a === 'retry') this.startLevel(L);
    else if (a === 'menu') this.toMenu();
    else if (a === 'shop') {
      const back = () => { this.ui.result(this.lastResult); this.menuBack = null; };
      this.ui.shop(back);
      this.menuBack = back;
    }
  }

  pause() {
    if (this.ammoDirty) { this.persist(); this.ammoDirty = false; }
    this.state = 'paused';
    this.audio.stretch(0);
    this.audio.blowerSound(false);
    this.input.releasePointerLock();
    this.ui.pause();
    this.menuBack = () => this.resume();
  }

  resume() {
    this.state = 'playing';
    this.ui.hideAll();
    this.menuBack = null;
  }

  // ---------------- Level ----------------
  clearLevel() {
    if (this.revMag > 0) { this.save.revAmmo += this.revMag; this.revMag = 0; this.persist(); }
    if (this.rarMag > 0) { this.save.revAmmo += this.rarMag; this.rarMag = 0; this.persist(); }
    for (const e of this.enemies) e.remove();
    for (const b of this.balloons) b.remove();
    if (this.blower) { this.blower.remove(); this.blower = null; }
    if (this.builder) this.builder.clear();
    if (this.gadgets) this.gadgets.clear();
    if (this.player) this.player.ride = null;
    for (const p of this.pickups) this.scene.remove(p.mesh);
    this.enemies = []; this.balloons = []; this.pickups = [];
    this.projectiles.clear();
    this.preview.setVisible(false);
    this.boss = null;
    this.player.model.visible = false;
    this.audio.stretch(0);
    this.audio.blowerSound(false);
  }

  startLevel(L) {
    this.clearLevel();
    this.audio.init();
    const def = levelDef(L);
    this.level = def;
    this.scaling = scaling(L);
    const rnd = seeded(def.seed);
    const W = this.world;
    // Nächster echter Strassenpunkt zu einer Kartenposition
    const nearest = (x, z, list = W.spots.street) => {
      let best = null, bd = Infinity;
      for (const p of list) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = p; } }
      return best ? best.clone() : new THREE.Vector3(x, 0, z);
    };
    const start = nearest(def.start[0], def.start[1]);
    start.y = W.collision.groundAt(start.x, start.z, 5, 6).h;
    const rc = def.region.c;
    // Startblick: möglichst freie Richtung (Gasse), bevorzugt Richtung Schauplatz
    const toC = Math.atan2(-(rc[0] - start.x), -(rc[1] - start.z));
    let syaw = toC, bestScore = -Infinity;
    for (let k = 0; k < 24; k++) {
      const yaw = toC + (k / 24) * Math.PI * 2;
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      const free = W.collision.segmentFree(start.x, start.y + 1.6, start.z, start.x + fx * 40, start.y + 1.6, start.z + fz * 40, 20);
      const score = free * 40 + Math.cos(yaw - toC) * 8;
      if (score > bestScore) { bestScore = score; syaw = yaw; }
    }
    this.player.maxHearts = 150 + 10 * this.save.extraHearts;
    this.player.reset(start, syaw + Math.PI);
    this.player.model.visible = true;
    // Truhe neben dem Startpunkt
    {
      const rx = Math.cos(syaw), rz = -Math.sin(syaw);
      const fx = -Math.sin(syaw), fz = -Math.cos(syaw);
      const cx = start.x + rx * 2.4 + fx * 0.8, cz = start.z + rz * 2.4 + fz * 0.8;
      const cy = W.collision.groundAt(cx, cz, start.y + 2, 4).h;
      this.builder.addChest(cx, cy, cz, Math.atan2(start.x - cx, start.z - cz));
    }
    this.gadgets.levelStart();
    this.cam.yaw = syaw;
    this.cam.pitch = -0.12;
    this.tension = 0; this.curve = 0; this.weapon = 'sling'; this.sniperCd = 0; this.swordCd = 0;
    this.levelTime = 0; this.levelStars = 0; this.popped = 0; this.damageTaken = false;
    this.revMag = Math.min(REV_MAG, this.save.revAmmo); this.save.revAmmo -= this.revMag; this.revReloadT = 0;
    if (this.save.rar) { this.rarMag = Math.min(RAR_MAG, this.save.revAmmo); this.save.revAmmo -= this.rarMag; } this.rarReloadT = 0;
    this.winT = 0; this.loseT = 0;


    // Gegner verteilen
    const inRegion = (p) => Math.hypot(p.x - rc[0], p.z - rc[1]) <= def.region.r;
    const used = [];
    const pick = (cat) => {
      const list = (W.spots[cat] || []).filter((p) => inRegion(p) && p.distanceTo(start) > 30 && used.every((u) => u.distanceTo(p) > 7));
      if (!list.length) return null;
      const p = list[(rnd() * list.length) | 0].clone();
      used.push(p);
      return p;
    };
    for (let i = 0; i < def.count; i++) {
      let type = i < def.forceSpaeher ? 'spaeher' : def.types[(rnd() * def.types.length) | 0];
      let cat = def.spots[i % def.spots.length];
      if (type === 'spaeher') cat = rnd() < 0.8 ? 'roof' : 'tower';
      let p = pick(cat) || pick('street');
      if (!p) continue;
      // Alle normalen Gegner kämpfen im Nahkampf (auch die auf Dächern: sie springen herunter)
      const mode = 'walk';
      this.spawnEnemy(type, p, { mode });
    }

    // Viele Kleinwichtel (platzen nach 2 Treffern)
    for (let i = 0; i < def.small; i++) {
      const p = pick('street') || pick('arcade');
      if (!p) break;
      this.spawnEnemy('kleinwichtel', p, { mode: 'walk' });
    }

    // Boss
    const b = def.boss;
    // Alle Bosse kämpfen zu Fuss im Nahkampf, auf der nächsten Strasse (oder Brücke)
    const bp = nearest(b.near[0], b.near[1], b.bridge && W.spots.bridge.length ? W.spots.bridge : W.spots.street);
    const bopts = { mode: 'walk', chambers: b.chambers, minions: !!b.minions, mega: !!b.mega, scale: b.mega ? 1.45 : 1 };
    bp.y = W.collision.groundAt(bp.x, bp.z, bp.y + 2, 3).h;
    this.boss = this.spawnEnemy('boss', bp, bopts);

    // Ballons
    if (def.balloon) {
      const bs = W.spots.street.filter((p) => { const d = p.distanceTo(start); return d > 12 && d < 60; });
      const p = bs.length ? bs[0] : start.clone().add(new THREE.Vector3(8, 0, 0));
      this.balloons.push(new Balloon(this, p.x, p.z, L));
    }

    // Herzen zum Einsammeln
    for (let i = 0; i < def.hearts; i++) {
      const p = pick('street');
      if (!p) break;
      const mesh = makeHeart();
      mesh.position.copy(p);
      this.scene.add(mesh);
      this.pickups.push({ mesh, pos: p });
    }
    // Steinhaufen mit Spezialsteinen (auf Dächern und unter Lauben)
    const piles = 2 + Math.floor(L / 8);
    for (let i = 0; i < piles; i++) {
      const p = pick(i % 2 ? 'roof' : 'arcade') || pick('street');
      if (!p) break;
      const kind = ['eis', 'klebe', 'magnet'][(rnd() * 3) | 0];
      const mesh = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: STONES[kind].color, emissive: STONES[kind].color, emissiveIntensity: 0.4, roughness: 0.4 });
      for (let k = 0; k < 6; k++) {
        const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), mat);
        s.position.set((Math.random() - 0.5) * 0.6, 0.2 + (k > 3 ? 0.25 : 0), (Math.random() - 0.5) * 0.6);
        s.castShadow = true;
        mesh.add(s);
      }
      mesh.position.copy(p);
      this.scene.add(mesh);
      this.pickups.push({ mesh, pos: p, stone: kind, amount: 5 });
    }
    this.stone = 'kiesel';
    this.wheelOpen = false;

    this.state = 'playing';
    this.ui.hideAll();
    this.ui.showHud(true);
    this.ui.banner(`Level ${L} / ${LEVEL_COUNT}`, def.name, `${def.intro}  Boss: ${def.bossName}`, 6);
    this.menuBack = null;
  }

  // ---------------- LAN-Duell ----------------
  onNetOpen() {
    if (this.net.isHost) {
      // Bin ich gerade in meiner Welt unterwegs? Dann bleibe ich da, wo ich bin.
      const keep = !this.duel && (this.state === 'playing' || this.state === 'paused');
      const P = this.player;
      this.net.send({ t: 'start', w: this.worldKind, s: this.worldSeed, hp: keep ? [P.pos.x, P.pos.y, P.pos.z] : null });
      this.startDuel(true, keep ? { keep: true } : {});
      this.ui.toast('🎉 Dein Bruder ist da!', 3);
    }
  }

  onNetClose() {
    if (!this.duel) return;
    this.duel = null;
    this.ui.toast('🔌 Verbindung zum Bruder getrennt', 3);
    this.toMenu();
  }

  onNet(m) {
    if (m.t === 'start') {
      if (m.w !== this.worldKind || m.s !== this.worldSeed) this.buildWorld(m.w, m.s);
      this.startDuel(false, m.hp ? { near: new THREE.Vector3(m.hp[0], m.hp[1], m.hp[2]) } : {});
      return;
    }
    if (!this.duel) return;
    const R = this.remote;
    if (m.t === 's') {
      this.duel.target = m; this.duel.lastMsg = this.time;
      if (!R.model.visible && m.a) { R.pos.set(m.p[0], m.p[1], m.p[2]); }
    } else if (m.t === 'shot') {
      for (const s of m.l) this.spawnRemoteShot(s);
    } else if (m.t === 'hit') {
      // Duell: 150 Herzen – Treffer entsprechend stärker (99 = sofort K.o.)
      if (this.state === 'playing') this.hurtPlayer(m.d >= 99 ? 1e6 : m.d * 25, this.player.center());
    } else if (m.t === 'gx') {
      this.gadgets.remoteEffect(m);
    } else if (m.t === 'dead') {
      this.duel.me++;
      this.audio.pop(0);
      this.ui.toast(`🎉 Du hast deinen Bruder erwischt! ${this.duel.me} : ${this.duel.him}`, 2.5);
    } else if (m.t === 'bye') {
      this.duel = null;
      this.net.close();
      this.ui.toast('Dein Bruder hat das Duell verlassen', 3);
      this.toMenu();
    }
  }

  startDuel(isHost, opts = {}) {
    this.clearLevel();
    this.audio.init();
    this.level = { L: 0, name: 'LAN-Duell', bossName: '' };
    this.scaling = scaling(1);
    this.duel = { me: 0, him: 0, isHost, sendT: 0, target: null, lastMsg: 0, beamT: 0 };
    if (!this.remote) {
      this.remote = new Player(this.scene, this.world, this.audio, this.particles);
      // Bruder in Rot mit dunklen Haaren
      this.remote.model.traverse((o) => {
        if (!(o.isMesh || o.isLine) || !o.material || !o.material.color) return;
        const hx = o.material.color.getHexString();
        if (hx === 'e8fdff' || hx === 'c8f8ff') { o.material = o.material.clone(); o.material.color.set('#ffe0c8'); }
        else if (hx === '1f5fbf') { o.material = o.material.clone(); o.material.color.set('#c0392b'); }
        else if (hx === 'f0cf6a') { o.material = o.material.clone(); o.material.color.set('#4a2e1a'); }
        else if (hx === '4ff0ff') { o.material = o.material.clone(); o.material.color.set('#ff7a3d'); }
        else if (hx === '7fe6ff') { o.material = o.material.clone(); o.material.color.set('#ffb07a'); o.material.emissive.set('#ff5a1f'); }
      });
    }
    this.remote.world = this.world;
    this.remote.model.visible = false;
    this.remote.hearts = 150;
    this.player.maxHearts = 150 + 10 * this.save.extraHearts;
    if (opts.keep) {
      // Host bleibt stehen, wo er ist
      const P = this.player;
      P.ride = null; P.balloon = null;
      this.player.reset(P.pos.clone(), P.yaw);
    } else {
      const sp = opts.near ? this.nearSpawn(opts.near) : this.duelSpawnPoint(isHost ? -1 : 1);
      this.player.reset(sp.pos, sp.yaw + Math.PI);
      this.cam.yaw = sp.yaw; this.cam.pitch = -0.12;
      this.tension = 0; this.curve = 0; this.weapon = 'sling';
    }
    this.player.model.visible = true;
    this.sniperCd = 0; this.swordCd = 0;
    this.levelTime = 0; this.levelStars = 0; this.popped = 0; this.damageTaken = false;
    this.winT = 0; this.loseT = 0;
    this.projectiles.newPlayer = [];
    this.state = 'playing';
    this.ui.hideAll();
    this.ui.showHud(true);
    this.ui.banner('LAN-Duell', 'Du gegen deinen Bruder', 'Alle deine gekauften Waffen gehen. Wer erwischt wird, steigt nach 3 Sekunden wieder ein. Du bist blau, dein Bruder rot.', 6);
    this.menuBack = null;
  }

  // Gast landet ca. 6 m neben dem Host, Blick zu ihm
  nearSpawn(h) {
    const C = this.world.collision;
    for (const r of [6, 4, 8, 3, 10, 2]) {
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const x = h.x + Math.cos(a) * r, z = h.z + Math.sin(a) * r;
        const gh = C.groundAt(x, z, h.y + 3, 6).h;
        if (Math.abs(gh - h.y) > 2.5 || C.pointBlocked(x, gh + 1, z) || C.segmentFree(x, gh + 1.2, z, h.x, h.y + 1.2, h.z, 20) < 0.97) continue;
        const pos = new THREE.Vector3(x, gh, z);
        return { pos, yaw: Math.atan2(x - h.x, z - h.z) };
      }
    }
    return { pos: h.clone().add(new THREE.Vector3(1.5, 0.5, 0)), yaw: 0 };
  }

  // Startpunkt: Host links, Gast rechts der Weltmitte; beim Wiedereinstieg möglichst weit weg vom Bruder
  duelSpawnPoint(side, awayFrom = null) {
    const W = this.world, list = W.spots.street;
    let best = null, bs = -Infinity;
    for (let k = 0; k < (awayFrom ? 80 : list.length); k++) {
      const p = awayFrom ? list[(Math.random() * list.length) | 0] : list[k];
      if (!p) continue;
      const d0 = Math.hypot(p.x, p.z);
      // Start: beide nahe der Weltmitte, ca. 12 m auseinander. Wiedereinstieg: 25–40 m vom Bruder weg.
      const score = awayFrom ? -Math.abs(p.distanceTo(awayFrom) - 32) - d0 * 0.05 : -Math.hypot(p.x, p.z - 30);
      if (score > bs) { bs = score; best = p; }
    }
    const pos = best ? best.clone() : new THREE.Vector3(side * 60, 0, 0);
    if (!awayFrom) {
      // gemeinsamer Startpunkt, jeder 5 m zur Seite, Blick zueinander
      const base = pos.clone();
      for (const off of [5, 3, 1.5, 0.8]) {
        pos.set(base.x + side * off, base.y, base.z);
        const gh = W.collision.groundAt(pos.x, pos.z, base.y + 5, 8).h;
        if (Math.abs(gh - base.y) < 1.5 && !W.collision.pointBlocked(pos.x, gh + 1, pos.z)) break;
      }
      pos.y = W.collision.groundAt(pos.x, pos.z, pos.y + 5, 8).h;
      return { pos, yaw: side * Math.PI / 2 };
    }
    pos.y = W.collision.groundAt(pos.x, pos.z, pos.y + 5, 8).h;
    const yaw = Math.atan2(pos.x, pos.z); // Blick zur Weltmitte
    return { pos, yaw };
  }

  duelRespawn() {
    const sp = this.duelSpawnPoint(0, this.remote ? this.remote.pos : null);
    this.player.reset(sp.pos, sp.yaw + Math.PI);
    this.player.ride = null;
    this.cam.yaw = sp.yaw; this.cam.pitch = -0.12;
    this.loseT = 0;
    this.ui.toast('Wieder im Spiel! ❤️', 1.5);
  }

  duelTick(dt) {
    const D = this.duel, P = this.player, R = this.remote;
    // eigenen Zustand 20x pro Sekunde schicken
    D.sendT -= dt;
    if (D.sendT <= 0) {
      D.sendT = 0.05;
      this.net.send({ t: 's', p: [+P.pos.x.toFixed(2), +P.pos.y.toFixed(2), +P.pos.z.toFixed(2)], y: +P.yaw.toFixed(3), cy: +this.cam.yaw.toFixed(3), w: P.balloon ? 'cannon' : this.weapon, a: P.alive, h: P.hearts, pr: !!P.prone, cr: !!P.crouch, sh: !!P.shield, ai: !!(this.input.state && this.input.state.aim), f: P.fireT > 0, v: [+P.vel.x.toFixed(1), +P.vel.z.toFixed(1)], iv: this.invisT > 0 ? 1 : 0 });
    }
    // neue eigene Geschosse schicken
    const np = this.projectiles.newPlayer;
    if (np && np.length) {
      this.net.send({ t: 'shot', l: np.map((p) => ({ o: [p.start.x, p.start.y, p.start.z].map((v) => +v.toFixed(2)), v: [p.vel.x, p.vel.y, p.vel.z].map((v) => +v.toFixed(2)), g: p.grav, w: p.weapon || 'stone', m: p.energyMat || null, r: !!p.rocket, gr: !!p.grenade, fu: p.fuse || 0, fa: !!p.fart })) });
      np.length = 0;
    }
    // Bruder darstellen (weich nachgeführt)
    const T = D.target;
    if (!T) return;
    const k = 1 - Math.exp(-dt * 14);
    if (Math.hypot(T.p[0] - R.pos.x, T.p[2] - R.pos.z) > 15) R.pos.set(T.p[0], T.p[1], T.p[2]);
    R.pos.x += (T.p[0] - R.pos.x) * k; R.pos.y += (T.p[1] - R.pos.y) * k; R.pos.z += (T.p[2] - R.pos.z) * k;
    let dy = T.y - R.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); R.yaw += dy * k;
    R.vel.set(T.v[0], 0, T.v[1]);
    R.weapon = T.w === 'cannon' || T.w === 'sword' ? 'sling' : T.w;
    R.prone = T.pr; R.crouch = T.cr; R.shield = T.sh; R.hearts = T.a ? Math.max(1, T.h) : 0;
    R.fireT = T.f ? 0.3 : 0; R.grounded = true;
    R.model.visible = this.time - D.lastMsg < 3;
    R.model.userData.inner.visible = !T.iv; // Bruder unsichtbar (Trank)
    R.animT = (R.animT || 0) + dt * Math.min(12, Math.hypot(T.v[0], T.v[1]) * 1.4);
    R.animatePose(dt, Math.hypot(T.v[0], T.v[1]), T.ai || T.sh, 0, T.cy);
    if (!T.a) { R.model.rotation.x = Math.PI / 2; R.model.position.y += 0.3; }
  }

  // Geschoss des Bruders bei mir nachbauen – trifft es mich, zieht MEIN Gerät die Herzen ab
  spawnRemoteShot(s) {
    const pr = this.projectiles;
    const p = pr.spawn('remote', new THREE.Vector3(...s.o), new THREE.Vector3(...s.v), 0, s.g);
    p.weapon = s.w;
    if (s.gr) pr.setGrenade(p, s.fu || 1.8);
    else if (s.r) pr.setRocket(p);
    else if (s.fa) pr.setFart(p);
    else if (s.m) { if (!pr.energyMats[s.m]) pr.energyMats[s.m] = new THREE.MeshBasicMaterial({ color: (GFAM[s.w] && GFAM[s.w].color) || '#ffffff' }); pr.setEnergy(p, s.m, 0); }
    // PvP-Schaden (150 Herzen): Sniper nach Trefferzone, Serienfeuer 5 pro Schuss
    const SNIPERS = ['sniper', 'hsniper', 'ear'];
    const RAPID = ['ar', 'rar', 'minigun', 'hmini', 'pistols', 'bsniper'];
    const DMG = { stone: 15, revolver: 50, spistol: 50, blitz: 15, fart: 15, cannon: 25, nunref: 25, frost: 5, drone: 5, flame: 2, water: 1 };
    p.pvpSniper = SNIPERS.includes(s.w);
    p.damage = RAPID.includes(s.w) ? 5 : (DMG[s.w] || 15);
    if (GFAM[s.w] && GFAM[s.w].pvp) p.damage = GFAM[s.w].pvp;
    if (s.w === 'turretshot' || s.w === 'petshot') p.damage = 3;
    if (!s.gr && !s.r) {
      const d = this.player.pos.distanceTo(p.pos);
      if (s.w === 'stone' || s.w === 'fart') { if (s.fa) this.audio.fart(d); }
      else this.audio.shoot(Math.max(0.05, 0.3 - d / 300));
    }
  }

  // Schwert / Sense gegen den Bruder: Treffer wird ihm geschickt
  duelMelee(range, dmg) {
    if (!this.duel || !this.remote || !this.remote.alive || !this.remote.model.visible) return false;
    const P = this.player, R = this.remote;
    const d = Math.hypot(R.pos.x - P.pos.x, R.pos.z - P.pos.z) - 0.5;
    if (d > range || Math.abs(R.pos.y - P.pos.y) > 2) return false;
    P.yaw = Math.atan2(R.pos.x - P.pos.x, R.pos.z - P.pos.z);
    this.net.send({ t: 'hit', d: dmg });
    this.particles.puff(R.center(), new THREE.Vector3(0, 2, 0), 0.6, 0.5, '#ffc2d1');
    this.input.rumble(0.6, 0.6, 120);
    return true;
  }

  // Giga-Strahl gegen den Bruder
  duelBeam(origin, dir) {
    const D = this.duel, R = this.remote;
    if (!R || !R.alive || !R.model.visible || this.time < D.beamT) return;
    const c = R.center(), to = c.clone().sub(origin), along = to.dot(dir);
    if (along <= 0 || along > 250) return;
    if (to.lengthSq() - along * along > 0.8 * 0.8) return;
    if (this.world.collision.segmentFree(origin.x, origin.y, origin.z, c.x, c.y, c.z, 30) < 0.97) return;
    D.beamT = this.time + 0.1;
    this.net.send({ t: 'hit', d: 0.2 });
  }

  spawnEnemy(type, pos, opts = {}) {
    const e = new Enemy(this, type, pos, opts);
    this.enemies.push(e);
    return e;
  }

  onEnemyDefeated(e) {
    this.popped++;
    const L = this.level.L;
    const stars = Math.round((e.lastWeapon === 'spistol' ? SPISTOL_STARS : e.isBoss ? 500 : e.cfg.stars + Math.floor(L / 10)) * (this.gadgets.starMul2 || 1));
    this.levelStars += stars;
    this.save.stars += stars;
    this.save.totalStars += stars;
    this.persist();
    if (e.isBoss) {
      this.ui.toast(`${this.level.bossName.split(' (')[0]} ist geplatzt! +${stars} ⭐`, 3);
      this.particles.confetti(e.pos.clone().add(new THREE.Vector3(0, 3, 0)), 400, 16);
      this.audio.win();
      this.winT = 3.2;
      this.input.rumble(1, 1, 500);
      // restliche Wichtel geben auf
      for (const o of this.enemies) if (o !== e && o.alive) o.defeat();
    } else {
      this.ui.toast(`PLOPP! +${stars} ⭐`, 1.2);
    }
  }

  finishLevel(won) {
    if (this.ammoDirty) { this.persist(); this.ammoDirty = false; }
    const L = this.level.L;
    const lines = [['Gegner & Boss', this.levelStars]];
    let extra = 0;
    let newBest = false;
    if (won) {
      const clear = LEVEL_CLEAR_STARS;
      lines.push(['Level geschafft', clear]);
      extra += clear;
      if (!this.damageTaken) { lines.push(['Ohne einen Treffer', 5]); extra += 5; }
      this.save.unlocked = Math.max(this.save.unlocked, Math.min(LEVEL_COUNT, L + 1));
      if (this.save.best[L] === undefined || this.levelTime < this.save.best[L]) { this.save.best[L] = this.levelTime; newBest = true; }
      this.save.stars += extra;
      this.save.totalStars += extra;
      this.persist();
    }
    this.state = 'result';
    this.audio.stretch(0);
    this.audio.blowerSound(false);
    this.preview.setVisible(false);
    this.ui.showHud(false);
    this.input.releasePointerLock();
    this.lastResult = { won, L, time: this.levelTime, popped: this.popped, stars: this.levelStars + extra, lines, newBest, bossName: this.level.bossName };
    this.ui.result(this.lastResult);
  }

  // ---------------- Spiel-Update ----------------
  updatePlaying(dt, inp) {
    const P = this.player;
    // Steinrad: D-Pad unten / V halten, Stick bzw. Pfeile wählen, loslassen übernimmt. Zeitlupe.
    if (inp.wheel && P.alive && this.weapon === 'sling') {
      if (!this.wheelOpen) { this.wheelOpen = true; this.wheelSel = this.stone; this.wheelVec = { x: 0, y: 0 }; this.audio.click(); }
      this.wheelVec.x = this.wheelVec.x * 0.7 + inp.wheelX;
      this.wheelVec.y = this.wheelVec.y * 0.7 + inp.wheelY;
      const vx = this.wheelVec.x, vy = this.wheelVec.y;
      if (Math.hypot(vx, vy) > 0.5) {
        // oben = Kiesel, rechts = Eis, unten = Klebe, links = Magnet
        const a = Math.atan2(vx, -vy);
        const idx = ((Math.round(a / (Math.PI / 2)) % 4) + 4) % 4;
        const sel = STONE_ORDER[idx];
        if (sel !== this.wheelSel) { this.wheelSel = sel; this.audio.click(); }
      }
      dt *= 0.25;
      inp = { ...inp, lookX: 0, lookY: 0, mouseLookX: 0, mouseLookY: 0, fire: this.fireHeld, jump: false };
    } else if (this.wheelOpen) {
      this.wheelOpen = false;
      const s = this.wheelSel;
      if (s === 'kiesel' || this.save.stones[s] > 0) { this.stone = s; this.ui.toast(`${STONES[s].icon} ${STONES[s].name}`, 1); }
      else this.ui.toast(`Keine ${STONES[s].name}e – Shop oder Steinhaufen suchen`, 1.6);
    }
    this.levelTime += dt;
    // Touch: Steinsorte durchschalten (nur vorhandene)
    if (inp.stoneCycle && this.weapon === 'sling') {
      let i = STONE_ORDER.indexOf(this.stone);
      for (let k = 0; k < STONE_ORDER.length; k++) {
        i = (i + 1) % STONE_ORDER.length;
        const s = STONE_ORDER[i];
        if (s === 'kiesel' || this.save.stones[s] > 0) { this.stone = s; break; }
      }
      this.ui.toast(`${STONES[this.stone].icon} ${STONES[this.stone].name}`, 1);
      this.audio.click();
    }
    if (inp.pause) { this.pause(); return; }
    if (inp.toggleView) { this.save.fp = !this.save.fp; this.persist(); this.ui.toast(`👁️ ${this.save.fp ? '1. Person' : '3. Person'}`, 1.2); }
    if (inp.toggleMusic) { this.save.music = !this.save.music; this.audio.setMusic(this.save.music); this.persist(); this.ui.toast(`Musik ${this.save.music ? 'an' : 'aus'}`); }

    // Waffe
    // Revolver in der Hand: Taste 1 lädt nach statt Waffenwechsel
    if ((this.weapon === 'revolver' || this.weapon === 'rar') && inp.weapon1) { inp.weapon1 = false; inp.reload = true; }
    if (inp.weaponSwitch || inp.weapon1 || inp.weapon2 || inp.weapon3 || inp.weapon4 || inp.weapon5 || inp.weapon6 || inp.weapon7 || inp.weapon8 || inp.weapon9 || inp.weapon0 || inp.weaponHS || inp.weaponRPG || inp.weaponMini || inp.weaponHMini || inp.weaponBS || inp.weaponRev || inp.weaponNet || inp.weaponNun || inp.weaponStar || inp.weaponBuild || inp.weaponGRPG || inp.weaponPotion || inp.weaponRAR) {
      const owned = ['sling', 'build'];
      if (this.save.sniper) owned.push('sniper');
      if (this.save.ar) owned.push('ar');
      if (this.save.blitz) owned.push('blitz');
      if (this.save.pistols) owned.push('pistols');
      if (this.save.scythe) owned.push('scythe');
      if (this.save.ear) owned.push('ear');
      if (this.save.giga) owned.push('giga');
      if (this.save.fart) owned.push('fart');
      if (this.save.hsniper) owned.push('hsniper');
      if (this.save.rpg) owned.push('rpg');
      if (this.save.grpg) owned.push('grpg');
      if (this.save.minigun) owned.push('minigun');
      if (this.save.hmini) owned.push('hmini');
      if (this.save.bsniper) owned.push('bsniper');
      if (this.save.revolver) owned.push('revolver');
      if (this.save.netgun) owned.push('netgun');
      if (this.save.nunchaku) owned.push('nunchaku');
      if (this.save.spistol) owned.push('spistol');
      if (this.save.potions > 0) owned.push('potion');
      if (this.save.rar) owned.splice(owned.indexOf('revolver') >= 0 ? owned.indexOf('revolver') + 1 : owned.length, 0, 'rar');
      owned.push(...this.gadgets.ownedTools());
      // Waffen in der Truhe sind nicht dabei
      for (const id of this.save.chest || []) { const i = owned.indexOf(id); if (i >= 0) owned.splice(i, 1); }
      let w = this.weapon;
      if (inp.weapon1) w = 'sling';
      else if (inp.weapon2) w = 'sling';
      else if (inp.weapon3) w = 'sniper';
      else if (inp.weapon4) w = 'ar';
      else if (inp.weapon5) w = 'blitz';
      else if (inp.weapon6) w = 'pistols';
      else if (inp.weapon7) w = 'scythe';
      else if (inp.weapon8) w = 'ear';
      else if (inp.weapon9) w = 'giga';
      else if (inp.weapon0) w = 'fart';
      else if (inp.weaponHS) w = 'hsniper';
      else if (inp.weaponRPG) w = 'rpg';
      else if (inp.weaponMini) w = 'minigun';
      else if (inp.weaponHMini) w = 'hmini';
      else if (inp.weaponBS) w = 'bsniper';
      else if (inp.weaponRev) w = 'revolver';
      else if (inp.weaponNet) w = 'netgun';
      else if (inp.weaponNun) w = 'nunchaku';
      else if (inp.weaponStar) w = 'spistol';
      else if (inp.weaponBuild) w = 'build';
      else if (inp.weaponGRPG) w = 'grpg';
      else if (inp.weaponPotion) w = 'potion';
      else if (inp.weaponRAR) w = 'rar';
      else w = owned[(owned.indexOf(this.weapon) + 1) % owned.length];
      if (!owned.includes(w) && (this.save.chest || []).includes(w)) this.ui.toast('🧰 Diese Waffe liegt in der Truhe', 1.5);
      else if (!owned.includes(w) && GBYID[w]) this.ui.toast(`${GBYID[w].icon} ${GBYID[w].name} im Shop kaufen`, 1.5);
      else if (!owned.includes(w)) this.ui.toast({ ar: 'AR im Shop kaufen (1000 ⭐)', sniper: 'Sniper im Shop kaufen (1000 ⭐)', blitz: 'Blitzkanone im Shop kaufen (4000 ⭐)', pistols: 'Energie-Pistolen im Shop kaufen (7000 ⭐)', scythe: 'Boost-Sense im Shop kaufen (3000 ⭐)', ear: 'Energie-AR im Shop kaufen (100000 ⭐)', giga: 'Giga-Pistole im Shop kaufen (40000 ⭐)', fart: 'Furzkanone im Shop kaufen (500 ⭐)', hsniper: 'Hyper-Sniper im Shop kaufen (100000 ⭐)', rpg: 'Hyper-RPG im Shop kaufen (100000 ⭐)', minigun: 'Minigun im Shop kaufen (3000 ⭐)', hmini: 'Hyper-Minigun im Shop kaufen (100000 ⭐)', bsniper: 'Raketen-Sniper im Shop kaufen (20000 ⭐)', revolver: 'Revolver im Shop kaufen (2 ⭐)', netgun: 'Netzkanone im Shop kaufen (2500 ⭐)', grpg: 'Lenk-RPG im Shop kaufen (25000 ⭐)', nunchaku: 'Nunchaku im Shop kaufen (1500 ⭐)', spistol: 'Sterne-Pistole im Shop kaufen (1 ⭐)', potion: 'Unsichtbarkeitstrank im Shop kaufen (5 ⭐)', rar: 'Echte AR im Shop kaufen (5000 ⭐)' }[w], 1.5);
      else if (w !== this.weapon) {
        this.weapon = w; this.tension = 0;
        this.ui.toast({ sniper: '🎯 Sniper-Schleuder', ar: '⚡ AR – Schnellfeuer', sword: '🗡️ Schwert', sling: '🪃 Steinschleuder', blitz: '🌩️ Blitzkanone', pistols: '💠 Energie-Pistolen', scythe: '🌙 Boost-Sense', ear: '✴️ Energie-AR (Hypersniper)', giga: '🔱 Giga-Pistole', fart: '💨 Furzkanone', hsniper: '🔭 Hyper-Sniper', rpg: '🧨 Hyper-RPG', minigun: '🌀 Minigun', hmini: '💫 Hyper-Minigun', bsniper: '💥 Raketen-Sniper', revolver: '🔫 Revolver', netgun: '🕸️ Netzkanone', grpg: '🛰️ Lenk-RPG – die Rakete fliegt dorthin, wo du hinschaust', build: '🪵 Bauen – Klick = setzen, Rechtsklick = Teil wechseln, hochschauen = Etage höher', nunchaku: '🥢 Nunchaku – gedrückt halten wehrt Schüsse ab', spistol: '🌟 Sterne-Pistole – 10 000 ⭐ pro Kill', potion: '🧪 Unsichtbarkeitstrank – Linksklick = trinken (8 Min.)', rar: '🎖️ Echte AR – Dauerfeuer, R = nachladen' }[w] || this.gadgets.label(w), 1);
        this.audio.click();
      }
    }

    const alive = P.alive && this.winT <= 0;
    // Sense: Zielen-Taste = Boost, kein Zielmodus
    const aiming = alive && inp.aim && this.weapon !== 'scythe';
    const scope = aiming && (this.weapon === 'sniper' || this.weapon === 'sling' || this.weapon === 'ear' || this.weapon === 'fart' || this.weapon === 'giga' || this.weapon === 'hsniper' || this.weapon === 'bsniper' || this.weapon === 'pistols');

    // Schleuder: Antippen = Schuss (gerade Flugbahn)
    if (this.tension) { this.tension = 0; this.audio.stretch(0); }
    this.slingCd = (this.slingCd || 0) - dt;
    if (alive && !P.balloon && (this.weapon === 'sling' || this.weapon === 'fart') && inp.fire && this.slingCd <= 0) this.shootSling(scope, this.weapon === 'fart');
    // Giga-Pistole: Dauerstrahl, trifft sofort
    if (this.gigaBeam) this.gigaBeam.visible = false;
    if (alive && !P.balloon && this.weapon === 'giga' && inp.fire) this.fireGiga(dt);
    // Hinlegen (M / B / 🛌) – gut zum Snipern
    if (inp.prone && alive && !P.balloon) {
      if (P.prone) P.prone = false;
      else if (P.grounded && !P.swimming) { P.prone = true; P.dashT = 0; this.ui.toast('Hingelegt 🛌', 1); }
    }
    this.cam.prone = P.prone;
    // Schild (C / LB / 🛡️ gedrückt halten): wehrt Schaumbälle von vorne ab
    P.shield = alive && !!inp.shield && !P.balloon && !P.ride && !P.prone && !P.swimming;
    // Handgranate (G / RB / 💣)
    this.grenadeCd = (this.grenadeCd || 0) - dt;
    if (alive && !P.balloon && inp.grenade && this.grenadeCd <= 0) this.throwGrenade();
    // Hyper-Sniper und Hyper-RPG
    this.hyperCd = (this.hyperCd || 0) - dt;
    // Lenk-RPG: eine Rakete zur Zeit, sie folgt dem Fadenkreuz
    this.grpgCd = (this.grpgCd || 0) - dt;
    if (alive && !P.balloon && this.weapon === 'grpg' && inp.fire && !this.fireHeld && this.grpgCd <= 0 && !(this.grpgRocket && !this.grpgRocket.dead)) this.shootGuided();
    this.steerGuided(dt);
    if (alive && !P.balloon && (this.weapon === 'hsniper' || this.weapon === 'rpg' || this.weapon === 'bsniper') && inp.fire && this.hyperCd <= 0) this.shootHyper(this.weapon); // gedrückt halten = Serienfeuer
    this.sniperCd -= dt;
    if (alive && !P.balloon && this.weapon === 'sniper' && inp.fire && !this.fireHeld && this.sniperCd <= 0 && this.useAmmo()) this.shootSniper(scope);
    this.arCd = (this.arCd || 0) - dt;
    if (alive && !P.balloon && this.weapon === 'ar' && inp.fire && this.arCd <= 0) { this.arCd = AR_INTERVAL; if (this.useAmmo()) this.shootAR(); }
    this.cannonCd = (this.cannonCd || 0) - dt;
    if (alive && P.balloon) {
      P.balloon.aimCannon(this.cam.forward);
      if (inp.fire && this.cannonCd <= 0) this.shootCannon();
    }
    // Energiewaffen: gedrückt halten = Dauerfeuer
    this.energyCd = (this.energyCd || 0) - dt;
    if (alive && !P.balloon && (this.weapon === 'blitz' || this.weapon === 'pistols') && inp.fire) {
      const iv = this.weapon === 'blitz' ? BLITZ_CD : PISTOL_CD;
      let n = 0;
      while (this.energyCd <= 0 && n < 12) { this.shootEnergy(this.weapon); this.energyCd += iv; n++; }
      if (this.energyCd < 0) this.energyCd = 0;
    }
    // Energie-AR: Dauerfeuer, 1 Schuss pro Gegner
    this.earCd = (this.earCd || 0) - dt;
    if (alive && !P.balloon && this.weapon === 'ear' && inp.fire) {
      let n = 0;
      while (this.earCd <= 0 && n < 3) { this.shootEnergy('ear'); this.earCd += EAR_CD; n++; }
      if (this.earCd < 0) this.earCd = 0;
    }
    // Minigun: gedrückt halten = 30 Schuss/s
    this.miniCd = (this.miniCd || 0) - dt;
    if (alive && !P.balloon && (this.weapon === 'minigun' || this.weapon === 'hmini') && inp.fire) {
      P.miniSpin = 40;
      let n = 0;
      while (this.miniCd <= 0 && n < 4) { this.shootMini(); this.miniCd += MINI_CD; n++; }
      if (this.miniCd < 0) this.miniCd = 0;
    }
    // Revolver: Einzelschuss, 6er-Trommel, Nachladen mit 1 / R / D-Pad ← / 🔄
    this.revCd = (this.revCd || 0) - dt;
    if (this.revReloadT > 0) {
      this.revReloadT -= dt;
      if (P.revolver) P.revolver.userData.drum.rotation.y += dt * 20;
      if (this.revReloadT <= 0) {
        const take = Math.min(REV_MAG - this.revMag, this.save.revAmmo);
        this.revMag += take; this.save.revAmmo -= take; this.ammoDirty = true;
        this.audio.click();
      }
    }
    if (alive && !P.balloon && this.weapon === 'revolver' && inp.reload) this.reloadRevolver();
    if (alive && !P.balloon && this.weapon === 'revolver' && inp.fire && !this.fireHeld && this.revCd <= 0 && !(this.revReloadT > 0)) {
      if (this.revMag > 0) this.shootRevolver(); else this.reloadRevolver();
    }
    // Echte AR: Dauerfeuer mit Revolver-Munition, 30er-Magazin
    this.rarCd = (this.rarCd || 0) - dt;
    if (this.rarReloadT > 0) {
      this.rarReloadT -= dt;
      P.rarReload = 1 - Math.max(0, this.rarReloadT) / RAR_RELOAD;
      P.fireT = Math.max(P.fireT, 0.3); // Arm oben, damit man den Magazinwechsel sieht
      if (this.rarReloadT <= 0) {
        P.rarReload = 0;
        const take = Math.min(RAR_MAG - (this.rarMag || 0), this.save.revAmmo);
        this.rarMag = (this.rarMag || 0) + take; this.save.revAmmo -= take; this.ammoDirty = true;
        this.audio.click();
      }
    } else P.rarReload = 0;
    if (alive && !P.balloon && this.weapon === 'rar' && inp.reload) this.reloadRAR();
    if (alive && !P.balloon && this.weapon === 'rar' && inp.fire && !(this.rarReloadT > 0)) {
      if ((this.rarMag || 0) <= 0) this.reloadRAR();
      else { let n = 0; while (this.rarCd <= 0 && this.rarMag > 0 && n < 3) { this.shootRAR(); this.rarCd += RAR_CD; n++; } }
    }
    if (this.rarCd < 0 && !(inp.fire && this.weapon === 'rar')) this.rarCd = 0;
    // Netzkanone
    this.netCd = (this.netCd || 0) - dt;
    if (alive && !P.balloon && this.weapon === 'netgun' && inp.fire && this.netCd <= 0) this.shootNet();
    // Nunchaku: Feuer gedrückt = wirbeln, schlägt zu und wehrt Schüsse ab
    this.nunCd = (this.nunCd || 0) - dt;
    P.nunSpin = alive && !P.balloon && !P.ride && this.weapon === 'nunchaku' && !!inp.fire;
    if (P.nunSpin && this.nunCd <= 0) { this.nunCd = NUN_CD; this.swingSword(NUN_REACH); this.swordCd = 0; }
    // Sterne-Pistole
    this.spCd = (this.spCd || 0) - dt;
    if (alive && !P.balloon && this.weapon === 'spistol' && inp.fire && !this.fireHeld && this.spCd <= 0) this.shootStarPistol();
    // Unsichtbarkeitstrank
    if (alive && this.weapon === 'potion' && inp.fire && !this.fireHeld && this.save.potions > 0) this.drinkPotion();
    // Tod beendet die Unsichtbarkeit
    if (this.invisT > 0 && !P.alive) { this.invisT = 0; this.setGhost(false); }
    if (this.invisT > 0) {
      this.invisT -= dt;
      if (this.invisT <= 0) { this.invisT = 0; this.setGhost(false); this.ui.toast('👁️ Du bist wieder sichtbar', 2); }
    }
    this.swordCd = (this.swordCd || 0) - dt;
    if (alive && this.weapon === 'sword' && inp.fire && !this.fireHeld && this.swordCd <= 0 && !P.balloon) this.swingSword();
    if (alive && this.weapon === 'scythe' && inp.fire && !this.fireHeld && this.swordCd <= 0 && !P.balloon) this.swingSword(SCYTHE_RANGE);
    // Sense-Boost: Sprung-Dash in Blickrichtung (auch in der Luft)
    this.dashCd = (this.dashCd || 0) - dt;
    if (alive && this.weapon === 'scythe' && inp.aim && !this.aimHeld && this.dashCd <= 0 && !P.balloon && !P.swimming) this.scytheDash();
    if (P.dashT > 0) this.dashHits();
    if (inp.backpack && alive) this.openBackpack();
    this.gadgets.update(dt, inp, alive);
    this.builder.update(alive && !P.balloon && !P.ride && this.weapon === 'build', inp, inp.fire && !this.fireHeld, inp.aim && !this.aimHeld);
    this.aimHeld = inp.aim;
    this.fireHeld = inp.fire;

    // Laubbläser platzieren (O / D-Pad → / 🌬️) und draufsteigen (F / Y)
    let prompt = null;
    if (alive && inp.placeBlower && !P.balloon && !P.ride) {
      if (!this.blower) this.blower = new Blower(this);
      const fx = -Math.sin(this.cam.yaw), fz = -Math.cos(this.cam.yaw);
      this.blower.place(P.pos.x + fx * 2.6, P.pos.y, P.pos.z + fz * 2.6, this.cam.yaw + Math.PI);
      this.audio.pickup();
      this.ui.toast('🌬️ Laubbläser hingestellt – F / Y zum Draufsteigen', 2);
    }
    if (alive && P.ride && inp.interact) {
      P.ride.occupied = false;
      P.pos.copy(P.ride.pos).add(new THREE.Vector3(Math.cos(this.cam.yaw) * 1.6, 1, -Math.sin(this.cam.yaw) * 1.6));
      P.vel.copy(P.ride.vel); P.vel.y = Math.max(0, P.vel.y);
      P.grounded = false;
      P.ride = null;
      this.audio.blowerSound(false);
      this.ui.toast('Abgestiegen', 1);
      inp.interact = false;
    } else if (alive && !P.ride && !P.balloon && this.blower && Math.hypot(this.blower.pos.x - P.pos.x, this.blower.pos.z - P.pos.z) < 2.6 && Math.abs(this.blower.pos.y - P.pos.y) < 2.5) {
      prompt = `${this.input.lastDevice === 'gamepad' ? 'Y' : this.input.lastDevice === 'touch' ? '🎈' : 'F'}: Auf den Laubbläser steigen`;
      if (inp.interact) {
        P.ride = this.blower; this.blower.occupied = true; P.prone = false;
        this.audio.pickup();
        this.ui.toast('🌬️ Laubbläser-Ritt! Leertaste/A = hoch, C/B = runter, Strg/L3 = schneller, F/Y = absteigen', 3.5);
        inp.interact = false;
      }
    }
    // Truhe öffnen
    const chest = alive && !prompt && !P.ride && !P.balloon && !this.duel ? this.builder.nearChest(P.pos) : null;
    if (chest) {
      prompt = `${this.input.lastDevice === 'gamepad' ? 'Y' : this.input.lastDevice === 'touch' ? '🎈' : 'F'}: 🧰 Truhe öffnen`;
      if (inp.interact) { inp.interact = false; this.openChest(); }
    }
    if (P.ride) prompt = null;
    // Ballon ein-/aussteigen
    if (alive && P.balloon) {
      prompt = null;
      if (inp.interact) {
        const b = P.balloon;
        b.occupied = false;
        P.balloon = null;
        const side = new THREE.Vector3(Math.cos(b.yaw), 0, -Math.sin(b.yaw)).multiplyScalar(2.2);
        P.pos.copy(b.pos).add(side);
        P.pos.y += 1.2;
        P.vel.copy(b.vel);
        P.grounded = false;
        this.audio.blowerSound(false);
        this.ui.toast('Ausgestiegen', 1);
      }
    } else if (alive && !P.ride) {
      const near = this.balloons.find((b) => !b.occupied && Math.hypot(b.pos.x - P.pos.x, b.pos.z - P.pos.z) < 4.2 && Math.abs(b.pos.y - P.pos.y) < 3);
      if (near) {
        prompt = `${this.input.lastDevice === 'gamepad' ? 'Y' : this.input.lastDevice === 'touch' ? '🎈' : 'F'}: In den Heissluftballon steigen`;
        if (inp.interact) {
          near.occupied = true;
          P.balloon = near;
          this.audio.pickup();
          this.ui.toast('🎈 Laubbläser an! A = steigen, B = sinken, RT = Bordgeschütz', 3);
        }
      }
    }

    // Kamera-Modus
    const mode = P.balloon ? (scope ? 'scope' : 'balloon') : scope ? 'scope' : aiming || this.tension > 0 ? 'aim' : 'normal';
    const balloonInput = P.balloon ? inp : null;
    for (const b of this.balloons) b.update(dt, b === P.balloon ? balloonInput : null, this.cam.yaw);
    if (P.balloon) P.balloon.seat(P.pos);
    if (this.blower) this.blower.update(dt, P.ride ? inp : null, this.cam.yaw);
    if (P.ride) P.ride.seat(P.pos);
    P.weapon = this.weapon;
    this.input.touch.setContext({ weapon: P.balloon ? 'cannon' : this.weapon, balloon: !!P.balloon });
    P.update(dt, alive ? inp : { ...inp, moveX: 0, moveY: 0, jump: false }, this.cam.yaw, (aiming && !scope) || P.shield, this.tension);
    this.cam.firstPerson = !!this.save.fp;
    P.model.visible = !(mode === 'scope' || (this.save.fp && mode !== 'balloon'));
    this.cam.update(dt, P.pos, inp, mode, 1);

    // Zielvorschau
    const showPreview = alive && !scope && !['sword', 'scythe', 'ear', 'giga', 'fart', 'hsniper', 'rpg', 'minigun', 'hmini', 'bsniper', 'revolver', 'netgun', 'nunchaku', 'spistol', 'build', 'grpg', 'potion', 'rar'].includes(this.weapon) && !GBYID[this.weapon] && (aiming || this.tension > 0);
    this.preview.setVisible(showPreview);
    if (showPreview) {
      const { origin, vel, curve, grav } = this.launchParams(this.weapon === 'sling' ? this.tension : 1);
      this.preview.update(origin, vel, curve, this.world, (p) => this.enemies.find((e) => e.testHit(p, 0.05)), this.time, grav);
    }

    // Geschosse + Treffer
    this.projectiles.update(dt, (p) => {
      if (p.owner === 'player') {
        // Im Duell: eigene Geschosse verschwinden am Bruder (Schaden rechnet sein Gerät)
        if (this.duel && this.remote && this.remote.alive && p.pos.distanceToSquared(this.remote.center(this._rc || (this._rc = new THREE.Vector3()))) < 0.8) {
          this.particles.puff(p.pos, new THREE.Vector3(0, 1.5, 0), 0.5, 0.4, '#ffc2d1');
          if (p.rocket) this.particles.puff(p.pos, new THREE.Vector3(0, 3, 0), 2.5, 0.8, '#ffb347');
          return true;
        }
        for (const e of this.enemies) {
          const h = e.testHit(p.pos);
          if (h) {
            const c = h.chamber;
            e.lastWeapon = p.weapon;
            if (p.gadget && this.gadgets.projHit(p, e, c)) return true;
            const far = p.pos.distanceTo(p.start);
            let dmg;
            if (p.weapon === 'sniper') {
              // Kopf = 1 Schuss, Bauch = 2 Schüsse, Bein = 5 Schüsse (bei Bossen pro Luftkammer)
              dmg = c.maxHp * SNIPER_ZONE[h.zone] + 1e-4;
              if (h.zone === 'head') this.ui.toast('KOPFTREFFER! 🎯', 1.2);
              else if (far > 55) this.ui.toast(`Weitschuss! ${Math.round(far)} m`, 1);
            } else if (p.weapon === 'rpg' || p.weapon === 'grpg' || p.weapon === 'grenade' || p.weapon === 'bsniper' || p.weapon === 'bow') {
              this.explodeRocket(p);
              return true;
            } else if (p.weapon === 'hsniper') {
              let shots = 1;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * HSNIPER_BOSS_SHOTS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
              if (far > 55) this.ui.toast(`Hyper-Treffer! ${Math.round(far)} m`, 1);
            } else if (p.weapon === 'hmini') {
              let shots = 1;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * EAR_BOSS_SHOTS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
            } else if (p.weapon === 'netgun') {
              this.explodeRocket(p);
              return true;
            } else if (p.weapon === 'revolver' || p.weapon === 'spistol' || p.weapon === 'nunref') {
              let shots = 1;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * REV_BOSS_SHOTS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
            } else if (p.weapon === 'rar') {
              let shots = RAR_HITS;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * RAR_BOSS_HITS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
            } else if (p.weapon === 'minigun') {
              let shots = MINI_HITS;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * MINI_BOSS_HITS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
            } else if (p.weapon === 'ear') {
              let shots = 1;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * EAR_BOSS_SHOTS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
            } else if (p.weapon === 'blitz' || p.weapon === 'pistols') {
              let shots = ENERGY_HITS.normal;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * ENERGY_HITS.boss) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
              e.blindT = e.isBoss ? BLIND_BOSS_T : BLIND_T;
            } else if (p.weapon === 'cannon') {
              let shots = 1;
              if (e.isBoss) {
                const n = e.chambers.length, i = e.chambers.indexOf(c);
                const B = (k) => Math.round((k * CANNON_BOSS_SHOTS) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
            } else if (p.weapon === 'ar') {
              // 8 Treffer = 1 Sekunde Dauerfeuer
              dmg = c.maxHp / AR_HITS_TO_POP + 1e-4;
            } else {
              // Normale Wichtel: 5 Schüsse (Level-1-Stein) bzw. 3 (Level-2-Stein).
              // Bosse: ca. 50 bzw. 20 Schüsse, verteilt auf ihre Luftkammern.
              const lvl = this.save.stonePower > 0 ? 1 : 0;
              let shots = SLING_SHOTS.normal[lvl];
              if (e.isBoss) {
                // Boss-Schüsse exakt auf die Luftkammern verteilen
                const n = e.chambers.length, i = e.chambers.indexOf(c), T = SLING_SHOTS.boss[lvl];
                const B = (k) => Math.round((k * T) / n);
                shots = Math.max(1, B(i + 1) - B(i));
              }
              dmg = c.maxHp / shots + 1e-4;
              if (p.curve !== 0 && Math.abs(p.curve) > 0.2) this.ui.toast('Kurvenschuss!', 1);
              else if (far > 55) this.ui.toast(`Weitschuss! ${Math.round(far)} m`, 1);
            }
            e.applyHit(c, dmg, p.vel);
            if (p.fart) for (let k = 0; k < 10; k++) this.particles.puff(p.pos, new THREE.Vector3((Math.random() - 0.5) * 3, 0.5 + Math.random(), (Math.random() - 0.5) * 3), 0.5, 1.0, '#a7d86a');
            if (e.alive && p.stone === 'eis') { e.frozenT = e.isBoss ? FREEZE_BOSS_T : FREEZE_T; this.ui.toast('Eingefroren! 🧊', 1); this.particles.puff(p.pos, new THREE.Vector3(0, 1, 0), 0.6, 0.6, '#d8f6ff'); }
            if (e.alive && p.stone === 'klebe') { e.slowT = STICKY_T; this.ui.toast('Klebt! 🍯', 1); }
            return true;
          }
        }
        return false;
      }
      if (p.owner === 'remote') { /* Geschoss des Bruders: unten gegen dich geprüft */ }
      // Gegnerischer Schaumball trifft Spieler?
      const pc = P.center(this._pc || (this._pc = new THREE.Vector3()));
      if (P.balloon) pc.y = P.balloon.pos.y + 1.4;
      if (P.alive && P.nunSpin && p.owner === 'enemy' && p.pos.distanceToSquared(pc) < NUN_REACH * NUN_REACH) { this.nunReflect(p, pc); return false; }
      if (P.alive && P.shield && p.pos.distanceToSquared(pc) < 1.4) {
        // Schild: alles, was von vorne kommt (±80° um die Blickrichtung), prallt ab
        const fx = -Math.sin(this.cam.yaw), fz = -Math.cos(this.cam.yaw);
        const dx = p.pos.x - pc.x, dz = p.pos.z - pc.z, dl = Math.hypot(dx, dz) || 1;
        if ((dx * fx + dz * fz) / dl > 0.17) { this.shieldBlock(p.pos); return true; }
      }
      if (P.alive && p.pos.distanceToSquared(pc) < 0.7) {
        if (p.pvpSniper) {
          // Kopf = 1 Schuss, Bauch = 2, Bein = 3
          const rel = p.pos.y - P.pos.y;
          const zone = rel > 1.5 ? 'head' : rel > 0.8 ? 'belly' : 'leg';
          this.hurtPlayer(zone === 'head' ? 1e6 : zone === 'belly' ? 75 : 50, p.pos);
          this.ui.toast(zone === 'head' ? '💀 KOPFSCHUSS!' : zone === 'belly' ? 'Bauchschuss (−75)' : 'Beinschuss (−50)', 1.5);
        } else this.hurtPlayer(p.damage, p.pos);
        if (p.weapon === 'water' && p.owner === 'remote') { P.vel.x += p.vel.x * 0.15; P.vel.z += p.vel.z * 0.15; P.vel.y = Math.max(P.vel.y, 5); }
        if (p.owner === 'remote' && GFAM[p.weapon] && GFAM[p.weapon].effect === 'freeze') P.netT = Math.max(P.netT || 0, 1);
        if (p.owner === 'remote' && GFAM[p.weapon] && GFAM[p.weapon].effect === 'push') { P.vel.x += p.vel.x * 0.2; P.vel.z += p.vel.z * 0.2; P.vel.y = Math.max(P.vel.y, 6); }
        if (p.weapon === 'frost' && p.owner === 'remote') { P.netT = Math.max(P.netT || 0, 2); this.ui.toast('❄️ Eingefroren!', 1.5); }
        return true;
      }
      return false;
    });

    // Gegner
    for (const e of this.enemies) e.update(dt);
    this.enemies = this.enemies.filter((e) => !e.removed);

    // Herzen einsammeln
    for (const h of this.pickups) {
      if (h.taken) continue;
      h.mesh.rotation.y += dt * 2;
      h.mesh.position.y = h.pos.y + Math.sin(this.time * 3 + h.pos.x) * 0.15;
      if (h.stone) {
        if (P.alive && h.pos.distanceTo(P.pos) < 1.8) {
          h.taken = true;
          this.scene.remove(h.mesh);
          this.save.stones[h.stone] += h.amount;
          this.persist();
          this.audio.pickup();
          this.ui.toast(`+${h.amount} ${STONES[h.stone].icon} ${STONES[h.stone].name}e`, 1.5);
        }
        continue;
      }
      if (P.alive && h.pos.distanceTo(P.pos) < 1.8 && P.hearts < P.maxHearts) {
        h.taken = true;
        this.scene.remove(h.mesh);
        P.heal(15);
        this.audio.pickup();
        this.ui.toast('+1 ❤️', 1);
      }
    }

    // Sieg / Niederlage
    if (this.winT > 0) { this.winT -= dt; if (this.winT <= 0) { this.finishLevel(true); return; } }
    if (this.loseT > 0) { this.loseT -= dt; if (this.loseT <= 0) { if (this.duel) this.duelRespawn(); else { this.finishLevel(false); return; } } }
    if (this.duel) this.duelTick(dt);

    const bossAlive = this.boss && this.boss.alive;
    this.ui.updateHud(dt, {
      buildPiece: this.weapon === 'build' ? `${this.builder.piece.icon} ${this.builder.piece.name}` : null,
      hearts: P.hearts, maxHearts: P.maxHearts, levelName: this.duel ? `🔌 LAN-Duell · Du ${this.duel.me} : ${this.duel.him} Bruder` : `Level ${this.level.L}: ${this.level.name}`,
      stars: this.save.stars, enemiesLeft: this.enemies.filter((e) => e.alive && !e.isBoss).length, time: this.levelTime,
      boss: bossAlive ? { name: this.level.bossName, hearts: this.boss.hearts, max: this.boss.maxHearts } : null,
      tension: this.weapon === 'sling' ? Math.max(0, 1 - (this.slingCd || 0) / SLING_CD) : this.weapon === 'sniper' ? Math.max(0, 1 - this.sniperCd / SNIPER_CD) : 0, curve: this.curve,
      ammo: P.balloon || ['sling', 'sword', 'blitz', 'pistols', 'scythe', 'ear', 'giga', 'fart', 'hsniper', 'rpg', 'minigun', 'hmini', 'bsniper', 'revolver', 'netgun', 'nunchaku', 'spistol', 'build', 'grpg', 'potion', 'rar'].includes(this.weapon) || GBYID[this.weapon] ? null : this.save.ammo, stone: this.stone, stoneCount: this.stone === 'kiesel' ? null : this.save.stones[this.stone], stones: this.save.stones, wheel: this.wheelOpen ? this.wheelSel : null, weapon: P.balloon ? 'cannon' : this.weapon, dmg: this.save.stonePower > 0 ? 2 : 1,
      rar: this.weapon === 'rar' ? { mag: this.rarMag || 0, ammo: this.save.revAmmo, re: this.rarReloadT > 0, k: P.rarReload || 0 } : null, rev: this.weapon === 'revolver' ? { mag: this.revMag || 0, ammo: this.save.revAmmo, re: this.revReloadT > 0 } : null, bossMark: this.bossMarker(), gtext: this.gadgets.hudText(), invis: this.invisT > 0 ? Math.ceil(this.invisT) : 0, potions: this.save.potions || 0, scope, battery: P.balloon ? P.balloon.battery : null, prompt, device: this.input.lastDevice,
    });
  }

  // Wo ist der Boss? Bildschirmposition (am Rand festgeklemmt, wenn ausserhalb) + Distanz
  // Rucksack: alle Items auswählen (Taste T / Pause-Menü)
  openBackpack() {
    this.state = 'paused';
    this.audio.stretch(0);
    this.audio.blowerSound(false);
    this.input.releasePointerLock();
    this.ui.backpack();
    this.menuBack = () => this.resume();
  }

  // Truhe: Waffen hineinlegen / herausnehmen (bleibt gespeichert, in jeder Truhe gleich)
  openChest() {
    this.state = 'paused';
    this.audio.stretch(0);
    this.audio.blowerSound(false);
    this.input.releasePointerLock();
    this.audio.click();
    this.ui.chest();
    this.menuBack = () => this.resume();
  }

  chestOwned() {
    const s = this.save, list = [];
    for (const id of ['sniper', 'ar', 'blitz', 'pistols', 'scythe', 'ear', 'giga', 'fart', 'hsniper', 'rpg', 'grpg', 'minigun', 'hmini', 'bsniper', 'revolver', 'rar', 'netgun', 'nunchaku', 'spistol']) if (s[id]) list.push(id);
    if (s.potions > 0) list.push('potion');
    list.push(...this.gadgets.ownedTools());
    return list;
  }

  chestToggle(id) {
    const c = this.save.chest || (this.save.chest = []);
    const i = c.indexOf(id);
    if (i >= 0) c.splice(i, 1);
    else { c.push(id); if (this.weapon === id) this.weapon = 'sling'; }
    this.persist();
    this.audio.click();
  }

  drinkPotion() {
    this.save.potions--; storeSave(this.save);
    this.invisT = INVIS_T;
    this.setGhost(true);
    this.audio.click();
    this.particles.confetti(this.player.center(), 40, 4, ['#b98cff', '#e3d4ff', '#ffffff']);
    this.ui.toast('🧪 Unsichtbar für 8 Minuten!', 2.5);
    if (this.save.potions <= 0) this.weapon = 'sling';
  }

  setGhost(on) {
    // Eigene Figur halb durchsichtig, damit man sich selbst noch sieht
    this.player.model.traverse((o) => {
      if (!o.material || o.userData.noGhost) return;
      const m = o.material;
      if (m.userData.ghost0 === undefined) m.userData.ghost0 = [m.transparent, m.opacity];
      if (on) { m.transparent = true; m.opacity = Math.min(m.userData.ghost0[1], 0.22); }
      else { m.transparent = m.userData.ghost0[0]; m.opacity = m.userData.ghost0[1]; }
      m.needsUpdate = true;
    });
  }

  bossMarker() {
    let v, label;
    if (this.duel) {
      const R = this.remote;
      if (!R || !R.alive || !R.model.visible || (this.duel.target && this.duel.target.iv && !(this.gadgets.radarT > 0))) return null;
      v = R.pos.clone(); v.y += 2.4; label = '🔴 Bruder';
    } else {
      const e = this.boss;
      if (!e || !e.alive) return null;
      v = e.pos.clone(); v.y += 3.2 * e.scale; label = '👑 Boss';
    }
    const dist = Math.round(v.distanceTo(this.player.pos));
    v.project(this.camera);
    let x = v.x, y = v.y;
    const behind = v.z > 1;
    if (behind) { x = -x; y = -y; }
    const inside = !behind && Math.abs(x) < 0.92 && Math.abs(y) < 0.88;
    let ang = 0;
    if (!inside) {
      const m = Math.max(Math.abs(x) / 0.92, Math.abs(y) / 0.85, 1e-6);
      if (behind && m < 1) { x /= m; y /= m; }
      else { x /= m; y /= m; }
      ang = Math.atan2(-y, x);
    }
    return { x: (x + 1) / 2, y: (1 - y) / 2, dist, inside, ang, label };
  }

  // Kein Auto-Aim: Schüsse fliegen exakt dorthin, wo das Fadenkreuz zeigt
  assistDir(origin, dir) { return dir.clone().normalize(); }

  launchParams(t) {
    const P = this.player;
    const fwd = this.cam.forward.clone();
    if (this.weapon === 'ar') {
      const origin = P.balloon ? P.balloon.pos.clone().add(new THREE.Vector3(0, 2, 0)) : this.cam.cam.position.clone().addScaledVector(fwd, 1.0);
      return { origin, vel: this.assistDir(origin, fwd).multiplyScalar(AR_SPEED), curve: 0, grav: AR_GRAV };
    }
    if (this.weapon === 'sniper') {
      const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.0);
      return { origin, vel: this.assistDir(origin, fwd).multiplyScalar(SNIPER_SPEED), curve: 0, grav: SNIPER_GRAV };
    }
    // Schleuder: schnurgerade vom Fadenkreuz aus
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.0);
    return { origin, vel: fwd.multiplyScalar(SLING_SPEED), curve: 0, grav: 0 };
  }

  shootSling(scope, fart = false) {
    const t = 1;
    const { origin, vel, grav } = this.launchParams(t);
    vel.copy(this.assistDir(origin, vel.clone().normalize()).multiplyScalar(SLING_SPEED));
    if (fart) {
      // Furzkanone: wie die Schleuder (gleicher Schaden), aber eine langsamere grüne Furzwolke
      vel.normalize().multiplyScalar(FART_SPEED);
      const p = this.projectiles.spawn('player', origin, vel, 0, 0);
      p.damage = stoneDamage(this.save);
      p.weapon = 'fart';
      this.projectiles.setFart(p);
      this.slingCd = SLING_CD;
      this.audio.fart(0);
      this.particles.puff(origin, vel.clone().multiplyScalar(0.02), 0.5, 0.6, '#b5e07a');
      this.input.rumble(0.3, 0.3, 120);
      return;
    }
    const p = this.projectiles.spawn('player', origin, vel, 0, grav);
    p.damage = stoneDamage(this.save);
    this.slingCd = SLING_CD;
    if (this.stone !== 'kiesel') {
      if (this.save.stones[this.stone] > 0) {
        this.save.stones[this.stone]--;
        this.ammoDirty = true;
        this.projectiles.setStone(p, this.stone);
      }
      if (this.save.stones[this.stone] <= 0) { this.ui.toast(`${STONES[this.stone].name}e leer – zurück zum Kiesel`, 1.4); this.stone = 'kiesel'; }
    }
    this.audio.shoot(t);
    this.input.rumble(0.2, 0.5, 90);
    this.cam.shake = 0.15;
  }

  // Schwert: trifft alles in Reichweite vor dem Helden. Normale Gegner: 1 Hieb. Bosse: 1 Luftkammer pro Hieb.
  swingSword(range = SWORD_RANGE) {
    const P = this.player;
    this.swordCd = SWORD_CD;
    P.swingT = SWING_T;
    this.audio.shoot(0.35);
    if (this.duelMelee(range, 1)) return;
    // Ziel suchen: nächster Gegner in Reichweite, grosszügiger Winkel
    let best = null, bd = Infinity;
    for (const e of this.enemies) {
      if (!e.alive || e.state === 'flee') continue;
      const dx = e.pos.x - P.pos.x, dz = e.pos.z - P.pos.z;
      const d = Math.hypot(dx, dz) - 0.55 * e.scale;
      const dy = (P.pos.y + 1) - (e.pos.y + 1.1 * e.scale);
      if (d > range || Math.abs(dy) > 1.6 * e.scale + 0.8) continue;
      if (d < bd) { bd = d; best = e; }
    }
    if (!best) return;
    P.yaw = Math.atan2(best.pos.x - P.pos.x, best.pos.z - P.pos.z);
    this.meleeHit(best);
    this.input.rumble(0.6, 0.6, 120);
    this.cam.shake = 0.25;
  }

  // Ein Nahkampftreffer (Schwert/Sense). Normale Gegner: 5 Hiebe. Endbosse: 10 Hiebe, auf die Luftkammern verteilt.
  meleeHit(e) {
    const P = this.player;
    e.lastWeapon = this.weapon;
    const dir = new THREE.Vector3(e.pos.x - P.pos.x, 0, e.pos.z - P.pos.z).normalize().multiplyScalar(8);
    const c = e.chambers.find((c) => c.alive);
    if (!c) return;
    let hits = e.type === 'kleinwichtel' ? SWORD_HITS.small : SWORD_HITS.normal;
    if (e.isBoss) {
      // 10 Hiebe exakt auf n Kammern verteilen (z. B. 3 Kammern: 3 + 4 + 3)
      const n = e.chambers.length, i = e.chambers.indexOf(c);
      const B = (k) => Math.round((k * SWORD_HITS.boss) / n);
      hits = Math.max(1, B(i + 1) - B(i));
    }
    e.applyHit(c, c.maxHp / hits + 1e-4, dir);
  }

  // Sense-Boost: schleudert den Helden in Blickrichtung (Blick nach oben = höher)
  scytheDash() {
    const P = this.player;
    const f = this.cam.forward;
    const h = Math.hypot(f.x, f.z) || 1;
    const vy = Math.max(7, Math.min(24, 7 + f.y * 30));
    P.dash(f.x / h * SCYTHE_DASH_V, vy, f.z / h * SCYTHE_DASH_V, SCYTHE_DASH_T);
    this.dashCd = SCYTHE_DASH_CD;
    this.dashHit = new Set();
    P.swingT = SWING_T;
    this.audio.zap('blitz');
    this.particles.puff(P.pos.clone().add(new THREE.Vector3(0, 1, 0)), new THREE.Vector3(-f.x, 0.3, -f.z), 0.5, 0.4, '#b7a3ff');
    this.input.rumble(0.4, 0.7, 120);
    this.cam.shake = Math.max(this.cam.shake, 0.15);
  }

  // Während des Boosts: jeden Gegner im Vorbeiflug einmal mit der Sense treffen
  dashHits() {
    const P = this.player;
    if (this.duel && !this.dashHit.has('remote') && this.duelMelee(SCYTHE_RANGE + 0.5, 2)) this.dashHit.add('remote');
    for (const e of this.enemies) {
      if (!e.alive || this.dashHit.has(e)) continue;
      const d = Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) - 0.55 * e.scale;
      const dy = (P.pos.y + 1) - (e.pos.y + 1.1 * e.scale);
      if (d > SCYTHE_RANGE || Math.abs(dy) > 1.6 * e.scale + 1.2) continue;
      this.dashHit.add(e);
      this.meleeHit(e);
      this.audio.shoot(0.35);
    }
  }

  // Bordgeschütz: zielt dorthin, wo das Fadenkreuz hinschaut, mit Zielhilfe
  shootCannon() {
    const B = this.player.balloon;
    this.cannonCd = CANNON_CD;
    const origin = B.muzzleWorld();
    const aimPt = this.cam.cam.position.clone().addScaledVector(this.cam.forward, 90);
    const dir = aimPt.sub(origin).normalize();
    let best = null, bc = CANNON_ASSIST_COS;
    const w = new THREE.Vector3();
    for (const e of this.enemies) {
      if (!e.alive) continue;
      for (const c of e.chambers) {
        if (!c.alive) continue;
        e.chamberWorld(c, w);
        const to = w.clone().sub(origin); const d = to.length();
        if (d > 200) continue;
        const cos = to.divideScalar(d).dot(dir);
        if (cos > bc) { bc = cos; best = w.clone(); }
      }
    }
    if (best) dir.copy(best.sub(origin).normalize());
    const p = this.projectiles.spawn('player', origin, dir.multiplyScalar(CANNON_SPEED), 0, 0);
    p.weapon = 'cannon';
    p.mesh.scale.setScalar(2.2);
    this.audio.shoot(1);
    this.audio.tone(70, 0.25, 'sine', 0.35, 35);
    this.particles.puff(origin, dir.clone().normalize().multiplyScalar(3), 0.5, 0.4, '#ffffff');
    this.input.rumble(0.5, 0.5, 90);
    this.cam.shake = Math.max(this.cam.shake, 0.18);
  }

  shootEnergy(kind) {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.2);
    const dir = this.assistDir(origin, fwd);
    if (kind === 'ear') {
      const p = this.projectiles.spawn('player', origin, dir.multiplyScalar(EAR_SPEED), 0, 0);
      p.weapon = 'ear';
      this.projectiles.setEnergy(p, 'hyper', 0);
      P.fireT = 0.4;
      this.audio.zap('ear');
      this.input.rumble(0.15, 0.4, 40);
      this.cam.shake = Math.max(this.cam.shake, 0.05);
      return;
    }
    const p = this.projectiles.spawn('player', origin, dir.multiplyScalar(ENERGY_SPEED[kind]), 0, 0);
    p.weapon = kind;
    this.pistolSide = !this.pistolSide;
    this.projectiles.setEnergy(p, kind === 'blitz' ? 'blitz' : this.pistolSide ? 'pistolR' : 'pistolL', 3);
    if (kind === 'pistols') { p.pierce = true; p.bounces = 0; } // Energie-Pistolen: durch Wände
    P.fireT = 0.4;
    this.audio.zap(kind);
    if (kind === 'blitz') { this.input.rumble(0.3, 0.6, 70); this.cam.shake = Math.max(this.cam.shake, 0.1); }
    else this.input.rumble(0.05, 0.25, 20);
  }

  reloadRAR() {
    if (this.rarReloadT > 0 || (this.rarMag || 0) >= RAR_MAG) return;
    if (this.save.revAmmo <= 0) {
      if (!this.noAmmoT || this.time > this.noAmmoT) { this.ui.toast('Keine Munition! Shop: Revolver-Munition 1 000 000 Schuss = 5 ⭐', 1.8); this.audio.click(); this.noAmmoT = this.time + 1.5; }
      return;
    }
    this.rarReloadT = RAR_RELOAD;
    this.audio.click();
  }

  shootRAR() {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.2);
    const dir = fwd.clone();
    dir.x += (Math.random() - 0.5) * 0.012; dir.y += (Math.random() - 0.5) * 0.012; dir.normalize();
    const p = this.projectiles.spawn('player', origin, dir.multiplyScalar(RAR_SPEED), 0, 0);
    p.weapon = 'rar';
    this.projectiles.setEnergy(p, 'mini', 0);
    this.rarMag--;
    P.fireT = 0.4;
    this.audio.shoot(0.35);
    this.input.rumble(0.3, 0.5, 45);
    this.cam.shake = Math.max(this.cam.shake, 0.08);
    this.cam.pitch += 0.004; // leichter Rückstoss
    if (this.rarMag === 0) this.reloadRAR();
  }

  reloadRevolver() {
    if (this.revReloadT > 0 || this.revMag >= REV_MAG) return;
    if (this.save.revAmmo <= 0) {
      if (!this.noAmmoT || this.time > this.noAmmoT) { this.ui.toast('Keine Revolver-Munition! Shop: 1 000 000 Schuss = 5 ⭐', 1.8); this.audio.click(); this.noAmmoT = this.time + 1.5; }
      return;
    }
    this.revReloadT = REV_RELOAD;
    this.ui.toast('🔄 Nachladen …', 0.9);
  }

  shootRevolver() {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.2);
    const p = this.projectiles.spawn('player', origin, fwd.clone().multiplyScalar(REV_SPEED), 0, 0);
    p.weapon = 'revolver';
    this.projectiles.setEnergy(p, 'mini', 0);
    this.revMag--; this.revCd = REV_CD;
    P.fireT = 0.4;
    if (P.revolver) P.revolver.userData.drum.rotation.y += Math.PI / 3;
    this.audio.sniperShot();
    this.input.rumble(0.5, 0.7, 90);
    this.cam.shake = Math.max(this.cam.shake, 0.15);
    if (this.revMag === 0) this.reloadRevolver();
  }

  shootGuided() {
    const P = this.player, fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.6);
    const p = this.projectiles.spawn('player', origin, fwd.clone().multiplyScalar(GRPG_SPEED), 0, 0);
    this.projectiles.setRocket(p);
    p.weapon = 'grpg'; p.guided = true; p.life = 10;
    this.grpgRocket = p; this.grpgCd = 0.6;
    P.fireT = 0.5;
    this.audio.boom && this.audio.boom(30);
    this.input.rumble(0.6, 0.6, 120);
    this.cam.shake = Math.max(this.cam.shake, 0.25);
  }

  // Rakete lenken: Ziel ist der Punkt im Fadenkreuz (bis 300 m oder erste Wand)
  steerGuided(dt) {
    const p = this.grpgRocket;
    if (!p) return;
    if (p.dead) { this.grpgRocket = null; return; }
    if (this.weapon !== 'grpg') return; // Waffe gewechselt: fliegt geradeaus weiter
    const c = this.cam.cam.position, f = this.cam.forward;
    const C = this.world.collision;
    const far = c.clone().addScaledVector(f, 300);
    const k = C.segmentFree(c.x, c.y, c.z, far.x, far.y, far.z, 60);
    const target = c.clone().addScaledVector(f, Math.max(4, 300 * k));
    const want = target.sub(p.pos).normalize();
    const dir = p.vel.clone().normalize().lerp(want, Math.min(1, dt * GRPG_TURN)).normalize();
    p.vel.copy(dir).multiplyScalar(GRPG_SPEED);
    p.mesh.lookAt(p.pos.clone().add(p.vel));
  }

  shootStarPistol() {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.2);
    const p = this.projectiles.spawn('player', origin, fwd.clone().multiplyScalar(SPISTOL_SPEED), 0, 0);
    p.weapon = 'spistol';
    this.projectiles.setEnergy(p, 'mini', 0);
    this.spCd = SPISTOL_CD;
    P.fireT = 0.4;
    this.audio.shoot(0.6);
    this.input.rumble(0.3, 0.4, 60);
  }

  // Nunchaku schlägt einen Gegnerschuss zurück: fliegt auf den nächsten Gegner
  nunReflect(p, pc) {
    let best = null, bd = 90 * 90;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = e.pos.distanceToSquared(pc);
      if (d < bd) { bd = d; best = e; }
    }
    const dir = best ? best.pos.clone().add(new THREE.Vector3(0, 1.1 * best.scale, 0)).sub(p.pos).normalize() : p.vel.clone().negate().normalize();
    p.owner = 'player';
    p.weapon = 'nunref';
    p.vel.copy(dir).multiplyScalar(NUN_REFLECT_SPEED);
    p.grav = 0; p.curve = 0; p.life = 2; p.start.copy(p.pos);
    this.projectiles.setEnergy(p, 'mini', 0);
    this.audio.click();
    this.particles.puff(p.pos, new THREE.Vector3(0, 1.5, 0), 0.4, 0.35, '#ffe08a');
    this.input.rumble(0.3, 0.2, 60);
    this.nunBlocks = (this.nunBlocks || 0) + 1;
  }

  shootNet() {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.5);
    const p = this.projectiles.spawn('player', origin, fwd.clone().multiplyScalar(NET_SPEED), 0, 0);
    p.weapon = 'netgun';
    this.projectiles.setNet(p);
    this.netCd = NET_CD;
    P.fireT = 0.4;
    this.audio.jump();
    this.input.rumble(0.3, 0.3, 80);
  }

  // Netz geht auf: alle Gegner im Umkreis hängen fest
  netCatch(at) {
    let n = 0;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.pos.x - at.x, e.pos.z - at.z) - 0.5 * e.scale;
      if (d > NET_RADIUS || Math.abs(e.pos.y + e.scale - at.y) > NET_RADIUS + 1) continue;
      e.netT = e.isBoss ? 4 : 10; n++;
    }
    for (let k = 0; k < 12; k++) this.particles.puff(at, new THREE.Vector3((Math.random() - 0.5) * 6, 1 + Math.random() * 2, (Math.random() - 0.5) * 6), 0.25, 0.6, '#e8d49a');
    if (n) this.ui.toast(`🕸️ ${n} im Netz gefangen!`, 1.5);
  }

  shootMini() {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.2);
    const dir = this.assistDir(origin, fwd);
    const p = this.projectiles.spawn('player', origin, dir.multiplyScalar(MINI_SPEED), 0, 0);
    p.weapon = this.weapon === 'hmini' ? 'hmini' : 'minigun';
    this.projectiles.setEnergy(p, p.weapon === 'hmini' ? 'hyper' : 'mini', 0);
    P.fireT = 0.4;
    this.miniSnd = (this.miniSnd || 0) + 1;
    if (this.miniSnd % 2 === 0) this.audio.shoot(0.25);
    this.input.rumble(0.25, 0.45, 40);
    this.cam.shake = Math.max(this.cam.shake, 0.06);
  }

  throwGrenade() {
    const P = this.player;
    this.grenadeCd = GRENADE_CD;
    const f = this.cam.forward;
    const origin = P.pos.clone().add(new THREE.Vector3(0, 1.8, 0)).addScaledVector(new THREE.Vector3(f.x, 0, f.z).normalize(), 0.6);
    // Bogenwurf in Blickrichtung (etwas nach oben)
    const dir = new THREE.Vector3(f.x, Math.max(f.y, -0.2) + 0.35, f.z).normalize();
    const p = this.projectiles.spawn('player', origin, dir.multiplyScalar(24).add(new THREE.Vector3(P.vel.x * 0.5, 0, P.vel.z * 0.5)), 0, 22);
    p.weapon = 'grenade';
    this.projectiles.setGrenade(p, GRENADE_FUSE);
    P.swingT = SWING_T;
    this.audio.jump();
    this.input.rumble(0.2, 0.3, 80);
  }

  shootHyper(kind) {
    const P = this.player;
    const fwd = this.cam.forward;
    const origin = this.cam.cam.position.clone().addScaledVector(fwd, 1.2);
    const dir = this.assistDir(origin, fwd, 250);
    this.spawnHyper(kind, origin, dir);
    this.hyperCd = kind === 'rpg' ? RPG_CD : kind === 'bsniper' ? BSNIPER_CD : HSNIPER_CD;
    P.fireT = 0.5;
    this.input.rumble(0.5, 0.9, 140);
    this.cam.shake = Math.max(this.cam.shake, kind === 'rpg' ? 0.3 : 0.2);
  }

  spawnHyper(kind, origin, dir) {
    if (kind === 'bsniper') {
      // Raketen-Sniper: schnelles Geschoss, explodiert wie eine RPG-Rakete
      const p = this.projectiles.spawn('player', origin, dir.clone().multiplyScalar(HSNIPER_SPEED), 0, 0);
      p.weapon = 'bsniper';
      this.projectiles.setRocket(p);
      this.audio.sniperShot();
    } else if (kind === 'rpg') {
      const p = this.projectiles.spawn('player', origin, dir.clone().multiplyScalar(RPG_SPEED), 0, 0);
      p.weapon = 'rpg';
      this.projectiles.setRocket(p);
      this.audio.rocket();
    } else {
      const p = this.projectiles.spawn('player', origin, dir.clone().multiplyScalar(HSNIPER_SPEED), 0, 0);
      p.weapon = 'hsniper'; p.sniper = true;
      this.projectiles.setEnergy(p, 'hyper', 0);
      this.audio.sniperShot();
    }
  }

  // Explosion der Hyper-RPG: normale Soldaten im Umkreis platzen sofort, Bosse brauchen 4 Raketen
  explodeRocket(p) {
    if (p.exploded) return;
    p.exploded = true;
    if (p.net) {
      if (p.owner === 'remote') { const P = this.player; if (P.alive && P.center().distanceTo(p.pos) < NET_RADIUS) { P.netT = 3; this.ui.toast('🕸️ Im Netz gefangen!', 2); } }
      else this.netCatch(p.pos);
      return;
    }
    if (p.owner === 'remote') {
      const R = p.weapon === 'grenade' ? GRENADE_RADIUS : RPG_RADIUS, P = this.player;
      this.particles.puff(p.pos, new THREE.Vector3(0, 3, 0), 2.5, 0.8, '#ffb347');
      this.audio.boom(p.pos.distanceTo(P.pos));
      if (P.alive && P.center().distanceTo(p.pos) < R) this.hurtPlayer(p.weapon === 'bsniper' ? 5 : 40, p.pos);
      return;
    }
    if (p.weapon === 'bow') { this.explode(p.pos.clone(), 4, 8); return; }
    if (p.weapon === 'grenade') this.explode(p.pos.clone(), GRENADE_RADIUS, GRENADE_BOSS);
    else this.explode(p.pos.clone(), RPG_RADIUS, RPG_BOSS_SHOTS);
  }

  // Explosion: normale Soldaten im Umkreis platzen sofort, Bosse brauchen bossShots Treffer
  explode(at, RADIUS, BOSS) {
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = Math.hypot(e.pos.x - at.x, e.pos.z - at.z), dy = Math.abs(e.pos.y + e.scale - at.y);
      if (d > RADIUS + 0.5 * e.scale || dy > RADIUS) continue;
      const from = new THREE.Vector3(e.pos.x - at.x, 0, e.pos.z - at.z).normalize().multiplyScalar(10);
      if (!e.isBoss) { for (const c of e.chambers) if (c.alive && e.alive) e.applyHit(c, c.maxHp + 1, from); continue; }
      let dmg = e.chambers.reduce((a, k) => a + k.maxHp, 0) / BOSS + 1e-4;
      for (const c of e.chambers) { if (!c.alive || dmg <= 0) continue; const take = Math.min(dmg, c.hp + 1e-4); dmg -= take; e.applyHit(c, take, from); }
    }
    for (let k = 0; k < 26; k++) this.particles.puff(at, new THREE.Vector3((Math.random() - 0.5) * 14, Math.random() * 9, (Math.random() - 0.5) * 14), 0.6 + Math.random() * 0.7, 0.8, ['#ffcf4a', '#ff7bf2', '#ff8c2b', '#ffffff', '#9a958c'][k % 5]);
    this.particles.confetti(at, 60, 10, ['#ffcf4a', '#ff7bf2', '#ffffff']);
    const dist = at.distanceTo(this.player.pos);
    this.audio.boom(dist);
    this.cam.shake = Math.max(this.cam.shake, Math.max(0.1, 0.6 - dist * 0.01));
    this.input.rumble(0.8, 1, 250);
  }

  // Giga-Pistole: trifft im selben Moment alles im Fadenkreuz (5°-Kegel), normale Gegner sofort, Boss in 2 s
  gigaTarget(origin, dir, maxD = 250) {
    let best = null, bt = Infinity;
    const w = new THREE.Vector3(), C = this.world.collision;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      for (const c of e.chambers) {
        if (!c.alive) continue;
        e.chamberWorld(c, w);
        const to = w.clone().sub(origin), d = to.length();
        const along = to.dot(dir);
        if (d > maxD || d >= bt || along <= 0) continue;
        // Treffer nur, wenn der Strahl die Kammer wirklich berührt
        const perp = Math.sqrt(Math.max(0, d * d - along * along));
        if (perp > c.r * e.scale) continue;
        if (C.segmentFree(origin.x, origin.y, origin.z, w.x, w.y, w.z, 30) < 0.97) continue;
        bt = d; best = { e, c, w: w.clone() };
      }
    }
    return best;
  }

  gigaHit(t, dt, from) {
    const { e, c } = t;
    if (!e.isBoss) { e.applyHit(c, c.maxHp + 1, from); return; }
    // Boss: Schaden gesammelt in kleinen Stössen (sonst quietscht es 60x pro Sekunde)
    e.gigaAcc = (e.gigaAcc || 0) + dt;
    if (e.gigaAcc < 0.1) return;
    const total = e.chambers.reduce((a, k) => a + k.maxHp, 0);
    e.applyHit(c, (total / GIGA_BOSS_T) * e.gigaAcc + 1e-4, from);
    e.gigaAcc = 0;
  }

  fireGiga(dt) {
    const P = this.player;
    const dir = this.cam.forward.clone();
    const origin = this.cam.cam.position.clone().addScaledVector(dir, 1.2);
    const t = this.gigaTarget(origin, dir);
    let end;
    if (this.duel) this.duelBeam(origin, dir);
    if (t) { this.gigaHit(t, dt, dir.clone().multiplyScalar(6)); end = t.w; }
    else {
      const f = this.world.collision.segmentFree(origin.x, origin.y, origin.z, origin.x + dir.x * 250, origin.y + dir.y * 250, origin.z + dir.z * 250, 60);
      end = origin.clone().addScaledVector(dir, 250 * f);
    }
    // Strahl von der Waffe zum Ziel
    if (!this.gigaBeam) {
      const geo = new THREE.CylinderGeometry(0.05, 0.05, 1, 6, 1, true); geo.translate(0, 0.5, 0); geo.rotateX(Math.PI / 2);
      this.gigaBeam = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#bff8ff', transparent: true, opacity: 0.85 }));
      this.gigaBeam.material.userData.noToon = true;
      this.scene.add(this.gigaBeam);
    }
    P.giga.updateWorldMatrix(true, false);
    const muzzle = new THREE.Vector3(0, 0.02, 0.55).applyMatrix4(P.giga.matrixWorld);
    const b = this.gigaBeam;
    b.visible = true;
    b.position.copy(muzzle);
    b.lookAt(end);
    const w = 0.6 + Math.random() * 0.8;
    b.scale.set(w, w, muzzle.distanceTo(end));
    b.material.color.setHSL((this.time * 2) % 1, 1, 0.75);
    if (Math.random() < 0.4) this.particles.puff(end, new THREE.Vector3(0, 0.5, 0), 0.2, 0.3, '#ffffff');
    P.fireT = 0.4;
    this.audio.giga();
    this.input.rumble(0.1, 0.3, 30);
  }

  // Spieler wird getroffen (Fernwurf oder Nahkampf)
  shieldBlock(at) {
    this.audio.click();
    this.particles.puff(at, new THREE.Vector3(0, 1.5, 0), 0.4, 0.35, '#cfe3ff');
    this.input.rumble(0.3, 0.2, 60);
    this.shieldBlocks = (this.shieldBlocks || 0) + 1;
  }

  hurtPlayer(dmg, at) {
    const P = this.player;
    if (P.alive) { dmg = this.gadgets.absorb(dmg); if (dmg <= 0) return false; }
    if (!P.alive || !P.hit(dmg, this.duel ? 0.02 : 1.0)) return false;
    this.damageTaken = true;
    this.audio.hurt();
    this.ui.hurtFlash();
    this.input.rumble(0.8, 0.4, 200);
    this.cam.shake = 0.6;
    this.particles.puff(at, new THREE.Vector3(0, 2, 0), 0.6, 0.5, '#ffc2d1');
    if (!P.alive) {
      this.loseT = 3; this.audio.lose(); this.preview.setVisible(false);
      if (this.duel) { this.duel.him++; this.net.send({ t: 'dead' }); this.ui.toast(`Erwischt! ${this.duel.me} : ${this.duel.him}`, 2.5); }
    }
    return true;
  }

  // Magnetstein: nächstes Ziel vor dem Stein
  magnetTarget(p, range = MAGNET_RANGE, minDot = 0.35) {
    let best = null, bd = range * range;
    const dir = p.vel.clone().normalize();
    const w = new THREE.Vector3();
    for (const e of this.enemies) {
      if (!e.alive) continue;
      for (const c of e.chambers) {
        if (!c.alive) continue;
        e.chamberWorld(c, w);
        const d = w.distanceToSquared(p.pos);
        if (d < bd && w.clone().sub(p.pos).normalize().dot(dir) > minDot) { bd = d; best = w.clone(); }
      }
    }
    return best;
  }

  useAmmo() {
    if (this.save.ammo > 0) {
      this.save.ammo--;
      this.ammoDirty = true;
      return true;
    }
    if (!this.noAmmoT || this.time > this.noAmmoT) {
      this.ui.toast('Keine Munition! Shop: 1000 Schuss = 200 ⭐', 1.5);
      this.audio.click();
      this.noAmmoT = this.time + 1.5;
    }
    return false;
  }

  shootAR() {
    const { origin, vel, grav } = this.launchParams(1);
    const p = this.projectiles.spawn('player', origin, vel, 0, grav);
    p.weapon = 'ar';
    this.audio.shoot(0.4);
    this.input.rumble(0.15, 0.3, 50);
    this.cam.shake = Math.max(this.cam.shake, 0.08);
  }

  shootSniper(scope) {
    const { origin, vel, grav } = this.launchParams(1);
    const p = this.projectiles.spawn('player', origin, vel, 0, grav);
    p.weapon = 'sniper';
    p.sniper = true;
    this.sniperCd = SNIPER_CD;
    this.audio.shoot(1);
    this.audio.tone(90, 0.3, 'sine', 0.4, 40);
    this.input.rumble(0.6, 0.6, 140);
    this.cam.shake = scope ? 0.1 : 0.3;
  }

  // Menü-Hintergrund: Kamera kreist über der Altstadt
  updateAttract(dt) {
    const a = this.time * 0.05;
    const c = new THREE.Vector3(-20, 0, 0);
    this.camera.position.set(c.x + Math.cos(a) * 150, 70, c.z + Math.sin(a) * 120);
    this.camera.lookAt(c.x, 10, c.z);
    if (this.camera.fov !== 60) { this.camera.fov = 60; this.camera.updateProjectionMatrix(); }
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(0.05, this.clock.getDelta());
    this.time += dt;
    this.input.touch.setVisible(this.state === 'playing');
    const inp = this.input.update();

    if (this.state === 'title') {
      const pi = document.getElementById('padinfo');
      if (pi) pi.textContent = this.input.padConnected ? `🎮 Controller verbunden: ${this.input.padName.slice(0, 40)}` : 'Kein Controller erkannt – Xbox-Controller per USB/Bluetooth verbinden und eine Taste drücken.';
      if (inp.confirm || (this.input.padConnected && inp.anyKey)) this.onTitleConfirm();
      this.updateAttract(dt);
    } else if (this.state === 'playing') {
      if (this.mpInvite && this.input.keys && this.input.keys.has && inp.enterKey) this.mpJoin();
      this.updatePlaying(dt, inp);
    } else {
      if (this.state !== 'paused') this.updateAttract(dt);
      let r = this.ui.handleNav(inp);
      // Im Shop kaufen: K oder A (Tastatur), A am Controller, linke Maustaste (Klick)
      if (!r && inp.buy && this.ui.current === 'shop' && this.ui.nav) { this.ui.nav.onSelect(this.ui.nav.i); r = 'select'; }
      if (!r && (inp.back || (inp.shopExit && this.ui.current === 'shop')) && this.menuBack) this.menuBack();
      else if (this.state === 'paused' && inp.pause) this.resume();
    }

    this.mpTick(dt);
    const focus = this.state === 'playing' || this.state === 'paused' ? this.player.pos : new THREE.Vector3(-20, 0, 0);
    this.world.update(dt, focus, this.time);
    if (this.state !== 'paused') {
      this.particles.update(dt, (x, z, y) => this.world.collision.groundAt(x, z, y, 0.2).h);
      for (const c of this.world.trampolines) {
        const m = c.data.mesh;
        const w = m.userData.wobble || 0;
        if (w > 0) {
          m.userData.wobble = Math.max(0, w - dt * 2.5);
          m.scale.y = 1 - Math.sin(w * 25) * w * 3;
          m.position.y = 0.55 - Math.sin(w * 25) * w * 0.25;
        }
      }
    }
    // Cel-Shading: neue Objekte regelmässig umstellen, Figuren bekommen Umrisse
    this.toonT = (this.toonT || 0) - 1;
    if (this.toonT <= 0) {
      this.toonT = 20;
      toonify(this.scene);
      addOutlines(this.player.model);
      if (this.remote) addOutlines(this.remote.model);
      for (const e of this.enemies) if (e.root) addOutlines(e.root);
      for (const b of this.balloons) if (b.group) addOutlines(b.group);
    }
    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('load', () => {
  setTimeout(() => {
    try {
      window.game = new Game();
    } catch (e) {
      const l = document.getElementById('loading');
      if (l) l.textContent = 'Fehler beim Start: ' + e.message;
      throw e;
    }
  }, 30);
});
