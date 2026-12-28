/* Online rooms for Snow Rally.
   One Durable Object per room, plus one lobby that lists the open rooms. A room only passes on what each player says about themselves;
   the game on every phone checks it before use. Nothing is stored: when the last player leaves, the room is gone. */
import { DurableObject } from 'cloudflare:workers';

const SEATS = { lobby: 150, room: 8 };
const MAX_MESSAGE = 4096;          // characters in one message, and in what one player may publish
const RATE = 40, BURST = 90;       // messages a second from one player, and how many may come at once
const SILENT = 40_000, SWEEP = 20_000; // a phone that has said nothing for this long has lost its network
const FLEETING = new Set(['s', 'b']); // positions: only the latest matters, never worth keeping
const NAME = /^\/ws\/(lobby|sr-[a-z0-9]{4})$/, KEY = /^[A-Za-z0-9_-]{16,40}$/;

const shut = (ws, code, why) => { try { ws.close(code, why); } catch {} };
const steady = p => Object.fromEntries(Object.entries(p).filter(([k]) => !FLEETING.has(k)));

export class RallyRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.peers = new Map(); // socket -> {id, p: what they published, at, tokens}
    for (const ws of ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a?.id && ws.readyState === 1) this.peers.set(ws, { id: a.id, p: a.p, since: a.since, seen: 0, at: Date.now(), tokens: BURST });
    }
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  async fetch(request) {
    const url = new URL(request.url), seats = url.pathname === '/ws/lobby' ? SEATS.lobby : SEATS.room;
    // the key is a secret of one open page; others only ever see its hash, so nobody can take over somebody else's seat
    const sum = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(url.pathname + url.searchParams.get('k')));
    const id = [...new Uint8Array(sum).slice(0, 8)].map(b => b.toString(16).padStart(2, '0')).join('');
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    let old = null;
    for (const [ws, q] of this.peers) if (q.id === id) old = [ws, q];
    if (!old && this.peers.size >= seats) { shut(server, 4001, 'full'); return new Response(null, { status: 101, webSocket: client }); }
    const now = Date.now(), me = { id, p: old ? old[1].p : {}, since: now, seen: now, at: now, tokens: BURST };
    if (old) { this.peers.delete(old[0]); shut(old[0], 4003, 'replaced'); } // the same page came back after losing its connection
    this.peers.set(server, me);
    this.keep(server, me);
    this.send(server, { t: 'hi', me: id, peers: [...this.peers.values()].filter(q => q !== me).map(q => [q.id, q.p]) });
    if (!old) this.all({ t: 'j', i: id }, server);
    if (await this.ctx.storage.getAlarm() === null) await this.ctx.storage.setAlarm(now + SWEEP);
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, text) {
    const q = this.peers.get(ws);
    if (!q) return shut(ws, 4000, 'unknown');
    if (typeof text !== 'string' || text.length > MAX_MESSAGE) { this.gone(ws); return shut(ws, 1009, 'too big'); }
    const now = Date.now();
    q.tokens = Math.min(BURST, q.tokens + (now - q.at) * RATE / 1000);
    q.at = q.seen = now;
    if (--q.tokens < 0) { this.gone(ws); return shut(ws, 1008, 'too fast'); }
    let p;
    try { p = JSON.parse(text)?.p; } catch { this.gone(ws); return shut(ws, 1003, 'not json'); }
    if (!p || typeof p !== 'object' || Array.isArray(p)) return;
    const out = {}, next = { ...q.p };
    let kept = false;
    for (const k of Object.keys(p).slice(0, 24)) {
      if (!/^[a-z]{1,4}$/.test(k)) continue;
      out[k] = p[k];
      if (p[k] === null) delete next[k]; else next[k] = p[k];
      if (!FLEETING.has(k)) kept = true;
    }
    if (kept && JSON.stringify(steady(next)).length > MAX_MESSAGE) return;
    q.p = next;
    if (kept) this.keep(ws, q);
    this.all({ t: 'u', i: q.id, p: out }, ws);
  }

  webSocketClose(ws) { this.gone(ws); }
  webSocketError(ws) { this.gone(ws); }

  /* phones that vanished without a goodbye */
  async alarm() {
    const now = Date.now();
    for (const [ws, q] of [...this.peers]) {
      const heard = Math.max(q.seen, q.since || 0, this.ctx.getWebSocketAutoResponseTimestamp(ws)?.getTime() || 0);
      if (now - heard > SILENT) { this.gone(ws); shut(ws, 4000, 'silent'); }
    }
    if (this.peers.size) await this.ctx.storage.setAlarm(now + SWEEP);
  }

  keep(ws, q) { try { ws.serializeAttachment({ id: q.id, since: q.since, p: steady(q.p) }); } catch {} }
  gone(ws) { const q = this.peers.get(ws); if (q) { this.peers.delete(ws); this.all({ t: 'l', i: q.id }); } }
  send(ws, m) { try { ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch {} }
  all(m, but) { const s = JSON.stringify(m); for (const ws of this.peers.keys()) if (ws !== but) this.send(ws, s); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), room = NAME.exec(url.pathname);
    if (!url.pathname.startsWith('/ws/')) return env.ASSETS.fetch(request);
    if (!room || !KEY.test(url.searchParams.get('k') || '')) return new Response('Not found', { status: 404 });
    if (request.method !== 'GET' || request.headers.get('Upgrade')?.toLowerCase() !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
    // only this site, or the downloaded page opened from a phone or computer, may use the rooms
    const from = request.headers.get('Origin');
    if (from !== 'null' && from !== url.origin) return new Response('Forbidden', { status: 403 });
    const { success } = await env.KNOCKS.limit({ key: request.headers.get('CF-Connecting-IP') || 'local' });
    if (!success) return new Response('Too many connections', { status: 429 });
    return env.ROOMS.getByName(room[1]).fetch(request);
  }
};
