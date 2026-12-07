
const VIS = { closed: "F23", slight: "F04", aa: "F05", ee: "F06", oo: "F07", o: "F09", ff: "F08", smile: "F54" };
const TALK = {
  cross: { slight: "F60", aa: "F61", ee: "F62", o: "F63", oo: "F63", ff: "F60", smile: "F60" },
  sad: { slight: "F64", aa: "F65", ee: "F66", o: "F67", oo: "F67", ff: "F64", smile: "F64" },
  happy: { slight: "F04", aa: "F05", ee: "F06", o: "F09", oo: "F07", ff: "F08", smile: "F04" },
  level: { slight: "F72", aa: "F73", ee: "F74", o: "F75", oo: "F75", ff: "F72", smile: "F72" },
  soft: { slight: "F76", aa: "F77", ee: "F78", o: "F79", oo: "F79", ff: "F76", smile: "F76" },
};
const TALK_BASE = {
  tilt: { cross: "F15", sad: "F12", happy: "F23", level: "F03", soft: "F22" },
  front: { cross: "F55", sad: "F57", happy: "F23", level: "F03", soft: "F22" },
};
const FAMILY = {
  F15: "cross", F55: "cross", F27: "cross", F34: "cross", F49: "cross", F58: "cross",
  F12: "sad", F30: "sad", F56: "sad", F57: "sad",
  F10: "happy", F11: "happy", F24: "happy", F39: "happy", F41: "happy", F54: "happy", F50: "happy", F40: "happy",
  F03: "level", F42: "level", F33: "level", F22: "soft",
};
const LAUGH_EYES = new Set(["F11", "F24", "F25"]);
const VIS_FACES = new Set([...Object.values(VIS), ...Object.values(TALK).flatMap((t) => Object.values(t))]
  .filter((f) => f !== "F23" && f !== "F10"));
VIS_FACES.add("F51").add("F04-F05~1").add("F04-F23~1");
const NEG = new Set(["F03", "F12", "F15", "F27", "F30", "F33", "F34", "F49", "F55", "F56", "F57", "F58"]);
const TALK_EYES = new Set(["F10", "F11", "F24", "F25", "F39", "F41"]);
const FADE = { blink: 18, glance: 30, viseme: 30, step: 30, mood: 200 };
const GAZE = ["F20", "F21", "F52", "F53"];
const GLANCES = [];
const BLINKS = new Set(["F01", "F02", "F02h", "F02q"]);
const LID_TOP = -0.22, LID_SHUT = 0.085, LID_HALF = 0.02, LID_LOW = -0.035, LID_CUT = [0.03, 0.065];
const EDGE_FADE = [0.016, 0.14];
const CORNER_FADE = 0.36;
const SHUT = new Set(["F02", "F38", "F36"]);
const CALM = new Set(["F23", "F03", "F42", "F22", "F48", "F50"]); // idle glances only from these
const halve = (ids) => ids && ids.filter((_, i) => (ids.length - 1 - i) % 2 === 0);
const HAPPY = new Set(["F10", "F11", "F23", "F24", "F25", "F35", "F39", "F40", "F41", "F48", "F50", "F54"]);
export const MOOD_FACE = {
  excited: "F39", happy: "F10", warm: "F23", neutral: "F23", serious: "F23", sad: "F22",
  loving: "F41", playful: "F25", caring: "F22", pouty: "F22", tired: "F23", thoughtful: "F23", low: "F22",
};
export const FRONT_MOODS = new Set(["F03", "F12", "F13", "F15", "F19", "F27", "F30", "F31", "F33", "F34", "F42", "F49",
  "F55", "F56", "F57", "F58"]);
const FRONT_NEAR = { F16: "F27", F17: "F27", F18: "F24", F20: "F23", F21: "F23", F25: "F10", F26: "F22", F28: "F12", F29: "F12",
  F32: "F13", F35: "F14", F36: "F23", F37: "F23", F38: "F48", F43: "F27", F44: "F41", F45: "F03", F46: "F03", F47: "F03",
  F06: "F08", F07: "F13", F09: "F13", F52: "F23", F53: "F23", F55: "F15", F56: "F22", F57: "F22", F58: "F03",
  F80: "F10", F81: "F10", F82: "F41", F83: "F41", F84: "F41", F85: "F10", F86: "F10", F87: "F10", F88: "F10", F89: "F41" };
const TURN_BACK = 20000;
const TURN_SIDE = 64;
const DECAY = { F55: ["F03", 2200], F49: ["F03", 2500], F13: ["F31", 700], F58: ["F03", 700] };
const RELAXED_FOR = 8000;
const FLIP_DWELL = 1500;
const NEG_MOUTH = { slight: "F31", ee: "F04-F05~1", aa: "F05", o: "F13", oo: "F31", ff: "F51" };
const FRONT_VIS = { closed: "F23", slight: "F04", ee: "F06", aa: "F05", o: "F09", oo: "F07", ff: "F08" };
const SMILE_TALK = new Set(["F10", "F11", "F24", "F39", "F40", "F54"]);
export const AUTO_OVERLAY = {
  F36: "zzz", F37: "zzz", F33: "question", F31: "question", F15: "anger", F27: "anger", F30: "sweat", F32: "sweat",
  F41: "hearts", F44: "hearts", F35: "blush", F14: "blush", F39: "sparkles", F40: "sparkles",
};
export const FILTERS = {
  "warm-lamp": [[1.10, 0.95, 0.78], 0.85, 0.45], candle: [[1.18, 0.88, 0.62], 0.70, 0.60],
  "phone-glow": [[0.70, 0.85, 1.15], 0.55, 0.70], "morning-sun": [[1.06, 1.03, 0.96], 1.06, 0.10],
  "golden-hour": [[1.14, 0.98, 0.80], 0.97, 0.25],
};
const LIGHT = { S01: "lamp", S04: "lamp", S02: "candle", S05: "candle", S03: "phone", S06: "phone" }; // old scene looks
const FILTER_LIGHT = { "warm-lamp": "lamp", candle: "candle", "phone-glow": "phone" };
const MOMENT_TINT = { lamp: "warm-lamp", candle: "candle", phone: "phone-glow" }; // default-outfit frames at night
const FALLBACK = { S16: ["S11"], S17: ["S13", "S10"], S18: ["S14"] };
export const TOUCH = {
  head: { face: "F50" }, cheek: { face: "F24" }, nose: { face: "F24" }, chin: { face: "F24" }, mouth: { face: "F24" },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ADJ = { bright: 1, edge: 1, colour: 1, v: 0 };
export function setLightAdjust(o = {}) {
  for (const k of ["bright", "edge", "colour"]) if (o[k] != null && Number.isFinite(+o[k])) ADJ[k] = clamp(+o[k], 0, 2);
  ADJ.v++;
}
export const lightAdjust = () => ({ bright: ADJ.bright, edge: ADJ.edge, colour: ADJ.colour });
export function filterNums(name) {
  const [g, b, v] = FILTERS[name];
  return [g.map((c) => 1 + (c - 1) * ADJ.colour), Math.min(1.25, b * ADJ.bright), clamp(v * ADJ.edge, 0, 0.95)];
}
const rand = (a, b) => a + Math.random() * (b - a);
const ease = (k) => k * k * (3 - 2 * k);
const loadImg = (src) => new Promise((ok, bad) => {
  const im = new Image(); im.decoding = "async"; im.onload = () => ok(im); im.onerror = () => bad(new Error(src)); im.src = src;
});
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const SPIN = { degPerPx: 0.6, maxV: 720, friction: 3.5, home: 240, idle: 20000, fade: 250 };

export class Puppet {
  constructor(canvas, { assets = "puppet-assets/", fps = 30, framing = "bust", timeZone = null, maxDpr = 2, turnStyle = "blinktween", rest = "front", body = "still" } = {}) {
    this.body = body;
    this.sp = { a: 0, v: 0, grab: null, home: false, mix: 0, last: 0, t: 0 };
    this.cv = canvas; this.ctx = canvas.getContext("2d");
    this.assets = assets; this.fps = fps; this.framing = framing; this.tz = timeZone; this.maxDpr = maxDpr;
    this.turnStyle = turnStyle;
    this.still = true;
    this.frame = document.createElement("canvas"); this.fx = this.frame.getContext("2d");
    this.aux = document.createElement("canvas"); this.ax = this.aux.getContext("2d");
    this.cache = new Map(); this.look = null; this.prevLook = null; this.lookT = 0; this.lookFade = 1200;
    this.expr = "F23"; this.upper = { cur: "F23", prev: "F23", t: 0, dur: 1 }; this.lower = { ...this.upper };
    this.talking = false; this.vis = null; this.visT = 0; this.env = 0; this.peak = 0.05; this.quietT = 0;
    this.blinkT = -1e9; this.nextBlink = performance.now() + rand(1500, 4000);
    this.gaze = null; this.gazeEnd = 0; this.nextGaze = performance.now() + rand(5000, 10000);
    this.moment = null; this.overlays = []; this.autoOverlay = false;
    this.filterOverride = undefined; this.slotFilter = null; this.crop = null; this.t0 = performance.now();
    this.onstate = null; this.stats = { fps: 0, n: 0, t: 0 };
    this.view = "tilt"; this.home = null; this.turning = null; this.turnHold = false; this.frontT = -1e9; this.engaged = false;
    this.rest = rest === "tilt" ? "tilt" : "front";
    if (this.rest === "front") this.view = "front";
  }

  async init() {
    const j = (p) => fetch(this.assets + p, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(p); return r.json(); });
    [this.index, this.plan] = await Promise.all([j("index.json"), j("looks.json")]);
    this.tz = this.tz || this.plan.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    this.moments = this.index.moments || {};
    this.momentImgs = new Map();
    return this;
  }

  async loadLook(id) {
    if (this.cache.has(id)) return this.cache.get(id);
    const meta = await fetch(`${this.assets}atlas/${id}.json`).then((r) => r.json());
    const pages = meta.tweens_pages || (meta.tweens_img ? [meta.tweens_img] : []);
    const [base, faces, tweens, turn, turnShut, plate, plateHi] = await Promise.all([loadImg(this.assets + "atlas/" + meta.base), loadImg(this.assets + "atlas/" + meta.faces_img),
      pages.length ? Promise.all(pages.map((f) => loadImg(this.assets + "atlas/" + f))).catch(() => null) : null,
      meta.turn ? loadImg(this.assets + "atlas/" + meta.turn.img).catch(() => null) : null,
      meta.turn?.shut_img ? loadImg(this.assets + "atlas/" + meta.turn.shut_img).catch(() => null) : null,
      meta.plate ? loadImg(this.assets + "atlas/" + meta.plate.file).catch(() => null) : null,
      meta.plate?.hi ? loadImg(this.assets + "atlas/" + meta.plate.hi.file).catch(() => null) : null]);
    if (!tweens) delete meta.tweens;
    const L = { id, meta, base, faces, tweens, turn, turnShut, plate, plateHi };
    this.cache.set(id, L);
    const keep = new Set([id, this.look?.id, this.prevLook?.id, this.home, this.frontOf(this.home)]);
    while (this.cache.size > 3) {
      const old = [...this.cache.keys()].find((k) => !keep.has(k));
      if (!old) break; this.cache.delete(old);
    }
    return L;
  }

  frontOf(id) { return (id && this.plan?.views?.[id]) || null; }
  halfLid(L) { return L && (L.meta?.faces?.F02h || L.id === this.frontOf(this.home)) ? "F02h" : "F01"; }

  engage(on) { this.engaged = !!on; }

  async setLook(id, { fade = 1200, filter = null } = {}) {
    if (this.turning) return;
    this.home = id;
    const front = this.frontOf(id);
    if (front) this.loadLook(front).catch(() => {});
    if (this.view === "front" && front) id = front;
    else if (this.view === "front") this.view = "tilt";
    const L = await this.loadLook(id);
    if (this.look?.id === id) { this.slotFilter = filter; return; }
    const [w, h] = L.meta.size;
    for (const c of [this.frame, this.aux]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.prevLook = this.look; this.look = L; this.lookT = performance.now(); this.lookFade = this.prevLook ? fade : 0;
    this.slotFilter = filter;
    this.emit();
    if (!this.raf) this.start();
  }

  lookFor(date = new Date(), { rain = false, festival = false } = {}) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: this.tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
    }).formatToParts(date).map((p) => [p.type, p.value]));
    const mins = (+parts.hour % 24) * 60 + +parts.minute, month = +parts.month, day = `${parts.year}-${parts.month}-${parts.day}`;
    const m = (s) => { const [a, b] = s.split(":").map(Number); return a * 60 + b; };
    const inSlot = (s) => { const a = m(s.from), b = m(s.to); return a <= b ? mins >= a && mins < b : mins >= a || mins < b; };
    const slot = this.plan.slots.find(inSlot) || this.plan.slots[0];
    let ids = slot.looks.slice();
    const r = slot.rules || {};
    if (festival && r.festival) ids = [].concat(r.festival);
    else if (rain && r.rain) ids = [].concat(r.rain);
    else if (r.winter && (r.winter_months || []).includes(month)) ids = [].concat(r.winter);
    const info = this.plan.looks || {};
    ids = ids.filter((x) => !(info[x]?.after && mins < m(info[x].after)));
    const have = new Set(this.index.looks);
    let pool = [...new Set(ids.flatMap((x) => (have.has(x) ? [x] : (FALLBACK[x] || []).filter((y) => have.has(y)))))];
    if (!pool.length) pool = slot.looks.filter((x) => have.has(x));
    if (!pool.length) pool = [this.index.looks[0]];
    return { look: pool[hash(day + (slot.pick || slot.name)) % pool.length], slot: slot.name, filter: slot.filter || null, pool };
  }

  async followClock(opts = {}) {
    const pick = this.lookFor(new Date(), opts);
    this.slot = pick.slot;
    await this.setLook(pick.look, { filter: pick.filter });
    clearTimeout(this.clockT);
    this.clockT = setTimeout(() => this.followClock(opts), 60000);
    return pick;
  }

  setExpression(fid, { overlay = this.autoOverlay, relaxing = false } = {}) {
    if (!/^F\d\d$/.test(fid) || fid === "F01" || fid === "F02") return;
    if (fid === this.expr && this.path) return;
    const now = performance.now(), r = this.relaxed;
    clearTimeout(this.flipT);
    if (!relaxing && r && r.from === fid && this.expr === r.to && now - r.t < RELAXED_FOR) return;
    const cur = this.has(this.expr), want = this.has(fid), wait = FLIP_DWELL - (now - (this.exprT || -1e9));
    if (!relaxing && wait > 0 && ((HAPPY.has(cur) && NEG.has(want)) || (NEG.has(cur) && HAPPY.has(want)))) {
      this.flipT = setTimeout(() => this.setExpression(fid, { overlay }), wait);
      return;
    }
    const ids = this.pathTo(this.moodShown(now)[0], fid);
    this.path = ids ? { ids, i: -1 } : null;
    this.talkPath = null;
    this.expr = fid; this.exprT = now;
    if (!relaxing) this.relaxed = null;
    clearTimeout(this.decayT);
    const d = DECAY[fid], relax = () => {
      if (this.expr !== fid) return;
      if (performance.now() - (this.talkChangeT ?? -1e9) < 400) { this.decayT = setTimeout(relax, 400); return; }
      const from = this.relaxed?.from || fid;
      this.setExpression(d[0], { overlay: false, relaxing: true });
      this.relaxed = { from, to: d[0], t: performance.now() };
    };
    if (d) this.decayT = setTimeout(relax, d[1] * rand(1, 1.25));
    if (overlay && AUTO_OVERLAY[fid]) this.addOverlay(AUTO_OVERLAY[fid]);
    this.emit();
  }

  pathTo(from, to) {
    from = this.has(from); to = this.has(to);
    if (!this.look?.meta.tweens?.pairs || from === to) return null;
    const ids = [], m = /^(F\d\d)-(F\d\d)~(\d+)$/.exec(from);
    if (m) {
      const [, a, b] = m, k = +m[3], n = this.look.meta.tweens.pairs[`${a}-${b}`];
      const near = to === a || to === b ? to : k <= n / 2 ? a : b;
      if (near === a) for (let j = k - 1; j >= 1; j--) ids.push(`${a}-${b}~${j}`);
      else for (let j = k + 1; j <= n; j++) ids.push(`${a}-${b}~${j}`);
      ids.push(near);
      if (near === to) return ids;
      from = near;
    }
    if (from !== "F23" && to !== "F23" && ((HAPPY.has(from) && NEG.has(to)) || (NEG.has(from) && HAPPY.has(to)))) {
      const a = this.line(from, "F23"), b = this.line("F23", to);
      if (a && b) return [...ids, ...a, "F23", ...b, to];
    }
    const line = this.line(from, to);
    if (line) return [...ids, ...line, to];
    const hubs = NEG.has(from) && NEG.has(to) ? ["F03", "F23"] : ["F23", "F03"];
    for (const hub of hubs) {
      if (hub === from || hub === to) continue;
      const a = this.line(from, hub), b = this.line(hub, to);
      if (a && b) return [...ids, ...a, hub, ...b, to];
    }
    return ids.length ? [...ids, to] : null;
  }

  family(m) {
    const f = FAMILY[m], F = this.look?.meta.faces;
    return f && F && Object.values(TALK[f]).every((id) => F[id]) ? f : null;
  }

  mouthFace(shape) {
    if (!shape) return null;
    const m = this.nearer(this.expr), f = this.family(m);
    const F = this.look?.meta.faces, front = this.look && this.look.id === this.frontOf(this.home);
    if (f) {
      const base = TALK_BASE[front ? "front" : "tilt"][f];
      return shape === "closed" ? (F?.[base] ? base : m) : TALK[f][shape] || TALK[f].slight;
    }
    if (shape === "closed" && NEG.has(m)) return this.has(m);
    if (front && NEG.has(m) && NEG_MOUTH[shape] && F?.[NEG_MOUTH[shape]]) return NEG_MOUTH[shape];
    if (shape === "slight" && SMILE_TALK.has(m)) return this.has(VIS.smile);
    if (front && FRONT_VIS[shape] && F?.[FRONT_VIS[shape]]) return FRONT_VIS[shape];
    return VIS[shape] ? this.has(VIS[shape]) : null;
  }

  has(fid) {
    const F = this.look?.meta.faces;
    return !F || F[fid] || !F[FRONT_NEAR[fid]] ? fid : FRONT_NEAR[fid];
  }

  talkEyes(m) {
    if (m === "F58") return this.has("F03");
    return TALK_EYES.has(m) ? "F23" : null;
  }

  line(a, b) {
    const pr = this.look?.meta.tweens?.pairs, n = pr?.[`${a}-${b}`] || 0, r = pr?.[`${b}-${a}`] || 0;
    if (n) return Array.from({ length: n }, (_, j) => `${a}-${b}~${j + 1}`);
    if (r) return Array.from({ length: r }, (_, j) => `${b}-${a}~${r - j}`);
    return null;
  }

  nearer(id) {
    const m = /^(F\d\d)-(F\d\d)~(\d+)$/.exec(id);
    if (!m) return id;
    const n = this.look?.meta.tweens?.pairs?.[`${m[1]}-${m[2]}`] || 1;
    return +m[3] <= n / 2 ? m[1] : m[2];
  }

  moodShown(now) {
    const p = this.path, mood = this.turnHold ? "F23" : this.expr;
    if (!p) return [mood, false];
    if (p.i >= p.ids.length) { this.path = null; return [mood, true]; }
    return [p.ids[Math.max(0, p.i)], true];
  }

  viewStep(now) {
    if (this.turning || !this.home || !this.look) return;
    const front = this.frontOf(this.home);
    if (!front) { this.turnHold = false; return; }
    const need = this.talking || this.engaged || FRONT_MOODS.has(this.expr);
    if (need) this.frontT = now;
    const want = this.rest === "front" || need || now - this.frontT < TURN_BACK ? "front" : "tilt";
    const Lt = this.cache.get(this.home), Lf = this.cache.get(front);
    if (want === this.view || !Lt?.turn || !Lf || this.prevLook) { this.turnHold = false; return; }
    if (!this.turnHold) {
      this.turnHold = true;
      const shown = this.moodShown(now)[0];
      if (shown !== "F23") { const ids = halve(this.pathTo(shown, "F23")); this.path = ids ? { ids, i: -1 } : null; }
      this.talkPath = null;
    }
    const settled = (l) => l.cur === "F23" && now - l.t >= l.dur;
    if (this.path || !settled(this.upper) || !settled(this.lower)) return;
    const blink = this.turnStyle !== "tween";
    if (blink && now - this.blinkT < 1400) return;
    const tween = !blink || (this.turnStyle === "blinktween" && !!Lt.turnShut);
    this.turning = { dir: want === "front" ? 1 : -1, i: 0, tilt: Lt, to: want === "front" ? Lf : Lt, blink, tween, t: now };
    if (blink) this.nextBlink = now;
  }

  drawTurn(ctx, now, flt) {
    const T = this.turning, Lt = T.tilt, tm = Lt.meta.turn, [w, h] = Lt.meta.size;
    if (T.blink && !T.go) {
      const shut = this.upper.cur === "F02" && now - this.upper.t >= 30;
      if (!shut && now - T.t < 600) { this.drawLook(ctx, this.look, now, flt); return; }
      T.go = true; T.i = 1; T.pics = shut && T.tween ? Lt.turnShut : null;
    }
    if ((T.blink && !T.pics) || T.i > tm.n) {
      this.turning = null; this.turnHold = false;
      this.view = T.dir > 0 ? "front" : "tilt"; this.look = T.to; this.prevLook = null; this.shownLook = T.to;
      if (T.blink) { this.swap(this.upper, this.halfLid(T.to), now, FADE.blink); this.blinkT = now; this.blinkPlan = [0, 0, 0, 40]; }
      if (this.expr !== "F23") { const all = this.pathTo("F23", this.expr), ids = T.blink ? all : halve(all); this.path = ids ? { ids, i: -1 } : null; }
      this.emit();
      this.drawLook(ctx, this.look, now, flt);
      return;
    }
    if (T.i < 1) { this.drawLook(ctx, this.look, now, flt); return; }
    const c = (T.dir > 0 ? T.i : tm.n + 1 - T.i) - 1, [x, y, rw, rh] = tm.rect;
    this.shownLook = Lt;
    const S = (this.turnPic ||= document.createElement("canvas"));
    if (S.width !== w || S.height !== h) { S.width = w; S.height = h; }
    const g = S.getContext("2d");
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.clearRect(0, 0, w, h);
    g.drawImage(Lt.base, 0, 0);
    const M = this.turnMask(Lt, w), U = (this.turnCell ||= document.createElement("canvas"));
    g.globalCompositeOperation = "destination-out"; g.drawImage(M, x, y);
    if (U.width !== rw || U.height !== rh) { U.width = rw; U.height = rh; }
    const u = U.getContext("2d");
    u.globalCompositeOperation = "source-over"; u.clearRect(0, 0, rw, rh);
    u.drawImage(T.pics || Lt.turn, (c % tm.cols) * rw, Math.floor(c / tm.cols) * rh, rw, rh, 0, 0, rw, rh);
    u.globalCompositeOperation = "destination-in"; u.drawImage(M, 0, 0);
    g.globalCompositeOperation = "source-over"; g.drawImage(U, x, y);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.clearRect(0, 0, w, h);
    ctx.drawImage(S, 0, 0);
    this.light(ctx, w, h, now, Lt, flt, S);
  }

  turnMask(L, w) {
    if (L.turnMask) return L.turnMask;
    const [x, , rw, rh] = L.meta.turn.rect, m = document.createElement("canvas");
    m.width = rw; m.height = rh;
    const g = m.getContext("2d"), gr = g.createLinearGradient(0, 0, rw, 0), s = Math.min(TURN_SIDE / rw, 0.5);
    gr.addColorStop(0, x <= 0 ? "rgba(0,0,0,0)" : "#000"); gr.addColorStop(s, "#000");
    gr.addColorStop(1 - s, "#000"); gr.addColorStop(1, x + rw >= w ? "rgba(0,0,0,0)" : "#000");
    g.fillStyle = gr; g.fillRect(0, 0, rw, rh);
    return (L.turnMask = m);
  }

  setMood({ mood = null, feel = null } = {}) {
    const f = MOOD_FACE[feel] || MOOD_FACE[mood];
    if (f) this.setExpression(f);
    return f;
  }

  talk(on) {
    on = !!on;
    const now = performance.now();
    const te = this.family(this.expr) === "happy" ? (LAUGH_EYES.has(this.expr) ? "F10" : null)
      : this.talkEyes(this.expr);
    if (on !== this.talking && !this.path && te && te !== this.expr) {
      const ids = on ? this.pathTo(this.expr, te) : this.pathTo(te, this.expr);
      this.talkPath = ids ? { ids: on ? ids : [te, ...ids], i: -1, lower: !on } : null;
    }
    if (on !== this.talking) this.talkChangeT = now;
    if (on && !this.talking) this.nextBlink = Math.min(this.nextBlink, now + rand(600, 1500));
    if (!on && this.talking) this.nextGaze = Math.max(this.nextGaze, now + rand(1500, 3000));
    this.talking = on; this.vis = null; this.env = 0;
    if (!on) this.peak = 0.05;
  }

  mouth(level, centroid = 1500, hum = false) {
    const now = performance.now();
    this.env = level > this.env ? this.env + (level - this.env) * 0.6 : this.env + (level - this.env) * 0.25;
    this.peak = Math.max(this.peak * 0.995, this.env, 0.02);
    const v = this.env / this.peak;
    if (v < 0.18) this.quietT ||= now; else this.quietT = 0;
    let shape;
    if (v < 0.18) shape = "closed";
    else if (hum) shape = "closed";
    else if (v < 0.38) shape = "slight";
    else if (centroid > 2300) shape = "ee";
    else if (centroid < 1050) shape = v > 0.7 ? "o" : "oo";
    else shape = "aa";
    const want = this.mouthFace(shape);
    if (want !== this.vis && now - this.visT > 70) { this.vis = want; this.visT = now; }
  }

  viseme(name) {
    const now = performance.now();
    const want = name && VIS[name] ? this.mouthFace(name) : null;
    if (want !== this.vis && now - this.visT > 50) { this.vis = want; this.visT = now; }
  }

  async playMoment(id, { hold = 1800, fade = 260 } = {}) {
    const m = this.moments[id];
    if (!m) return;
    let im = this.momentImgs.get(id);
    if (!im) { im = await loadImg(this.assets + m.file); this.momentImgs.set(id, im); }
    const now = performance.now();
    this.moment = { id, im, t: now, fade, hold };
  }

  addOverlay(kind, dur = kind === "blush" ? 2600 : 2200) {
    this.overlays = this.overlays.filter((o) => o.kind !== kind);
    this.overlays.push({ kind, t: performance.now(), dur, seed: Math.random() * 1000 });
  }

  setFilter(name) { this.filterOverride = name; this.emit(); }

  blink() { if (!SHUT.has(this.expr)) this.nextBlink = performance.now(); }

  glance(id, ms = 1300) {
    if (!id) { this.gaze = null; return; }
    if (GAZE.includes(id)) { this.gaze = id; this.gazeEnd = performance.now() + ms; this.nextGaze = this.gazeEnd + rand(5000, 12000); }
  }

  endMoment(hold = 0) {
    const m = this.moment;
    if (m) m.hold = Math.max(0, performance.now() - m.t - m.fade) + hold;
  }

  react(part, ms = 1600) {
    const r = TOUCH[part];
    if (!r) return;
    const back = this.reactBack ?? this.expr;
    clearTimeout(this.reactT);
    this.setExpression(r.face, { overlay: false });
    if (r.overlay) this.addOverlay(r.overlay);
    this.reactBack = back;
    this.reactT = setTimeout(() => { if (this.expr === r.face) this.setExpression(back, { overlay: false }); this.reactBack = null; }, ms);
  }

  toImage(clientX, clientY) {
    if (!this.look || !this.crop) return null;
    const r = this.cv.getBoundingClientRect(), c = this.crop;
    return { x: c.x + ((clientX - r.left) / r.width) * c.w, y: c.y + ((clientY - r.top) / r.height) * c.h };
  }

  touchAt(clientX, clientY) {
    const p = this.toImage(clientX, clientY);
    if (!p) return null;
    const { x, y } = p, a = this.look.meta.anchors, u = this.unit();
    const d = (p) => Math.hypot(x - p[0], y - p[1]) / u;
    if (d(a.nose) < 0.9) return "nose";
    if (d(a.mouth) < 1.0) return "mouth";
    if (d(a.chin) < 1.2) return "chin";
    if (Math.min(d(a.cheek_l), d(a.cheek_r)) < 1.5) return "cheek";
    if (y < a.eye_l[1] && Math.abs(x - a.head_top[0]) < 3.5 * u) return "head";
    return null;
  }

  start() {
    let last = 0;
    const step = (now) => {
      this.raf = requestAnimationFrame(step);
      if (now - last < 1000 / this.fps - 2) return;
      last = now;
      this.render(now);
      const s = this.stats; s.n++; if (now - s.t > 1000) { s.fps = Math.round((s.n * 1000) / (now - s.t)); s.n = 0; s.t = now; }
    };
    this.raf = requestAnimationFrame(step);
  }

  stop() { cancelAnimationFrame(this.raf); this.raf = 0; clearTimeout(this.clockT); }

  unit() { return this.look.meta.face_scale * this.look.meta.size[0] * 0.05; }

  upperWanted(now, mood = this.expr) {
    if (this.moment) return this.expr;
    if (!SHUT.has(this.expr) && now >= this.nextBlink && (!this.turnHold || this.turning?.blink)
      && (!this.path || this.turning?.blink)) {
      this.blinkT = now;
      const b1 = rand(25, 40), b2 = b1 + rand(40, 100), b3 = b2 + rand(36, 48);
      this.blinkPlan = [b1, b2, b3, b3 + rand(36, 48)];
      this.nextBlink = now + (this.talking ? rand(1400, 3400) : rand(2000, 4800));
    }
    const d = now - this.blinkT, [b1, b2, b3, b4 = b3] = this.blinkPlan || [40, 110, 190, 230];
    if (this.turning?.blink && this.blinkT >= this.turning.t && d >= b1) return "F02";
    const half = this.halfLid(this.look);
    if (d < b1) return half; if (d < b2) return "F02"; if (d < b3) return half; if (d < b4) return "F02q";
    if (!this.talking && !this.path && !this.talkPath && CALM.has(this.expr)) {
      if (!this.gaze && GLANCES.length && now >= this.nextGaze) { this.gaze = GLANCES[(Math.random() * GLANCES.length) | 0]; this.gazeEnd = now + rand(450, 900); }
      if (this.gaze && now >= this.gazeEnd) { this.gaze = null; this.nextGaze = now + rand(7000, 15000); }
      if (this.gaze) return this.gaze;
    } else this.gaze = null;
    return mood;
  }

  swap(layer, id, now, dur) {
    if (id === layer.cur) return;
    const k = clamp((now - layer.t) / layer.dur);
    layer.prev = k < 0.5 ? layer.prev : layer.cur;
    layer.cur = id; layer.t = now; layer.dur = dur;
  }

  faceIn(L, fid) { const F = L.meta.faces; return F[fid] || F[FRONT_NEAR[fid]] || F.F23; }

  sheet(L, f) { return f?.img?.startsWith("tweens") ? L.tweens?.[+f.img.slice(6) || 0] : L.faces; }

  blit(ctx, L, kind, fid, a) {
    const f = this.faceIn(L, fid), r = f?.[kind], im = this.sheet(L, f);
    if (!r || !im || a <= 0) return;
    const at = L.meta[kind + "_at"];
    ctx.globalAlpha = a;
    ctx.drawImage(im, r[0], r[1], r[2], r[3], at[0], at[1], at[2], at[3]);
  }

  blitLids(ctx, L, fid, a) {
    const own = !!L.meta.faces[fid];
    const lvl = own ? null : fid === "F02h" ? LID_HALF : fid === "F02q" ? LID_LOW : null, half = lvl !== null;
    const f = this.faceIn(L, half ? "F02" : fid), r = f?.upper, im = this.sheet(L, f), at = L.meta.upper_at;
    if (!r || !im || a <= 0) return;
    let E = this.lidMask;
    const an = L.meta.anchors, ed = Math.hypot(an.eye_r[0] - an.eye_l[0], an.eye_r[1] - an.eye_l[1]);
    if (!E || E.id !== L.id) {
      const m = document.createElement("canvas"); m.width = Math.ceil(at[2]); m.height = Math.ceil(at[3]);
      const g = m.getContext("2d");
      for (const e of [an.eye_l, an.eye_r]) {
        const rx = 0.4 * ed, ry = 0.22 * ed;
        g.save(); g.translate(e[0] - at[0], e[1] - at[1] - 0.02 * ed); g.scale(1, ry / rx);
        const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
        gr.addColorStop(0, "#000"); gr.addColorStop(0.6, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = gr; g.fillRect(-rx, -rx, 2 * rx, 2 * rx); g.restore();
      }
      const c = document.createElement("canvas"); c.width = m.width; c.height = m.height;
      E = this.lidMask = { id: L.id, m, c, lv: {} };
    }
    let H = half ? E.lv[lvl] : null;
    if (half && !H) {
      const cut = document.createElement("canvas"); cut.width = E.m.width; cut.height = E.m.height;
      const gc = cut.getContext("2d"), mid = (an.eye_l[0] + an.eye_r[0]) / 2 - at[0];
      const eyes = [];
      for (const [e, x0, x1] of [[an.eye_l, 0, mid], [an.eye_r, mid, cut.width]]) {
        const y = e[1] - at[1], h0 = y + (lvl + LID_CUT[0]) * ed, gr = gc.createLinearGradient(0, h0, 0, y + (lvl + LID_CUT[1]) * ed);
        gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
        gc.fillStyle = gr; gc.fillRect(x0, 0, x1 - x0, cut.height);
        eyes.push({ x0, x1, a: y + LID_TOP * ed, k: (lvl - LID_TOP) / (LID_SHUT - LID_TOP) });
      }
      const hm = document.createElement("canvas"); hm.width = cut.width; hm.height = cut.height;
      const gh = hm.getContext("2d"); gh.drawImage(E.m, 0, 0); gh.globalCompositeOperation = "destination-in"; gh.drawImage(cut, 0, 0);
      H = E.lv[lvl] = { hm, eyes };
    }
    const g = E.c.getContext("2d");
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, E.c.width, E.c.height);
    if (half) {
      for (const s of H.eyes) {
        g.save(); g.beginPath(); g.rect(s.x0, 0, s.x1 - s.x0, E.c.height); g.clip();
        g.setTransform(1, 0, 0, s.k, 0, s.a * (1 - s.k));
        g.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, at[2], at[3]);
        g.restore();
      }
    } else g.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, at[2], at[3]);
    g.globalCompositeOperation = "destination-in"; g.drawImage(half ? H.hm : E.m, 0, 0); g.globalCompositeOperation = "source-over";
    ctx.globalAlpha = a; ctx.drawImage(E.c, at[0], at[1]);
  }

  drawLook(ctx, L, now, flt) {
    const [w, h] = L.meta.size;
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(L.base, 0, 0);
    for (const kind of ["lower", "upper"]) {
      const layer = this[kind], k = ease(clamp((now - layer.t) / layer.dur));
      const lids = kind === "upper" && (BLINKS.has(layer.cur) || (k < 1 && BLINKS.has(layer.prev)));
      if (lids) this.blit(ctx, L, kind, this.lidsOver || "F23", 1);
      const put = (id, a) => (lids && BLINKS.has(id) ? this.blitLids(ctx, L, id, a) : this.blit(ctx, L, kind, id, a));
      if (k < 1) put(layer.prev, 1);
      put(layer.cur, k);
    }
    ctx.globalAlpha = 1;
    const tf = this.tf || this.tfOut;
    if (tf && tf.look === L.id) {
      const a = this.tf ? ease(clamp((now - this.tfT) / 160)) : 1 - ease(clamp((now - tf.t) / 120));
      if (!this.tf && a <= 0) this.tfOut = null;
      else this.drawTalkFace(ctx, L, tf, a);
    }
    this.light(ctx, w, h, now, L, flt, L.base);
  }

  setTalkFace(tf) {
    const now = performance.now();
    if (tf) { this.tf = tf; this.tfOut = null; }
    else if (this.tf) { if (this.tfIn) this.tfOut = { ...this.tf, t: now }; this.tf = null; this.tfIn = false; }
  }

  talkSource() {
    const front = this.frontOf(this.home), Lf = front && this.cache.get(front);
    const L = Lf && this.cache.get(this.home)?.turn ? Lf : this.look;
    if (!L?.base) return null;
    const was = this.look;
    let lo, up, te;
    this.look = L;
    try {
      const nm = this.nearer(this.expr);
      lo = this.mouthFace("closed") || this.has(nm);
      te = this.mouthFace("ee");
      up = this.family(nm) === "happy" ? (LAUGH_EYES.has(nm) ? "F10" : this.expr) : this.talkEyes(nm) || this.expr;
    } finally { this.look = was; }
    if (!lo || !up || BLINKS.has(up)) return null;
    if (te === lo) te = null;
    const key = `${L.id}|${lo}|${up}|${te || ""}`;
    if (this.tfSrc?.key === key) return this.tfSrc;
    const [w, h] = L.meta.size, draw = (mo) => {
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const g = c.getContext("2d");
      g.fillStyle = "#606060"; g.fillRect(0, 0, w, h); g.drawImage(L.base, 0, 0);
      this.blit(g, L, "lower", mo, 1); this.blit(g, L, "upper", up, 1);
      return c;
    };
    return (this.tfSrc = { key, canvas: draw(lo), teeth: te ? draw(te) : null, look: L.id });
  }

  drawTalkFace(ctx, L, tf, a) {
    const [w, h] = L.meta.size, kx = w / tf.size[0], ky = h / tf.size[1], M = tf.M;
    const A = new DOMMatrix([M[0][0] * kx, M[1][0] * ky, M[0][1] * kx, M[1][1] * ky, M[0][2] * kx, M[1][2] * ky]);
    if (!this.tfCan) {
      this.tfCan = document.createElement("canvas"); this.tfMask = document.createElement("canvas");
      this.tfCan.width = this.tfCan.height = this.tfMask.width = this.tfMask.height = 512;
    }
    const mk = `${L.id}|${A.toString()}`;
    if (this.tfMaskKey !== mk) {
      this.tfMaskKey = mk;
      const g = this.tfMask.getContext("2d"), an = L.meta.anchors;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 512, 512);
      if (an?.eye_l && an.eye_r && an.chin) {
        const ed = Math.hypot(an.eye_r[0] - an.eye_l[0], an.eye_r[1] - an.eye_l[1]);
        const top = (an.eye_l[1] + an.eye_r[1]) / 2 + 0.3 * ed, bottom = an.chin[1] + 0.25 * ed;
        const cx = ((an.mouth?.[0] ?? an.chin[0]) + an.chin[0]) / 2;
        g.setTransform(A.inverse().translate(cx, (top + bottom) / 2).scale(0.78 * ed, (bottom - top) / 2));
      } else g.setTransform(0.25 * 512, 0, 0, 0.36 * 512, 0.5 * 512, 0.6 * 512);
      const r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(0, "#fff"); r.addColorStop(0.72, "#fff"); r.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = r; g.fillRect(-1.1, -1.1, 2.2, 2.2);
    }
    const S = this.tfCan, g = S.getContext("2d");
    g.globalCompositeOperation = "copy"; g.drawImage(tf.img, 0, 0, 512, 512);
    g.globalCompositeOperation = "destination-in"; g.drawImage(this.tfMask, 0, 0);
    ctx.save();
    ctx.globalAlpha = a; ctx.globalCompositeOperation = "source-atop";
    ctx.transform(A.a, A.b, A.c, A.d, A.e, A.f);
    ctx.drawImage(S, 0, 0);
    ctx.restore();
  }

  lightKind(L, flt) { return this.plan?.looks?.[L.id]?.light || LIGHT[L.id] || FILTER_LIGHT[flt] || null; }

  filterFor(L, flt) { return this.filterOverride === undefined && this.plan?.looks?.[L.id]?.lit ? null : flt; }

  vignetteOn() { return this.framing !== "full"; }

  light(ctx, w, h, now, L, flt, shape, tint = null) {
    flt = this.filterFor(L, flt);
    const kind = this.lightKind(L, flt);
    if (tint || (flt && FILTERS[flt]) || kind) {
      ctx.globalCompositeOperation = "destination-over"; ctx.globalAlpha = 1; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    }
    const vig = this.vignetteOn();
    if (tint) applyFilter(ctx, w, h, tint, 1, vig);
    if (flt && FILTERS[flt]) applyFilter(ctx, w, h, flt, 1, vig);
    this.flicker(ctx, w, h, now, kind);
    ctx.globalCompositeOperation = "destination-in"; ctx.globalAlpha = 1;
    ctx.drawImage(shape, 0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  }

  render(now) {
    const L = this.look;
    if (!L) return;
    const [w, h] = L.meta.size, fx = this.fx;
    if (this.path) this.path.i++;
    if (this.talkPath) this.talkPath.i++;
    if (this.turning) this.turning.i++;
    this.viewStep(now);
    let [mood, stepping] = this.moodShown(now);
    const nm = this.nearer(mood), happyTalk = this.talking && this.family(nm) === "happy";
    let eyes = !this.talking ? mood : happyTalk ? (LAUGH_EYES.has(nm) ? "F10" : mood) : this.talkEyes(nm) || mood;
    let rest = eyes, tp = this.talkPath;
    if (tp) {
      const i = Math.max(0, tp.i);
      if (i >= tp.ids.length) this.talkPath = null;
      else { eyes = tp.ids[i]; if (tp.lower) rest = tp.ids[i]; }
      stepping = true;
    }
    this.lidsOver = eyes;
    const up = this.upperWanted(now, eyes), blink = BLINKS.has(up) || BLINKS.has(this.upper.cur);
    this.swap(this.upper, up, now, blink ? FADE.blink : GAZE.includes(up) || GAZE.includes(this.upper.cur) ? FADE.glance : stepping ? FADE.step : FADE.mood);
    let lo = this.talking && !this.turnHold ? this.vis || rest : tp?.lower ? rest : mood;
    const tfIn = this.tf?.look === L.id && !this.turning;
    if (tfIn && !this.tfIn) this.tfT = now;
    this.tfIn = tfIn;
    if (this.tfOut && now - this.tfOut.t >= 120) this.tfOut = null;
    if (tfIn || this.tfOut?.look === L.id) lo = this.mouthFace("closed") || lo;
    const shut = this.talking && this.vis && lo === this.vis && !this.visMid ? this.mouthFace("closed") : null;
    const held = Math.floor((now - this.visT) * this.fps / 1000) - 4;
    const back = shut && shut !== lo && held > 0 ? this.line(lo, shut) : null;
    if (back?.length) {
      const m = back.length, q = (m > 1 ? held : (held + 1) >> 1) % (2 * m), k = q <= m ? q : 2 * m - q;
      if (k) lo = back[k - 1];
    }
    else if (this.talking && lo !== this.lower.cur && this.visMid?.to !== lo) {
      const mid = this.line(this.lower.cur, lo) || this.line(this.nearer(this.lower.cur), lo);
      this.visMid = mid?.length ? { ids: mid, to: lo, t: now } : null;
    }
    if (this.visMid) {
      const k = Math.floor((now - this.visMid.t) * this.fps / 1000);
      if (this.talking && this.visMid.to === lo && k < this.visMid.ids.length) lo = this.visMid.ids[k];
      else this.visMid = null;
    }
    if (this.talking && this.vis) this.lastVis = this.vis;
    const isTalk = (id) => VIS_FACES.has(id) || id === this.lastVis;
    const ends = /^(F\d\d)-(F\d\d)~\d+$/.exec(this.lower.cur);
    const talkMouth = isTalk(this.lower.cur) || (!!ends && (isTalk(ends[1]) || isTalk(ends[2])));
    this.swap(this.lower, lo, now, this.talking || talkMouth ? FADE.viseme : stepping ? FADE.step : FADE.mood);

    const flt = this.filterOverride === undefined ? this.slotFilter : this.filterOverride;
    this.shownLook = L;
    if (this.turning) this.drawTurn(fx, now, flt); else this.drawLook(fx, L, now, flt);
    const lk = clamp((now - this.lookT) / this.lookFade);
    if (this.prevLook && lk < 1) {
      this.drawLook(this.ax, this.prevLook, now, flt);
      fx.globalAlpha = 1 - ease(lk); fx.drawImage(this.aux, 0, 0); fx.globalAlpha = 1;
    } else this.prevLook = null;
    const SL = this.shownLook, P = SL?.plate && SL.meta.plate;
    if (P) {
      fx.globalCompositeOperation = "destination-in"; fx.globalAlpha = 1;
      fx.drawImage(this.featherMask(w, h, P.base_feather || 120, P.base_cut), 0, 0); fx.globalCompositeOperation = "source-over";
    }
    let ma = 0;
    if (this.moment) {
      const m = this.moment, t = now - m.t;
      ma = t < m.fade ? t / m.fade : t < m.fade + m.hold ? 1 : 1 - (t - m.fade - m.hold) / m.fade;
      if (ma <= 0 && t > m.fade) { this.moment = null; ma = 0; }
      else {
        const ax = this.ax, k = ease(clamp(ma));
        ax.globalAlpha = 1; ax.globalCompositeOperation = "source-over"; ax.clearRect(0, 0, w, h);
        ax.drawImage(m.im, 0, 0, w, h);
        this.light(ax, w, h, now, L, flt, m.im, this.filterFor(L, flt) ? null : MOMENT_TINT[this.lightKind(L, null)]);
        fx.globalCompositeOperation = "destination-out"; fx.globalAlpha = k; fx.fillRect(0, 0, w, h);
        fx.globalCompositeOperation = "source-over"; fx.drawImage(this.aux, 0, 0); fx.globalAlpha = 1;
      }
    }
    if (ma < 0.5) this.drawOverlays(fx, L, now, 1 - 2 * ma);

    const cv = this.cv, aspect = cv.clientWidth / cv.clientHeight;
    if (!cv.clientWidth || !cv.clientHeight) return;
    const target = this.cropFor(L, aspect);
    const want = Math.min(window.devicePixelRatio || 1, this.maxDpr, Math.max(Math.min(2, this.maxDpr), target.h / cv.clientHeight));
    if (!this.dprK || Math.abs(want - this.dprK) > 0.25) this.dprK = want;
    const dpr = this.dprK, cw = Math.round(cv.clientWidth * dpr), ch = Math.round(cv.clientHeight * dpr);
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    this.crop = this.crop ? lerpRect(this.crop, target, 0.08) : target;
    const c = this.crop, scale = 1.012, hd = this.headDrift(now, L);
    const B = this.framing === "full" && P && this.body === "clip" ? this.bodyOf(SL) : null, ts = now / 1000;
    if (!B) this.bodyT = null; else if (this.bodyT == null) this.bodyT = now;
    const bk = B ? ease(clamp((now - this.bodyT) / 600)) : 0;
    const bt = B ? ts * B.fps % B.n : 0, bo = B ? this.bodyOff(B, bt).map((v) => v * bk) : [0, 0];
    const sw = this.framing === "full" && P && !B ? 1 : 0;
    this.swayK = (this.swayK ?? sw) + (sw - (this.swayK ?? sw)) * 0.05;
    const rot = this.swayK * (Math.PI / 180) * (0.22 * Math.sin(2 * Math.PI * ts / 7.3 + 0.4) + 0.12 * Math.sin(2 * Math.PI * ts / 11.9 + 2.1));
    if (B) hd[5] = 0;
    hd[1] += hd[5];
    const [ox, oy, tilt, px, py, breath] = hd;
    const SP = this.spinStep(now);
    this.pose = { scale, rot: +rot.toFixed(6), head: hd.slice(0, 5).map((v) => +v.toFixed(5)), breath: +breath.toFixed(4),
      view: this.turning ? "turn" : this.view, ...(B ? { body: [+bt.toFixed(2), +bo[0].toFixed(2), +bo[1].toFixed(2)] } : {}),
      ...(SP ? { spin: +this.spinDeg().toFixed(1) } : {}) };
    const head = this.headPiece(L), ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, cw, ch);
    ctx.translate(cw / 2, ch); ctx.rotate(rot); ctx.scale(scale, scale); ctx.translate(-cw / 2, -ch);
    ctx.imageSmoothingQuality = "high";
    const sx = cw / c.w, sy = ch / c.h;
    const drawCrop = (img, mx = 0, my = 0) => {
      const cx = c.x - mx, cy = c.y - my;
      const x0 = Math.max(cx, 0), y0 = Math.max(cy, 0), x1 = Math.min(cx + c.w, w), y1 = Math.min(cy + c.h, h);
      if (x1 > x0 && y1 > y0) ctx.drawImage(img, x0, y0, x1 - x0, y1 - y0, (x0 - cx) * sx, (y0 - cy) * sy, (x1 - x0) * sx, (y1 - y0) * sy);
      const gap = (cy + c.h - h) * sy;
      if (my < 0 && gap > 0 && gap <= -my * sy + 1 && x1 > x0) ctx.drawImage(img, x0, h - 1, x1 - x0, 1, (x0 - cx) * sx, (h - cy) * sy, (x1 - x0) * sx, gap + 1);
    };
    const mk = 1 - ease(clamp(ma));
    if (SP && this.sp.mix >= 1) {
      if (P?.feet) this.drawGround(ctx, P, c, sx, sy, 1);
      this.drawSpin(ctx, SL, SP, flt, c, sx, sy, now);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      return;
    }
    if (P?.feet && mk > 0) this.drawGround(ctx, P, c, sx, sy, mk);
    if (B && mk > 0) {
      if (bk < 1) this.drawPlate(ctx, SL, flt, c, sx, sy, breath, mk, now);
      this.drawBody(ctx, SL, flt, c, sx, sy, bt, bo, mk * bk, now);
    } else if (P && mk > 0) this.drawPlate(ctx, SL, flt, c, sx, sy, breath, mk, now);
    if (P && this.prevLook?.plate && lk < 1) {
      const a = (1 - ease(lk)) * mk, Bp = B && this.bodyOf(this.prevLook);
      if (Bp) this.drawBody(ctx, this.prevLook, flt, c, sx, sy, bt % Bp.n, bo, a, now);
      else this.drawPlate(ctx, this.prevLook, flt, c, sx, sy, breath, a, now);
    }
    if (head) {
      drawCrop(head.body, bo[0], bo[1] + breath);
      ctx.save();
      const qx = (px + bo[0] - c.x) * sx, qy = (py + bo[1] - c.y) * sy;
      ctx.translate(qx, qy); ctx.rotate(tilt); ctx.translate(-qx, -qy);
      drawCrop(head.head, ox + bo[0], oy + bo[1]);
      ctx.restore();
    } else drawCrop(this.frame, bo[0], bo[1]);
    const e0 = EDGE_FADE[0] * w, e1 = (EDGE_FADE[0] + EDGE_FADE[1]) * w;
    ctx.globalAlpha = P ? 1 - mk : 1;
    ctx.globalCompositeOperation = "destination-out";
    for (const [a0, a1] of [[e0, e1], [w - e0, w - e1]]) {
      const X0 = (a0 - c.x) * sx, X1 = (a1 - c.x) * sx, gr = ctx.createLinearGradient(X0, 0, X1, 0);
      gr.addColorStop(0, "#000"); gr.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gr; ctx.fillRect(Math.min(X0, X1) - cw, -ch, Math.abs(X1 - X0) + 2 * cw, 3 * ch);
    }
    for (const X of [0, w]) {
      const gx = (X - c.x) * sx, gy = (h - c.y) * sy, R = CORNER_FADE * w * sx, gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, R);
      gr.addColorStop(0, "#000"); gr.addColorStop(0.5, "rgba(0,0,0,0.9)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gr; ctx.fillRect(gx - R, gy - R, 2 * R, 2 * R);
    }
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    if (SP) this.drawSpin(ctx, SL, SP, flt, c, sx, sy, now);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  drawGround(ctx, P, c, sx, sy, alpha) {
    const [x0, x1, y] = P.feet, w = x1 - x0;
    if (y - c.y - 0.2 * w > c.h) return;
    const rx = 0.85 * w * sx, ry = 0.16 * w * sy;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.translate(((x0 + x1) / 2 - c.x) * sx, (y + 0.02 * w - c.y) * sy); ctx.scale(1, ry / rx);
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, "rgba(0,0,0,0.5)"); gr.addColorStop(0.4, "rgba(0,0,0,0.28)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gr; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx);
    ctx.restore();
  }

  spinOf(Lx) {
    if (this.spinIndex === undefined) {
      this.spinIndex = null;
      fetch(this.assets + "spin/index.json").then((r) => (r.ok ? r.json() : {})).then((j) => { this.spinIndex = j || {}; })
        .catch(() => { this.spinIndex = {}; });
    }
    const S = Lx && this.spinIndex?.[Lx.id];
    if (!S?.frames?.length) return null;
    if (!S.im) {
      S.im = S.frames.map(() => null);
      S.frames.forEach((f, i) => loadImg(this.assets + "spin/" + Lx.id + "/" + f.file).then((im) => { S.im[i] = im; }).catch(() => {}));
    }
    return S.im.every(Boolean) ? S : null;
  }

  spinReady() {
    return this.framing === "full" && !this.turning && !this.moment && !this.talking && !!this.spinOf(this.shownLook || this.look);
  }

  spinGrab() { Object.assign(this.sp, { grab: { a0: this.sp.a, hist: [] }, v: 0, home: false, mix: 1, last: performance.now() }); }
  spinDrag(dx) {
    const s = this.sp, now = performance.now();
    if (!s.grab) return;
    s.a = s.grab.a0 - dx * SPIN.degPerPx; s.last = now;
    s.grab.hist.push([now, s.a]);
    while (s.grab.hist.length > 2 && now - s.grab.hist[0][0] > 120) s.grab.hist.shift();
  }
  spinRelease() {
    const s = this.sp, h = s.grab?.hist || [], now = performance.now();
    if (!s.grab) return;
    s.grab = null; s.last = now;
    if (h.length < 2) return;
    const [t0, a0] = h[0], [t1, a1] = h[h.length - 1];
    if (t1 > t0 && now - t1 < 80) s.v = clamp((a1 - a0) / (t1 - t0) * 1000, -SPIN.maxV, SPIN.maxV);
  }
  spinHome() { const s = this.sp; if (s.a !== 0 || s.grab) { s.grab = null; s.v = 0; s.home = true; } }
  spinDeg() { return ((this.sp.a % 360) + 360) % 360; }

  spinStep(now) {
    const s = this.sp, dt = Math.min(0.05, Math.max(0, (now - (s.t || now)) / 1000));
    s.t = now;
    const S = this.framing === "full" ? this.spinOf(this.shownLook || this.look) : null;
    if (!S || this.turning) { Object.assign(s, { a: 0, v: 0, grab: null, home: false, mix: 0 }); return null; }
    if (!s.grab) {
      if (s.a !== 0 && !s.home && (this.talking || this.moment || now - s.last > SPIN.idle)) s.home = true;
      if (s.home) {
        const to = Math.round(s.a / 360) * 360, d = to - s.a, go = SPIN.home * dt;
        s.a = Math.abs(d) <= go ? to : s.a + Math.sign(d) * go;
        if (s.a === to) { s.a = 0; s.home = false; }
      } else if (Math.abs(s.v) > 8) { s.a += s.v * dt; s.v *= Math.exp(-SPIN.friction * dt); s.last = now; }
      else {
        s.v = 0;
        const to = Math.round(s.a / S.step) * S.step;
        s.a = Math.abs(to - s.a) < 0.05 ? to : s.a + (to - s.a) * Math.min(1, dt * 10);
        if (s.a === to && to % 360 === 0) s.a = 0;
      }
    }
    const on = !!s.grab || s.a !== 0 || s.home;
    s.mix = on ? 1 : Math.max(0, s.mix - dt * 1000 / SPIN.fade);
    return s.mix > 0 ? S : null;
  }

  drawSpin(ctx, Lp, S, flt, c, sx, sy, now) {
    const n = S.frames.length, x = this.spinDeg() / S.step, i0 = Math.floor(x) % n, i1 = (i0 + 1) % n, k = x - Math.floor(x);
    const cv = this.spinCv || (this.spinCv = document.createElement("canvas")), g = cv.getContext("2d");
    if (cv.width !== ctx.canvas.width || cv.height !== ctx.canvas.height) { cv.width = ctx.canvas.width; cv.height = ctx.canvas.height; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    g.clearRect(0, 0, cv.width, cv.height);
    g.setTransform(ctx.getTransform()); g.imageSmoothingQuality = "high";
    const f = this.filterFor(Lp, flt), lit = f && FILTERS[f] ? f : null;
    for (const [i, a, op] of [[i0, 1 - k, "source-over"], [i1, k, "lighter"]]) {
      if (a < 0.002) continue;
      const [rx, ry, rw, rh] = S.frames[i].rect;
      g.globalAlpha = a; g.globalCompositeOperation = op;
      g.drawImage(this.spinLit(S, i, lit), (rx - c.x) * sx, (ry - c.y) * sy, rw * sx, rh * sy);
    }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = this.sp.mix;
    if (this.lightKind(Lp, f) === "candle") ctx.filter = "brightness(" + (1 - this.candleDim(now)).toFixed(3) + ")";
    ctx.drawImage(cv, 0, 0);
    ctx.restore();
  }

  spinLit(S, i, lit) {
    const im = S.im[i];
    if (!lit) return im;
    const key = i + ":" + lit + ":" + ADJ.v, C = (S.lit ||= new Map());
    if (C.has(key)) { const v = C.get(key); C.delete(key); C.set(key, v); return v; }
    const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height;
    const g = cv.getContext("2d"), [tint, b] = filterNums(lit);
    g.drawImage(im, 0, 0); g.globalCompositeOperation = "multiply";
    g.fillStyle = `rgb(${tint.map((v) => Math.round(Math.min(1, v * b) * 255)).join(",")})`; g.fillRect(0, 0, cv.width, cv.height);
    g.globalCompositeOperation = "destination-in"; g.drawImage(im, 0, 0);
    C.set(key, cv);
    while (C.size > 6) C.delete(C.keys().next().value);
    return cv;
  }

  drawPlate(ctx, Lp, flt, c, sx, sy, breath, alpha, now) {
    const P = Lp.meta.plate, [rx, ry, rw, rh] = P.rect, f = this.filterFor(Lp, flt);
    ctx.save(); ctx.globalAlpha = alpha;
    if (this.lightKind(Lp, f) === "candle") ctx.filter = "brightness(" + (1 - this.candleDim(now)).toFixed(3) + ")";
    const H = Lp.plateHi && sx * rw / Lp.plate.width > 1 ? P.hi : null;
    if (H) {
      const [hx, hy, hw, hh] = H.rect;
      ctx.save(); ctx.beginPath(); ctx.rect(-1e5, (hy + hh - H.band - c.y + breath) * sy, 2e5, 2e5); ctx.clip();
      ctx.drawImage(this.plateLit(Lp, f), (rx - c.x) * sx, (ry - c.y + breath) * sy, rw * sx, rh * sy);
      ctx.restore();
      ctx.drawImage(this.plateLit(Lp, f, true), (hx - c.x) * sx, (hy - c.y + breath) * sy, hw * sx, hh * sy);
    } else ctx.drawImage(this.plateLit(Lp, f), (rx - c.x) * sx, (ry - c.y + breath) * sy, rw * sx, rh * sy);
    ctx.restore();
  }

  plateLit(Lp, flt, hi = false) {
    const im = hi ? Lp.plateHi : Lp.plate, key = hi ? "litHi" : "lit", lit = flt && FILTERS[flt] ? flt : null;
    const vig = this.vignetteOn();
    if (!hi && !lit) return im;
    if (Lp[key] && Lp[key].flt === lit && Lp[key].vig === vig && Lp[key].adj === ADJ.v) return Lp[key].cv;
    const P = Lp.meta.plate, R = hi ? P.hi.rect : P.rect, W = im.width, H = im.height, k = W / R[2], [w, h] = Lp.meta.size;
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const g = cv.getContext("2d");
    g.drawImage(im, 0, 0);
    if (lit) {
      g.globalCompositeOperation = "destination-over"; g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = "source-over";
      g.setTransform(k, 0, 0, k, -R[0] * k, -R[1] * k);
      applyFilter(g, w, h, lit, 12, vig);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = "destination-in"; g.drawImage(im, 0, 0);
    }
    if (hi) {
      const y0 = H - P.hi.band * k, gr = g.createLinearGradient(0, y0, 0, H);
      gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "#000");
      g.globalCompositeOperation = "destination-out"; g.fillStyle = gr; g.fillRect(0, y0, W, H - y0);
    }
    g.globalCompositeOperation = "source-over";
    Lp[key] = { flt: lit, vig, adj: ADJ.v, cv };
    return cv;
  }

  bodyOf(Lx) {
    const B = Lx?.meta.body;
    if (!B) return null;
    const views = [Lx, this.cache.get(this.home), this.cache.get(this.frontOf(this.home))];
    for (const X of views) {
      if (!X?.meta.body || X.body !== undefined) continue;
      X.body = null;
      loadImg(this.assets + "atlas/" + X.meta.body.file).then((im) => { X.body = im; }).catch(() => { X.meta.body = null; });
    }
    if (!this.bodyOn && views.some((X) => X?.meta.body && !X.body)) return null;
    this.bodyOn = true;
    return Lx.body ? B : null;
  }

  bodyOff(B, bt) {
    const i0 = Math.floor(bt) % B.n, i1 = (i0 + 1) % B.n, k = bt - Math.floor(bt), a = B.off[i0], b = B.off[i1];
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }

  drawBody(ctx, Lx, flt, c, sx, sy, bt, bo, alpha, now) {
    const B = Lx.meta.body, [rx, ry, rw, rh] = B.rect, [cw, ch] = B.cell, f = this.filterFor(Lx, flt), im = this.bodyLit(Lx, f);
    const i0 = Math.floor(bt) % B.n, i1 = (i0 + 1) % B.n, k = bt - Math.floor(bt);
    ctx.save();
    if (this.lightKind(Lx, f) === "candle") ctx.filter = "brightness(" + (1 - this.candleDim(now)).toFixed(3) + ")";
    for (const [i, a] of [[i0, alpha], [i1, alpha * k]]) {
      if (a <= 0.002) continue;
      ctx.globalAlpha = a;
      ctx.drawImage(im, (i % B.cols) * cw, Math.floor(i / B.cols) * ch, cw, ch, (rx - c.x) * sx, (ry - c.y) * sy, rw * sx, rh * sy);
    }
    const top = B.top === false ? null : this.plateTop(Lx, f), P = Lx.meta.plate;
    if (top) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(top.cv, (P.rect[0] + bo[0] - c.x) * sx, (P.rect[1] + bo[1] - c.y) * sy, P.rect[2] * sx, top.h * sy);
    }
    ctx.restore();
  }

  plateTop(Lx, flt) {
    const B = Lx.meta.body, P = Lx.meta.plate;
    if (!Lx.plate || !B.blend) return null;
    if (Lx.ptop?.flt === flt) return Lx.ptop;
    const src = this.plateLit(Lx, flt), k = src.width / P.rect[2], [Y0, Y1] = B.blend;
    const y0 = (Y0 - P.rect[1]) * k, y1 = (Y1 - P.rect[1]) * k, H = Math.ceil(y1);
    const cv = document.createElement("canvas"); cv.width = src.width; cv.height = H;
    const g = cv.getContext("2d");
    g.drawImage(src, 0, 0, src.width, H, 0, 0, src.width, H);
    if (B.arm) {
      const [XA0, XA1, YA0, YA1] = B.arm, q = 4, mw = Math.ceil(src.width / q), mh = Math.ceil(H / q);
      const m = document.createElement("canvas"); m.width = mw; m.height = mh;
      const mg = m.getContext("2d"), id = mg.createImageData(mw, mh);
      for (let j = 0; j < mh; j++) for (let i = 0; i < mw; i++) {
        const X = P.rect[0] + (i + 0.5) * q / k, Y = P.rect[1] + (j + 0.5) * q / k, s = clamp((X - XA0) / (XA1 - XA0));
        const a0 = YA0 + (Y0 - YA0) * s, a1 = YA1 + (Y1 - YA1) * s;
        id.data[(j * mw + i) * 4 + 3] = Math.round(255 * clamp((a1 - Y) / (a1 - a0)));
      }
      mg.putImageData(id, 0, 0);
      g.globalCompositeOperation = "destination-in"; g.drawImage(m, 0, 0, mw, mh, 0, 0, mw * q, mh * q);
    } else {
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "#000");
      g.globalCompositeOperation = "destination-out"; g.fillStyle = gr; g.fillRect(0, y0, src.width, H - y0);
    }
    Lx.ptop = { flt, cv, h: H / k };
    return Lx.ptop;
  }

  bodyLit(Lx, flt) {
    if (!flt || !FILTERS[flt]) return Lx.body;
    if (Lx.blit?.flt === flt && Lx.blit.adj === ADJ.v) return Lx.blit.cv;
    const im = Lx.body, B = Lx.meta.body, [cw, ch] = B.cell, k = cw / B.rect[2], [w, h] = Lx.meta.size;
    const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height;
    const g = cv.getContext("2d");
    g.drawImage(im, 0, 0);
    g.globalCompositeOperation = "destination-over"; g.fillStyle = "#000"; g.fillRect(0, 0, cv.width, cv.height);
    g.globalCompositeOperation = "source-over";
    for (let i = 0; i < B.n; i++) {
      const X = (i % B.cols) * cw, Y = Math.floor(i / B.cols) * ch;
      g.save(); g.beginPath(); g.rect(X, Y, cw, ch); g.clip();
      g.setTransform(k, 0, 0, k, X - B.rect[0] * k, Y - B.rect[1] * k);
      applyFilter(g, w, h, flt, 12, this.vignetteOn());
      g.restore();
    }
    g.globalCompositeOperation = "destination-in"; g.drawImage(im, 0, 0); g.globalCompositeOperation = "source-over";
    Lx.blit = { flt, adj: ADJ.v, cv };
    return cv;
  }

  featherMask(w, h, f, cut) {
    const key = w + "x" + h + "x" + f + "x" + (cut || "");
    if (this.feather?.key !== key) {
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      const g = cv.getContext("2d"), gr = g.createLinearGradient(0, h - f, 0, h);
      const stops = (gd, up) => { for (const t of [0, 0.25, 0.5, 0.75, 1]) { const s = t * t * (3 - 2 * t); gd.addColorStop(t, "rgba(0,0,0," + (up ? s : 1 - s).toFixed(3) + ")"); } };
      g.fillStyle = "#000"; g.fillRect(0, 0, w, h - f);
      stops(gr, false);
      g.fillStyle = gr; g.fillRect(0, h - f, w, f);
      if (cut) {
        const [x1, y0, r] = cut, m = document.createElement("canvas"); m.width = w; m.height = h;
        const mg = m.getContext("2d"), gx = mg.createLinearGradient(x1, 0, x1 - r, 0), gy = mg.createLinearGradient(0, y0, 0, y0 + r);
        stops(gx, true); stops(gy, true);
        mg.fillStyle = gx; mg.fillRect(0, y0, x1, h - y0);
        mg.globalCompositeOperation = "destination-in"; mg.fillStyle = gy; mg.fillRect(0, 0, w, h);
        g.globalCompositeOperation = "destination-out"; g.drawImage(m, 0, 0); g.globalCompositeOperation = "source-over";
      }
      this.feather = { key, cv };
    }
    return this.feather.cv;
  }

  headDrift(now, L) {
    const a = L.meta.anchors, ed = a.eye_r[0] - a.eye_l[0], t = (now - this.t0) / 1000, talk = this.talking;
    const lean = this.upper.cur === "F20" ? -1 : this.upper.cur === "F21" ? 1 : 0;
    const d = this.drift = this.drift || { p: [0, 0, 0], v: [0, 0, 0], goal: [0, 0, 0], next: now + rand(600, 1500), last: now,
      lean: 0, nodT: -1e9, shape: null, expr: this.expr };
    const dt = clamp((now - d.last) / 1000, 0, 0.1);
    d.last = now;
    d.lean += (lean - d.lean) * 0.15;
    if (d.expr !== this.expr) { d.expr = this.expr; d.next = Math.min(d.next, now + rand(60, 200)); }
    if (now >= d.next) {
      const r = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
      const side = (d.goal[2] > 0.2 ? -1 : d.goal[2] < -0.2 ? 1 : Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.75 ? 1 : -1);
      const tilt = Math.random() < 0.2 ? 0.3 * r() : side * rand(0.6, talk ? 1.2 : 1.4);
      d.goal = [0.008 * ed * r(), 0.012 * ed * r(), tilt];
      d.next = now + (talk ? rand(900, 2400) : rand(1800, 4500));
      if (!talk && Math.random() < 0.25) d.nodT = now + rand(200, 600);
    }
    const w = 9;
    for (let i = 0; i < 3; i++) { d.v[i] += (w * w * (d.goal[i] - d.p[i]) - 2 * w * d.v[i]) * dt; d.p[i] += d.v[i] * dt; }
    const open = talk && (this.vis === VIS.aa || this.vis === VIS.o || this.vis === FRONT_VIS.o);
    if (open && d.shape !== this.vis && Math.abs(now - d.nodT) > 700 && Math.random() < 0.6) d.nodT = now;
    d.shape = this.vis;
    const k = 0.006 * ed;
    const x = d.p[0] + k * (0.6 * Math.sin(0.83 * t + 1.3) + 0.4 * Math.sin(1.91 * t + 0.4));
    const nod = now - d.nodT, y = d.p[1] + k * (0.6 * Math.sin(1.13 * t + 0.7) + 0.4 * Math.sin(2.37 * t + 1.9))
      + (nod >= 0 && nod < 450 ? 0.04 * ed * Math.sin((Math.PI * nod) / 450) : 0);
    const tilt = (Math.PI / 180) * (d.p[2] + 0.12 * Math.sin(0.61 * t + 0.3));
    const ph = ((t / 4.4) % 1 + 1) % 1, breath = -0.012 * ed * (ph < 0.4 ? Math.sin((Math.PI * ph) / 0.8) : Math.cos((Math.PI * (ph - 0.4)) / 1.2));
    return [x + 0.012 * ed * d.lean, y, tilt, a.chin[0], a.chin[1] + 0.6 * ed, breath];
  }

  headPiece(L) {
    const a = L.meta.anchors, [w, h] = L.meta.size;
    if (!a?.chin || !a.eye_l || !a.eye_r) return null;
    if (this.headMask?.id !== L.id) {
      const ed = a.eye_r[0] - a.eye_l[0], m = document.createElement("canvas");
      m.width = w; m.height = h;
      const g = m.getContext("2d"), y0 = a.chin[1] + 0.25 * ed, y1 = a.chin[1] + 0.9 * ed;
      const grad = g.createLinearGradient(0, y0, 0, y1);
      grad.addColorStop(0, "#000"); grad.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = "#000"; g.fillRect(0, 0, w, y0); g.fillStyle = grad; g.fillRect(0, y0, w, y1 - y0);
      const mb = document.createElement("canvas"); mb.width = w; mb.height = h;
      const gb = mb.getContext("2d"), b0 = y0 - 0.12 * ed, b1 = y0 - 0.06 * ed;
      const gr2 = gb.createLinearGradient(0, b0, 0, b1);
      gr2.addColorStop(0, "rgba(0,0,0,0)"); gr2.addColorStop(1, "#000");
      gb.fillStyle = gr2; gb.fillRect(0, b0, w, b1 - b0); gb.fillStyle = "#000"; gb.fillRect(0, b1, w, h - b1);
      const mk = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
      this.headMask = { id: L.id, m, mb, head: mk(), body: mk() };
    }
    const H = this.headMask;
    for (const [cv, mask] of [[H.head, H.m], [H.body, H.mb]]) {
      const g = cv.getContext("2d");
      g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, w, h); g.drawImage(this.frame, 0, 0);
      g.globalCompositeOperation = "destination-in"; g.drawImage(mask, 0, 0); g.globalCompositeOperation = "source-over";
    }
    return H;
  }

  cropFor(L, aspect) {
    const [w, h] = L.meta.size, a = L.meta.anchors, P = L.plate && L.meta.plate;
    if (this.framing === "full" && P?.figure) {
      const [x0, y0, x1, y1] = P.figure, m = 0.03 * (y1 - y0);
      let ch = y1 - y0 + 2 * m, cw = ch * aspect;
      if (cw < x1 - x0 + 2 * m) { cw = x1 - x0 + 2 * m; ch = cw / aspect; }
      return { x: (x0 + x1 - cw) / 2, y: y1 + m - ch, w: cw, h: ch };
    }
    if (this.framing === "full" || this.framing === "photo") {
      const cw = h * aspect;
      return { x: (w - cw) / 2, y: 0, w: cw, h };
    }
    const face = this.framing === "face", bottom = P ? P.figure[3] : h;
    if (aspect > 1) {
      const head = Math.max(1, a.chin[1] - a.head_top[1]);
      const ch = Math.min(bottom, head * (face ? 1.25 : P ? 2 : 1.42)), cw = ch * aspect;
      const top = P ? Math.min(a.head_top[1] - 0.2 * head, P.figure[1] - 0.04 * head) : a.head_top[1] - 0.2 * head;
      const y = face ? clamp((a.head_top[1] + a.chin[1]) / 2 - ch * 0.46, 0, bottom - ch) : clamp(top, 0, bottom - ch);
      const x = cw >= w || P ? a.nose[0] - cw / 2 : clamp(a.nose[0] - cw / 2, 0, w - cw);
      return { x, y, w: cw, h: ch };
    }
    const faceW = L.meta.face_scale * w * 0.46;
    let cw = faceW * (face ? 1.55 : P ? 2.6 : 2.05), ch = cw / aspect;
    if (ch > bottom) { ch = bottom; cw = ch * aspect; } if (cw > w && !P) { cw = w; ch = cw / aspect; }
    const m = Math.min(24, (w - cw) / 2);
    const x = P ? a.nose[0] - cw / 2 : clamp(a.nose[0] - cw / 2, m, w - cw - m);
    const y = clamp(P && !face ? P.figure[1] - 0.04 * (a.chin[1] - a.head_top[1]) : a.nose[1] - ch * (face ? 0.5 : 0.42), 0, bottom - ch);
    return { x, y, w: cw, h: ch };
  }

  candleDim(now) {
    const t = now / 1000;
    return 0.05 * (0.5 + 0.25 * Math.sin(2 * Math.PI * 5.3 * t) + 0.15 * Math.sin(2 * Math.PI * 7.7 * t + 1.1) + 0.1 * Math.sin(2 * Math.PI * 4.1 * t + 2.3));
  }

  flicker(ctx, w, h, now, light) {
    const t = now / 1000;
    if (light === "candle") {
      ctx.fillStyle = `rgba(0,0,0,${this.candleDim(now).toFixed(3)})`; ctx.fillRect(0, 0, w, h);
    } else if (light === "phone") {
      if (!this.scrollT || now > this.scrollT + 9000) this.scrollT = now + rand(2000, 7000);
      const d = now - this.scrollT;
      if (d > 0 && d < 260) {
        ctx.globalCompositeOperation = "screen"; ctx.fillStyle = `rgba(150,180,255,${(0.05 * Math.sin((Math.PI * d) / 260)).toFixed(3)})`;
        ctx.fillRect(0, 0, w, h); ctx.globalCompositeOperation = "source-over";
      }
    }
  }

  drawOverlays(ctx, L, now, alpha) {
    const a = L.meta.anchors, u = this.unit();
    this.overlays = this.overlays.filter((o) => now - o.t < o.dur);
    for (const o of this.overlays) {
      const p = (now - o.t) / o.dur, fade = Math.min(1, p * 6, (1 - p) * 4) * alpha;
      ctx.save(); ctx.globalAlpha = clamp(fade);
      OVERLAY[o.kind]?.(ctx, a, u, p, o.seed);
      ctx.restore();
    }
  }

  emit() { this.onstate?.({ look: this.look?.id, expr: this.expr, slot: this.slot, view: this.view }); }
}

function lerpRect(a, b, k) {
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: a.w + (b.w - a.w) * k, h: a.h + (b.h - a.h) * k };
}

export function applyFilter(ctx, w, h, name, reach = 1, vignette = true) {
  const [g, b, v] = filterNums(name), q = reach;
  ctx.save();
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = `rgb(${g.map((c) => Math.round(Math.min(1, c * b) * 255)).join(",")})`;
  ctx.fillRect((1 - q) * w, (1 - q) * h, (2 * q - 1) * w, (2 * q - 1) * h);
  ctx.globalCompositeOperation = "source-over";
  if (!vignette) { ctx.restore(); return; }
  ctx.translate(w * 0.5, h * 0.45); ctx.scale(w, h);
  const r = Math.sqrt(1 / 2.2), grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  for (const f of [0, 0.25, 0.5, 0.75, 1]) grad.addColorStop(f, `rgba(0,0,0,${(v * f * f).toFixed(3)})`);
  ctx.fillStyle = grad; ctx.fillRect(-q, -q, 2 * q, 2 * q);
  ctx.restore();
}

function heart(ctx, x, y, s) {
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.45, y - s, x, y - s * 0.45);
  ctx.bezierCurveTo(x + s * 0.45, y - s, x + s, y - s * 0.3, x, y + s * 0.35);
  ctx.fill();
}
function star(ctx, x, y, s) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.28 : s, t = (i * Math.PI) / 4; ctx.lineTo(x + r * Math.sin(t), y - r * Math.cos(t)); }
  ctx.closePath(); ctx.fill();
}
const OVERLAY = {
  hearts(ctx, a, u, p, seed) {
    ctx.fillStyle = "#E8506A";
    for (let i = 0; i < 4; i++) {
      const q = clamp(p * 1.4 - i * 0.12); if (q <= 0) continue;
      const x = a.cheek_r[0] + u * (1.2 + i * 0.9 + Math.sin(seed + i * 2 + q * 6) * 0.5), y = a.cheek_r[1] - u * (q * 7 + i);
      ctx.globalAlpha *= 1; heart(ctx, x, y, u * (0.55 + 0.15 * (i % 2)));
    }
  },
  zzz(ctx, a, u, p) {
    ctx.fillStyle = "#EDEBF7"; ctx.strokeStyle = "rgba(40,40,70,.55)"; ctx.lineWidth = u * 0.12;
    for (let i = 0; i < 3; i++) {
      const q = clamp(p * 1.3 - i * 0.18); if (q <= 0) continue;
      const x = a.above_r[0] + u * (i * 0.9 + q * 1.5), y = a.above_r[1] + u * 2 - u * (q * 3.5 + i * 1.2);
      ctx.font = `700 ${u * (0.9 + i * 0.35)}px system-ui, sans-serif`;
      ctx.strokeText("z", x, y); ctx.fillText("z", x, y);
    }
  },
  question(ctx, a, u, p) {
    const x = a.above_r[0], y = a.above_r[1] + u * 1.5 + Math.sin(p * 12) * u * 0.25;
    ctx.font = `800 ${u * 2.4}px system-ui, sans-serif`; ctx.lineWidth = u * 0.18;
    ctx.strokeStyle = "rgba(30,30,30,.6)"; ctx.fillStyle = "#FFD35A"; ctx.strokeText("?", x, y); ctx.fillText("?", x, y);
  },
  sparkles(ctx, a, u, p, seed) {
    ctx.fillStyle = "#FFF4C2";
    const pts = [a.forehead_l, a.forehead_r, a.temple_r, a.head_top];
    pts.forEach((q, i) => {
      const tw = Math.max(0, Math.sin(p * 9 + i * 1.7 + seed));
      star(ctx, q[0] + u * (i % 2 ? 1.8 : -1.8), q[1] - u * (1.2 + i * 0.3), u * 0.7 * tw);
    });
  },
  sweat(ctx, a, u, p) {
    const x = a.temple_r[0] + u * 0.4, y = a.temple_r[1] + u * p * 1.6, s = u * 0.8;
    ctx.fillStyle = "rgba(150,205,255,.92)"; ctx.strokeStyle = "rgba(60,110,170,.7)"; ctx.lineWidth = u * 0.08;
    ctx.beginPath(); ctx.moveTo(x, y - s * 1.3);
    ctx.bezierCurveTo(x + s * 0.9, y - s * 0.1, x + s * 0.6, y + s * 0.8, x, y + s * 0.8);
    ctx.bezierCurveTo(x - s * 0.6, y + s * 0.8, x - s * 0.9, y - s * 0.1, x, y - s * 1.3);
    ctx.fill(); ctx.stroke();
  },
  anger(ctx, a, u, p) {
    const x = a.forehead_r[0] + u * 0.6, y = a.forehead_r[1] - u * 0.8, s = u * (0.75 + 0.12 * Math.sin(p * 30));
    ctx.strokeStyle = "#D9363E"; ctx.lineWidth = u * 0.28; ctx.lineCap = "round";
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      ctx.beginPath();
      ctx.arc(x + dx * s, y + dy * s, s * 0.8, Math.atan2(-dy, -dx) - 0.8, Math.atan2(-dy, -dx) + 0.8);
      ctx.stroke();
    }
  },
  blush(ctx, a, u) {
    ctx.strokeStyle = "rgba(232,80,106,.55)"; ctx.lineWidth = u * 0.16; ctx.lineCap = "round";
    for (const c of [a.cheek_l, a.cheek_r]) for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(c[0] + i * u * 0.7 - u * 0.3, c[1] + u * 0.35); ctx.lineTo(c[0] + i * u * 0.7 + u * 0.3, c[1] - u * 0.35); ctx.stroke();
    }
  },
};

export class AmpDriver {
  constructor(puppet) { this.p = puppet; }
  ensure() {
    if (this.ac) return;
    this.ac = new (window.AudioContext || window.webkitAudioContext)();
    this.an = this.ac.createAnalyser(); this.an.fftSize = 1024; this.an.smoothingTimeConstant = 0.3;
    this.td = new Float32Array(this.an.fftSize); this.fd = new Uint8Array(this.an.frequencyBinCount);
  }
  attachElement(el) {
    this.ensure();
    if (!el._mooSrc) { el._mooSrc = this.ac.createMediaElementSource(el); el._mooSrc.connect(this.an); this.an.connect(this.ac.destination); }
    el.addEventListener("play", () => { this.ac.resume(); this.run(true); });
    for (const ev of ["pause", "ended"]) el.addEventListener(ev, () => this.run(false));
  }
  async attachMic() {
    this.ensure(); await this.ac.resume();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mic = this.ac.createMediaStreamSource(this.stream); this.mic.connect(this.an);
    this.run(true);
  }
  detachMic() { this.mic?.disconnect(); this.stream?.getTracks().forEach((t) => t.stop()); this.mic = null; this.run(false); }
  run(on) {
    cancelAnimationFrame(this.raf); this.p.talk(on);
    if (!on) return;
    const hz = this.ac.sampleRate / this.an.fftSize;
    const loop = () => {
      this.an.getFloatTimeDomainData(this.td); this.an.getByteFrequencyData(this.fd);
      let s = 0; for (const x of this.td) s += x * x;
      let num = 0, den = 0;
      for (let i = Math.floor(250 / hz); i < Math.min(this.fd.length, 4500 / hz); i++) { num += i * hz * this.fd[i]; den += this.fd[i]; }
      this.p.mouth(Math.sqrt(s / this.td.length), den ? num / den : 1500);
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }
}

export class SimDriver {
  constructor(puppet) { this.p = puppet; }
  start(seconds = 6) {
    this.stop(); this.p.talk(true);
    const t0 = performance.now(); let syl = null;
    const loop = (now) => {
      if (now - t0 > seconds * 1000) return this.stop();
      if (!syl || now > syl.end) {
        const pause = Math.random() < 0.12;
        syl = { t: now, end: now + (pause ? rand(160, 380) : rand(110, 260)), amp: pause ? 0 : rand(0.25, 1), c: rand(800, 2800) };
      }
      const k = (now - syl.t) / (syl.end - syl.t);
      this.p.mouth(0.2 * syl.amp * Math.sin(Math.PI * clamp(k)), syl.c);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() { cancelAnimationFrame(this.raf); this.p.talk(false); }
}
