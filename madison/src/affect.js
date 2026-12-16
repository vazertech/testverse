
export const EMOTIONS = {
  soft: [0.35, 0.2, "warm"], happy: [0.7, 0.5, "warm"], love: [0.8, 0.35, "warm"],
  shy: [0.45, 0.45, "warm"], playful: [0.6, 0.6, "warm"], excited: [0.8, 0.85, "warm"],
  surprised: [0.2, 0.8, "open"], tired: [0.0, 0.1, "low"], worried: [-0.4, 0.5, "low"],
  sad: [-0.6, 0.25, "sad"], hurt: [-0.6, 0.5, "sad"], crying: [-0.85, 0.6, "sad"],
  pouty: [-0.2, 0.4, "cross"], annoyed: [-0.45, 0.6, "cross"], angry: [-0.75, 0.85, "cross"],
};
const EDGES = [
  ["soft", "happy"], ["soft", "love"], ["soft", "shy"], ["soft", "playful"], ["soft", "worried"], ["soft", "sad"],
  ["soft", "tired"], ["soft", "surprised"], ["soft", "pouty"],
  ["happy", "love"], ["happy", "playful"], ["happy", "excited"], ["happy", "shy"], ["happy", "surprised"],
  ["love", "shy"], ["playful", "shy"], ["playful", "excited"], ["playful", "pouty"], ["excited", "surprised"],
  ["surprised", "worried"], ["worried", "sad"], ["worried", "hurt"], ["worried", "annoyed"], ["worried", "tired"],
  ["tired", "sad"], ["sad", "hurt"], ["sad", "crying"], ["sad", "pouty"],
  ["hurt", "crying"], ["hurt", "annoyed"], ["hurt", "angry"], ["hurt", "pouty"],
  ["pouty", "annoyed"], ["annoyed", "angry"],
];
const NEXT = {};
for (const e of Object.keys(EMOTIONS)) NEXT[e] = new Set();
for (const [a, b] of EDGES) { NEXT[a].add(b); NEXT[b].add(a); }

export const ACCENTS = { grin: 2.5, smile: 3.0, giggle: 1.2, laugh: 1.8, smirk: 1.5, wink: 0.5, sigh: 3.5,
  gasp: 0.8, eyeroll: 1.0, sniffle: 0.6 };
export const FIT = {
  grin: { cross: "smirk", sad: "smile", low: "smile" },
  giggle: { cross: "smirk", sad: "smile", low: "smile" },
  laugh: { cross: "smirk" },
  wink: { cross: null, sad: null, low: null, open: null },
  smirk: { sad: null },
  eyeroll: { sad: null, low: null },
};
const PULL = { grin: "happy", smile: "soft", giggle: "playful", laugh: "happy", smirk: "playful",
  wink: "playful", gasp: "surprised", sniffle: "sad", blush: "shy" };
const ALIAS = {
  smiling: "smile", smiles: "smile", grins: "grin", grinning: "grin", giggles: "giggle",
  giggling: "giggle", laughs: "laugh", laughing: "laugh", smirks: "smirk", smirking: "smirk",
  winks: "wink", winking: "wink", sighs: "sigh", sighing: "sigh", gasps: "gasp", "eye roll": "eyeroll",
  "eye-roll": "eyeroll", "rolls eyes": "eyeroll", sniff: "sniffle", sniffles: "sniffle", blushes: "blush",
  blushing: "blush", teary: "crying", tearful: "crying", tears: "crying", cry: "crying", cries: "crying",
  sobbing: "crying", weeping: "crying", warm: "soft", calm: "soft", gentle: "soft", neutral: "soft",
  serious: "soft", tender: "love", loving: "love", cheeky: "playful", teasing: "playful",
  naughty: "playful", pout: "pouty", pouting: "pouty", sulky: "pouty", naraz: "pouty",
  irritated: "annoyed", cross: "annoyed", mad: "angry", furious: "angry", upset: "hurt", low: "sad",
  concerned: "worried", sleepy: "tired", shocked: "surprised",
};
const CUES = new Set([...Object.keys(EMOTIONS), ...Object.keys(ACCENTS), "blush"]);

export function cueOf(word) {
  let w = String(word || "").toLowerCase().split(/\s+/).filter(Boolean).join(" ");
  w = ALIAS[w] || w;
  return CUES.has(w) ? w : null;
}

export const STEP_S = 1.5, CROSS_S = 0.6, AWAY_STEP_S = 20.0, AWAY_HALF_S = 90.0, RATE = 0.6, SETTLE_AT = 0.3;
const AWAY_STEP_BY = { sad: 45.0, cross: 30.0 };
export const BODY = { tears: { attack: 4.0, half: 90.0 }, redness: { attack: 12.0, half: 360.0 },
  blush: { attack: 8.0, half: 60.0 }, flush: { attack: 5.0, half: 60.0 } };
const BODY_KEYS = Object.keys(BODY);
const EASE = { surprised: 0.55, annoyed: 0.75, angry: 0.8, excited: 0.8, sad: 0.93, hurt: 0.92, crying: 0.88 };
const BODY_FROM = { crying: { tears: 1.0, redness: 0.8 }, hurt: { tears: 0.35, redness: 0.25 },
  sad: { tears: 0.2 }, shy: { blush: 0.6 }, love: { blush: 0.25 }, angry: { flush: 0.7 }, annoyed: { flush: 0.3 } };
export const REST = { loving: "love", playful: "playful", caring: "soft", excited: "excited", pouty: "pouty",
  tired: "tired", thoughtful: "soft", low: "sad" };
const FROM_MOOD = { playful: "playful", pouty: "pouty", low: "sad", excited: "excited", caring: "soft",
  loving: "love", thoughtful: "soft" };

const SPLIT = /(?<=[.!?।…])\s+|\n+/u;
const TEXT_CUE = [
  ["laugh", /\b(?:haha+\w*|lol|lmao)\b|हाहा|😂|🤣/iu],
  ["giggle", /\b(?:hehe+|hihi+)\b|हेहे|🤭/iu],
  ["sigh", /^\W*(?:uff+|haye|hmm+)\b|^\W*(?:उफ़्फ़|उफ़|हाय|हम्म)/iu],
  ["wink", /😉|😜/u],
  ["blush", /\bsharma\w*|शर्मा|😳|☺|🙈/iu],
  ["gasp", /^\W*(?:omg|oh my god)\b|हे भगवान|😱/iu],
  ["crying", /😭|\bro (?:rahi|padi|di)\b|रो (?:रही|पड़ी|दी)/iu],
  ["pouty", /\bhmph\b|😤|😒|\bkutti\b/iu],
  ["sad", /😢|😔|🥺/u],
];

export function sentences(text) {
  return String(text || "").split(SPLIT).map(s => (s || "").trim()).filter(Boolean);
}

export function textCues(s) {
  return TEXT_CUE.filter(([, re]) => re.test(s || "")).map(([c]) => c);
}

export const key = s => String(s).toLowerCase().replace(/[^\p{L}\p{N}\p{M}_]/gu, "");

export function ratio(a, b) {
  const match = (a0, a1, b0, b1) => {
    let best = 0, bi = 0, bj = 0;
    const len = {};
    for (let i = a0; i < a1; i++) {
      const next = {};
      for (let j = b0; j < b1; j++) {
        if (a[i] === b[j]) {
          const k = (len[j - 1] || 0) + 1;
          next[j] = k;
          if (k > best) { best = k; bi = i - k + 1; bj = j - k + 1; }
        }
      }
      Object.assign(len, {}); for (const k in len) delete len[k]; Object.assign(len, next);
    }
    if (!best) return 0;
    return best + match(a0, bi, b0, bj) + match(bi + best, a1, bj + best, b1);
  };
  const t = a.length + b.length;
  return t ? 2 * match(0, a.length, 0, b.length) / t : 0;
}

export function align(finalText, parsed) {
  const keys = parsed.map(p => key(p.text));
  const out = [];
  let j = 0;
  for (const s of sentences(finalText)) {
    const k = key(s);
    let best = 0, at = null;
    for (let i = j; i < parsed.length; i++) {
      const r = k && keys[i] ? ratio(k, keys[i]) : 0;
      if (r > best) { best = r; at = i; }
    }
    if (at !== null && best >= 0.5) { out.push({ text: s, cues: [...parsed[at].cues] }); j = at + 1; }
    else out.push({ text: s, cues: [] });
  }
  return out;
}

const gap = (a, b) => Math.hypot(EMOTIONS[a][0] - EMOTIONS[b][0], EMOTIONS[a][1] - EMOTIONS[b][1]);

export function route(a, b) {
  if (a === b) return [a];
  const best = { [a]: [0, [a]] };
  let heap = [[0, [a]]];
  while (heap.length) {
    heap.sort((p, q) => p[0] - q[0]);
    const [cost, path] = heap.shift();
    const x = path[path.length - 1];
    if (x === b) return path;
    if (cost > best[x][0]) continue;
    for (const y of [...NEXT[x]].sort()) {
      const c = cost + 1000 + gap(x, y) + (![EMOTIONS[a][2], EMOTIONS[b][2]].includes(EMOTIONS[y][2]) ? 0.5 : 0);
      if (!(y in best) || c < best[y][0]) { best[y] = [c, [...path, y]]; heap.push([c, [...path, y]]); }
    }
  }
  return [a, b];
}

export function rest(moodNow) {
  const m = moodNow || {};
  const lv = parseInt(m.level || 1, 10) || 1;
  return [REST[m.mood] || "soft", Math.round((0.25 + 0.1 * Math.min(3, Math.max(1, lv))) * 100) / 100, !!m.residue];
}

export function fresh(base = ["soft", 0.35]) {
  return { t: 0, emotion: base[0], intensity: base[1], body: Object.fromEntries(BODY_KEYS.map(k => [k, 0])) };
}

const r3 = v => Math.round(v * 1000) / 1000;

export function decay(state, now, base = ["soft", 0.35]) {
  if (!state) return fresh(base);
  const away = Math.max(0, Number(now) - Number(state.t || 0));
  const body = {};
  for (const k of BODY_KEYS) body[k] = r3(Number((state.body || {})[k] || 0) * Math.pow(0.5, away / BODY[k].half));
  let emo = state.emotion in EMOTIONS ? state.emotion : base[0];
  const path = route(emo, base[0]);
  const step = AWAY_STEP_BY[EMOTIONS[emo][2]] || AWAY_STEP_S;
  emo = path[Math.min(path.length - 1, Math.floor(away / step))];
  let x = Number(state.intensity || base[1]);
  x = base[1] + (x - base[1]) * Math.pow(0.5, away / AWAY_HALF_S);
  return { t: Number(now), emotion: emo, intensity: r3(x), body };
}

function syllables(s) {
  const lat = (s.toLowerCase().match(/[aeiouy]+/g) || []).length;
  const dev = (s.match(/[अ-औा-ौ]/g) || []).length
    + (s.match(/[क-ह](?![ा-्])/g) || []).length;
  return lat + dev;
}

export function estimate(text) {
  return Math.round((Math.max(0.8, syllables(text) / 3.95) + 0.45) * 100) / 100;
}

export function targets(emotion, intensity, blush = false) {
  const t = Object.fromEntries(BODY_KEYS.map(k => [k, 0]));
  for (const [k, v] of Object.entries(BODY_FROM[emotion] || {})) t[k] = v * intensity;
  if (blush) t.blush = Math.max(t.blush, 0.8);
  return t;
}

export function stepBody(body, target, dt) {
  const out = {};
  for (const k of BODY_KEYS) {
    let v = body[k] || 0, g = target[k] || 0;
    if (k === "redness") g = Math.max(g, 0.7 * (body.tears || 0));
    if (g > v) v = g + (v - g) * Math.exp(-dt / BODY[k].attack);
    else v = g + (v - g) * Math.pow(0.5, dt / BODY[k].half);
    out[k] = v;
  }
  return out;
}

function runBody(body, sent, dur, dt = 0.1) {
  let b = { ...body };
  const n = Math.max(1, Math.round(dur / dt));
  for (let i = 0; i < n; i++) {
    const f = i / n;
    const beat = sent.beats.filter(x => x.at <= f).pop();
    b = stepBody(b, targets(beat.emotion, beat.intensity, sent.blush), dt);
  }
  return b;
}

export function plan(parsed, { prev = null, now = null, base = ["soft", 0.35], residue = false, fallbackMood = null,
  durs = null, step = STEP_S } = {}) {
  now = now === null ? Date.now() / 1000 : Number(now);
  const st = prev ? decay(prev, now, base) : fresh(base);
  const start = JSON.parse(JSON.stringify(st));
  let cur = st.emotion, x = Number(st.intensity);
  const out = [];
  parsed.forEach((s, i) => {
    let cues = (s.cues || []).filter(c => CUES.has(c));
    let how = "tag";
    if (!cues.length) {
      cues = textCues(s.text); how = "text";
      if (fallbackMood && !cues.some(c => c in EMOTIONS)) {
        const f = FROM_MOOD[fallbackMood(s.text) || ""];
        if (f && f !== base[0]) cues.push(f);
      }
    }
    const emo = cues.find(c => c in EMOTIONS) || null;
    const gestures = cues.filter(c => c in ACCENTS);
    let target, want;
    if (emo) {
      target = emo;
      want = { crying: 0.8, angry: 0.75 }[emo] ?? (how === "tag" ? 0.65 : 0.45);
      if (s.want) want = s.want;
      if (emo === cur) want = Math.min(1, Math.max(want, x + 0.1));
    } else if ((gestures.length && PULL[gestures[0]]) || cues.includes("blush")) {
      target = gestures.length ? PULL[gestures[0]] : "shy";
      want = 0.5;
    } else {
      want = Math.max(Math.min(base[1], x), x * (EASE[cur] ?? 0.85));
      target = want < SETTLE_AT && cur !== base[0] ? route(cur, base[0])[1] : cur;
    }
    if (residue && EMOTIONS[target][0] > 0.3) want = Math.min(want, 0.5);
    const dur = Number(durs && i < durs.length ? durs[i] : estimate(s.text));
    const path = route(cur, target).slice(1);
    const steps = (path.length ? path : [cur]).slice(0, Math.max(1, Math.floor(dur / step)));
    const beats = steps.map((e, k) => ({ at: r3(step < STEP_S ? Math.min(k / steps.length, k * .85 / dur) : k / steps.length), emotion: e,
      intensity: r3(e === target ? want : Math.max(0.45, Math.min(want, x))) }));
    cur = beats[beats.length - 1].emotion; x = beats[beats.length - 1].intensity;
    const fam = EMOTIONS[beats[0].emotion][2];
    const acc = [];
    for (const g of gestures) {
      const fit = FIT[g] || {};
      const g2 = fam in fit ? fit[fam] : g;
      if (g2 === null || (g2 === "sniffle" && fam !== "sad" && (st.body.tears || 0) < 0.15)) continue;
      acc.push({ name: g2, peak: g2 === "laugh" && fam === "sad" ? 0.6 : 1.0, was: g2 !== g ? g : null });
    }
    out.push({ text: s.text, cues, how, dur, beats, accents: acc, blush: cues.includes("blush") && fam !== "cross" });
    st.body = runBody(st.body, out[out.length - 1], dur);
  });
  const total = out.reduce((a, s) => a + s.dur, 0);
  const end = { t: r3(now + total), emotion: cur, intensity: r3(x),
    body: Object.fromEntries(BODY_KEYS.map(k => [k, r3(st.body[k])])) };
  return { v: 1, t: r3(now), rest: [...base], residue: !!residue, start, sentences: out, end };
}

const smooth = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };

export function frames(track, times = null, fps = 30) {
  const sents = track.sentences || [];
  if (!times) { times = []; let t = 0; for (const s of sents) { times.push([t, t + s.dur]); t += s.dur; } }
  const beats = [], acc = [];
  sents.forEach((s, i) => {
    const [a, b] = times[i] || times[times.length - 1];
    const span = Math.max(0.2, b - a);
    for (const bt of s.beats) beats.push([a + bt.at * span, bt.emotion, bt.intensity, s.blush]);
    for (const g of s.accents) acc.push({ name: g.name, t: r3(a + 0.05), dur: ACCENTS[g.name] || 1.0, peak: g.peak });
  });
  const start = track.start || fresh();
  const endT = (times.length ? times[times.length - 1][1] : 0) + 0.5;
  const n = Math.max(1, Math.ceil(endT * fps));
  const dt = 1 / fps;
  const names = [...new Set([start.emotion, ...beats.map(b => b[1])])].sort();
  const em = Object.fromEntries(names.map(k => [k, []]));
  const inten = [], val = [], aro = [];
  let body = Object.fromEntries(BODY_KEYS.map(k => [k, Number(start.body[k] || 0)]));
  const bodies = Object.fromEntries(BODY_KEYS.map(k => [k, []]));
  let prevE = start.emotion, x = Number(start.intensity), kBeat = -1, fromE = prevE, tChange = -1e9;
  for (let f = 0; f < n; f++) {
    const t = f * dt;
    while (kBeat + 1 < beats.length && beats[kBeat + 1][0] <= t) {
      kBeat++;
      if (beats[kBeat][1] !== prevE) { fromE = prevE; tChange = beats[kBeat][0]; prevE = beats[kBeat][1]; }
    }
    const goal = kBeat >= 0 ? beats[kBeat][2] : x;
    x += Math.max(-RATE * dt, Math.min(RATE * dt, goal - x));
    const w = smooth((t - tChange) / CROSS_S);
    for (const k of names) em[k].push(r3((k === prevE ? w : 0) + (k === fromE && fromE !== prevE ? 1 - w : 0)));
    val.push(r3(w * EMOTIONS[prevE][0] + (1 - w) * EMOTIONS[fromE][0]));
    aro.push(r3(w * EMOTIONS[prevE][1] + (1 - w) * EMOTIONS[fromE][1]));
    inten.push(r3(x));
    const blush = kBeat >= 0 ? beats[kBeat][3] : false;
    let tg = targets(prevE, x, blush);
    if (fromE !== prevE && w < 1) {
      const tf = targets(fromE, x);
      tg = Object.fromEntries(BODY_KEYS.map(k => [k, w * tg[k] + (1 - w) * tf[k]]));
    }
    body = stepBody(body, tg, dt);
    for (const k of BODY_KEYS) bodies[k].push(r3(body[k]));
  }
  return { fps, n, emotion: em, intensity: inten, valence: val, arousal: aro, body: bodies, accents: acc };
}

export function match(text, list, from = 0) {
  const keys = list.map(key), out = [];
  let j = from;
  for (const s of sentences(text)) {
    const k = key(s);
    let best = 0, at = -1;
    for (let i = j; i < list.length; i++) {
      const r = k && keys[i] ? ratio(k, keys[i]) : 0;
      if (r > best) { best = r; at = i; }
    }
    if (at >= 0 && best >= 0.5) { out.push(at); j = at + 1; }
  }
  return out;
}
