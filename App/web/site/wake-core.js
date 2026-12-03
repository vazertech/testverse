(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.MooWakeCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const RATE = 16000, WINDOW = 400, HOP = 160, FFT = 512, BANDS = 26, DIM = 12;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const median = xs => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
  const mel = hz => 2595 * Math.log10(1 + hz / 700);
  const hz = m => 700 * (10 ** (m / 2595) - 1);
  const edges = Array.from({ length: BANDS + 2 }, (_, i) => Math.floor((FFT + 1) * hz(mel(100) + i * (mel(7600) - mel(100)) / (BANDS + 1)) / RATE));
  const hamming = Float32Array.from({ length: WINDOW }, (_, i) => .54 - .46 * Math.cos(2 * Math.PI * i / (WINDOW - 1)));
  const dct = Array.from({ length: DIM }, (_, k) => Float32Array.from({ length: BANDS }, (_, j) => Math.cos(Math.PI * (k + 1) * (j + .5) / BANDS)));

  function spectrum(samples) {
    const re = new Float32Array(FFT), im = new Float32Array(FFT);
    for (let i = 0; i < WINDOW; i++) re[i] = (samples[i] - .97 * (samples[i - 1] || 0)) * hamming[i];
    for (let i = 1, j = 0; i < FFT; i++) {
      let bit = FFT >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { const v = re[i]; re[i] = re[j]; re[j] = v; }
    }
    for (let len = 2; len <= FFT; len <<= 1) {
      const angle = -2 * Math.PI / len, wr = Math.cos(angle), wi = Math.sin(angle);
      for (let i = 0; i < FFT; i += len) {
        let ur = 1, ui = 0;
        for (let j = 0; j < len / 2; j++) {
          const a = i + j, b = a + len / 2;
          const vr = re[b] * ur - im[b] * ui, vi = re[b] * ui + im[b] * ur;
          re[b] = re[a] - vr; im[b] = im[a] - vi; re[a] += vr; im[a] += vi;
          const nr = ur * wr - ui * wi; ui = ur * wi + ui * wr; ur = nr;
        }
      }
    }
    return Float32Array.from({ length: FFT / 2 + 1 }, (_, i) => re[i] * re[i] + im[i] * im[i]);
  }

  function mfcc(samples) {
    const power = spectrum(samples), logs = new Float32Array(BANDS);
    for (let b = 0; b < BANDS; b++) {
      const lo = edges[b], mid = edges[b + 1], hi = edges[b + 2]; let sum = 0;
      for (let k = lo; k < mid; k++) sum += power[k] * (k - lo) / Math.max(1, mid - lo);
      for (let k = mid; k < hi; k++) sum += power[k] * (hi - k) / Math.max(1, hi - mid);
      logs[b] = Math.log(Math.max(sum, 1e-10));
    }
    return Array.from({ length: DIM }, (_, k) => {
      let v = 0; for (let j = 0; j < BANDS; j++) v += logs[j] * dct[k][j]; return v / BANDS;
    });
  }

  class Extractor {
    constructor() { this.pending = []; }
    push(pcm) {
      for (const v of pcm) this.pending.push(v);
      const frames = []; let offset = 0;
      while (this.pending.length - offset >= WINDOW) {
        const window = this.pending.slice(offset, offset + WINDOW);
        const energy = Math.sqrt(window.reduce((a, x) => a + x * x, 0) / WINDOW);
        frames.push({ values: mfcc(window), energy }); offset += HOP;
      }
      this.pending = this.pending.slice(offset); return frames;
    }
  }

  class Resampler {
    constructor(from, to = RATE) { this.ratio = from / to; this.pos = 0; this.sum = 0; this.weight = 0; }
    push(pcm) {
      if (this.ratio === 1) return pcm.slice();
      const out = [];
      for (const v of pcm) {
        let left = 1;
        while (left > 1e-8) {
          const take = Math.min(left, this.ratio - this.weight);
          this.sum += v * take; this.weight += take; left -= take;
          if (this.weight >= this.ratio - 1e-8) { out.push(this.sum / this.ratio); this.sum = 0; this.weight = 0; }
        }
      }
      return Float32Array.from(out);
    }
  }

  class Segmenter {
    constructor(minFrames=24) { this.reset(); this.noise = .0025; this.minFrames=minFrames; }
    reset() { this.pre = []; this.active = []; this.voiced = 0; this.silence = 0; this.tooLong = false; }
    push(frame) {
      const threshold = Math.max(.007, this.noise * 3.2), voice = frame.energy > threshold;
      if (!voice && !this.active.length) this.noise = .98 * this.noise + .02 * Math.min(frame.energy, .015);
      if (this.tooLong) { this.silence = voice ? 0 : this.silence + 1; if (this.silence > 25) this.reset(); return null; }
      if (!this.active.length) {
        this.pre.push(frame); if (this.pre.length > 6) this.pre.shift();
        this.voiced = voice ? this.voiced + 1 : 0;
        if (this.voiced >= 3) { this.active = this.pre.slice(); this.pre = []; }
        return null;
      }
      this.active.push(frame); this.silence = voice ? 0 : this.silence + 1;
      if (this.active.length > 185) { this.reset(); this.tooLong = true; return null; }
      if (this.silence < 22) return null;
      const used = this.active.slice(0, Math.max(0, this.active.length - this.silence + 3));
      this.reset();
      if (used.length < this.minFrames) return null;
      return used.map(f => f.values);
    }
  }

  function normalize(sequence) {
    const mean = Array(DIM).fill(0);
    for (const f of sequence) for (let k = 0; k < DIM; k++) mean[k] += f[k] / sequence.length;
    return sequence.map(f => {
      const v = f.map((n, k) => (n - mean[k] * .65) / (1 + k * .10));
      const norm = Math.sqrt(v.reduce((s, n) => s + n * n, 0)); return v.map(n => n / Math.max(norm, 1e-6));
    });
  }
  function distance(a, b) { let dot = 0; for (let i = 0; i < DIM; i++) dot += a[i] * b[i]; return clamp(1 - dot, 0, 2); }
  function dtw(a, b) {
    if (!a.length || !b.length) return Infinity;
    const n = a.length, m = b.length, band = Math.max(12, Math.ceil(Math.max(n, m) * .28));
    let prev = new Float64Array(m + 1).fill(Infinity); prev[0] = 0;
    for (let i = 1; i <= n; i++) {
      const row = new Float64Array(m + 1).fill(Infinity), center = Math.round(i * m / n);
      for (let j = Math.max(1, center - band); j <= Math.min(m, center + band); j++) {
        const d = distance(a[i - 1], b[j - 1]);
        row[j] = Math.min(prev[j - 1] + 2 * d, prev[j] + d + .015, row[j - 1] + d + .015);
      }
      prev = row;
    }
    return prev[m] / (n + m);
  }
  function validateSequence(seq) { return Array.isArray(seq) && seq.length >= 24 && seq.length <= 185 && seq.every(f => Array.isArray(f) && f.length === DIM && f.every(Number.isFinite)); }
  function validateModel(model) {
    return !!model && model.version === 1 && model.keyword === "momo" && Array.isArray(model.samples) && model.samples.length === 3 && model.samples.every(validateSequence) && Number.isFinite(model.threshold) && model.threshold >= .08 && model.threshold <= .28;
  }
  function train(samples) {
    if (samples.length !== 3 || !samples.every(validateSequence)) throw new Error("Say just Momo, with a small pause before and after.");
    const normalized = samples.map(normalize), scores = [];
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) scores.push(dtw(normalized[i], normalized[j]));
    if (Math.max(...scores) > .38) throw new Error("Those takes sounded different. Try three similar, clear Momos.");
    const lengths = samples.map(s => s.length);
    if (Math.max(...lengths) / Math.min(...lengths) > 1.8) throw new Error("Keep Momo about the same length each time.");
    return { version: 1, keyword: "momo", samples, threshold: clamp(median(scores) * 1.45 + .035, .10, .24) };
  }
  function match(model, sequence, sensitivity = 1) {
    if (!validateModel(model) || !validateSequence(sequence)) return { matched: false, score: Infinity };
    const duration = median(model.samples.map(s => s.length));
    if (sequence.length < duration * .55 || sequence.length > duration * 1.70) return { matched: false, score: Infinity };
    const candidate = normalize(sequence), scores = model.samples.map(s => dtw(normalize(s), candidate)).sort((a, b) => a - b);
    const score = (scores[0] + scores[1]) / 2;
    return { matched: score < model.threshold * clamp(sensitivity, .8, 1.1) && scores[1] < model.threshold * 1.2, score };
  }
  class Keyword {
    constructor(model){this.model=model;this.segments=new Segmenter(12);this.previous=null;this.frames=0;}
    push(frame){
      this.frames++;
      const sequence=this.segments.push(frame);
      if(!sequence)return false;
      let hit=match(this.model,sequence).matched;
      if(!hit&&this.previous&&this.frames-sequence.length<65){
        hit=match(this.model,this.previous.concat(sequence)).matched;
      }
      this.previous=hit?null:sequence;this.frames=0;
      return hit;
    }
  }
  return { RATE, DIM, Extractor, Resampler, Segmenter, Keyword, mfcc, normalize, dtw, train, match, validateModel };
});
