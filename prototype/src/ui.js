import { LEVEL_COUNT, SHOP, levelDef } from './levels.js';
import { GITEMS } from './items.js';
import { STONES, STONE_ORDER } from './stones.js';

const $ = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };

// Navigierbare Liste (Controller/Tastatur/Maus)
class NavList {
  constructor(items, onSelect, cols = 1) {
    this.items = items; this.onSelect = onSelect; this.cols = cols; this.i = 0;
    items.forEach((el, k) => {
      el.addEventListener('mouseenter', () => { this.i = k; this.render(); });
      el.addEventListener('click', () => { this.i = k; this.render(); this.onSelect(k); });
    });
    this.render();
  }
  render() { this.items.forEach((el, k) => el.classList.toggle('sel', k === this.i)); const el = this.items[this.i]; if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
  handle(inp) {
    const n = this.items.length;
    let moved = false;
    if (inp.menuDown) { this.i = Math.min(n - 1, this.i + this.cols); moved = true; }
    if (inp.menuUp) { this.i = Math.max(0, this.i - this.cols); moved = true; }
    if (this.cols > 1 && inp.menuRight) { this.i = Math.min(n - 1, this.i + 1); moved = true; }
    if (this.cols > 1 && inp.menuLeft) { this.i = Math.max(0, this.i - 1); moved = true; }
    if (moved) { this.render(); return 'move'; }
    if (inp.confirm) { this.onSelect(this.i); return 'select'; }
    return null;
  }
}

export class UI {
  constructor(game) {
    this.game = game;
    this.root = document.getElementById('ui');
    this.screens = {};
    this.nav = null;
    this.toastT = 0;
    this.bannerT = 0;
    this.buildHud();
  }

  screen(name, html) {
    if (this.screens[name]) this.screens[name].remove();
    const el = $(`<div class="screen ${html.cls}">${html.body}</div>`);
    this.root.appendChild(el);
    this.screens[name] = el;
    return el;
  }

  hideAll() {
    for (const k in this.screens) this.screens[k].classList.remove('show');
    this.nav = null;
  }

  show(name) {
    this.current = name;
    this.hideAll();
    if (this.screens[name]) this.screens[name].classList.add('show');
  }

  handleNav(inp) {
    if (!this.nav) return null;
    const r = this.nav.handle(inp);
    if (r) this.game.audio.click();
    return r;
  }

  // ---------- Bildschirme ----------
  title() {
    this.screen('title', {
      cls: 'title', body: `
      <div class="logo">FINALNIGHT</div>
      <div class="subtitle">Ein Steinschleuder-Abenteuer in der Altstadt</div>
      <div class="press">Drücke <b>A</b> / <b>Enter</b> / Klick</div>
      <div class="hint" id="padinfo"></div>
      <div class="hint" style="font-size:12px;opacity:.7">Jeder Start = neue Zufallswelt</div>`,
    });
    this.show('title');
    this.screens.title.addEventListener('click', () => this.game.onTitleConfirm());
  }

  mainMenu() {
    const s = this.game.save;
    const items = [
      ['play', `Spielen – Level ${Math.min(s.unlocked, LEVEL_COUNT)}`],
      ['levels', 'Levelauswahl'],
      ['shop', 'Shop'],
      ['controls', 'Steuerung'],
      ['music', `Musik: ${s.music ? 'an' : 'aus'}`],
      ['settings', '⚙️ Einstellungen · 🔌 LAN-Duell'],
      ['world', `🌍 Welt: ${(s.world || 'fantasy') === 'selenit' ? '2 – Selenitturm' : '1 – Zufallswelt'}`],
      ['fullscreen', 'Vollbild'],
    ];
    if (window.finalnightDesktop) items.push(['quit', 'Beenden']);
    const el = this.screen('menu', {
      cls: 'menu', body: `<h1>FINALNIGHT</h1>
      <div class="stars" style="font-size:22px;margin-bottom:14px">⭐ ${s.stars} Final Stars</div>
      ${items.map(([, t]) => `<div class="btn">${t}</div>`).join('')}
      <div class="hint">A = Auswählen · B = Zurück</div>`,
    });
    this.show('menu');
    this.nav = new NavList([...el.querySelectorAll('.btn')], (i) => this.game.menuAction(items[i][0]));
  }

  levelSelect(page = null) {
    const s = this.game.save;
    const PER = 50, pages = Math.ceil(LEVEL_COUNT / PER);
    if (page === null) page = Math.floor((Math.min(s.unlocked, LEVEL_COUNT) - 1) / PER);
    page = Math.max(0, Math.min(pages - 1, page));
    const first = page * PER + 1, last = Math.min(LEVEL_COUNT, first + PER - 1);
    let html = `<div class="lv pg" data-pg="${page - 1}">◀<small>zurück</small></div>`;
    for (let L = first; L <= last; L++) {
      const locked = L > s.unlocked;
      const done = s.best[L] !== undefined;
      html += `<div class="lv ${locked ? 'locked' : ''} ${done ? 'done' : ''}">${locked ? '🔒' : L}<small>${locked ? '' : levelDef(L).name.split(' ')[0]}</small></div>`;
    }
    html += `<div class="lv pg" data-pg="${page + 1}">▶<small>weiter</small></div>`;
    const el = this.screen('levels', { cls: 'menu', body: `<h1>Levelauswahl</h1><div class="hint">Level ${first}–${last} von ${LEVEL_COUNT} · Seite ${page + 1}/${pages}</div><div class="grid">${html}</div><div class="hint" id="lvinfo"></div><div class="hint">B = Zurück</div>` });
    this.show('levels');
    const info = el.querySelector('#lvinfo');
    const tiles = [...el.querySelectorAll('.lv')];
    this.nav = new NavList(tiles, (i) => {
      const pg = tiles[i].dataset.pg;
      if (pg !== undefined) { this.levelSelect(+pg); return; }
      const L = first + i - 1;
      if (L <= s.unlocked) this.game.startLevel(L);
    }, 10);
    const origRender = this.nav.render.bind(this.nav);
    this.nav.render = () => {
      origRender();
      const t = tiles[this.nav.i];
      if (t.dataset.pg !== undefined) { info.innerHTML = t.dataset.pg < page ? 'Vorherige 50 Level' : 'Nächste 50 Level'; return; }
      const L = first + this.nav.i - 1;
      const d = levelDef(L);
      info.innerHTML = L <= s.unlocked ? `<b>Level ${L}: ${d.name}</b> – Boss: ${d.bossName}${s.best[L] !== undefined ? ` · Bestzeit ${fmtTime(s.best[L])}` : ''}` : 'Noch gesperrt';
    };
    this.nav.i = Math.max(1, Math.min(PER, Math.min(s.unlocked, LEVEL_COUNT) - first + 1));
    this.nav.render();
  }

  shop(back) {
    const s = this.game.save;
    const el = this.screen('shop', {
      cls: 'menu', body: `<h1>Shop</h1><div class="stars" style="font-size:24px;margin-bottom:10px">⭐ ${s.stars} Final Stars</div>
      ${SHOP.map((it) => {
        const owned = it.owned && it.owned(s);
        const can = it.can(s);
        const price = owned ? 'gekauft ✔' : can ? `⭐ ${it.cost(s)}` : '—';
        return `<div class="shopitem ${!can ? 'dis' : ''}"><div class="ic">${it.icon}</div><div><div class="nm">${it.name} ${it.level ? `<small>(${it.level(s)})</small>` : ''}</div><div class="ds">${it.desc}</div></div><div class="pr">${price}</div></div>`;
      }).join('')}
      <div class="btn">Zurück</div>
      <div class="hint" id="shopmsg">Final Stars bekommst du für geplatzte Gegner, Bosse und geschaffte Levels.</div><div class="hint">Kaufen: Linksklick · K oder A · 🎮 A — T = Shop verlassen</div>`,
    });
    this.show('shop');
    const items = [...el.querySelectorAll('.shopitem, .btn')];
    this.nav = new NavList(items, (i) => {
      if (i >= SHOP.length) { back(); return; }
      const it = SHOP[i];
      const msg = el.querySelector('#shopmsg');
      if (!it.can(s)) { msg.textContent = 'Nicht verfügbar.'; return; }
      const c = it.cost(s);
      if (s.stars < c) { msg.textContent = `Dir fehlen noch ${c - s.stars} Final Stars.`; return; }
      s.stars -= c;
      it.buy(s);
      this.game.persist();
      this.game.audio.pickup();
      const idx = this.nav.i;
      this.shop(back);
      this.nav.i = idx; this.nav.render();
      this.screens.shop.querySelector('#shopmsg').textContent = `${it.name} gekauft!`;
    });
  }

  // Einstellungen: Musik und LAN-Duell gegen den Bruder
  settings() {
    const s = this.game.save;
    const items = [
      ['mp', `👥 Mehrspieler: ${s.mp ? 'an ✅ (Nachricht kommt, wenn dein Bruder öffnet)' : 'aus'}`],
      ['lanList', '📡 LAN-Spiele – zum Bruder dazu'],
      ['roomHost', '🎮 Duell: Spiel erstellen'],
      ['roomJoin', '🎮 Duell: Spiel beitreten'],
      ['music', `Musik: ${s.music ? 'an' : 'aus'}`],
      ['view', `👁️ Ansicht: ${s.fp ? '1. Person' : '3. Person'}`],
      ['reset', this.resetAsk ? '⚠️ Wirklich? Nochmal drücken = alles weg' : '🔄 Reset: neu anfangen (nur Schleuder, Level 1)'],
      ['back', 'Zurück'],
    ];
    const el = this.screen('settings', { cls: 'menu', body: `<h1>Einstellungen</h1>${items.map(([, t]) => `<div class="btn">${t}</div>`).join('')}
      <div class="hint">👥 Mehrspieler an: Sobald dein Bruder sein Spiel öffnet, erscheint oben eine Nachricht – antippen, und du bist bei ihm.<br>Zusammen spielen: Dein Bruder spielt und drückt im Pausenmenü „📡 Für LAN öffnen“.<br>Du wählst hier „📡 LAN-Spiele“ und klickst auf sein Spiel – du landest direkt neben ihm.</div>` });
    this.show('settings');
    this.nav = new NavList([...el.querySelectorAll('.btn')], (i) => {
      const a = items[i][0], g = this.game;
      if (a === 'back') g.toMenu();
      else if (a === 'music') { s.music = !s.music; g.audio.setMusic(s.music); g.persist(); this.settings(); this.nav.i = 4; this.nav.render(); }
      else if (a === 'reset') {
        if (!this.resetAsk) { this.resetAsk = true; this.settings(); this.nav.i = 6; this.nav.render(); setTimeout(() => { if (this.resetAsk) { this.resetAsk = false; if (this.current === 'settings') { const k = this.nav.i; this.settings(); this.nav.i = k; this.nav.render(); } } }, 5000); }
        else { this.resetAsk = false; g.resetSave(); this.settings(); this.nav.i = 6; this.nav.render(); }
      }
      else if (a === 'view') { s.fp = !s.fp; g.persist(); this.settings(); this.nav.i = 5; this.nav.render(); }
      else if (a === 'mp') { s.mp = !s.mp; g.persist(); g.mpScanT = 0; this.settings(); this.nav.i = 0; this.nav.render(); }
      else { g.menuBack = () => { g.net.close(); this.settings(); g.menuBack = () => g.toMenu(); }; if (a === 'roomHost') this.roomHost(); else if (a === 'lanList') this.lanList(); else this.roomJoin(); }
    });
  }

  // Offene Spiele im Heimnetz anzeigen
  lanList() {
    const g = this.game;
    const el = this.screen('room', { cls: 'menu lan', body: `<h1>📡 LAN-Spiele</h1>
      <div class="hint" id="lanMsg">Suche Spiele im Heimnetz …</div>
      <div id="lanGames"></div>
      <div class="btn" data-a="scan">🔄 Nochmal suchen</div>
      <div class="btn" data-a="code">🔢 Zahl eingeben</div>
      <div class="btn" data-a="back">Zurück</div>` });
    this.show('room');
    const say = (t) => { el.querySelector('#lanMsg').textContent = t; };
    const WN = { fantasy: '🌍 Zufallswelt', selenit: '💎 Selenitturm' };
    let games = [], busy = false;
    const bind = () => {
      const btns = [...el.querySelectorAll('.btn')];
      const i0 = this.nav ? Math.min(this.nav.i, btns.length - 1) : 0;
      this.nav = new NavList(btns, async (i) => {
        const b = btns[i];
        if (b.dataset.g !== undefined) {
          const gm = games[+b.dataset.g];
          if (busy) return;
          busy = true; say('Verbinde …');
          try { await g.net.joinId(gm.id); say('Verbunden! ✅'); } catch (e) { say('Fehler: ' + e.message); } finally { busy = false; }
        } else if (b.dataset.a === 'scan') scan();
        else if (b.dataset.a === 'code') this.roomJoin();
        else if (b.dataset.a === 'back') g.menuBack && g.menuBack();
      });
      this.nav.i = i0; this.nav.render();
    };
    const scan = async () => {
      if (!this.rtcOk()) { say('Hier geht kein Mehrspieler.'); return; }
      if (busy) return;
      busy = true; say('Suche Spiele im Heimnetz …'); el.querySelector('#lanGames').innerHTML = '';
      let res = null;
      try { res = await g.net.scanLan(); } catch (e) { res = null; }
      busy = false;
      if (this.screens.room !== el) return;
      if (res === null) { say('Heimnetz nicht erkennbar (Internet an?). Nimm „Zahl eingeben“.'); bind(); return; }
      games = res.filter((x) => !x.busy);
      el.querySelector('#lanGames').innerHTML = games.map((x, k) => `<div class="btn lanGame" data-g="${k}">▶ Spiel deines Bruders${x.w ? ' · ' + (WN[x.w] || '🌍 Welt') : ''}${x.lvl ? ' · Level ' + (+x.lvl) : ''}${x.code ? ' · Zahl ' + String(x.code).replace(/\D/g, '') : ''}</div>`).join('');
      say(games.length ? 'Klick auf das Spiel deines Bruders:' : 'Kein offenes Spiel gefunden. Dein Bruder: Pause → „📡 Für LAN öffnen“. Dann „Nochmal suchen“.');
      bind();
    };
    bind();
    scan();
  }

  rtcOk() {
    return this.game.net.constructor.available();
  }

  // Spiel erstellen: grosse 4-stellige Zahl anzeigen und warten
  roomHost() {
    const g = this.game;
    const el = this.screen('room', { cls: 'menu lan', body: `<h1>🎮 Spiel erstellen</h1>
      <div class="hint">Sag deinem Bruder diese Zahl:</div>
      <div class="roomcode" id="roomCode">····</div>
      <div class="hint" id="lanMsg">Verbinde mit der Vermittlung …</div>
      <div class="btn" data-a="new">🔄 Neue Zahl</div>
      <div class="btn" data-a="manual">📶 Ohne Internet (Codes austauschen)</div>
      <div class="btn" data-a="back">Zurück</div>` });
    this.show('room');
    const say = (t) => { el.querySelector('#lanMsg').textContent = t; };
    const open = () => {
      if (!this.rtcOk()) { say('Hier geht kein Mehrspieler.'); return; }
      el.querySelector('#roomCode').textContent = '····';
      say('Verbinde mit der Vermittlung …');
      g.net.hostRoom().then((c) => { const R = !!g.net.constructor.room; el.querySelector('#roomCode').textContent = R ? '✅' : c; say(R ? 'Offen! Dein Bruder öffnet das Spiel auf claude.ai → Einstellungen → „📡 LAN-Spiele“ (oder „Mehrspieler: an“). Das Duell startet automatisch.' : 'Warte auf deinen Bruder … Das Duell startet automatisch.'); })
        .catch((e) => say('Fehler: ' + e.message));
    };
    open();
    const btns = [...el.querySelectorAll('.btn')];
    this.nav = new NavList(btns, (i) => {
      const a = btns[i].dataset.a;
      if (a === 'back') g.menuBack && g.menuBack();
      else if (a === 'new') open();
      else { g.net.close(); this.lan('host'); }
    });
  }

  // Spiel beitreten: Zahl eintippen (Tastatur, Touch oder Controller über das Zahlenfeld)
  roomJoin() {
    const g = this.game;
    if (g.net.constructor.room) { this.lanList(); return; }
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✅'];
    const el = this.screen('room', { cls: 'menu lan', body: `<h1>🎮 Spiel beitreten</h1>
      <div class="hint">Zahl deines Bruders eintippen:</div>
      <input class="roomcode" id="roomIn" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="····">
      <div class="keypad">${keys.map((k) => `<div class="btn" data-k="${k}">${k}</div>`).join('')}</div>
      <div class="hint" id="lanMsg"></div>
      <div class="btn" data-a="manual">📶 Ohne Internet (Codes austauschen)</div>
      <div class="btn" data-a="back">Zurück</div>` });
    this.show('room');
    const inp = el.querySelector('#roomIn');
    const say = (t) => { el.querySelector('#lanMsg').textContent = t; };
    let busy = false;
    const go = async () => {
      const c = inp.value.replace(/\D/g, '');
      if (c.length !== 4) { say('Die Zahl hat 4 Ziffern.'); return; }
      if (!this.rtcOk()) { say('Hier geht kein Mehrspieler.'); return; }
      if (busy) return;
      busy = true; say('Verbinde …');
      try { await g.net.joinRoom(c); say('Verbunden! ✅'); } catch (e) { say('Fehler: ' + e.message); } finally { busy = false; }
    };
    inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(0, 4); if (inp.value.length === 4) go(); });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); e.stopPropagation(); });
    const btns = [...el.querySelectorAll('.btn')];
    this.nav = new NavList(btns, (i) => {
      const b = btns[i], k = b.dataset.k, a = b.dataset.a;
      if (k === '⌫') inp.value = inp.value.slice(0, -1);
      else if (k === '✅') go();
      else if (k) { if (inp.value.length < 4) inp.value += k; if (inp.value.length === 4) go(); }
      else if (a === 'back') g.menuBack && g.menuBack();
      else if (a === 'manual') { g.net.close(); this.lan('join'); }
    }, 3);
  }

  lan(mode) {
    const g = this.game, host = mode === 'host';
    const el = this.screen('lan', { cls: 'menu lan', body: host
      ? `<h1>🔌 Spiel erstellen</h1>
        <div class="hint">1. Schick diesen Einladungs-Code deinem Bruder:</div>
        <textarea id="lanOut" readonly>Code wird erzeugt …</textarea>
        <div class="btn" data-a="copy">📋 Code kopieren</div>
        <div class="hint">2. Füge hier seinen Antwort-Code ein:</div>
        <textarea id="lanIn" placeholder="Antwort-Code hier einfügen"></textarea>
        <div class="btn" data-a="paste">📥 Einfügen</div>
        <div class="btn" data-a="go">🔌 Verbinden</div>
        <div class="btn" data-a="back">Zurück</div>
        <div class="hint" id="lanMsg"></div>`
      : `<h1>🔌 Spiel beitreten</h1>
        <div class="hint">1. Füge hier den Einladungs-Code deines Bruders ein:</div>
        <textarea id="lanIn" placeholder="Einladungs-Code hier einfügen"></textarea>
        <div class="btn" data-a="paste">📥 Einfügen</div>
        <div class="btn" data-a="go">✅ Antwort-Code erzeugen</div>
        <div class="hint">2. Schick ihm diesen Antwort-Code zurück – dann startet das Duell:</div>
        <textarea id="lanOut" readonly></textarea>
        <div class="btn" data-a="copy">📋 Code kopieren</div>
        <div class="btn" data-a="back">Zurück</div>
        <div class="hint" id="lanMsg"></div>` });
    this.show('lan');
    const out = el.querySelector('#lanOut'), inp = el.querySelector('#lanIn'), msg = el.querySelector('#lanMsg');
    const say = (t) => { msg.textContent = t; };
    if (typeof RTCPeerConnection !== 'function') say('Dieser Browser kann kein LAN-Duell (WebRTC fehlt).');
    else if (host) g.net.host().then((c) => { out.value = c; say('Code bereit. Kopieren und dem Bruder schicken.'); }).catch((e) => say('Fehler: ' + e.message));
    const btns = [...el.querySelectorAll('.btn')];
    this.nav = new NavList(btns, async (i) => {
      const a = btns[i].dataset.a;
      try {
        if (a === 'back') { g.menuBack && g.menuBack(); }
        else if (a === 'copy') { out.select(); try { await navigator.clipboard.writeText(out.value); } catch (e) { document.execCommand('copy'); } say('Kopiert! ✅'); }
        else if (a === 'paste') { try { inp.value = await navigator.clipboard.readText(); say('Eingefügt.'); } catch (e) { inp.focus(); say('Bitte mit Cmd/Strg+V einfügen.'); } }
        else if (a === 'go') {
          if (!inp.value.trim()) { say('Zuerst den Code einfügen.'); return; }
          if (host) { await g.net.accept(inp.value); say('Verbinde … (beide Geräte im selben WLAN?)'); }
          else { say('Erzeuge Antwort-Code …'); out.value = await g.net.join(inp.value); say('Antwort-Code bereit. Kopieren und zurückschicken – das Duell startet, sobald er ihn einfügt.'); }
        }
      } catch (e) { say('Fehler: ' + e.message); }
    });
  }

  controls() {
    const el = this.screen('controls', {
      cls: 'menu', body: `<h1>Steuerung</h1>
      <div class="controls">
        <b>Aktion</b><b>Xbox-Controller</b><b>Tastatur / Maus</b>
        <span>Laufen</span><span>Linker Stick</span><span>W A S D</span>
        <span>Kamera</span><span>Rechter Stick</span><span>Maus / Pfeiltasten</span>
        <span>Springen / Doppelsprung</span><span>A</span><span>Leertaste</span>
        <span>Rennen</span><span>Linker Stick drücken / X</span><span>Strg</span>
        <span>Ducken (fällt nirgends runter)</span><span>Rechten Stick drücken</span><span>Shift</span>
        <span>Laubbläser hinstellen</span><span>D-Pad →</span><span>O</span>
        <span>Auf Laubbläser steigen / ab</span><span>Y</span><span>F</span>
        <span>Schleuder: Schuss (gerade)</span><span>RT</span><span>Linke Maustaste</span>
        <span>Zielfernrohr (Schleuder / Sniper) · Sense-Boost</span><span>LT</span><span>Rechte Maustaste</span>
        <span>Handgranate</span><span>RB</span><span>G</span>
        <span>Schild (halten)</span><span>LB</span><span>C</span>
        <span>Hinlegen / Aufstehen</span><span>B</span><span>M</span>
        <span>Waffe wechseln</span><span>D-Pad ↑</span><span>1/2 Schleuder · 3 Sniper · 4 AR · 5 Blitz · 6 Pistolen · 7 Sense · 8 Energie-AR · 9 Giga · 0 Furz · − Hyper-Sniper · = RPG · B Minigun · H Hyper-Minigun · L Raketen-Sniper · U Revolver (1/R = nachladen) · I Netzkanone · Y Nunchaku · , Sterne-Pistole · . Bauen · Ö Lenk-RPG · ^ 1./3. Person · Tab · Mausrad</span>
        <span>Steinrad (Steinsorte)</span><span>D-Pad ↓ halten + rechter Stick</span><span>V halten + Pfeile/Maus</span>
        <span>Ballon ein-/aussteigen</span><span>Y</span><span>F</span>
        <span>Ballon: Bordgeschütz</span><span>RT halten</span><span>Linke Maustaste</span>
        <span>Ballon steigen / sinken</span><span>A / B</span><span>Leertaste / C</span>
        <span>Pause</span><span>Menü-Taste</span><span>Esc / P</span>
        <span>Musik an/aus</span><span>View-Taste</span><span>N</span>
      </div>
      <div class="hint">Trampoline schleudern dich auf die Dächer – A halten für extra Höhe!</div>
      <div class="btn" style="margin-top:16px">Zurück</div>`,
    });
    this.show('controls');
    this.nav = new NavList([...el.querySelectorAll('.btn')], () => this.game.toMenu());
  }

  backpack() {
    const g = this.game, G = g.gadgets, s = g.save;
    const inChest = s.chest || [];
    const list = GITEMS.filter((it) => G.owned(it.id) && !inChest.includes(it.id));
    const items = [['close', '✖ Schliessen']];
    for (const it of list) {
      let st = '';
      if (it.type === 'use') st = `×${s['g_' + it.id] || 0}`;
      else if (it.type === 'passive') st = G.passiveOn(it.id) ? '✅ an' : '⬜ aus';
      else if (g.weapon === it.id) st = '✋ in der Hand';
      items.push([it.id, `${it.icon} ${it.name} <span style="opacity:.7">${st}</span>`]);
    }
    const missing = GITEMS.length - GITEMS.filter((it) => G.owned(it.id)).length;
    const body = `<h1>🎒 Rucksack</h1><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px">${items.map(([, t]) => `<div class="btn" style="margin:0;font-size:17px">${t}</div>`).join('')}</div>`
      + `<div style="opacity:.65;margin-top:8px;font-size:14px">${list.length ? 'Antippen = in die Hand nehmen · passive Items an/aus' : 'Noch keine Items – kauf welche im Shop!'}${missing ? ` · ${missing} weitere Items im Shop` : ''}</div>`;
    const el = this.screen('backpack', { cls: 'menu', body: `<div style="max-height:88vh;overflow-y:auto;width:min(980px,94vw)">${body}</div>` });
    this.show('backpack');
    this.nav = new NavList([...el.querySelectorAll('.btn')], (i) => {
      const id = items[i][0];
      if (id === 'close') { g.resume(); return; }
      const it = GITEMS.find((x) => x.id === id);
      G.select(id);
      if (it.type === 'passive') this.backpack(); else g.resume();
    });
  }

  chest() {
    const g = this.game;
    const N = { ...Object.fromEntries(GITEMS.map((g) => [g.id, `${g.icon} ${g.name}`])), rar: '🎖️ Echte AR', sniper: '🎯 Sniper', ar: '⚡ AR', blitz: '🌩️ Blitzkanone', pistols: '💠 Energie-Pistolen', scythe: '🌙 Boost-Sense', ear: '✴️ Energie-AR', giga: '🔱 Giga-Pistole', fart: '💨 Furzkanone', hsniper: '🔭 Hyper-Sniper', rpg: '🧨 Hyper-RPG', grpg: '🛰️ Lenk-RPG', minigun: '🌀 Minigun', hmini: '💫 Hyper-Minigun', bsniper: '💥 Raketen-Sniper', revolver: '🔫 Revolver', netgun: '🕸️ Netzkanone', nunchaku: '🥢 Nunchaku', spistol: '🌟 Sterne-Pistole', potion: '🧪 Unsichtbarkeitstrank' };
    const inChest = g.save.chest || [];
    const all = g.chestOwned();
    const carry = all.filter((id) => !inChest.includes(id)), stored = all.filter((id) => inChest.includes(id));
    const items = [['close', '✖ Truhe schliessen']];
    for (const id of carry) items.push([id, `${N[id]} <span style="opacity:.7">→ hineinlegen</span>`]);
    for (const id of stored) items.push([id, `${N[id]} <span style="opacity:.7">← herausnehmen</span>`]);
    const sec = (t) => `<h2 style="margin:10px 0 4px">${t}</h2>`;
    let body = `<h1>🧰 Truhe</h1>`;
    body += `<div class="btn">${items[0][1]}</div>`;
    body += sec(`🎒 Dabei (${carry.length})`) + (carry.length ? '' : '<div style="opacity:.7">Nur Schleuder und Bauen</div>');
    for (let i = 1; i <= carry.length; i++) body += `<div class="btn">${items[i][1]}</div>`;
    body += sec(`🧰 In der Truhe (${stored.length})`) + (stored.length ? '' : '<div style="opacity:.7">leer</div>');
    for (let i = carry.length + 1; i < items.length; i++) body += `<div class="btn">${items[i][1]}</div>`;
    const el = this.screen('chest', { cls: 'menu', body: `<div style="max-height:86vh;overflow-y:auto">${body}<div style="opacity:.6;margin-top:8px;font-size:14px">Schleuder und Bauen bleiben immer dabei. Waffen in der Truhe kann man im Spiel nicht wählen, bis man sie wieder herausnimmt.</div></div>` });
    this.show('chest');
    this.nav = new NavList([...el.querySelectorAll('.btn')], (i) => {
      const id = items[i][0];
      if (id === 'close') { g.resume(); return; }
      g.chestToggle(id);
      this.chest();
    });
  }

  pause() {
    const g = this.game;
    const items = [['resume', 'Weiter'], ['restart', 'Level neu starten'], ['controls', 'Steuerung'], ['menu', 'Hauptmenü']];
    if (!g.duel || true) items.splice(1, 0, ['backpack', '🎒 Rucksack – Items wählen (T)']);
    items.splice(1, 0, ['view', `👁️ Ansicht: ${g.save.fp ? '1. Person' : '3. Person'} (Taste ^)`]);
    if (!g.duel && g.mpInvite) items.splice(1, 0, ['mpjoin', '👥 Zum Bruder ins Spiel']);
    if (!g.duel) items.splice(1, 0, ['lan', g.net.code ? (g.net.constructor.room ? '📡 Spiel ist offen ✅' : `📡 LAN ist offen · Zahl ${g.net.code}`) : '📡 Für LAN öffnen (Bruder kommt dazu)']);
    const el = this.screen('pause', { cls: 'menu', body: `<h1>Pause</h1>${items.map(([, t]) => `<div class="btn">${t}</div>`).join('')}` });
    this.show('pause');
    this.nav = new NavList([...el.querySelectorAll('.btn')], (i) => this.game.pauseAction(items[i][0]));
  }

  result(r) {
    const items = r.won
      ? [['next', r.L >= LEVEL_COUNT ? 'Zum Hauptmenü' : `Weiter zu Level ${r.L + 1}`], ['shop', 'Shop'], ['retry', 'Nochmal'], ['menu', 'Hauptmenü']]
      : [['retry', 'Nochmal versuchen'], ['shop', 'Shop'], ['menu', 'Hauptmenü']];
    const el = this.screen('result', {
      cls: 'menu', body: r.won
        ? `<h1>${r.L >= LEVEL_COUNT ? 'FINALNIGHT GESCHAFFT!' : 'Level geschafft!'}</h1>
        <h2>${r.bossName} ist geplatzt! 🎉</h2>
        <div style="font-size:20px;line-height:1.6;margin-bottom:14px;text-align:center">
          Zeit: <b>${fmtTime(r.time)}</b>${r.newBest ? ' <span class="stars">Neue Bestzeit!</span>' : ''}<br>
          Gegner geplatzt: <b>${r.popped}</b><br>
          ${r.lines.map((l) => `${l[0]}: <span class="stars">+${l[1]} ⭐</span>`).join('<br>')}<br>
          <b>Total: <span class="stars">+${r.stars} ⭐</span></b> (jetzt ${this.game.save.stars})
        </div>${items.map(([, t]) => `<div class="btn">${t}</div>`).join('')}`
        : `<h1>Schwindlig!</h1><h2>Dir sind die Herzen ausgegangen.</h2>
        <div style="font-size:19px;margin-bottom:14px">Gesammelte Sterne bleiben dir: <span class="stars">+${r.stars} ⭐</span>. Tipp: Im Shop gibt es mehr Herzen.</div>
        ${items.map(([, t]) => `<div class="btn">${t}</div>`).join('')}`,
    });
    this.show('result');
    this.nav = new NavList([...el.querySelectorAll('.btn')], (i) => this.game.resultAction(items[i][0]));
  }

  // ---------- HUD ----------
  buildHud() {
    this.hud = $(`<div id="hud">
      <div class="hurt"></div>
      <div class="scope"><div class="dot"></div></div>
      <div class="bossmark"><div class="barrow">➤</div><div class="blabel"></div></div>
      <div class="hearts"></div>
      <div class="topright"><div class="lvname"></div><div class="stars starcount"></div><div class="enemies"></div><div class="time"></div></div>
      <div class="bossbar"><div class="bname"></div><div class="bar"><div class="fill"></div></div></div>
      <div class="cross"></div>
      <div class="aimbox">
        <div class="gauge"><div>Nachladen</div><div class="bar"><div class="fill tfill"></div></div></div>
        <div class="weapon"></div>
        <div class="gauge"><div class="clabel">Kurve</div><div class="bar"><div class="cfill"></div><div class="mid"></div></div></div>
      </div>
      <div class="battery"><div>🎈 Laubbläser-Akku</div><div class="bar"><div class="fill"></div></div></div>
      <div class="wheel">${STONE_ORDER.map((k, i) => `<div class="seg s${i}" data-k="${k}"><div class="ic">${STONES[k].icon}</div><div class="nm">${STONES[k].name}</div><div class="ct"></div></div>`).join('')}<div class="hub">Steinrad</div></div>
      <div class="prompt"></div>
      <div class="toast"></div>
      <div class="banner"><div class="t1"></div><div class="t2"></div><div class="t3"></div></div>
      <div class="mini"></div>
    </div>`);
    this.root.appendChild(this.hud);
    const q = (s) => this.hud.querySelector(s);
    this.h = {
      hearts: q('.hearts'), lv: q('.lvname'), stars: q('.starcount'), enemies: q('.enemies'), time: q('.time'),
      boss: q('.bossbar'), bname: q('.bname'), bfill: q('.bossbar .fill'), tfill: q('.tfill'), cfill: q('.cfill'), clabel: q('.clabel'),
      weapon: q('.weapon'), battery: q('.battery'), bat: q('.battery .fill'), prompt: q('.prompt'), toast: q('.toast'),
      banner: q('.banner'), b1: q('.banner .t1'), b2: q('.banner .t2'), b3: q('.banner .t3'), scope: q('.scope'), bmark: q('.bossmark'), barrow: q('.bossmark .barrow'), blabel: q('.bossmark .blabel'), hurt: q('.hurt'),
      cross: q('.cross'), mini: q('.mini'), aim: q('.aimbox'), wheel: q('.wheel'), segs: [...this.hud.querySelectorAll('.wheel .seg')],
    };
    this._lastHearts = '';
  }

  showHud(v) { this.hud.classList.toggle('show', v); }

  toast(text, t = 1.6) {
    this.h.toast.textContent = text;
    this.h.toast.style.opacity = 1;
    this.toastT = t;
  }

  banner(a, b, c, t = 5) {
    this.h.b1.textContent = a; this.h.b2.textContent = b; this.h.b3.textContent = c;
    this.h.banner.style.opacity = 1;
    this.bannerT = t;
  }

  hurtFlash() { this.h.hurt.style.opacity = 1; setTimeout(() => { this.h.hurt.style.opacity = 0; }, 160); }

  updateHud(dt, st) {
    const h = this.h;
    // Lebensbalken unten links (150 Herzen)
    const key = `${st.hearts}/${st.maxHearts}`;
    if (key !== this._lastHearts) {
      this._lastHearts = key;
      const f = Math.max(0, Math.min(1, st.hearts / st.maxHearts));
      if (!h.hearts.firstChild) h.hearts.innerHTML = '<div class="hbar"><div class="hfill"></div><div class="htxt"></div></div>';
      const fill = h.hearts.querySelector('.hfill');
      fill.style.width = `${f * 100}%`;
      fill.style.background = f > 0.5 ? '#e63946' : f > 0.25 ? '#ff8c1a' : '#ffd23f';
      h.hearts.querySelector('.htxt').textContent = `❤️ ${Math.ceil(st.hearts)} / ${st.maxHearts}`;
    }
    h.lv.textContent = st.levelName;
    h.stars.textContent = `⭐ ${st.stars}`;
    h.enemies.textContent = `Soldaten: ${st.enemiesLeft}`;
    h.time.textContent = fmtTime(st.time);
    h.boss.style.display = st.boss ? 'block' : 'none';
    if (st.boss) {
      h.bname.textContent = `👑 ${st.boss.name}`;
      h.bfill.style.width = `${(100 * st.boss.hearts) / st.boss.max}%`;
    }
    h.tfill.style.width = `${st.tension * 100}%`;
    const c = st.curve;
    h.cfill.style.left = c < 0 ? `${50 + c * 50}%` : '50%';
    h.cfill.style.width = `${Math.abs(c) * 50}%`;
    h.cfill.style.background = c < 0 ? '#8ecae6' : '#ffd166';
    h.clabel.textContent = c === 0 ? 'Kurve: gerade' : `Kurve: ${c < 0 ? '◀ links' : 'rechts ▶'} ${Math.round(Math.abs(c) * 100)}%`;
    h.weapon.textContent = (st.gtext || '').replace(/GADGET:.*/, '') + (st.invis ? `👻 Unsichtbar ${Math.floor(st.invis / 60)}:${String(st.invis % 60).padStart(2, '0')} · ` : '') + ((st.gtext || '').includes('GADGET:') ? st.gtext.split('GADGET:')[1] : st.weapon === 'rar' && st.rar ? `🎖️ Echte AR ${st.rar.re ? `🔄 Magazinwechsel ${Math.round(st.rar.k * 100)}%` : `${st.rar.mag}/30`} · 📦 ${st.rar.ammo.toLocaleString('de-CH')}` : st.weapon === 'potion' ? `🧪 Unsichtbarkeitstrank ×${st.potions} (Linksklick = trinken · 8 Min.)` : st.weapon === 'revolver' && st.rev ? `🔫 Revolver ${st.rev.re ? '🔄 lädt …' : `${st.rev.mag}/6`} · 📦 ${st.rev.ammo.toLocaleString('de-CH')}` : st.weapon === 'grpg' ? '🛰️ Lenk-RPG (Rakete folgt dem Fadenkreuz · 7 m)' : st.weapon === 'build' ? `🪵 Bauen: ${st.buildPiece || ''} (Rechtsklick/LT = wechseln)` : st.weapon === 'nunchaku' ? '🥢 Nunchaku (halten = wirbeln · wehrt Schüsse ab)' : st.weapon === 'spistol' ? '🌟 Sterne-Pistole (10 000 ⭐ pro Kill · Boss 10)' : st.weapon === 'netgun' ? '🕸️ Netzkanone (fängt alle im Umkreis von 4 m)' : st.weapon === 'pistols' ? '💠 Energie-Pistolen (100/s · durch Wände · Zielfernrohr)' : st.weapon === 'bsniper' ? '💥 Raketen-Sniper (5/s · Explosion 7 m · Boss 4)' : st.weapon === 'hmini' ? '💫 Hyper-Minigun (30/s · 1 Schuss · Boss 5)' : st.weapon === 'minigun' ? '🌀 Minigun (30/s · 3 Treffer · Boss 40)' : st.weapon === 'hsniper' ? '🔭 Hyper-Sniper (1 Schuss · Boss 3)' : st.weapon === 'rpg' ? '🧨 Hyper-RPG (Explosion 7 m · Boss 4)' : st.weapon === 'giga' ? '🔱 Giga-Pistole (∞ Schuss/s · 1 Schuss · Boss 2 s)' : st.weapon === 'fart' ? '💨 Furzkanone (2 Schuss · Boss 10)' : st.weapon === 'ear' ? '✴️ Energie-AR (1 Schuss · Boss 5 · Zielfernrohr)' : st.weapon === 'scythe' ? '🌙 Boost-Sense (5 Hiebe · Boss 10 · Zielen = Boost)' : st.weapon === 'blitz' ? '🌩️ Blitzkanone (2 Treffer · Boss 10 · prallt ab · blendet)' : st.weapon === 'pistols' ? '💠 Energie-Pistolen (100/s · 2 Treffer · Boss 10)' : st.weapon === 'cannon' ? '💥 Bordgeschütz (1 Schuss · Boss 10)' : st.weapon === 'sword' ? '🗡️ Schwert (5 Hiebe · Boss 10)' : st.weapon === 'sniper' ? '🎯 Sniper (Kopf 1 · Bauch 2 · Bein 5)' : st.weapon === 'ar' ? '⚡ AR (1 s draufhalten)' : `🪃 Schleuder (Zielfernrohr · ${st.dmg > 1 ? 1 : 2} Schuss)`) + (st.ammo !== null ? ` · 📦 ${st.ammo}` : '') + (st.weapon === 'sling' ? ` · ${STONES[st.stone].icon} ${STONES[st.stone].name}${st.stoneCount !== null ? ' ×' + st.stoneCount : ''}` : '');
    h.cfill.parentElement.parentElement.style.display = 'none';
    h.wheel.style.display = st.wheel ? 'block' : 'none';
    if (st.wheel) {
      for (const el of h.segs) {
        const k = el.dataset.k;
        el.classList.toggle('sel', k === st.wheel);
        el.classList.toggle('empty', k !== 'kiesel' && st.stones[k] <= 0);
        el.querySelector('.ct').textContent = k === 'kiesel' ? '∞' : `×${st.stones[k]}`;
      }
    }
    h.scope.style.display = st.scope ? 'block' : 'none';
    // Boss-Anzeige: über dem Boss oder als Pfeil am Bildrand
    const bm = st.bossMark;
    if (bm && !st.scope) {
      h.bmark.style.display = 'flex';
      h.bmark.style.left = `${bm.x * 100}%`;
      h.bmark.style.top = `${bm.y * 100}%`;
      h.barrow.style.display = bm.inside ? 'none' : 'block';
      h.barrow.style.transform = `rotate(${bm.ang}rad)`;
      h.blabel.textContent = `${bm.label} ${bm.dist} m`;
    } else h.bmark.style.display = 'none';
    h.cross.style.display = st.scope ? 'none' : 'block';
    h.aim.style.display = st.scope ? 'none' : 'flex';
    h.battery.style.display = st.battery !== null ? 'block' : 'none';
    if (st.battery !== null) h.bat.style.width = `${st.battery * 100}%`;
    if (st.prompt) { h.prompt.style.display = 'block'; h.prompt.textContent = st.prompt; } else h.prompt.style.display = 'none';
    h.mini.textContent = st.device === 'touch' ? '' : st.device === 'gamepad' ? '🎮 Controller' : '⌨️ Tastatur/Maus – Klick ins Bild für Maussteuerung';
    if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) h.toast.style.opacity = 0; }
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) h.banner.style.opacity = 0; }
  }
}

export function fmtTime(t) {
  const m = Math.floor(t / 60), s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
