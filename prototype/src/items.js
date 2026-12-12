// Gadgets / Items (Shop-Daten). type: tool = in der Hand benutzen, use = Verbrauchsgegenstand (Anzahl),
// passive = läuft im Hintergrund (Shift+Taste schaltet an/aus).
// Tasten: Shift + 1 … 9, 0, ß, ´, Ü, +, # (in dieser Reihenfolge)
export const GITEMS = [
  { id: 'hook', name: 'Enterhaken', icon: '🪝', type: 'tool', cost: 2000, desc: 'Seil an Wand oder Dach schiessen und hinziehen lassen. Nochmal klicken = loslassen.' },
  { id: 'sticky', name: 'Klebegranate', icon: '💣', type: 'tool', cost: 3000, desc: 'Bleibt an Wänden, Gegnern oder dem Bruder kleben und explodiert nach 3 Sekunden.' },
  { id: 'shieldp', name: 'Schildtrank', icon: '🛡️', type: 'use', cost: 10, desc: '30 Sekunden ein blaues Schutzfeld, das 50 Herzen Schaden abfängt.' },
  { id: 'shoes', name: 'Sprungschuhe', icon: '👟', type: 'passive', cost: 1500, desc: 'Viel höher springen. Shift+4 schaltet sie an/aus.' },
  { id: 'radar', name: 'Radar', icon: '📡', type: 'tool', cost: 2500, desc: '20 Sekunden lang siehst du alle Gegner durch Wände und deinen Bruder – auch wenn er unsichtbar ist. Danach 45 s aufladen.' },
  { id: 'bow', name: 'Bogen mit Sprengpfeilen', icon: '🏹', type: 'tool', cost: 2000, desc: 'Gedrückt halten = spannen, loslassen = schiessen. Je länger gespannt, desto weiter. Pfeil explodiert (4 m).' },
  { id: 'frost', name: 'Frostkanone', icon: '❄️', type: 'tool', cost: 4000, desc: 'Friert Gegner 3 Sekunden ein, Boss wird nur langsamer. Im Duell: Bruder 2 s eingefroren.' },
  { id: 'tornado', name: 'Wirbelsturm-Werfer', icon: '🌪️', type: 'tool', cost: 8000, desc: 'Schickt einen Wirbelsturm los, der Gegner in die Luft wirbelt.' },
  { id: 'magnet', name: 'Magnet-Handschuh', icon: '🧲', type: 'tool', cost: 5000, desc: 'Halten = Gegner im Fadenkreuz heranziehen, loslassen = wegschleudern (platzt).' },
  { id: 'healp', name: 'Heiltrank', icon: '❤️', type: 'use', cost: 3, desc: 'Sofort 50 Herzen zurück.' },
  { id: 'wolf', name: 'Begleiter-Wolf', icon: '🐺', type: 'passive', cost: 6000, desc: 'Läuft mit dir mit und beisst Gegner. Shift+ß schaltet ihn an/aus.' },
  { id: 'drone', name: 'Mini-Drohne', icon: '🚁', type: 'passive', cost: 10000, desc: 'Fliegt neben dir und schiesst selbst auf Gegner. Shift+´ schaltet sie an/aus.' },
  { id: 'pearl', name: 'Teleport-Perle', icon: '🌀', type: 'tool', cost: 3000, desc: 'Werfen – du landest dort, wo sie aufkommt.' },
  { id: 'hover', name: 'Hoverboard', icon: '🛹', type: 'tool', cost: 4000, desc: 'Klick = auf- oder absteigen. Doppelt so schnell und fährt übers Wasser.' },
  { id: 'glauncher', name: 'Granatwerfer', icon: '🎆', type: 'tool', cost: 6000, desc: 'Schiesst Granaten im Bogen (gedrückt halten = 2 pro Sekunde). Sie springen ab und explodieren nach 1,5 s oder sofort am Gegner.' },
];
export const GKEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'ß', '´', 'Ü', '+', '#'];
export const GBYID = Object.fromEntries(GITEMS.map((g, i) => [g.id, { ...g, key: 'Shift+' + GKEYS[i] }]));
export const gOwned = (s, id) => (GBYID[id].type === 'use' ? (s['g_' + id] || 0) > 0 : !!s['g_' + id]);
