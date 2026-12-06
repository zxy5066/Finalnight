import { Peer } from 'peerjs';

// Einfacher Weg: 4-stelliger Raumcode. Ein öffentlicher Vermittlungsserver (PeerJS) bringt die
// beiden Geräte nur zusammen; danach läuft das Spiel direkt zwischen den Geräten.
// Fallback: LAN-Verbindung ohne Server: WebRTC-Datenkanal, die Verbindungsdaten werden einmal als Code
// ausgetauscht (kopieren und z. B. per AirDrop/Nachricht schicken). Kein Internet nötig, wenn
// beide Geräte im selben WLAN sind.

const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = (str) => { str = str.replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; const s = atob(str); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };

async function pack(obj) {
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (typeof CompressionStream === 'function') {
    const cs = new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return 'FNZ' + b64(new Uint8Array(await new Response(cs).arrayBuffer()));
  }
  return 'FNJ' + b64(raw);
}
async function unpack(code) {
  code = code.replace(/\s+/g, '');
  const kind = code.slice(0, 3), data = unb64(code.slice(3));
  if (kind === 'FNZ') {
    const ds = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return JSON.parse(new TextDecoder().decode(await new Response(ds).arrayBuffer()));
  }
  if (kind === 'FNJ') return JSON.parse(new TextDecoder().decode(data));
  throw new Error('Das ist kein Finalnight-Code');
}
// SDP verkleinern: nur die nötigen Zeilen
const slim = (sdp) => sdp.split('\r\n').filter((l) => !/^a=(extmap|rtcp-fb|ssrc|msid|max-message-size)/.test(l)).join('\r\n');

export class Net {
  // Auf claude.ai: Echtzeit-Raum der Seite (alle, die das Spiel gerade offen haben)
  static room = null;
  static useRoom(r) { Net.room = r; if (Net._inst) Net._inst._roomInit(); }
  static available() {
    if (Net.room) return true;
    try { const pc = new RTCPeerConnection(); pc.close(); return true; } catch (e) { return false; }
  }
  static PREFIX = 'finalnight-duell-';
  static signal = null; // Tests: eigener Vermittlungsserver

  constructor() {
    this.pc = null; this.dc = null; this.connected = false; this.isHost = false;
    this.onMessage = () => {}; this.onOpen = () => {}; this.onClose = () => {};
    Net._inst = this;
    if (Net.room) this._roomInit();
  }

  _pc() {
    this.close();
    const pc = new RTCPeerConnection({ iceServers: [] });
    this.pc = pc;
    pc.onconnectionstatechange = () => { if (['failed', 'closed', 'disconnected'].includes(pc.connectionState) && this.connected) { this.connected = false; this.onClose(); } };
    return pc;
  }

  _bind(dc) {
    this.dc = dc;
    dc.onopen = () => { this.connected = true; this.onOpen(); };
    dc.onclose = () => { if (this.connected) { this.connected = false; this.onClose(); } };
    dc.onmessage = (e) => { try { this.onMessage(JSON.parse(e.data)); } catch (err) { /* ignorieren */ } };
  }

  _gather(pc) {
    return new Promise((res) => {
      if (pc.iceGatheringState === 'complete') return res();
      const done = () => { if (pc.iceGatheringState === 'complete') res(); };
      pc.addEventListener('icegatheringstatechange', done);
      setTimeout(res, 4000);
    });
  }

  // Spieler 1: Spiel erstellen -> Einladungs-Code
  async host() {
    this.isHost = true;
    const pc = this._pc();
    this._bind(pc.createDataChannel('fn', { ordered: true }));
    await pc.setLocalDescription(await pc.createOffer());
    await this._gather(pc);
    return pack({ t: 'o', s: slim(pc.localDescription.sdp) });
  }

  // Spieler 1: Antwort-Code des Bruders einfügen
  async accept(code) {
    const a = await unpack(code);
    if (a.t !== 'a') throw new Error('Das ist kein Antwort-Code');
    await this.pc.setRemoteDescription({ type: 'answer', sdp: a.s });
  }

  // Spieler 2: Einladungs-Code einfügen -> Antwort-Code
  async join(code) {
    this.isHost = false;
    const o = await unpack(code);
    if (o.t !== 'o') throw new Error('Das ist kein Einladungs-Code');
    const pc = this._pc();
    pc.ondatachannel = (e) => this._bind(e.channel);
    await pc.setRemoteDescription({ type: 'offer', sdp: o.s });
    await pc.setLocalDescription(await pc.createAnswer());
    await this._gather(pc);
    return pack({ t: 'a', s: slim(pc.localDescription.sdp) });
  }

  // ---- Raumcode (einfach) ----
  _peer(id) {
    const opt = Object.assign({ debug: 0 }, Net.signal || {});
    return id ? new Peer(id, opt) : new Peer(opt);
  }

  _bindConn(conn) {
    this.conn = conn;
    conn.on('open', () => {
      this.connected = true;
      this.onOpen();
      // Vermittlung wird nicht mehr gebraucht
      try { if (this.peer) this.peer.disconnect(); if (this.lanPeer) this.lanPeer.disconnect(); } catch (e) { /* */ }
    });
    conn.on('data', (d) => { try { this.onMessage(typeof d === 'string' ? JSON.parse(d) : d); } catch (e) { /* */ } });
    conn.on('close', () => { if (this.connected) { this.connected = false; this.onClose(); } });
  }

  // Öffentliche IP des Heimnetzes per STUN: gleiche IP = gleiches WLAN/Haus
  static publicIp() {
    return new Promise((res) => {
      let pc;
      try { pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' }] }); } catch (e) { res(null); return; }
      let done = false;
      const fin = (ip) => { if (done) return; done = true; try { pc.close(); } catch (e) { /* */ } res(ip); };
      pc.createDataChannel('x');
      pc.onicecandidate = (e) => {
        if (!e.candidate) { fin(null); return; }
        const m = / ([0-9a-f.:]+) \d+ typ srflx/.exec(e.candidate.candidate);
        if (m) fin(m[1]);
      };
      pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(() => fin(null));
      setTimeout(() => fin(null), 5000);
    });
  }

  static async lanIds() {
    if (Net._lanBase === undefined) {
      const ip = await Net.publicIp();
      if (!ip) Net._lanBase = null;
      else { let h = 5381; for (const c of ip) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; Net._lanBase = Net.PREFIX + 'lan-' + h.toString(36) + '-'; }
    }
    return Net._lanBase ? [1, 2, 3, 4].map((k) => Net._lanBase + k) : [];
  }

  // Eingehende Verbindung: kurze Anfrage („wer spielt hier?“) oder echter Beitritt
  _incoming(conn) {
    const md = conn.metadata || {};
    if (md.probe) {
      conn.on('open', () => { conn.send({ t: 'info', ...(this.info ? this.info() : {}), code: this.code, busy: !!this.conn }); setTimeout(() => { try { conn.close(); } catch (e) { /* */ } }, 1500); });
      return;
    }
    if (this.conn) { conn.on('open', () => conn.close()); return; }
    this._bindConn(conn);
  }

  // Spieler 1: Spiel öffnen -> 4-stelliger Code; zusätzlich im Heimnetz sichtbar
  hostRoom(tries = 5) {
    if (Net.room) { this._roomInit(); this._roomReset(); this.isHost = true; this.r.hosting = true; this.code = 'claude'; this._rPub(); return Promise.resolve('claude'); }
    this.close();
    this.isHost = true;
    const code = String(1000 + Math.floor(Math.random() * 9000));
    return new Promise((res, rej) => {
      const peer = this._peer(Net.PREFIX + code);
      this.peer = peer;
      peer.on('open', () => { this.code = code; res(code); this._announce(); });
      peer.on('connection', (conn) => this._incoming(conn));
      peer.on('error', (e) => {
        if (e.type === 'unavailable-id' && tries > 0) { this.hostRoom(tries - 1).then(res, rej); return; }
        if (!this.connected) rej(new Error(Net.errText(e)));
      });
    });
  }

  // Zweite Kennung im Heimnetz (Slot 1–4), damit der Bruder das Spiel in der Liste sieht
  async _announce() {
    const ids = await Net.lanIds();
    const myPeer = this.peer;
    for (const id of ids) {
      if (this.peer !== myPeer) return;
      const ok = await new Promise((res) => {
        const lp = this._peer(id);
        lp.on('open', () => { this.lanPeer = lp; res(true); });
        lp.on('connection', (conn) => this._incoming(conn));
        lp.on('error', (e) => { if (e.type === 'unavailable-id') { lp.destroy(); res(false); } });
        setTimeout(() => res(false), 6000);
      });
      if (ok) return;
    }
  }

  // Spieler 2: offene Spiele im Heimnetz suchen
  async scanLan() {
    if (Net.room) { this._roomInit(); return this.r.list.slice(); }
    const ids = await Net.lanIds();
    if (!ids.length) return null;
    // eigene Such-Kennung, stört eine bestehende Verbindung nicht
    const peer = this._peer();
    const gone = new Set(), info = {};
    await new Promise((res) => {
      const check = () => { if (ids.every((id) => gone.has(id) || info[id])) res(); };
      peer.on('open', () => {
        for (const id of ids) {
          const c = peer.connect(id, { metadata: { probe: 1 }, serialization: 'json' });
          c.on('data', (d) => { if (d && d.t === 'info') info[id] = d; try { c.close(); } catch (e) { /* */ } check(); });
        }
        setTimeout(res, 9500);
      });
      // Der Vermittler meldet sofort, welche Kennungen es nicht gibt
      peer.on('error', (e) => {
        if (e.type === 'peer-unavailable') { const m = /peer (\S+)/.exec(e.message || ''); if (m) gone.add(m[1]); check(); }
        else res();
      });
      setTimeout(res, 12000);
    });
    let found = peer.open ? ids.filter((id) => !gone.has(id)).map((id) => ({ ...(info[id] || {}), id })) : [];
    // Wenn sich Spiele gemeldet haben, nur diese zeigen
    if (found.some((f) => f.t === 'info')) found = found.filter((f) => f.t === 'info');
    try { peer.destroy(); } catch (e) { /* */ }
    return found;
  }

  // Spieler 2: Code eingeben -> verbinden
  joinRoom(code) { return this.joinId(Net.PREFIX + code); }

  joinId(id) {
    if (Net.room) {
      this._roomInit(); this._roomReset();
      this.isHost = false; this.r.want = id; this._rPub();
      return new Promise((res, rej) => {
        const t0 = Date.now();
        const iv = setInterval(() => {
          if (this.connected) { clearInterval(iv); res(); }
          else if (Date.now() - t0 > 15000 || this.r.want !== id) { clearInterval(iv); if (this.r.want === id) this._roomReset(); rej(new Error('Dein Bruder antwortet nicht – hat er „Für LAN öffnen“ gedrückt?')); }
        }, 200);
      });
    }
    this.close();
    this.isHost = false;
    return new Promise((res, rej) => {
      const peer = this._peer();
      this.peer = peer;
      peer.on('open', () => {
        const conn = peer.connect(id, { reliable: true, serialization: 'json', metadata: { join: 1 } });
        this._bindConn(conn);
        conn.on('open', () => res());
      });
      peer.on('error', (e) => { if (!this.connected) rej(new Error(Net.errText(e))); });
      setTimeout(() => { if (!this.connected) rej(new Error('Keine Verbindung – ist das Spiel noch offen?')); }, 30000);
    });
  }

  static errText(e) {
    if (e.type === 'peer-unavailable') return 'Kein Spiel mit diesem Code gefunden.';
    if (e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error') return 'Vermittlung nicht erreichbar – Internet an? Sonst „Ohne Internet“ nehmen.';
    if (e.type === 'browser-incompatible') return 'Dieser Browser kann kein Duell (WebRTC fehlt).';
    return e.message || String(e.type);
  }

  // ---------- claude.ai-Raum ----------
  // Alles läuft über die eigene „presence“ (jeder darf sie setzen, auch Betrachter):
  // st = letzter Zustand, ev = noch nicht bestätigte Ereignisse, ack = zuletzt gelesenes Ereignis des Partners
  _roomInit() {
    if (this._rInit) return;
    this._rInit = true;
    this.r = { seq: 0, ev: [], ack: 0, st: null, stK: 0, lastK: -1, partner: null, want: null, hosting: false, me: null, list: [] };
    Net.room.onPeers((ch) => this._roomPeers(ch), () => {});
  }

  _rPub() {
    const R = this.r;
    const fn = (R.hosting || R.want || R.partner) ? { v: 1, open: R.hosting && !R.partner, info: this.info ? this.info() : null, to: R.partner || R.want || null, ev: R.ev, ack: R.ack, st: R.st } : null;
    Net.room.presence({ fn }).catch(() => {});
  }

  _roomPeers(ch) {
    const R = this.r;
    for (const p of ch.peers) if (p.sameTab) R.me = p.peer;
    R.list = ch.peers.filter((p) => !p.sameTab && p.kind === 'viewer' && p.presence && p.presence.fn && p.presence.fn.open)
      .map((p) => ({ t: 'info', id: p.peer, ...(p.presence.fn.info || {}) }));
    if (R.partner && ch.left.some((p) => p.peer === R.partner)) { this._roomEnd(); return; }
    for (const p of ch.peers) {
      if (p.sameTab) continue;
      const f = p.presence && p.presence.fn;
      if (!f) { if (p.peer === R.partner && this.connected) this._roomEnd(); continue; }
      if (!R.partner && R.me && f.to === R.me && ((R.hosting && !this.connected) || R.want === p.peer)) {
        R.partner = p.peer; R.want = null;
        this.connected = true;
        this._rPub();
        this.onOpen();
      }
      if (p.peer !== R.partner || !this.connected) continue;
      if (typeof f.ack === 'number' && R.ev.length && R.ev[0][0] <= f.ack) { R.ev = R.ev.filter((e) => e[0] > f.ack); this._rPub(); }
      if (Array.isArray(f.ev)) {
        let moved = false;
        for (const e of f.ev) {
          if (!Array.isArray(e) || typeof e[0] !== 'number' || e[0] <= R.ack) continue;
          R.ack = e[0]; moved = true;
          try { this.onMessage(e[1]); } catch (err) { /* */ }
          if (!this.connected) return;
        }
        if (moved) this._rPub();
      }
      if (f.st && f.st.k !== R.lastK) { R.lastK = f.st.k; try { this.onMessage(f.st); } catch (err) { /* */ } }
    }
  }

  _roomEnd() {
    const was = this.connected;
    this._roomReset();
    if (was) this.onClose();
  }

  _roomReset() {
    const R = this.r;
    Object.assign(R, { seq: 0, ev: [], ack: 0, st: null, lastK: -1, partner: null, want: null, hosting: false });
    this.connected = false; this.code = null;
    this._rPub();
  }

  _roomSend(obj) {
    const R = this.r;
    if (obj.t === 's') R.st = { ...obj, k: ++R.stK };
    else {
      R.ev.push([++R.seq, obj]);
      // Platz in der presence (4 KiB): zuerst alte Schüsse weglassen
      while (JSON.stringify(R.ev).length + 900 > 3800) {
        const i = R.ev.findIndex((e) => e[1].t === 'shot');
        if (i < 0) { R.ev.shift(); continue; }
        R.ev.splice(i, 1);
      }
    }
    this._rPub();
  }

  send(obj) {
    if (Net.room && this.r && this.connected) { this._roomSend(obj); return; }
    if (this.conn && this.conn.open) { this.conn.send(obj); return; }
    if (this.dc && this.dc.readyState === 'open') this.dc.send(JSON.stringify(obj));
  }

  close() {
    if (Net.room && this.r) { this._roomReset(); return; }
    this.connected = false;
    try { if (this.conn) this.conn.close(); } catch (e) { /* */ }
    try { if (this.peer) this.peer.destroy(); } catch (e) { /* */ }
    try { if (this.lanPeer) this.lanPeer.destroy(); } catch (e) { /* */ }
    this.conn = null; this.peer = null; this.lanPeer = null; this.code = null;
    try { if (this.dc) this.dc.close(); } catch (e) { /* */ }
    try { if (this.pc) this.pc.close(); } catch (e) { /* */ }
    this.dc = null; this.pc = null;
  }
}
