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
  { id: 'flame', name: 'Flammenwerfer', icon: '🔥', type: 'tool', cost: 7000, desc: 'Halten = Feuerstrahl (kurze Reichweite). Gegner nach ½ s weg.' },
  { id: 'tesla', name: 'Tesla-Spule', icon: '⚡', type: 'tool', cost: 9000, desc: 'Halten = Blitze springen auf bis zu 3 Gegner in 18 m Umkreis.' },
  { id: 'boomer', name: 'Bumerang', icon: '🪃', type: 'tool', cost: 1500, desc: 'Fliegt 22 m weit und kommt zurück – erwischt alles auf dem Weg.' },
  { id: 'banana', name: 'Bananenschale', icon: '🍌', type: 'tool', cost: 500, desc: 'Auf den Boden legen. Wer drauftritt, rutscht aus und platzt.' },
  { id: 'beartrap', name: 'Bärenfalle', icon: '🪤', type: 'tool', cost: 1200, desc: 'Falle hinlegen: hält Gegner 6 s fest, den Bruder 3 s.' },
  { id: 'fort', name: 'Sofort-Festung', icon: '🏰', type: 'tool', cost: 4000, desc: 'Baut sofort 4 Holzwände um dich herum. 10 s aufladen.' },
  { id: 'bpack', name: 'Ballon-Pack', icon: '🎈', type: 'tool', cost: 1000, desc: 'Klick = 6 Sekunden nach oben schweben.' },
  { id: 'jetpack', name: 'Jetpack', icon: '🚀', type: 'tool', cost: 12000, desc: 'Halten = fliegen (6 s Treibstoff, lädt am Boden wieder auf).' },
  { id: 'giant', name: 'Riesen-Pilz', icon: '🍄', type: 'tool', cost: 15000, desc: '15 s doppelt so gross: Gegner, die du berührst, platzen. 40 s aufladen.' },
  { id: 'shrink', name: 'Schrumpftrank', icon: '🐜', type: 'use', cost: 5, desc: '20 s winzig klein: die Hälfte aller Schüsse verfehlt dich.' },
  { id: 'slowmo', name: 'Zeitlupe', icon: '⏱️', type: 'tool', cost: 6000, desc: '8 s lang sind alle Gegner halb so schnell. 30 s aufladen.' },
  { id: 'rainbow', name: 'Regenbogen-Bombe', icon: '🌈', type: 'use', cost: 50, desc: 'Riesige Explosion (14 m), Boss: 3 Bomben.' },
  { id: 'icenade', name: 'Eis-Granate', icon: '🧊', type: 'tool', cost: 3500, desc: 'Werfen: friert alles im Umkreis von 7 m für 5 s ein.' },
  { id: 'bees', name: 'Bienenschwarm', icon: '🐝', type: 'tool', cost: 5000, desc: '6 Bienen fliegen selbst zu den nächsten Gegnern.' },
  { id: 'homing', name: 'Zielsuch-Raketen', icon: '🎯', type: 'tool', cost: 20000, desc: '4 Raketen suchen sich selbst ihr Ziel und explodieren.' },
  { id: 'ufo', name: 'UFO-Strahl', icon: '🛸', type: 'tool', cost: 25000, desc: 'Halten: ein UFO saugt alles am Fadenkreuz-Punkt hoch.' },
  { id: 'water', name: 'Wasserwerfer', icon: '🌊', type: 'tool', cost: 2500, desc: 'Halten: spritzt Gegner (und den Bruder) weit weg.' },
  { id: 'flashbang', name: 'Blendgranate', icon: '💡', type: 'tool', cost: 2000, desc: 'Werfen: alle im Umkreis von 12 m sind 4 s betäubt.' },
  { id: 'dynamite', name: 'Dynamit', icon: '🧨', type: 'tool', cost: 3000, desc: 'Werfen: nach 4 s riesige Explosion (10 m).' },
  { id: 'speedp', name: 'Speed-Trank', icon: '💨', type: 'use', cost: 5, desc: '30 s lang 60 % schneller.' },
  { id: 'dstars', name: 'Doppel-Sterne-Trank', icon: '💫', type: 'use', cost: 20, desc: '2 Minuten doppelt so viele ⭐ pro Gegner.' },
  { id: 'clover', name: 'Glücksklee', icon: '🍀', type: 'passive', cost: 8000, desc: 'Heilt dich langsam: alle 2 s ein Herz.' },
  { id: 'glider', name: 'Gleitschirm', icon: '🪂', type: 'passive', cost: 2000, desc: 'In der Luft Leertaste halten = langsam gleiten.' },
  { id: 'magnetstar', name: 'Sternen-Magnet', icon: '🌟', type: 'passive', cost: 3000, desc: 'Jeder Gegner gibt 25 % mehr ⭐.' },
  { id: 'glauncher', name: 'Granatwerfer', icon: '🎆', type: 'tool', cost: 6000, desc: 'Schiesst Granaten im Bogen (gedrückt halten = 2 pro Sekunde). Sie springen ab und explodieren nach 1,5 s oder sofort am Gegner.' },
];
export const GKEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'ß', '´', 'Ü', '+', '#'];
// Reihenfolge der Shift-Tasten (erste 15 Items); alle anderen über den Rucksack (Taste T)
export const GSHIFT = ['hook', 'sticky', 'shieldp', 'shoes', 'radar', 'bow', 'frost', 'tornado', 'magnet', 'healp', 'wolf', 'drone', 'pearl', 'hover', 'glauncher'];
export const GBYID = Object.fromEntries(GITEMS.map((g) => [g.id, { ...g, key: GSHIFT.includes(g.id) ? 'Shift+' + GKEYS[GSHIFT.indexOf(g.id)] : 'Rucksack (T)' }]));
export const gOwned = (s, id) => (GBYID[id].type === 'use' ? (s['g_' + id] || 0) > 0 : !!s['g_' + id]);
