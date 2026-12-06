// 50 Levels, erzeugt aus 8 Schauplätzen. Jede Runde (8 Levels) wird schwieriger.
export const LEVEL_COUNT = 50;

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

const THEMES = [
  {
    name: 'Kramgasse', boss: 'Wichtelhauptmann Bruno',
    intro: 'Die Wichtel haben die Kramgasse besetzt. Lass ihre Gummi-Rüstungen platzen!',
    start: [-235, 0, -Math.PI / 2], region: { x: [-215, -70] }, spots: ['street', 'street', 'arcade'],
    bossAt: { spot: [-85, 0, 0], mode: 'walk' },
  },
  {
    name: 'Lauben-Labyrinth', boss: 'Laubenlurch Lotti',
    intro: 'Unter den Lauben verstecken sie sich hinter den Pfeilern. Tipp: Kurvenschuss mit LB/RB!',
    start: [-235, 0, -Math.PI / 2], region: { x: [-140, 60] }, spots: ['arcade', 'arcade', 'street'],
    bossAt: { spot: [20, 0, 12.5], mode: 'walk' },
  },
  {
    name: 'Über den Dächern', boss: 'Dachdecker Dario',
    intro: 'Späher auf den Dächern! Spring über die Trampoline nach oben.',
    start: [-235, 0, -Math.PI / 2], region: { x: [-210, 120] }, spots: ['roof', 'roof', 'street'],
    bossAt: { roof: [-20, 80], mode: 'static' }, forceSpaeher: 3,
  },
  {
    name: 'Zytglogge', boss: 'Uhrwerk-Ueli',
    intro: 'Der Boss thront oben auf der Zytglogge. Ziele im hohen Bogen!',
    start: [-120, 0, -Math.PI / 2], region: { x: [-110, 30] }, spots: ['street', 'arcade', 'roof'],
    bossAt: { spot: [-60, 34, 0], mode: 'static' },
  },
  {
    name: 'Aare-Bootsfahrt', boss: 'Kapitän Käthi',
    intro: 'Der Boss treibt im Gummiboot auf der Aare. Schnapp dir den Ballon!',
    start: [-30, 0, Math.PI], region: { x: [-160, 120] }, spots: ['bank', 'bridge', 'bank'],
    bossAt: { boat: { side: 95, sMin: -160, sMax: 200 }, mode: 'boat' }, balloons: [[-30, 30]],
  },
  {
    name: 'Brückenschlacht', boss: 'Brückenwart Bänz',
    intro: 'Auf den Brücken wird es eng. Pass auf, dass du nicht in die Aare fällst – oder doch, schwimmen geht!',
    start: [228, 0, -Math.PI / 2], region: { x: [-140, 400] }, spots: ['bridge', 'bridge', 'bank', 'street'],
    bossAt: { spot: [345, 0.05, 0], mode: 'walk' },
  },
  {
    name: 'Luftschiff-Alarm', boss: 'Zeppelin-Zita',
    intro: 'Ein Gummi-Luftschiff kreist über der Altstadt! Steig in den Heissluftballon.',
    start: [-235, 0, -Math.PI / 2], region: { x: [-200, 160] }, spots: ['roof', 'street', 'tower'],
    bossAt: { fly: { center: [-20, 0], r: 70, h: 42 }, mode: 'fly' }, balloons: [[-215, 0], [88, 0]],
  },
  {
    name: 'Münster-Finale', boss: 'Gummikönig Kuno',
    intro: 'Das grosse Fest auf dem Münsterplatz. Der König ruft ständig Verstärkung!',
    start: [-20, 0, -Math.PI / 2], region: { x: [0, 150] }, spots: ['street', 'square', 'roof', 'arcade'],
    bossAt: { spot: [52, 0, 55], mode: 'walk', minions: true }, bonusChambers: 1,
  },
];

const BALLOON_PARKING = [[-290, 20], [88, 0], [-30, 30], [380, 25]];

// Wie stark die Gegner im Level L sind.
export function scaling(L) {
  return {
    enemyHearts: 1 + (L - 1) / 3,                 // L1: 1 Herz, L50: 17 Herzen
    enemyDamage: 0.5 * (1 + Math.floor((L - 1) / 5)), // L1: ½ Herz, L50: 5 Herzen
    accuracy: Math.max(0.7, 2.0 - L * 0.026),     // kleiner = genauer
    fireRate: 1 + L * 0.008,
    speedMul: 1 + L * 0.006,
    rangeMul: 1 + L * 0.004,
  };
}

export function levelDef(L) {
  const ti = (L - 1) % THEMES.length;
  const round = Math.floor((L - 1) / THEMES.length) + 1;
  const th = THEMES[ti];
  const count = Math.min(22, 4 + Math.floor(L * 0.35));
  const types = ['wichtel'];
  if (L >= 3) types.push('flitzer');
  if (L >= 4) types.push('spaeher');
  if (L >= 6) types.push('dicker');
  const chambers = Math.min(6, 3 + Math.floor((round - 1) / 2) + (th.bonusChambers || 0) + (ti === 2 || ti === 3 ? 1 : 0));
  let balloons = th.balloons ? th.balloons.slice() : [];
  if (!balloons.length && L % 3 === 0) {
    // nächster Parkplatz zum Start
    const [sx, sz] = th.start;
    balloons = [BALLOON_PARKING.slice().sort((a, b) => Math.hypot(a[0] - sx, a[1] - sz) - Math.hypot(b[0] - sx, b[1] - sz))[0]];
  }
  return {
    L, theme: ti, round,
    name: `${th.name}${round > 1 ? ' ' + ROMAN[Math.min(round, 7)] : ''}`,
    bossName: th.boss + (round > 1 ? ` (${round}. Runde)` : ''),
    intro: th.intro,
    start: th.start,
    region: th.region,
    spots: th.spots,
    count,
    small: Math.min(18, 3 + Math.floor(L * 0.3)),
    types,
    forceSpaeher: th.forceSpaeher || 0,
    boss: { ...th.bossAt, chambers },
    balloons,
    hearts: 2 + Math.floor(L / 10),
    seed: L * 7919,
  };
}

// ---------------- Speicherstand + Shop ----------------
const KEY = 'finalnight-save-v1';

export function loadSave() {
  const def = { unlocked: 1, stars: 0, sniper: false, ar: false, ammo: 0, stones: { eis: 0, klebe: 0, magnet: 0 }, extraHearts: 0, stonePower: 0, sniperPower: 0, best: {}, music: true, totalStars: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { ...def, ...s, stones: { ...def.stones, ...(s.stones || {}) } };
  } catch (e) { return def; }
}

export function storeSave(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignorieren */ }
}

export const SHOP = [
  {
    id: 'sniper', name: 'Sniper-Schleuder', icon: '🎯',
    desc: 'Zielfernrohr, flache Flugbahn. Kopf = 1 Schuss, Bauch = 2, Bein = 5. Inkl. 100 Schuss. D-Pad ↑ / Taste 3.',
    cost: () => 1000, owned: (s) => s.sniper, can: (s) => !s.sniper, buy: (s) => { s.sniper = true; s.ammo += 100; },
  },
  {
    id: 'ar', name: 'AR – Schnellfeuer-Schleuder', icon: '⚡',
    desc: 'Automatisch, 8 Schuss/s: 1 Sekunde draufhalten lässt jeden Wichtel platzen. Inkl. 100 Schuss. D-Pad ↑ / Taste 4.',
    cost: () => 1000, owned: (s) => s.ar, can: (s) => !s.ar, buy: (s) => { s.ar = true; s.ammo += 100; },
  },
  {
    id: 'ammo', name: 'Munition ×1000', icon: '📦',
    desc: '1000 Schuss für Sniper und AR (gemeinsamer Vorrat). Die Steinschleuder braucht keine Munition.',
    cost: () => 200, level: (s) => `Vorrat ${s.ammo}`, can: (s) => s.sniper || s.ar, buy: (s) => { s.ammo += 1000; },
  },
  {
    id: 'eis', name: 'Eissteine ×20', icon: '🧊',
    desc: 'Friert getroffene Wichtel 2 s ein (Bosse 1 s): keine Bewegung, kein Wurf.',
    cost: () => 40, level: (s) => `Vorrat ${s.stones.eis}`, can: () => true, buy: (s) => { s.stones.eis += 20; },
  },
  {
    id: 'klebe', name: 'Klebesteine ×20', icon: '🍯',
    desc: 'Harz klebt: Wichtel laufen und werfen 6 s lang nur halb so schnell.',
    cost: () => 30, level: (s) => `Vorrat ${s.stones.klebe}`, can: () => true, buy: (s) => { s.stones.klebe += 20; },
  },
  {
    id: 'magnet', name: 'Magnetsteine ×20', icon: '🧲',
    desc: 'Lenken im Flug ins nächste Ziel ein – praktisch gegen Flitzer.',
    cost: () => 50, level: (s) => `Vorrat ${s.stones.magnet}`, can: () => true, buy: (s) => { s.stones.magnet += 20; },
  },
  {
    id: 'heart', name: 'Herzcontainer', icon: '❤️',
    desc: '+1 maximales Herz (max. 20 Herzen).',
    cost: (s) => 15 * (s.extraHearts + 1), level: (s) => `${6 + s.extraHearts}/20`, can: (s) => s.extraHearts < 14, buy: (s) => { s.extraHearts++; },
  },
  {
    id: 'stone', name: 'Level-2-Steine', icon: '🪨',
    desc: 'Wichtel platzen nach 1 statt 2 Schüssen, Bosse nach 5 statt 10 (gilt auch für Eis-, Klebe-, Magnetsteine).',
    cost: () => 100, owned: (s) => s.stonePower > 0, can: (s) => s.stonePower === 0, buy: (s) => { s.stonePower = 1; },
  },
];

export function stoneDamage(s) { return 1 + 0.5 * s.stonePower; }
export function sniperDamage(s) { return 3 + s.sniperPower; }
export function arDamage(s) { return 0.5 + 0.25 * s.stonePower; }
export const LEVEL_CLEAR_STARS = 50;
