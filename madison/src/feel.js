import * as A from "./affect.js";
import { mood } from "./talk.js";

export const D2R = Math.PI / 180;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
export const bell = (u, a, r) => (u < a ? smooth(u / a) : u > 1 - r ? smooth((1 - u) / r) : 1);

export const NOD = { sad: .6, hurt: .55, crying: .45, tired: .6, worried: .8, shy: .8 };
export const MOVE = {
  giggle: (u, p) => ({ h: [-1.2 * Math.sin(u * Math.PI * 6) * p, 0, 1.5 * p], c: .6 * p * Math.abs(Math.sin(u * Math.PI * 6)) }),
  laugh: (u, p) => { const b = Math.abs(Math.sin(u * Math.PI * 7)); return { h: [(-3 - 1.2 * b) * p, 0, 2 * p], c: 1.2 * p * b }; },
  smirk: (u, p) => ({ h: [0, 1.5 * p, 2 * p] }),
  wink: (u, p) => ({ h: [0, 0, 3 * p] }),
  sigh: (u, p) => ({ h: [(u < .4 ? -1.5 * u / .4 : -1.5 + 5 * (u - .4) / .6) * p, 0, 0], c: (u < .4 ? 1.6 * u / .4 : 1.6 * (1 - (u - .4) / .6)) * p }),
  gasp: (u, p) => ({ h: [-2.5 * p, 0, 0], c: .9 * p }),
  eyeroll: (u, p) => ({ h: [0, -2.5 * p, -2.5 * p] }),
  sniffle: (u, p) => ({ h: [-1.5 * p, 0, 0], c: .35 * p }),
};
export const POSE = { happy: [0, 1], love: [0, -2], shy: [2.5, -3], playful: [0, 2.5], tired: [0, 1.5], sad: [0, 1], hurt: [0, -1],
  crying: [0, 1.5], pouty: [-3, -1.5], annoyed: [-1.5, 0] };
export const FROM_PAGE = { relieved: "soft", thinking: "soft", celebrate: "excited", sleepy: "tired", confused: "worried",
  dizzy: "surprised", listening: "soft", idle: "soft", serious: "soft" };
const GIVEN = { excited: "excited", happy: "happy", sad: "sad" };
const pick = (list, rnd) => { let s = list.reduce((a, [, w]) => a + w, 0) * rnd(); for (const [n, w] of list) if ((s -= w) <= 0) return n; return list[0][0]; };
export class Feel {
  constructor(rnd = Math.random) {
    this.rnd = rnd; this.past = [];
    this.base = ["soft", .35]; this.residue = false;
    this.e = this.from = "soft"; this.tc = -1e9; this.x = .35; this.w = 1; this.lastStep = 0;
    this.body = { tears: 0, redness: 0, blush: 0, flush: 0 };
    this.seg = null; this.acc = []; this.clips = new Map(); this.final = null; this.goal = null;
    this.idleSince = performance.now(); this.home = null;
  }
  setMood(m) { const r = A.rest(m); this.base = [r[0], r[1]]; this.residue = r[2]; }
  state(t) { return { t, emotion: this.e, intensity: this.x, body: { ...this.body } }; }
  event(ev) {
    if (ev.type === "audio" && ev.url) {
      try { this.clips.set(new URL(ev.url, location.href).href, { text: ev.text || "", face: ev.face || null, mood: ev.mood || "" }); } catch (_) {}
      if (this.clips.size > 30) this.clips.delete(this.clips.keys().next().value);
    } else if (ev.type === "final") this.final = { text: ev.text || "", face: ev.face || null };
  }
  parsed(text, face) {
    if (face && face.length) return face.map(([t, c]) => ({ text: t, cues: c || [] }));
    const fl = this.final?.face;
    if (fl && fl.length) {
      const at = A.match(text, fl.map(f => f[0]));
      if (at.length) return at.map(i => ({ text: fl[i][0], cues: fl[i][1] || [] }));
    }
    return A.sentences(text).map(t => ({ text: t, cues: A.textCues(t).length ? [] : mood(t) }));
  }
  colour(s, i, all, given, act) {
    const before = all.slice(0, i).reverse().find(p => p.e)?.e || (this.x > .4 ? this.e : "soft"), fam = A.EMOTIONS[before][2];
    let e = GIVEN[given]; if (!e) {
      const care = before === "worried" && i > 0;
      if (given === "serious" || fam !== "warm" && fam !== "open" && !care || A.EMOTIONS[this.base[0]][2] !== "warm") return;
      const ask = /[?？]/.test(s.text), bang = /!/.test(s.text), n = this.past.slice(0, 2), w = care ? { love: 3, soft: 2 } : act > .8 ? { happy: 3, playful: 2.4, excited: bang || act > 1.6 ? 2 : .5 } : act < -.8 ? { love: 3, soft: 2, shy: .5 } : { soft: 2, happy: 2 + (bang ? 2 : 0), love: ask ? .8 : 1.8, playful: ask ? 2 : 1.4 };
      e = pick(Object.entries(w).map(([k, v]) => [k, n.includes(k) ? v * .3 : v]), this.rnd);
    }
    s.cues = [e, ...(s.cues || [])]; s.e = e; s.want = clamp(.5 + .09 * act + (/!/.test(s.text) ? .06 : 0), .4, .75); this.past.unshift(e); this.past.length = Math.min(3, this.past.length);
  }
  clip(audio, now, lips) {
    const info = this.clips.get(audio.currentSrc || audio.src) || { text: "" };
    const parsed = this.parsed(info.text, info.face);
    if (!parsed.length) { this.seg = { audio, tr: null }; return; }
    const c = lips?.read(audio) || null, D = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : c ? c.T / 100 : 0, at = c && D ? lips.starts(c, parsed.map(p => p.text)) : null;
    const cut = at && at.every(v => v !== null) && at.every((v, i) => !i || v > at[i - 1]) && at.at(-1) < D ? at.map((v, i) => (at[i + 1] ?? D) - v) : null, est0 = cut || parsed.map(p => A.estimate(p.text)), sum0 = est0.reduce((a, b) => a + b, 0) || 1; let t0 = 0;
    parsed.forEach((p, i) => {
      const a = t0 / sum0 * (D || sum0) * 100, b = a + est0[i] / sum0 * (D || sum0) * 100, ph = (c?.how.ph || []).filter(q => q[1] > a + 8 && q[0] < b - 8), w = ph.reduce((s, q) => s + q[1] - q[0], 0); t0 += est0[i];
      p.act = w ? ph.reduce((s, q) => s + q[3] * (q[1] - q[0]), 0) / w : 0; p.e = p.cues.find(q => q in A.EMOTIONS) || A.textCues(p.text).find(q => q in A.EMOTIONS) || null; if (!p.e) this.colour(p, i, parsed, info.mood, p.act); else if (p.act > .3) p.want = p.cues.includes(p.e) ? clamp(.65 + .08 * p.act, .6, .85) : undefined;
    });
    const tr = A.plan(parsed, { step: .75, durs: cut, prev: this.state(now / 1000), now: now / 1000, base: this.base, residue: this.residue });
    const est = tr.sentences.map(s => s.dur);
    this.seg = { audio, tr, est, sum: est.reduce((a, b) => a + b, 0) || 1, i: -1, read: c, exact: !!cut, act: parsed.map(p => p.act) };
  }
  cue(name, now) {
    const c = A.cueOf(FROM_PAGE[name] || name);
    if (!c) return;
    if (c in A.ACCENTS) this.accent(c, 1, now);
    else if (c === "blush") this.goal = { e: "shy", x: .5, until: now + 5000, blush: true };
    else if (!this.seg?.tr) this.goal = { e: c, x: .5, until: now + 6000 };
  }
  accent(name, peak, now) {
    const fam = A.EMOTIONS[this.e][2], fit = A.FIT[name] || {}, g = fam in fit ? fit[fam] : name;
    if (g) this.acc.push({ name: g, t0: now, dur: (A.ACCENTS[g] || 1) * 1000, peak });
  }
  tick(dt, now, audio, lips = null) {
    if (audio && !audio.paused && !audio.ended && (!this.seg || this.seg.audio !== audio || (audio.currentSrc || audio.src) !== this.seg.src)) {
      this.seg = { audio, tr: null, hold: true, src: audio.currentSrc || audio.src };
    }
    if (this.seg?.hold && !(lips && lips.waiting(this.seg.audio))) { const src = this.seg.src; this.clip(this.seg.audio, now, lips); this.seg.src = src; }
    let ge = this.e, gx = this.x, blush = false;
    const a = this.seg?.audio, live = a && !a.paused && !a.ended;
    if (live && this.seg.tr) {
      const s0 = this.seg, D = isFinite(a.duration) && a.duration > 0 ? a.duration : s0.sum;
      const p = a.currentTime / D * s0.sum;
      let i = 0, acc = 0;
      while (i < s0.est.length - 1 && acc + s0.est[i] <= p) { acc += s0.est[i]; i++; }
      const s = s0.tr.sentences[i], f = clamp((p - acc) / (s0.est[i] || 1), 0, 1);
      const beat = s.beats.filter(b => b.at <= f).pop() || s.beats[0];
      if (i !== s0.i) { s0.i = i; for (const g of s.accents) this.acc.push({ name: g.name, t0: now, dur: (A.ACCENTS[g.name] || 1) * 1000, peak: g.peak }); }
      ge = beat.emotion; gx = beat.intensity; blush = !!s.blush;
      this.idleSince = now; this.home = null; this.goal = null;
    } else {
      if (this.seg && !live && now - this.idleSince > 600) this.seg = null;
      if (live) this.idleSince = now;
      if (!this.home && now - this.idleSince > 1500) this.home = this.state(now / 1000);
      if (this.goal && now < this.goal.until) { ge = this.goal.e; gx = this.goal.x; blush = !!this.goal.blush; }
      else if (this.home) { const d = A.decay(this.home, now / 1000, this.base); ge = d.emotion; gx = d.intensity; this.goal = null; }
      if (ge !== this.e) ge = now - this.lastStep >= A.STEP_S * 1000 ? A.route(this.e, ge)[1] : this.e;
    }
    if (ge !== this.e) { this.from = this.e; this.tc = now; this.e = ge; this.lastStep = now; }
    this.x += clamp(gx - this.x, -A.RATE * dt, A.RATE * dt);
    this.w = smooth((now - this.tc) / (A.CROSS_S * 1000));
    let tg = A.targets(this.e, this.x, blush);
    if (this.from !== this.e && this.w < 1) {
      const tf = A.targets(this.from, this.x);
      for (const k in tg) tg[k] = this.w * tg[k] + (1 - this.w) * tf[k];
    }
    this.body = A.stepBody(this.body, tg, dt);
    this.acc = this.acc.filter(g => now - g.t0 < g.dur);
  }
}
