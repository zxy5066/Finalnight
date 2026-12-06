// LAN-Verbindung ohne Server: WebRTC-Datenkanal, die Verbindungsdaten werden einmal als Code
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
  constructor() {
    this.pc = null; this.dc = null; this.connected = false; this.isHost = false;
    this.onMessage = () => {}; this.onOpen = () => {}; this.onClose = () => {};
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

  send(obj) { if (this.dc && this.dc.readyState === 'open') this.dc.send(JSON.stringify(obj)); }

  close() {
    this.connected = false;
    try { if (this.dc) this.dc.close(); } catch (e) { /* */ }
    try { if (this.pc) this.pc.close(); } catch (e) { /* */ }
    this.dc = null; this.pc = null;
  }
}
