export function lipCore() {
  const PH = "_aAxeEiIoOuURpbmfvwTDtdnlrszSJckgNhy", N = PH.length, ID = Object.fromEntries([...PH].map((c, i) => [c, i]));
  const ARPA = { AA: "a", AE: "A", AH: "x", AO: "O", AW: "aU", AY: "aI", B: "b", CH: "c", D: "d", DH: "D", EH: "E", ER: "R", EY: "e", F: "f", G: "g", HH: "h", IH: "I", IY: "i", JH: "J", K: "k", L: "l", M: "m", N: "n", NG: "N", OW: "o", OY: "OI", P: "p", R: "r", S: "s", SH: "S", T: "t", TH: "T", UH: "U", UW: "u", V: "v", W: "w", Y: "y", Z: "z", ZH: "J" };
  const VOW = new Set("aAxeEiIoOuUR");

  let dict = "";
  const known = w => { const i = dict.indexOf("\n" + w + " "); return i < 0 ? null : dict.slice(i + w.length + 2, dict.indexOf("\n", i + 1)); };
  const HI = { "क": "k", "ख": "k", "ग": "g", "घ": "g", "ङ": "N", "च": "c", "छ": "c", "ज": "J", "झ": "J", "ञ": "n", "ट": "t", "ठ": "t", "ड": "d", "ढ": "d", "ण": "n", "त": "T", "थ": "T", "द": "D", "ध": "D", "न": "n", "प": "p", "फ": "f", "ब": "b", "भ": "b", "म": "m", "य": "y", "र": "r", "ल": "l", "ळ": "l", "व": "v", "श": "S", "ष": "S", "स": "s", "ह": "h",
    "क़": "k", "ख़": "k", "ग़": "g", "ज़": "z", "ड़": "r", "ढ़": "r", "फ़": "f", "ऩ": "n", "ऱ": "r" };
  const SIGN = { "ा": "a", "ि": "I", "ी": "i", "ु": "U", "ू": "u", "ृ": "rI", "े": "e", "ै": "E", "ो": "o", "ौ": "O", "ॉ": "O", "ॅ": "A", "ॆ": "e", "ॊ": "o" };
  const OWN = { "अ": "x", "आ": "a", "इ": "I", "ई": "i", "उ": "U", "ऊ": "u", "ऋ": "rI", "ए": "e", "ऐ": "E", "ओ": "o", "औ": "O", "ऑ": "O", "ऍ": "A", "ऒ": "o", "ऎ": "e" };
  function hindi(word) {
    const w = word.normalize("NFC").replace(/([कखगजडढफनर])़/g, (m, c) => ({ "ड": "ड़", "ढ": "ढ़", "ज": "ज़", "फ": "फ़", "क": "क़", "ख": "ख़", "ग": "ग़", "न": "ऩ", "र": "ऱ" })[c]).replace(/[‌‍]/g, "");
    const s = [];
    for (let i = 0; i < w.length; i++) {
      let c = w[i]; if (w[i + 1] === "़") { c = { "ड": "ड़", "ढ": "ढ़", "ज": "ज़", "फ": "फ़", "क": "क़", "ख": "ख़", "ग": "ग़" }[c] ? c + "़" : c; i++; }
      const k = c.length > 1 ? { "ड": "r", "ढ": "r", "ज": "z", "फ": "f", "क": "k", "ख": "k", "ग": "g" }[c[0]] : HI[c];
      if (k) {
        s.push([k, 0]); const n = w[i + 1];
        if (n === "्") i++; else if (n in SIGN) { s.push([SIGN[n], 0]); i++; } else s.push(["x", 1]);
      } else if (c in OWN) s.push([OWN[c], 0]);
      else if (c === "ं") { const n = HI[w[i + 1]]; if (!n) continue; s.push([/[pbmf]/.test(n) ? "m" : /[kg]/.test(n) ? "N" : "n", 0]); }
      else if (c === "ः") s.push(["h", 0]);
    }
    const V = x => VOW.has(x[0][x[0].length - 1]), out = v => v.map(x => x[0]).join("");
    const full = s.slice(); if (full.length > 2 && full.at(-1)[1]) full.pop();
    const cut = full.slice();
    for (let i = cut.length - 2; i > 1; i--) if (cut[i][1] && i + 2 < cut.length && !V(cut[i - 1]) && V(cut[i - 2]) && !V(cut[i + 1]) && V(cut[i + 2])) cut.splice(i, 1);
    return [...new Set([out(cut), out(full)])];
  }
  const ROMAN = [["chh", "c"], ["tion", "Sxn"], ["sion", "Jxn"], ["igh", "aI"], ["aa", "a"], ["ai", "E"], ["au", "O"], ["aw", "O"], ["ay", "e"], ["ee", "i"], ["ea", "i"], ["ei", "e"], ["ey", "e"], ["ii", "i"], ["oo", "u"], ["uu", "u"], ["ou", "aU"], ["ow", "aU"], ["oy", "OI"], ["oi", "OI"], ["ch", "c"], ["ck", "k"], ["kh", "k"], ["gh", "g"], ["jh", "J"], ["th", "T"], ["dh", "D"], ["ph", "f"], ["bh", "b"], ["sh", "S"], ["zh", "J"], ["ng", "Ng"], ["qu", "kv"], ["wh", "v"]];
  function roman(w, en) {
    let o = "", i = 0; if (en) w = w.replace(/([^aeiou])e$/, "$1").replace(/([^aeiou])\1/g, "$1");
    while (i < w.length) {
      const p = ROMAN.find(([k]) => w.startsWith(k, i)); if (p) { o += p[1]; i += p[0].length; continue; }
      const c = w[i], last = i === w.length - 1, n = w[i + 1];
      o += c === "a" ? (last || w.length < 3 ? "a" : en ? "A" : "x") : c === "e" ? (en ? "E" : "e") : c === "i" ? (last ? "i" : "I") : c === "o" ? (en ? "O" : "o") : c === "u" ? (last ? "u" : en ? "x" : "U") : c === "y" ? (last ? "i" : "y") : c === "t" ? (en ? "t" : "T") : c === "d" ? (en ? "d" : "D") : c === "c" ? (/[eiy]/.test(n || "") ? "s" : "k") : c === "w" ? (en ? "w" : "v") : c === "q" ? "k" : c === "x" ? "ks" : c === "j" ? "J" : /[bfghklmnprsvz]/.test(c) ? c : "";
      i++;
    }
    return o.replace(/(.)\1+/g, "$1");
  }
  const NAME = { a: "e", b: "bi", c: "si", d: "di", e: "i", f: "Ef", g: "Ji", h: "ec", i: "aI", j: "Je", k: "ke", l: "El", m: "Em", n: "En", o: "o", p: "pi", q: "kyu", r: "ar", s: "Es", t: "ti", u: "yu", v: "vi", w: "dxblyu", x: "Eks", y: "vaI", z: "zEd" };
  const HUM = { hmm: "hm", hm: "hm", hmmm: "hm", mm: "m", mmm: "m", mhm: "mhm", umm: "xm", um: "xm", uh: "x", uhh: "x", ugh: "xg", aww: "O", aw: "O", awww: "O", ooh: "u", oh: "o", ohh: "o", ohhh: "o", ah: "a", ahh: "a", haha: "haha", hahaha: "hahaha", hehe: "hehe", hehehe: "hehehe", hihi: "hihi", shh: "S", shhh: "S", psst: "pst", boo: "bu", moo: "mu", na: "na", naa: "na", yaar: "yar", uff: "xf", arre: "are", arrey: "are", haan: "ha", han: "ha", nahi: "nxhi", nahin: "nxhi", hai: "hE", main: "mE", mein: "me", kya: "kya", kyun: "kyu", kyu: "kyu", toh: "To", woh: "vo", yeh: "ye", hoon: "hu", hun: "hu", hu: "hu", aur: "Or", bhi: "bi", hi: "hi", ho: "ho", ka: "ka", ki: "ki", ke: "ke", ko: "ko", se: "se", me: "me", mai: "mE" };
  const LATER = new Set(["hi", "me", "ho", "hu", "ki", "oh", "ah", "mm", "um", "na", "main", "han", "hun", "boo", "moo"]);
  function word(raw) {
    if (/[ऀ-ॿ]/.test(raw)) return hindi(raw);
    const w = raw.toLowerCase().replace(/[’`]/g, "'").replace(/^'+|'+$/g, ""); if (!w) return []; const out = [];
    let d = known(w); if (!d && /'s$|s'$/.test(w)) { const b = known(w.replace(/'s$|'$/, "")); if (b) d = b + (/[ptkfT]$/.test(b) ? "s" : "z"); }
    if (!d) for (const [re, add] of [[/s$/, "z"], [/ed$/, "d"], [/d$/, "d"], [/ing$/, "IN"], [/in'?$/, "In"], [/er$/, "R"], [/ly$/, "li"]]) if (re.test(w) && w.length > 4) { const b = known(w.replace(re, "")) || (re.source !== "s$" && known(w.replace(re, "e"))); if (b) { d = b + add; break; } }
    const q = w.replace(/'/g, ""), long = q.replace(/(.)\1{2,}/g, "$1$1");
    if (d) out.push(d);
    if (q in HUM) LATER.has(q) ? out.push(HUM[q]) : out.unshift(HUM[q]);
    if (/^[A-Z]{2,4}$/.test(raw)) out.push([...w].map(c => NAME[c] || "").join(""));
    if (!d && long !== q && known(long.replace(/(.)\1/g, "$1"))) out.push(known(long.replace(/(.)\1/g, "$1")));
    if (!(q in HUM && !LATER.has(q))) { out.push(roman(long, false)); if (!d) out.push(roman(long, true)); }
    return [...new Set(out)].filter(Boolean);
  }
  const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "), TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  const say = n => n < 20 ? ONES[n] : n < 100 ? TENS[n / 10 | 0] + (n % 10 ? " " + ONES[n % 10] : "") : n < 1000 ? ONES[n / 100 | 0] + " hundred" + (n % 100 ? " " + say(n % 100) : "") : n < 1e5 ? say(n / 1000 | 0) + " thousand" + (n % 1000 ? " " + say(n % 1000) : "") : "";
  function words(text) {
    const t = String(text || "").normalize("NFC").replace(/(\d),(?=\d)/g, "$1").replace(/\[[^\]]*\]|\([^)]*\)|\*[^*]*\*|https?:\S+/g, " ");
    const out = []; for (const m of t.matchAll(/[ऀ-ॣ॰-ॿ‌‍]+|[A-Za-z][A-Za-z'’]*|\d+|[%&+]/g)) {
      const s = m[0]; if (/^\d+$/.test(s)) { const n = +s; const g = n < 1e5 ? say(n).split(" ").map(w => word(w)[0] || "").join("") : ""; out.push(g ? [g, "*"] : ["*"]); continue; }
      if (/^[%&+]$/.test(s)) { out.push([s === "&" ? "And" : s === "%" ? "pRsEnt" : "plxs", "*"]); continue; }
      const v = word(s); if (v.length) out.push(v);
    }
    return out;
  }

  const SR = 16000, HOP = 160, WIN = 400, FFT = 512, MEL = 40; let tab = null;
  function tables() {
    if (tab) return tab; const win = new Float32Array(WIN), cs = new Float32Array(FFT / 2), sn = new Float32Array(FFT / 2), rev = new Uint16Array(FFT), bank = [];
    for (let i = 0; i < WIN; i++) win[i] = .5 - .5 * Math.cos(2 * Math.PI * i / (WIN - 1));
    for (let i = 0; i < FFT / 2; i++) { cs[i] = Math.cos(2 * Math.PI * i / FFT); sn[i] = Math.sin(2 * Math.PI * i / FFT); }
    for (let i = 0, b = 9; i < FFT; i++) { let r = 0; for (let k = 0; k < b; k++) if (i >> k & 1) r |= 1 << (b - 1 - k); rev[i] = r; }
    const m = f => 1127 * Math.log(1 + f / 700), lo = m(60), hi = m(7600), at = []; for (let i = 0; i < MEL + 2; i++) at.push(700 * (Math.exp((lo + (hi - lo) * i / (MEL + 1)) / 1127) - 1) * FFT / SR);
    for (let b = 0; b < MEL; b++) { const [a, c, e] = at.slice(b, b + 3), f = []; for (let k = Math.ceil(a); k <= e; k++) { const v = k <= c ? (k - a) / (c - a) : (e - k) / (e - c); if (v > 0) f.push(k, v); } if (!f.length) f.push(Math.round(c), 1); bank.push(f); }
    return tab = { win, cs, sn, rev, bank };
  }
  function bands(x) {
    const { win, cs, sn, rev, bank } = tables(), T = Math.max(1, Math.ceil(x.length / HOP)), F = new Float32Array(T * MEL), L = new Float32Array(T), re = new Float32Array(FFT), im = new Float32Array(FFT), pw = new Float32Array(FFT / 2 + 1);
    for (let t = 0; t < T; t++) {
      const o = t * HOP - WIN / 2; let e = 0; re.fill(0); im.fill(0);
      for (let i = 0; i < WIN; i++) { const j = o + i, v = j > 0 && j < x.length ? x[j] - .97 * x[j - 1] : 0, r = j >= 0 && j < x.length ? x[j] : 0; e += r * r; re[rev[i]] = v * win[i]; }
      for (let n = 2; n <= FFT; n <<= 1) { const h = n >> 1, st = FFT / n; for (let i = 0; i < FFT; i += n) for (let k = 0; k < h; k++) { const a = i + k, b = a + h, c = cs[k * st], s = sn[k * st], xr = re[b] * c + im[b] * s, xi = im[b] * c - re[b] * s; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; } }
      for (let k = 0; k <= FFT / 2; k++) pw[k] = re[k] * re[k] + im[k] * im[k];
      for (let b = 0; b < MEL; b++) { const f = bank[b]; let s = 0; for (let i = 0; i < f.length; i += 2) s += pw[f[i]] * f[i + 1]; F[t * MEL + b] = Math.log(s + 1e-7); }
      L[t] = Math.sqrt(e / WIN);
    }
    const mean = new Float32Array(T); for (let t = 0; t < T; t++) { let s = 0; for (let b = 0; b < MEL; b++) s += F[t * MEL + b]; mean[t] = s / MEL; }
    const top = [...mean].sort((a, b) => b - a), ref = top[Math.min(T - 1, T * .15 | 0)]; for (let i = 0; i < F.length; i++) F[i] = Math.max(-3, (F[i] - ref) / 4 + .5);
    return { F, L, T };
  }

  let net = null;
  function floats(b64) { const s = atob(b64), n = s.length >> 1, o = new Float32Array(n); for (let i = 0; i < n; i++) { let v = s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8; if (v > 32767) v -= 65536; o[i] = v; } return o; }
  function load(J) {
    if (J.her) her = J.her;
    if (J.dict) dict = "\n" + J.dict + "\n";
    if (J.net) net = { layers: J.net.layers.map(l => { const w = floats(l.w), b = floats(l.b); for (let i = 0; i < w.length; i++) w[i] *= l.ws; for (let i = 0; i < b.length; i++) b[i] *= l.bs; return { ...l, w, b }; }), prior: J.net.prior };
  }
  function hear({ F, T }) {
    let x = F, c = MEL;
    net.layers.forEach((l, li) => {
      const { out, k, d, w, b } = l, y = new Float32Array(T * out), h = k >> 1;
      for (let t = 0; t < T; t++) for (let q = 0; q < k; q++) {
        const s = Math.min(T - 1, Math.max(0, t + (q - h) * d)) * c, wo = q * out * c;
        for (let o = 0; o < out; o++) { let a = 0; const p = wo + o * c; for (let i = 0; i < c; i++) a += w[p + i] * x[s + i]; y[t * out + o] += a; }
      }
      const last = li === net.layers.length - 1;
      for (let t = 0; t < T; t++) for (let o = 0; o < out; o++) { const v = y[t * out + o] + b[o]; y[t * out + o] = last ? v : v > 0 ? v : .05 * v; }
      if (l.skip) for (let i = 0; i < y.length; i++) y[i] += x[i];
      x = y; c = out;
    });
    for (let t = 0; t < T; t++) { let m = -1e9, s = 0; for (let i = 0; i < N; i++) m = Math.max(m, x[t * N + i]); for (let i = 0; i < N; i++) s += Math.exp(x[t * N + i] - m); s = m + Math.log(s); for (let i = 0; i < N; i++) x[t * N + i] -= s; }
    return x;
  }

  function lay(P, T, W, { prior = net?.prior, scale = .7 } = {}) {
    const E = new Float32Array(T * (N + 1)); for (let t = 0; t < T; t++) { let m = -1e9; for (let i = 0; i < N; i++) { const v = Math.max(-9, P[t * N + i] - scale * (prior ? prior[i] : 0)); E[t * (N + 1) + i] = v; if (i) m = Math.max(m, v); } E[t * (N + 1) + N] = m - .9; }
    const S = [], add = (p, from, w, cost = 0) => { S.push({ p, from, w, cost }); return S.length - 1; };
    let ends = [], rest = add(0, [[-1, 0]], -1);
    const start = [-1, 0]; let open = [[rest, 0], start];
    W.forEach((ways, w) => {
      ends = [];
      ways.forEach((s, alt) => {
        const any = s === "*"; let from = open.map(([a, c]) => [a, c + (any ? 6 : alt ? 1.2 : 0)]);
        for (const c of any ? "*" : s) { const p = any ? N : ID[c], a = add(p, from, w), b = add(p, [[a, 0]], w); S[b].stay = true; if (any) S[b].stay = true; from = [[b, 0]]; }
        ends.push(...from);
      });
      rest = add(0, ends.map(([a]) => [a, 1]), -1); S[rest].stay = true;
      const other = add(N, [...ends.map(([a]) => [a, 14]), [rest, 14]], -2), o2 = add(N, [[other, 0]], -2); S[o2].stay = true;
      open = [...ends, [rest, 0], [o2, 1]];
    });
    S[0].stay = true; const n = S.length, finish = new Set(open.map(([a]) => a)); if (T < W.length) return null;
    let cur = new Float32Array(n).fill(-1e9), nxt = new Float32Array(n); const back = new Int32Array(T * n);
    const run = t => (s, v) => v + E[t * (N + 1) + S[s].p];
    for (let s = 0; s < n; s++) for (const [a, c] of S[s].from) if (a === -1) { cur[s] = run(0)(s, -c); back[s] = -1; }
    for (let t = 1; t < T; t++) {
      const put = run(t), row = t * n;
      for (let s = 0; s < n; s++) {
        let v = -1e9, b = s; const q = S[s]; if (q.stay) v = cur[s];
        for (const [a, c] of q.from) if (a >= 0 && cur[a] - c > v) { v = cur[a] - c; b = a; }
        nxt[s] = v <= -1e8 ? -1e9 : put(s, v); back[row + s] = b;
      }
      [cur, nxt] = [nxt, cur];
    }
    let s = -1, v = -1e9; for (const f of finish) if (f >= 0 && cur[f] > v) { v = cur[f]; s = f; } if (s < 0 || v <= -1e8) return null;
    const path = new Int32Array(T); for (let t = T - 1; t >= 0; t--) { path[t] = s; s = back[t * n + s]; }
    const seg = []; let fit = 0, said = 0;
    for (let t = 0; t < T; t++) {
      const q = S[path[t]], o = seg.at(-1), same = o && (path[t] === path[t - 1] || (S[path[t]].from.some(([a]) => a === path[t - 1]) && q.p === o.p && q.w === o.w && q.stay));
      if (same) o.e = t + 1; else seg.push({ p: q.p, s: t, e: t + 1, w: q.w });
      if (q.p && q.p < N) { let m = -1e9; for (let i = 0; i < N; i++) m = Math.max(m, E[t * (N + 1) + i]); fit += E[t * (N + 1) + q.p] - m; said++; } else if (q.p === N) { fit -= 1.5; said++; }
    }
    return { seg, fit: said ? fit / said : 0 };
  }
  function free(P, T, { prior = net?.prior, scale = .5, sw = 3.2 } = {}) {
    let cur = new Float32Array(N), nxt = new Float32Array(N); const back = new Int8Array(T * N), val = (t, i) => Math.max(-9, P[t * N + i] - scale * (prior ? prior[i] : 0));
    for (let i = 0; i < N; i++) cur[i] = val(0, i);
    for (let t = 1; t < T; t++) { let b = 0; for (let i = 1; i < N; i++) if (cur[i] > cur[b]) b = i; for (let i = 0; i < N; i++) { const go = cur[b] - sw > cur[i]; nxt[i] = (go ? cur[b] - sw : cur[i]) + val(t, i); back[t * N + i] = go ? b : i; } [cur, nxt] = [nxt, cur]; }
    let s = 0; for (let i = 1; i < N; i++) if (cur[i] > cur[s]) s = i; const path = new Int8Array(T); for (let t = T - 1; t >= 0; t--) { path[t] = s; s = back[t * N + s]; }
    const seg = []; for (let t = 0; t < T; t++) { const o = seg.at(-1); if (o && o.p === path[t]) o.e = t + 1; else seg.push({ p: path[t], s: t, e: t + 1, w: -1 }); } return { seg, fit: 0 };
  }
  function fill(r, P, T) {
    if (!r.seg.some(q => q.p === N)) return r; const out = [];
    for (const q of r.seg) if (q.p !== N) out.push(q); else { const n = q.e - q.s, f = free(P.subarray(q.s * N, q.e * N), n); for (const z of f.seg) out.push({ p: z.p, s: z.s + q.s, e: z.e + q.s, w: q.w }); }
    return { ...r, seg: out };
  }

  const CH = ["jaw", "low", "up", "wide", "fun", "puc", "tip", "out", "shut", "tuck"], NC = CH.length;
  const M = {
    _: [0, 0, 0, 0, 0, 0, 0, 0, .55, .30],
    a: [.31, .06, .13, .02, 0, 0, 0, 0, 1, .75], A: [.26, .07, .16, .14, 0, 0, 0, 0, 1, .8], x: [.15, .05, .10, .04, 0, 0, 0, 0, .62, .35], e: [.16, .08, .15, .24, 0, 0, 0, 0, .9, .8], E: [.20, .07, .14, .15, 0, 0, 0, 0, .95, .75],
    i: [.07, .10, .15, .32, 0, 0, 0, 0, .9, .9], I: [.11, .08, .13, .18, 0, 0, 0, 0, .75, .6], o: [.15, .03, .03, 0, .20, .46, 0, 0, .95, 1], O: [.23, .04, .05, 0, .18, .30, 0, 0, 1, .9], u: [.05, .02, 0, 0, .12, .74, 0, 0, .95, 1.15], U: [.09, .04, .02, 0, .14, .48, 0, 0, .8, .9], R: [.11, .04, .06, 0, .13, .26, .3, 0, .8, .6],
    p: [.05, 0, 0, 0, 0, 0, 0, 0, .45, .10], b: [.05, 0, 0, 0, 0, 0, 0, 0, .45, .10], m: [.04, 0, 0, 0, 0, 0, 0, 0, .5, .10],
    f: [.04, 0, 0, .04, 0, 0, 0, 0, .75, .35], v: [.05, 0, 0, .03, 0, 0, 0, 0, .65, .25], w: [.05, .01, 0, 0, .06, .78, 0, 0, .8, 1.2],
    T: [.085, .08, .10, .05, 0, 0, 0, .9, .75, .15], D: [.08, .08, .10, .05, 0, 0, 0, .8, .65, .12], t: [.045, .13, .07, .09, 0, 0, 1, 0, .8, .14], d: [.05, .13, .07, .08, 0, 0, 1, 0, .75, .14], n: [.055, .11, .06, .07, 0, 0, 1, 0, .7, .12], l: [.10, .11, .06, .05, 0, 0, 1, 0, .6, .14],
    r: [.085, .06, .04, 0, .10, .16, .5, 0, .6, .28], s: [.025, .17, .11, .17, 0, 0, .3, 0, 1, .40], z: [.03, .16, .10, .15, 0, 0, .3, 0, .95, .35], S: [.04, .05, .05, 0, .30, .24, 0, 0, 1, .7], c: [.04, .06, .05, 0, .26, .20, .5, 0, .95, .6], J: [.045, .06, .05, 0, .24, .18, .5, 0, .9, .55],
    k: [.09, .07, .05, .03, 0, 0, 0, 0, .35, .08], g: [.09, .07, .05, .03, 0, 0, 0, 0, .35, .08], N: [.08, .06, .04, .03, 0, 0, 0, 0, .35, .08], h: [.10, .05, .03, 0, 0, 0, 0, 0, .12, .04], y: [.07, .12, .08, .24, 0, 0, 0, 0, .6, .5],
  };
  const ROUND = [0, 0, 0, 1, 1, 1, 0, 0];
  function mouth(seg, T, loud) {
    const X = new Float32Array(T * NC), S = seg.map(([c, s, e]) => ({ c, s, e, m: M[c], v: VOW.has(c) })), db = new Float32Array(T), say = [];
    for (let t = 0; t < T; t++) db[t] = 20 * Math.log10((loud[t] || 0) + 1e-5);
    for (const q of S) { q.p = -100; for (let t = q.s; t < q.e; t++) q.p = Math.max(q.p, db[t]); if (q.v) say.push(q.p); }
    say.sort((a, b) => a - b); const mid = say.length ? say[say.length >> 1] : -20;
    for (const q of S) q.g = q.v ? Math.min(1.38, Math.max(.66, 1.1 + (q.p - mid) * .045 + Math.min(.12, (q.e - q.s - 9) * .012))) : 1;
    for (let t = 0, a = 0; t < T; t++) {
      while (a < S.length - 1 && S[a].e < t - 34) a++;
      const sum = new Float32Array(8), w = new Float32Array(8);
      for (let i = a; i < S.length && S[i].s <= t + 34; i++) {
        const q = S[i], L = q.e - q.s, in_ = Math.min(3, L * .22), lo = q.s + in_, hi = q.e - 1 - in_, d = t < lo ? lo - t : t > hi ? t - hi : 0, before = t < lo;
        for (let k = 0; k < 8; k++) {
          const r = ROUND[k], tau = r ? (before ? 6.5 : 5) : before ? 3.9 : 3.5, D = q.m[r ? 9 : 8] * Math.exp(-Math.pow(d / tau, 1.35)); if (D < 1e-4) continue;
          let z = q.m[k]; if (q.c === "_" && k === 0 && L < 22) z = .035; sum[k] += D * z * (k < 4 || k === 4 ? q.g : 1); w[k] += D;
        }
      }
      for (let k = 0; k < 8; k++) X[t * NC + k] = w[k] ? sum[k] / Math.max(w[k], .18) : 0;
    }
    S.forEach((q, i) => {
      const lip = "pbm".includes(q.c), tooth = "fv".includes(q.c); if (!lip && !tooth) return; const k = lip ? 8 : 9; let s = q.s - .8, e = q.e - (lip && q.c !== "m" ? 1.2 : .6); const least = lip ? 4.6 : 4.2; if (e - s < least) { const c = (s + e) / 2; s = c - least / 2; e = c + least / 2; }
      const on = lip ? 4.6 : 5, off = lip ? 4.2 : 4.6; const top = lip ? 1 : q.c === "v" ? .8 : 1;
      for (let t = Math.max(0, Math.floor(s - on)); t < Math.min(T, e + off + 1); t++) { const u = t < s ? 1 - (s - t) / on : t > e ? 1 - (t - e) / off : 1; if (u > 0) X[t * NC + k] = Math.max(X[t * NC + k], top * u * u * (3 - 2 * u)); }
    });
    const Y = new Float32Array(T * NC), G = [.06, .24, .4, .24, .06]; for (let t = 0; t < T; t++) for (let k = 0; k < NC; k++) { if (k > 7) { Y[t * NC + k] = X[t * NC + k]; continue; } let v = 0; for (let i = -2; i <= 2; i++) v += G[i + 2] * X[Math.min(T - 1, Math.max(0, t + i)) * NC + k]; Y[t * NC + k] = v; }
    return Y;
  }

  function tune(x, loud) {
    const n = x.length >> 1, y = new Float32Array(n); for (let i = 0; i < n; i++) y[i] = (x[2 * i] + x[2 * i + 1]) / 2;
    const T = loud.length, f = new Float32Array(T), top = [...loud].sort((a, b) => b - a)[T * .1 | 0] || 0, W = 280, A = 16, B = 62, r = new Float32Array(B + 2);
    for (let t = 0; t < T; t++) {
      if (loud[t] < top * .12) continue; const o = t * 80 - W / 2; if (o < 0 || o + W + B + 2 > n) continue; let e0 = 1e-9; for (let i = 0; i < W; i++) e0 += y[o + i] * y[o + i];
      let best = 0, at = 0, e = e0; for (let k = 1; k < B + 2; k++) { e += y[o + W + k - 1] ** 2 - y[o + k - 1] ** 2; if (k < A - 1) continue; let s = 0; for (let i = 0; i < W; i++) s += y[o + i] * y[o + i + k]; r[k] = s / Math.sqrt(e0 * Math.max(e, 1e-9)); }
      for (let k = A; k <= B; k++) if (r[k] > r[k - 1] && r[k] >= r[k + 1] && r[k] > best + .04) { best = r[k]; at = k; }
      if (best < .55) continue; const a = r[at - 1], b = r[at], c = r[at + 1], d = a - 2 * b + c, lag = at + (d ? .5 * (a - c) / d : 0); f[t] = 12 * Math.log2(8000 / lag / 100);
    }
    const g = f.slice(); for (let t = 2; t < T - 2; t++) if (f[t]) { const v = [f[t - 2], f[t - 1], f[t], f[t + 1], f[t + 2]].filter(Boolean).sort((a, b) => a - b); g[t] = v.length > 2 ? v[v.length >> 1] : 0; } return g;
  }
  let her = { st: 14, sd: 2.5, range: 6, rsd: 2.5 };
  const mid = a => { const b = a.filter(v => v).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; }, part = (a, p) => { const b = a.filter(v => v).sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, b.length * p | 0)] : 0; };
  function how(seg, T, loud, f) {
    const db = t => 20 * Math.log10((loud[t] || 0) + 1e-5), U = []; let o = null, nw = 0;
    seg.forEach(([c, s, e, w]) => { if (c === "_") { o = null; return; } if (w >= 0) nw = Math.max(nw, w + 1); if (!o || w !== o.w || w < 0 && VOW.has(c)) U.push(o = { w, s, e, v: [], n: 0 }); o.e = e; o.n++; if (VOW.has(c)) o.v.push([s, e]); });
    const ph = []; seg.forEach(([c, s, e]) => { const l = ph.at(-1); if (c === "_") { if (e - s >= 14) ph.push(null); return; } if (!l) { if (ph.length) ph.pop(); ph.push({ s, e }); } else l.e = e; });
    const P = ph.filter(Boolean), all = mid([...f]);
    for (const q of P) { const a = [...f.slice(q.s, q.e)], m = mid(a), tail = [...f.slice(Math.max(q.s, q.e - 22), q.e)]; q.rise = mid(tail) && m ? mid(tail) - m : 0; q.st = m; q.range = part(a, .92) - part(a, .08); q.act = m ? Math.max(-2.5, Math.min(2.5, (m - her.st) / her.sd * .6 + (q.range - her.range) / her.rsd * .5)) : 0; }
    for (const u of U) { let b = null; for (const [s, e] of u.v) { let L = -99, p = 0, at = s; for (let t = s; t < e; t++) { const d = db(t); if (d > L) { L = d; at = t; } if (f[t] > p) p = f[t]; } const z = L + (e - s) * .5; if (!b || z > b.z) b = { z, L, p, at, n: e - s }; } u.b = b; }
    const Z = U.filter(u => u.b), st = k => { const a = Z.map(k), m = a.reduce((x, y) => x + y, 0) / (a.length || 1), s = Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length || 1)) || 1; return v => (v - m) / Math.max(s, 1e-3); };
    const zp = st(u => u.b.p || all), zl = st(u => u.b.L), zn = st(u => u.b.n); for (const u of Z) u.k = .6 * zp(u.b.p || all) + .45 * zl(u.b.L) + .2 * zn(u.b.n) - (u.e - u.s < 16 || u.n < 3 ? .35 : 0);
    const lean = []; for (const u of Z) { if (u.k < .15 && Z.length > 2 || Z.some(q => q !== u && Math.abs(q.b.at - u.b.at) < 38 && q.k > u.k)) continue; lean.push([u.b.at, Math.min(1, Math.max(.25, .35 + u.k * .4)), u.w]); }
    const W = Array.from({ length: nw }, () => null); for (const u of U) if (u.w >= 0) W[u.w] = W[u.w] ? [W[u.w][0], u.e] : [u.s, u.e];
    return { words: W, lean, ph: P.map(q => [q.s, q.e, +q.rise.toFixed(1), +q.act.toFixed(2), +q.st.toFixed(1), +q.range.toFixed(1)]) };
  }
  function busy(seg, T) {
    const y = new Float32Array(T); for (const [c, s, e] of seg) if (c !== "_" || e - s < 14) for (let t = s; t < e; t++) y[t] = 1;
    const z = new Float32Array(T); let v = 0; for (let t = 0; t < T; t++) { const to = y[Math.min(T - 1, t + 7)]; v += (to - v) * (to > v ? .22 : .09); z[t] = v; } return z;
  }

  function read(x, text) {
    const B = bands(x), P = hear(B), W = words(text); let r = W.length ? lay(P, B.T, W) : null; const way = r ? r.fit < -1.1 ? "heard" : "words" : "heard", fit = r ? r.fit : null;
    if (way === "heard") r = free(P, B.T); else r = fill(r, P, B.T);
    return { way, fit, T: B.T, loud: B.L, seg: r.seg.map(q => [PH[q.p], q.s, q.e, q.w]), tune: tune(x, B.L) };
  }
  return { PH, N, MEL, CH, NC, SHAPES: M, mouth, tune, how, busy, ID, ARPA, load, words, word, hindi, roman, bands, hear, lay, free, fill, read, setDict: d => { dict = "\n" + d + "\n"; } };
}
