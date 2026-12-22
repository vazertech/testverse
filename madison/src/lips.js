import { lipCore } from "./lipcore.js";
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const LEAD = .03;
const work = `(${lipCore.toString()})`;
const SIDE = `const L = ${work}(); onmessage = e => { const m = e.data; try { if (m.J) { L.load(JSON.parse(m.J)); return postMessage({ ready: true }); } const r = L.read(m.x, m.text); postMessage({ id: m.id, T: r.T, way: r.way, fit: r.fit, seg: r.seg, loud: r.loud, Y: L.mouth(r.seg, r.T, r.loud), how: L.how(r.seg, r.T, r.loud, r.tune), busy: L.busy(r.seg, r.T) }); } catch (err) { postMessage({ id: m.id, no: String(err && err.message || err) }); } };`;

export function speechLevel(x) {
  const level = new Float32Array(Math.ceil(x.length / 160));
  let peak = 0;
  for (let i = 0; i < level.length; ++i) {
    const start = i * 160, end = Math.min(start + 160, x.length);
    let sum = 0;
    for (let j = start; j < end; ++j) sum += x[j] * x[j];
    level[i] = Math.sqrt(sum / (end - start));
    peak = Math.max(peak, level[i]);
  }
  return { level, floor: clamp(peak * .014, .0015, .006) };
}

function sounding(c, t) {
  const bin = Math.floor(t * 100);
  if (bin < 0 || bin >= c.level.length) return false;
  if (c.level[bin] > c.floor) return true;
  for (let i = 1; i <= 3; i++) if (c.level[bin - i] > c.floor) return true;
  return false;
}

export class Lips {
  constructor(K) { this.K = K; this.clips = new Map(); this.n = 0; this.wait = []; this.lag = 0; this.late = 0; this.heard = []; this.mix = 0; this.o = {}; }
  async start(file) {
    if (this.went) return; this.went = true;
    try {
      const J = new TextDecoder().decode(await file("momo-lips.json"));
      const own = () => { const L = this.L = lipCore(); L.load(JSON.parse(J)); this.ask = m => setTimeout(() => { try { const r = L.read(m.x, m.text); this.got({ id: m.id, ...r, Y: L.mouth(r.seg, r.T, r.loud), how: L.how(r.seg, r.T, r.loud, r.tune), busy: L.busy(r.seg, r.T) }); } catch (e) { this.got({ id: m.id, no: String(e) }); } }, 0); this.go(); };
      try {
        const w = this.w = new Worker(URL.createObjectURL(new Blob([SIDE], { type: "text/javascript" })));
        w.onmessage = e => { if (e.data.ready) { this.ask = m => w.postMessage(m, [m.x.buffer]); this.go(); } else this.got(e.data); };
        w.onerror = e => { e.preventDefault?.(); if (!this.ask) own(); }; w.postMessage({ J });
      } catch (_) { own(); }
    } catch (e) { this.went = false; console.warn("Momo: her lips go by loudness", e); }
  }
  go() { for (const m of this.wait.splice(0)) this.ask(m); }
  event(ev) { if (ev.type === "final") this.final = ev.text || ""; else if (ev.type === "audio" && ev.url) this.want(ev.url, ev.text || this.final || ""); }
  want(url, text) {
    let u; try { u = new URL(url, location.href).href; } catch (_) { return null; }
    const had = this.clips.get(u); if (had) return had; const c = { u, text, at: performance.now() }; this.clips.set(u, c); while (this.clips.size > 24) this.clips.delete(this.clips.keys().next().value);
    (async () => {
      const r = await fetch(u); if (!r.ok) throw new Error("clip " + r.status); const b = await r.arrayBuffer(); let a, x;
      const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, dec = rate => { const o = new O(1, 1, rate); return new Promise((y, n) => { const p = o.decodeAudioData(b.slice(0), y, n); p?.then?.(y, n); }); };
      try { a = await dec(16000); } catch (_) { a = await dec(44100); }
      const n = a.length, one = a.getChannelData(0), two = a.numberOfChannels > 1 ? a.getChannelData(1) : null; x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = two ? (one[i] + two[i]) / 2 : one[i];
      if (a.sampleRate !== 16000) { const k = a.sampleRate / 16000, m = Math.floor(n / k), y = new Float32Array(m), h = Math.ceil(k); for (let i = 0; i < m; i++) { const p = i * k; let s = 0, w = 0; for (let j = Math.max(0, Math.floor(p - h)); j <= Math.min(n - 1, p + h); j++) { const g = Math.max(0, 1 - Math.abs(j - p) / h); s += x[j] * g; w += g; } y[i] = w ? s / w : 0; } x = y; }
      Object.assign(c, speechLevel(x));
      c.id = ++this.n; const m = { id: c.id, x, text }; this.ask ? this.ask(m) : this.wait.push(m); if (this.wait.length > 6) this.wait.shift();
    })().catch(e => { c.no = String(e && e.message || e); });
    return c;
  }
  got(d) { for (const c of this.clips.values()) if (c.id === d.id) { if (d.no) c.no = d.no; else { Object.assign(c, { Y: d.Y, T: d.T, loud: d.loud, seg: d.seg, how: d.how, busy: d.busy, way: d.way, fit: d.fit, took: Math.round(performance.now() - c.at) }); this.last = c; } } }

  read(a) { const c = a && this.clips.get(a.currentSrc || a.src); return c?.Y ? c : null; }
  waiting(a) { const c = this.want(a.currentSrc || a.src, ""); return !!c && !c.Y && !c.no && !!(this.ask || this.went) && a.currentTime < .35; }
  count(t) { return (this.plain || (this.plain = lipCore())).words(t).length; }
  starts(c, parts) {
    const W = c.how?.words; if (c.way !== "words" || !W?.length) return null; const n = parts.map(p => this.count(p)), all = n.reduce((a, b) => a + b, 0); if (Math.abs(all - W.length) > 1) return null;
    let k = 0; c.first = []; return n.map((m, i) => { c.first.push(k); const w = W.slice(k, k + m).find(Boolean); k += m; return i && w ? Math.max(0, w[0] / 100 - .1) : i ? null : 0; });
  }
  when(c, i, text, at) { const w = c?.first && c.how.words[c.first[i] + this.count(text.slice(0, at))]; return w ? w[0] / 100 : null; }

  clock(a, now) {
    const t = a.currentTime, src = a.currentSrc || a.src, p = this.p;
    if (!p || p.a !== a || p.src !== src || t < p.last - .05) {
      this.p = { a, src, t, now, moved: now, last: t, seen: [[now, t]] };
      this.mix = 0; this.o = {}; this.heard = []; this.K.post?.({ lag: 1 });
      return t;
    }
    if (t !== p.last) {
      if (now - p.moved > 110) { p.seen = []; p.t = t; p.now = now; }
      p.moved = now;
    }
    const rate = a.playbackRate || 1, d = (now - p.now) / 1000 * rate, guess = p.t + d; p.now = now;
    p.last = t; p.seen.push([now, t]); while (p.seen.length > 2 && now - p.seen[0][0] > 400) p.seen.shift();
    let top = -1e9; for (const [n, v] of p.seen) top = Math.max(top, v + (now - n) / 1000 * rate); const e = top - guess;
    p.t = Math.min(t + .04 * rate, e > .3 ? top : Math.max(p.t, guess + clamp(e * .08, -d * .5, d * .5)));
    return p.t;
  }
  meter(v) { const p = this.p; if (p && this.cur?.loud && this.heard.length < 400) this.heard.push(p.t + (performance.now() - p.now) / 1000 * (p.a.playbackRate || 1), v); }
  sync(c) {
    const H = this.heard, n = H.length / 2; if (n < 45 || n - (c.synced || 0) < 45) return; c.synced = n; let best = 0, bl = 0; const s = new Float32Array(n);
    let mv = 0; for (let i = 0; i < n; i++) mv += H[2 * i + 1]; mv /= n; let vv = 0; for (let i = 0; i < n; i++) vv += (H[2 * i + 1] - mv) ** 2; if (vv / n < .002) return;
    for (let lag = -.26; lag <= .2601; lag += .01) {
      let e = 0, m = 0; for (let i = 0; i < n; i++) { const f = clamp((H[2 * i] + lag - .006) * 100, 0, c.T - 1.001), j = f | 0, l = Math.min(1, (c.loud[j] + (c.loud[j + 1] - c.loud[j]) * (f - j)) * 5.5); e += (l - e) * (l > e ? .5 : .23); s[i] = e; m += e; }
      m /= n; let a = 0, b = 0; for (let i = 0; i < n; i++) { a += (s[i] - m) * (H[2 * i + 1] - mv); b += (s[i] - m) ** 2; } const r = b ? a / Math.sqrt(b * vv) : 0; if (r > best) { best = r; bl = lag; }
    }
    if (best > .86) { this.lag += (bl - this.lag) * (this.known ? .5 : 1); this.known = true; } this.fitted = [+best.toFixed(3), +bl.toFixed(2)];
  }

  at(a, now, dt, meter = 0) {
    this.audible = false;
    if (!a || a.paused || a.ended || a.seeking || a.muted || a.volume === 0 || a.readyState < 3 ||
        a.playbackRate === 0 || !(a.currentTime > 0) || (a.src && a.currentSrc && a.src !== a.currentSrc)) {
      this.p = this.cur = null; this.mix = 0;
      return null;
    }
    const t = this.clock(a, now), o = this.o;
    const c = this.cur = this.want(a.currentSrc || a.src, "");
    if (c?.Y) this.sync(c);
    const to = this.lag - (this.K.outLag || 0);
    this.late = this.mix > 0 ? this.late + clamp(to - this.late, -dt * .5, dt * .5) : to;
    const heard = t + this.late;
    this.audible = now - this.p.moved <= 110 && (c?.level ? sounding(c, heard) : meter > .045);
    if (!this.audible) { o.beat = 0; return null; }
    if (!c?.Y || c.T < 2) return null;
    o.t = heard + LEAD;
    this.mix = Math.min(1, this.mix + dt / .10);
    const C = lipCore.NC, f = clamp(o.t * 100, 0, c.T - 1.001), j = f | 0, k = f - j, Y = c.Y;
    for (let i = 0; i < C; i++) o[lipCore.CH[i]] = Y[j * C + i] * (1 - k) + Y[(j + 1) * C + i] * k;
    o.talk = clamp((c.T - f) / 12, 0, 1) * (c.busy ? c.busy[j] : 1);
    o.beat = (o.beat || 0) + (o.jaw - (o.beat || 0)) * (1 - Math.exp(-dt / .09)); o.on = this.mix; return o;
  }
}
lipCore.CH = ["jaw", "low", "up", "wide", "fun", "puc", "tip", "out", "shut", "tuck"]; lipCore.NC = 10;
