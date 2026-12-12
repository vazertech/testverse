import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, HemisphereLight, DirectionalLight, PMREMGenerator, SRGBColorSpace,
  ACESFilmicToneMapping, CanvasTexture, Sprite, SpriteMaterial, Mesh, PlaneGeometry, MeshBasicMaterial, Vector3,
  Quaternion, Euler, Box3, AdditiveBlending, Raycaster,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import * as A from "./affect.js";

const BASE = "/api/avatar/";
const K = window.KosmosFace || (window.KosmosFace = { on() {}, get() { return null; }, set() {} });
const D2R = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const bell = (u, a, r) => (u < a ? smooth(u / a) : u > 1 - r ? smooth((1 - u) / r) : 1);
const LR = (k, v) => ({ [k + "Left"]: v, [k + "Right"]: v });

const FACE = {
  soft: { smile: .14, eyeCheekRaise: .03, lid: .06 },
  happy: { smile: .38, eyeCheekRaise: .12, eyeSquintInner: .12, browRaiseOuter: .06 },
  love: { smile: .26, eyeCheekRaise: .06, lid: .14, browRaiseIn: .08 },
  shy: { smile: .18, lid: .16, look_down: .10, jawChinRaiseD: .08, mouthPress: .10, mouthCornerNarrow: .06, pitch: 1.2 },
  playful: { smile: .28, mouthCornerPullL: .08, eyeCheekRaise: .08, browRaiseOuterL: .18 },
  excited: { smile: .40, eyeCheekRaise: .10, eyeWiden: .25, browRaiseIn: .20, browRaiseOuter: .25 },
  surprised: { eyeWiden: .55, browRaiseIn: .50, browRaiseOuter: .55, jaw: .06, pitch: -1.2 },
  tired: { lid: .32, browRaiseIn: .10, look_down: .06, pitch: 1.0 },
  worried: { browRaiseIn: .55, eyeWiden: .12, mouthStretch: .08, mouthPress: .10 },
  sad: { browRaiseIn: .70, browDown: .05, lid: .22, look_down: .11, jawChinRaiseD: .22, mouthPress: .08, pitch: 1.6 },
  hurt: { browRaiseIn: .90, browDown: .10, lid: .20, eyeSquintInner: .14, look_down: .09, jawChinRaiseD: .34,
    mouthStretch: .10, mouthPress: .10, pitch: 1.8 },
  crying: { browRaiseIn: 1.05, browDown: .18, eyeSquintInner: .42, eyeCheekRaise: .15, lid: .22, look_down: .11,
    jawChinRaiseD: .50, mouthStretch: .26, mouthLowerLipDepress: .10, noseWrinkle: .20, noseNasolabialDeepen: .30, pitch: 2.4 },
  pouty: { jawChinRaiseD: .35, mouthCornerNarrow: .25, mouthLipsPurse: .12, browRaiseIn: .25, look_down: .06 },
  annoyed: { browDown: .40, eyeSquintInner: .22, mouthPress: .18, noseWrinkle: .10, lid: .08 },
  angry: { browDown: .70, eyeSquintInner: .38, noseWrinkle: .30, mouthUpperLipRaise: .08, mouthPress: .25, pitch: .8 },
};
const NOD = { sad: .6, hurt: .55, crying: .45, tired: .6, worried: .8, shy: .8 };
const MOUTH = /^(jawchinraised|mouthstretch|mouthpress|mouthlipspurse|mouthcornernarrow|mouthlowerlipdepress|mouthupperlipraise|mouthcornerwide)/;
const ACCENT = {
  grin: [{ smile: .25, eyeCheekRaise: .10, mouthUpperLipRaise: .05, mouthCornerWide: .08 }, .25, .8],
  smile: [{ smile: .16, eyeCheekRaise: .05 }, .5, .8],
  giggle: [{ smile: .20, eyeCheekRaise: .10, eyeSquintInner: .10 }, .12, .5],
  laugh: [{ eyeSquintInner: .15, eyeCheekRaise: .08, smile: .2 }, .10, .6],
  smirk: [{ mouthCornerPullL: .28, eyeCheekRaiseL: .08, mouthCornerPullR: .03 }, .2, .5],
  wink: [{ eyeBlinkL: 1.0, eyeCheekRaiseL: .20, mouthCornerPullL: .10 }, .08, .15],
  sigh: [{ lid: .25, browRaiseIn: .12 }, .3, .6],
  gasp: [{ eyeWiden: .45, browRaiseIn: .30, browRaiseOuter: .35, jaw: .12 }, .12, .6],
  eyeroll: [{ look_up: .12, lid: .08, browRaiseOuter: .12 }, .2, .3],
  sniffle: [{ noseWrinkle: .30, noseNasolabialDeepen: .25, mouthUpperLipRaise: .04 }, .08, .25],
};
const MOVE = {
  giggle: (u, p) => ({ h: [-1.2 * Math.sin(u * Math.PI * 6) * p, 0, 1.5 * p], c: .6 * p * Math.abs(Math.sin(u * Math.PI * 6)) }),
  laugh: (u, p) => { const b = Math.abs(Math.sin(u * Math.PI * 7)); return { h: [(-3 - 1.2 * b) * p, 0, 2 * p], c: 1.2 * p * b }; },
  smirk: (u, p) => ({ h: [0, 1.5 * p, 2 * p] }),
  wink: (u, p) => ({ h: [0, 0, 3 * p] }),
  sigh: (u, p) => ({ h: [(u < .4 ? -1.5 * u / .4 : -1.5 + 5 * (u - .4) / .6) * p, 0, 0], c: (u < .4 ? 1.6 * u / .4 : 1.6 * (1 - (u - .4) / .6)) * p }),
  gasp: (u, p) => ({ h: [-2.5 * p, 0, 0], c: .9 * p }),
  eyeroll: (u, p) => ({ h: [0, -2.5 * p, -2.5 * p] }),
  sniffle: (u, p) => ({ h: [-1.5 * p, 0, 0], c: .35 * p }),
};
const POSE = { happy: [0, 1], love: [0, -2], shy: [2.5, -3], playful: [0, 2.5], tired: [0, 1.5], sad: [0, 1], hurt: [0, -1],
  crying: [0, 1.5], pouty: [-3, -1.5], annoyed: [-1.5, 0] };
const SUBST = { mouthFrownLeft: [["mouthStretchL", .5], ["jawChinRaiseDL", .4]], mouthFrownRight: [["mouthStretchR", .5], ["jawChinRaiseDR", .4]],
  mouthDimpleLeft: [["mouthCornerWideL", .5]], mouthDimpleRight: [["mouthCornerWideR", .5]],
  mouthClose: [["mouthPressUL", .35], ["mouthPressUR", .35], ["mouthPressDL", .35], ["mouthPressDR", .35]] };
const FROM_PAGE = { relieved: "soft", thinking: "soft", celebrate: "excited", sleepy: "tired", confused: "worried",
  dizzy: "surprised", listening: "soft", idle: "soft", serious: "soft" };
const LOOKS = {
  studio: { name: "Soft studio", bg: ["#f3eee8", "#ded3c7"], exp: 1.0, env: .35, hemi: ["#fff7ef", "#8a7d72", .55],
    key: ["#fff1e2", 2.2, [-1.2, 1.6, 2.0]], fill: ["#e8f0ff", .6, [1.6, .6, 1.5]], rim: ["#ffffff", 1.4, [1.0, 1.8, -1.8]] },
  warm: { name: "Warm lamp", bg: ["#3b2d24", "#1c1613"], exp: .95, env: .2, hemi: ["#ffd9b0", "#2a1d16", .35],
    key: ["#ffc98a", 2.4, [1.4, 1.2, 1.6]], fill: ["#7d8fb0", .25, [-1.5, .4, 1.2]], rim: ["#ffb070", 1.2, [-1, 1.6, -1.6]] },
  daylight: { name: "Daylight", bg: ["#eef3f7", "#d3dce4"], exp: 1.05, env: .45, hemi: ["#f4f8ff", "#9aa39c", .7],
    key: ["#ffffff", 2.0, [-1.8, 1.4, 1.6]], fill: ["#fff4e6", .5, [1.5, .3, 1.4]], rim: ["#dfe9ff", 1.0, [.8, 1.8, -1.8]] },
  night: { name: "Evening", bg: ["#1b2233", "#0c1019"], exp: .9, env: .15, hemi: ["#9fb3d9", "#10131c", .3],
    key: ["#ffd7a8", 1.6, [1.2, 1.0, 1.5]], fill: ["#5a76b8", .35, [-1.5, .8, 1.2]], rim: ["#8fb0ff", 1.6, [-1, 1.7, -1.6]] },
};
const CAP = { jawOpen: .55, mouthCornerPull: .55, eyeCheekRaise: .4, browRaiseIn: .9, browRaiseOuter: .6, browDown: .6,
  eyeLookLeft: .15, eyeLookRight: .15, eyeLookUp: .12, eyeLookDown: .2, mouthLipsPurse: .65, mouthFunnel: .3, mouthPress: .7,
  tongueUp: .3, mouthUpperLipRaise: .2, mouthCornerWide: .3, mouthCornerNarrow: .6, mouthStretch: .3, mouthLowerLipTowardsTeeth: .8,
  mouthLowerLipBite: .4, eyeBlink: 1, eyeSquintInner: .45, browLateral: .6, jawChinRaiseD: .4, noseWrinkle: .35,
  noseNasolabialDeepen: .35, mouthLowerLipDepress: .15, eyeWiden: .6 };
const capOf = k => CAP[k] ?? CAP[k.replace(/(UL|UR|DL|DR|L|R)$/, "")] ?? .9;

function gradient(top, bottom) {
  const c = document.createElement("canvas"); c.width = 4; c.height = 512;
  const g = c.getContext("2d"), l = g.createLinearGradient(0, 0, 0, 512);
  l.addColorStop(0, top); l.addColorStop(1, bottom); g.fillStyle = l; g.fillRect(0, 0, 4, 512);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
function blob(r, g, b) {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d"), l = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  l.addColorStop(0, `rgba(${r},${g},${b},1)`); l.addColorStop(.55, `rgba(${r},${g},${b},.45)`); l.addColorStop(1, `rgba(${r},${g},${b},0)`);
  x.fillStyle = l; x.fillRect(0, 0, 64, 64);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
function streak() {
  const c = document.createElement("canvas"); c.width = 16; c.height = 128;
  const x = c.getContext("2d"), l = x.createLinearGradient(0, 0, 0, 128);
  l.addColorStop(0, "rgba(255,255,255,.9)"); l.addColorStop(.7, "rgba(230,240,255,.5)"); l.addColorStop(1, "rgba(230,240,255,0)");
  x.fillStyle = l; x.beginPath(); x.ellipse(8, 64, 3, 64, 0, 0, Math.PI * 2); x.fill();
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}

class Feel {
  constructor() {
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
      try { this.clips.set(new URL(ev.url, location.href).href, { text: ev.text || "", face: ev.face || null }); } catch (_) {}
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
    return A.sentences(text).map(t => ({ text: t, cues: [] }));
  }
  clip(audio, now) {
    const info = this.clips.get(audio.currentSrc || audio.src) || { text: this.final?.text || "", face: this.final?.face };
    const parsed = this.parsed(info.text, info.face);
    if (!parsed.length) { this.seg = { audio, tr: null }; return; }
    const tr = A.plan(parsed, { prev: this.state(now / 1000), now: now / 1000, base: this.base, residue: this.residue });
    const est = tr.sentences.map(s => s.dur);
    this.seg = { audio, tr, est, sum: est.reduce((a, b) => a + b, 0) || 1, i: -1 };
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
  tick(dt, now, audio) {
    if (audio && !audio.paused && !audio.ended && (!this.seg || this.seg.audio !== audio || (audio.currentSrc || audio.src) !== this.seg.src)) {
      this.clip(audio, now); this.seg.src = audio.currentSrc || audio.src;
    }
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

class Madison {
  constructor() {
    this.hidden = true; this.ready = false; this.failed = false; this.framing = "closeup"; this.side = false;
    this.voice = { v: 0, round: 0, hum: false, at: 0 }; this.lip = { j: 0, r: 0, h: 0 }; this.expand = new Map(); this.driven = new Set();
    this.feel = new Feel(); this.look = K.get("kosmos.madison.look") || "studio";
    this.bright = parseFloat(K.get("kosmos.madison.bright") || "1") || 1;
    this.blinkAt = 0; this.nextBlink = performance.now() + 2500; this.gaze = { x: 0, y: 0, tx: 0, ty: 0, next: 0 };
    this.touchKick = null; this.last = 0; this.raf = 0; this.reduced = false;
    this.loop = this.loop.bind(this);
    K.on(ev => this.feel.event(ev));
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !this.hidden) this.start(); });
    this.mood();
    setInterval(() => this.mood(), 60000);
  }
  async mood() {
    try { const r = await fetch("/api/mood", { cache: "no-store" }); if (r.ok) this.feel.setMood(await r.json()); } catch (_) {}
  }

  speak(v, round = 0, hum = false) { this.voice = { v: +v || 0, round: +round || 0, hum: !!hum, at: performance.now() }; }
  set(name) { this.feel.cue(String(name || ""), performance.now()); }
  blink() { this.blinkAt = performance.now(); }
  touch(kind, side = "left") {
    const now = performance.now();
    this.touchKick = { side: side === "right" ? 1 : -1, t0: now };
    this.feel.accent(kind === "poke" || kind === "boop" ? "giggle" : "smile", .8, now);
    if (kind === "praise" || kind === "pat") this.feel.cue("blush", now);
  }
  releaseTouch() {}
  sideView(on) { this.side = !!on; this.frameNow(); }
  frameView(mode) { this.framing = mode === "full" ? "full" : "closeup"; this.frameNow(); }
  gazeTo(x = 0, y = 0) { this.gaze.tx = clamp(+x || 0, -1, 1) * .3; this.gaze.ty = clamp(-(+y || 0), -1, 1) * .2; this.gaze.next = performance.now() + 1500; }

  show(face) {
    if (!this.canvas) this.mount(face);
    if (this.hidden) { this.hidden = false; this.canvas.style.display = "block"; this.start(); }
  }
  hide() { if (this.canvas && !this.hidden) { this.hidden = true; this.canvas.style.display = "none"; cancelAnimationFrame(this.raf); } }
  start() { cancelAnimationFrame(this.raf); this.last = 0; this.raf = requestAnimationFrame(this.loop); }

  mount(face) {
    const c = this.canvas = document.createElement("canvas");
    c.id = "madison"; c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;";
    face.insertBefore(c, face.firstChild);
    const css = document.createElement("style");
    css.textContent = `[data-style="madison"] #art,[data-style="madison"] #photo{visibility:hidden!important}
      html.kosmos-madison #light-block{display:none}`;
    document.head.appendChild(css);
    try {
      this.renderer = new WebGLRenderer({ canvas: c, antialias: true, powerPreference: "high-performance" });
    } catch (e) { this.fail("WebGL is off on this phone"); return; }
    const r = this.renderer;
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.outputColorSpace = SRGBColorSpace; r.toneMapping = ACESFilmicToneMapping;
    this.scene = new Scene();
    this.cam = new PerspectiveCamera(26, 1, .05, 50);
    const pm = new PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
    this.lights = { hemi: new HemisphereLight(), key: new DirectionalLight(), fill: new DirectionalLight(), rim: new DirectionalLight() };
    for (const l of Object.values(this.lights)) this.scene.add(l);
    for (const k of ["key", "fill", "rim"]) this.scene.add(this.lights[k].target);
    this.resize();
    new ResizeObserver(() => this.resize()).observe(c);
    this.prefs();
    this.load();
  }
  fail(why) {
    this.failed = true;
    console.warn("Madison:", why);
    const face = document.getElementById("face"), sel = document.getElementById("style-select");
    if (face?.dataset.style === "madison") { face.dataset.style = "photo"; if (sel) sel.value = "photo"; }
  }
  resize() {
    const c = this.canvas, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight;
    if (!this.renderer || !w || !h) return;
    this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.frameNow(true);
  }

  async load() {
    try {
      this.cfg = await fetch(BASE + "madison.json").then(r => (r.ok ? r.json() : {})).catch(() => ({}));
      const gltf = await new GLTFLoader().loadAsync(BASE + "madison.glb");
      const root = this.root = gltf.scene;
      this.scene.add(root);
      const emo = this.cfg.affect_map?.emotions;
      if (emo) for (const [e, v] of Object.entries(emo)) {
        if (!(e in FACE) || !v || typeof v !== "object") continue;
        const keys = v.native && typeof v.native === "object" ? { ...v.native } : v.native ? null : { ...v };
        if (!keys || !Object.values(keys).every(x => typeof x === "number")) continue;
        if (typeof v.head?.pitch_deg === "number") keys.pitch = v.head.pitch_deg;
        if (typeof v.head?.nod_scale === "number") NOD[e] = v.head.nod_scale;
        if (Object.keys(keys).length) FACE[e] = keys;
      }
      if (this.cfg.camera?.fov) this.cam.fov = clamp(+this.cfg.camera.fov, 15, 45);
      this.morph = new Map();
      const bones = {};
      root.traverse(o => {
        if (o.isSkinnedMesh || o.isMesh) o.frustumCulled = false;
        if (o.morphTargetDictionary && o.morphTargetInfluences) {
          for (const [n, i] of Object.entries(o.morphTargetDictionary)) {
            const k = n.toLowerCase(); if (!this.morph.has(k)) this.morph.set(k, []); this.morph.get(k).push([o, i]);
          }
        }
        if (o.isBone || o.type === "Bone" || o.type === "Object3D") bones[o.name] = o;
      });
      this.bones = bones;
      const named = this.cfg.bones || {};
      const find = (key, re) => bones[named[key]] || Object.values(bones).find(b => re.test(b.name)) || null;
      this.bone = {
        head: find("head", /^(head|Head|DEF-head|mixamorig:Head)$/),
        neck: find("neck", /^(neck_0?2|neck|Neck|neck_0?1|mixamorig:Neck)$/),
        chest: find("chest", /^(spine_0?5|spine_0?4|chest|Chest|spine2|Spine2|mixamorig:Spine2)$/) || find("spine", /^spine/i),
      };
      root.updateMatrixWorld(true);
      const armOut = ["upperarm_l", "upperarm_r"].some(n => {
        const b = bones[n], c = b?.children.find(k => k.isBone || k.type === "Bone");
        if (!c) return false;
        const a = b.getWorldPosition(new Vector3()), d = c.getWorldPosition(new Vector3()).sub(a).normalize();
        return -d.y < Math.sin(55 * D2R);
      });
      if (this.cfg.rest_pose === false || (this.cfg.rest_pose !== true && armOut)) {
        for (const [n, sg] of [["upperarm_l", -1], ["upperarm_r", 1]]) {
          const b = bones[n]; if (!b) continue;
          const pq = new Quaternion(); b.parent?.getWorldQuaternion(pq);
          const d = new Quaternion().setFromEuler(new Euler(-8 * D2R, 0, sg * 40 * D2R, "ZXY"));
          b.quaternion.copy(pq.clone().invert().multiply(d).multiply(pq).multiply(b.quaternion));
        }
        root.updateMatrixWorld(true);
      }
      this.rest = {};
      for (const [k, b] of Object.entries(this.bone)) if (b) this.rest[k] = b.quaternion.clone();
      root.updateMatrixWorld(true);
      this.box = new Box3().setFromObject(root);
      this.headPos = new Vector3();
      if (this.bone.head) this.bone.head.getWorldPosition(this.headPos);
      else this.headPos.set((this.box.min.x + this.box.max.x) / 2, this.box.max.y - .12, (this.box.min.z + this.box.max.z) / 2);
      this.decals();
      this.applyLook();
      this.frameNow(true);
      this.ready = true;
      if (!this.morph.size) console.warn("Madison: no face keys in the model");
    } catch (e) { this.fail("her model didn't load (" + (e && e.message || e) + ")"); }
  }

  decals() {
    const head = this.bone.head, all = this.bones, an = this.cfg.anchors || {};
    this.dec = null;
    if (!head) return;
    head.updateMatrixWorld(true);
    const at = (key, ...names) => {
      if (Array.isArray(an[key])) return head.localToWorld(new Vector3().fromArray(an[key]));
      const ps = names.map(n => all[n]).filter(Boolean).map(b => b.getWorldPosition(new Vector3()));
      return ps.length ? ps.reduce((a, p) => a.add(p), new Vector3()).multiplyScalar(1 / ps.length) : null;
    };
    const sc = 1 / (head.getWorldScale(new Vector3()).x || 1);
    const skin = [];
    this.root.traverse(o => { if (o.isMesh && o.morphTargetDictionary) { skin.push(o); o.skeleton?.update(); } });
    const ray = new Raycaster();
    const onSkin = p => {
      ray.set(new Vector3(p.x, p.y, p.z + .5), new Vector3(0, 0, -1));
      const hit = ray.intersectObjects(skin, false)[0];
      return hit ? hit.point : p.clone().add(new Vector3(0, 0, .02));
    };
    const put = (obj, world, fwd) => { obj.position.copy(head.worldToLocal(onSkin(world).add(new Vector3(0, 0, fwd)))); head.add(obj); return obj; };
    const sprite = (tex, w, h, blend) => {
      const m = new SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, ...(blend ? { blending: blend } : {}) });
      const s = new Sprite(m); s.scale.set(w * sc, h * sc, 1); s.renderOrder = 2; s.visible = false; return s;
    };
    const pink = blob(226, 104, 112), red = blob(205, 70, 78), wet = blob(240, 248, 255), st = streak();
    this.dec = { blush: [], rim: [], nose: [], shine: [], tear: [] };
    for (const [S, side] of [["L", 1], ["R", -1]]) {
      const cheek = at("cheek" + S, `FACIAL_${S}_CheekOuter`, `FACIAL_${S}_CheekInner`, `FACIAL_${S}_CheekLower`);
      const lidAt = Array.isArray(an["eye" + S]) && !Array.isArray(an["sack" + S]) ? at("eye" + S) : null;
      const eye = lidAt ? lidAt.clone().add(new Vector3(0, .0055, 0)) : at("eye" + S, `FACIAL_${S}_Eye`);
      const sack = lidAt ? lidAt.clone().add(new Vector3(0, .002, 0)) : at("sack" + S, `FACIAL_${S}_EyesackLower`, `FACIAL_${S}_EyelidLowerA`);
      if (cheek) this.dec.blush.push(put(sprite(pink, .055, .036), cheek.clone().add(new Vector3(-side * .004, -.004, 0)), .004));
      if (sack) {
        this.dec.rim.push(put(sprite(red, .034, .008), sack.clone().add(new Vector3(0, -.002, 0)), .002));
        const t = new Mesh(new PlaneGeometry(.0035 * sc, .045 * sc), new MeshBasicMaterial({ map: st, transparent: true,
          depthWrite: false, opacity: 0, blending: AdditiveBlending }));
        t.renderOrder = 3; t.visible = false;
        this.dec.tear.push(put(t, sack.clone().add(new Vector3(side * .004, -.022, 0)), .003));
      }
      if (eye) this.dec.shine.push(put(sprite(wet, .012, .006, AdditiveBlending), eye.clone().add(new Vector3(0, -.0045, 0)), .001));
    }
    const nose = at("noseTip", "FACIAL_C_NoseTip");
    if (nose) this.dec.nose.push(put(sprite(red, .028, .02), nose, .003));
  }

  applyLook() {
    const L = LOOKS[this.look] || LOOKS.studio, rig = this.cfg?.lights, l = this.lights;
    const bg = this.look === "studio" && Array.isArray(this.cfg?.background) ? this.cfg.background : L.bg;
    if (this.scene.background?.dispose) this.scene.background.dispose();
    this.scene.background = gradient(bg[0], bg[1]);
    this.renderer.toneMappingExposure = L.exp * this.bright;
    this.scene.environmentIntensity = L.env;
    l.hemi.color.set(L.hemi[0]); l.hemi.groundColor.set(L.hemi[1]); l.hemi.intensity = L.hemi[2];
    const h = this.headPos || new Vector3(0, 1.5, 0);
    const put = (light, [col, power, at], from) => {
      light.color.set(from?.color ? new Color().fromArray(from.color.slice(0, 3)) : col);
      light.intensity = power;
      const p = from?.position ? new Vector3().fromArray(from.position).sub(h).normalize().multiplyScalar(2.4) : new Vector3().fromArray(at);
      light.position.copy(h).add(p); light.target.position.copy(h);
    };
    let from = {};
    if (this.look === "studio" && Array.isArray(rig) && rig.length) {
      const by = [...rig].filter(x => Array.isArray(x.position)).sort((a, b) => (+b.intensity || 0) - (+a.intensity || 0));
      const back = by.find(x => x.position[2] < h.z - .2);
      const front = by.filter(x => x !== back);
      from = { key: front[0], fill: front[1], rim: back };
    }
    put(l.key, L.key, from.key); put(l.fill, L.fill, from.fill); put(l.rim, L.rim, from.rim);
  }

  frameNow(now = false) {
    if (!this.headPos || !this.cam) return;
    const aspect = this.cam.aspect || .46, t = Math.tan(this.cam.fov * D2R / 2), h = this.headPos, b = this.box;
    let V, cy;
    if (this.framing === "full" || this.side) {
      const height = b.max.y - b.min.y;
      V = Math.max(height * 1.08, .8 / aspect); cy = b.min.y + V * .48;
    } else {
      V = Math.max(.62, .3 / aspect); cy = b.max.y + .07 - V / 2;
    }
    const d = V / 2 / t;
    this.camGoal = { pos: new Vector3(h.x, cy + d * .03, h.z + d), at: new Vector3(h.x, cy, h.z) };
    if (now || !this.camAt) { this.camAt = this.camGoal.at.clone(); this.cam.position.copy(this.camGoal.pos); }
  }

  prefs() {
    const dlg = document.getElementById("preferences"), anchor = document.getElementById("light-block");
    if (!dlg || document.getElementById("madison-look")) return;
    const wrap = document.createElement("div");
    wrap.id = "madison-block";
    wrap.innerHTML = `<label class="setting">Light<select id="madison-look">${Object.entries(LOOKS)
      .map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("")}</select></label>
      <label class="setting range">Brightness<input type="range" id="madison-bright" min="0.6" max="1.5" step="0.05"></label>`;
    (anchor ? anchor.parentNode : dlg).insertBefore(wrap, anchor || null);
    const sel = wrap.querySelector("#madison-look"), br = wrap.querySelector("#madison-bright");
    sel.value = LOOKS[this.look] ? this.look : "studio"; br.value = String(this.bright);
    sel.addEventListener("change", () => { this.look = sel.value; K.set("kosmos.madison.look", this.look); if (this.ready) this.applyLook(); });
    br.addEventListener("input", () => { this.bright = +br.value || 1; K.set("kosmos.madison.bright", this.bright); if (this.ready) this.applyLook(); });
    const show = () => { wrap.hidden = document.getElementById("face")?.dataset.style !== "madison"; };
    new MutationObserver(show).observe(document.getElementById("face"), { attributes: true, attributeFilter: ["data-style"] });
    show();
  }

  loop(t) {
    this.raf = requestAnimationFrame(this.loop);
    if (this.hidden || document.hidden || !this.renderer) return;
    if (this.reduced && t - this.last < 32) return;
    const dt = this.last ? Math.min(.1, (t - this.last) / 1000) : 1 / 60; this.last = t;
    const rigReduced = K.rig?.reduced; if (typeof rigReduced === "boolean") this.reduced = rigReduced;
    if (this.ready) this.pose(dt, t);
    if (this.camGoal) {
      const k = 1 - Math.exp(-dt * 4);
      this.cam.position.lerp(this.camGoal.pos, k); this.camAt.lerp(this.camGoal.at, k); this.cam.lookAt(this.camAt);
    }
    this.renderer.render(this.scene, this.cam);
  }

  pose(dt, now) {
    const F = this.feel;
    F.tick(dt, now, K.playing);
    const w = {}, R = { smile: 0, lid: 0, look_down: 0, look_up: 0, jaw: 0, pitch: 0 };
    const add = (keys, k) => {
      if (!k) return;
      for (const n in keys) { if (n in R) R[n] += keys[n] * k; else w[n] = (w[n] || 0) + keys[n] * k; }
    };
    const s = F.x;
    add(FACE[F.e], F.w * s); if (F.from !== F.e) add(FACE[F.from], (1 - F.w) * s);
    const nod = F.w * (NOD[F.e] ?? 1) + (1 - F.w) * (NOD[F.from] ?? 1);
    const head = [0, 0, 0];
    const posture = (e, k) => { const p = POSE[e]; if (p) { head[1] += p[0] * k; head[2] += p[1] * k; } };
    posture(F.e, F.w * s); if (F.from !== F.e) posture(F.from, (1 - F.w) * s);
    let chest = 0;
    for (const g of F.acc) {
      const u = (now - g.t0) / g.dur, def = ACCENT[g.name], pk = g.peak || 1;
      if (def) { const L = g.dur / 1000; add(def[0], pk * bell(u, Math.min(.45, def[1] / L), Math.min(.5, def[2] / L))); }
      const mv = MOVE[g.name]?.(u, pk);
      if (mv) { const k = bell(u, .1, .3); if (mv.h) for (let i = 0; i < 3; i++) head[i] += mv.h[i] * k; chest += (mv.c || 0) * k; }
    }
    const q = this.reduced ? .4 : 1, ts = now / 1000;
    head[0] += q * nod * (.7 * Math.sin(ts * .37) + .35 * Math.sin(ts * .91 + 1.3));
    head[1] += q * (1.2 * Math.sin(ts * .23 + .4) + .4 * Math.sin(ts * .71));
    head[2] += q * (.6 * Math.sin(ts * .29 + 2.1));
    const aro = A.EMOTIONS[F.e][1];
    chest += .5 * Math.sin(ts * Math.PI * 2 * (.2 + .12 * aro));
    const talking = now - this.voice.at < 160, v = talking ? this.voice.v : 0;
    const jt = clamp((v - .05) * .8, 0, .45);
    const rt = talking ? smooth((this.voice.round - .55) / .45) * .8 : 0;
    this.lip.j += (jt - this.lip.j) * (1 - Math.exp(-dt / (jt > this.lip.j ? .03 : .07)));
    this.lip.r += (rt - this.lip.r) * (1 - Math.exp(-dt / .08));
    this.lip.h += ((talking && this.voice.hum ? 1 : 0) - this.lip.h) * (1 - Math.exp(-dt / .04));
    const j = this.lip.j, r = this.lip.r, open = clamp(j / .4, 0, 1), on = clamp(j / .06, 0, 1), hum = this.lip.h;
    const talkOpen = clamp(j / .3, 0, 1);
    for (const k in w) if (MOUTH.test(k.toLowerCase())) w[k] *= 1 - .5 * talkOpen;
    if (on > 0 || hum > 0) {
      add({ jawOpen: j * (1 - .45 * r) * (1 - hum), mouthCornerWide: (.08 + .1 * (1 - open)) * (1 - r) * on,
        mouthUpperLipRaise: .05 * open * (1 - r), mouthStretch: .06 * (1 - open) * (1 - r) * on,
        mouthFunnelU: .18 * r * on, mouthFunnelD: .18 * r * on, mouthLipsPurseU: .55 * r * r * on, mouthLipsPurseD: .55 * r * r * on,
        mouthCornerNarrow: .45 * r * on, mouthPressU: .45 * hum, mouthPressD: .45 * hum }, 1);
      R.jaw *= 1 - on;
      head[0] += -1.8 * j * nod; head[1] += .7 * Math.sin(ts * 1.7) * j;
    }
    w.jawOpen = (w.jawOpen || 0) + R.jaw;
    w.mouthCornerPull = (w.mouthCornerPull || 0) + R.smile; w.eyeCheekRaise = (w.eyeCheekRaise || 0) + .5 * R.smile;
    head[0] += R.pitch;
    if (this.touchKick) {
      const u = (now - this.touchKick.t0) / 900;
      if (u > 1) this.touchKick = null; else { const k = bell(u, .2, .5); head[2] += 5 * this.touchKick.side * k; head[1] += 2.5 * this.touchKick.side * k; }
    }
    if (now > this.nextBlink) {
      this.blinkAt = now;
      this.nextBlink = now + (2500 + Math.random() * 3000) * (["sad", "tired", "crying", "hurt"].includes(F.e) ? .75 : 1);
    }
    const bu = (now - this.blinkAt) / 170;
    const blink = bu < 0 || bu > 1 ? 0 : bu < .4 ? smooth(bu / .4) : smooth((1 - bu) / .6);
    const lid = clamp(R.lid, 0, .4);
    for (const sd of ["L", "R"]) w["eyeBlink" + sd] = Math.max(w["eyeBlink" + sd] || 0, lid + (1 - lid) * blink);
    delete w.eyeBlink;
    const G = this.gaze;
    if (now > G.next) {
      const away = !talking && Math.random() < .2;
      G.tx = (Math.random() - .5) * (away ? .5 : .14); G.ty = (Math.random() - .5) * (away ? .3 : .08);
      G.next = now + 1200 + Math.random() * 2600;
    }
    G.x += (G.tx - G.x) * (1 - Math.exp(-dt / .05)); G.y += (G.ty - G.y) * (1 - Math.exp(-dt / .05));
    const gx = G.x * .5, gy = G.y * .5 + R.look_up - R.look_down;
    add({ eyeLookLeft: Math.max(0, gx), eyeLookRight: Math.max(0, -gx), eyeLookUp: Math.max(0, gy), eyeLookDown: Math.max(0, -gy) }, 1);
    head[1] += G.x * 5;
    this.applyMorphs(w);
    this.applyBones(head, chest);
    this.applyBody(F.body);
  }
  keysFor(n) {
    let ks = this.expand.get(n);
    if (ks) return ks;
    const has = k => this.morph.has(k.toLowerCase());
    ks = has(n) ? [n] : has(n + "L") && has(n + "R") ? [n + "L", n + "R"]
      : has(n + "UL") ? [n + "UL", n + "UR", n + "DL", n + "DR"] : [];
    if (!ks.length && SUBST[n]) ks = SUBST[n].map(([k]) => k);
    this.expand.set(n, ks);
    return ks;
  }
  applyMorphs(w) {
    const v = new Map();
    for (const n in w) {
      if (!w[n]) continue;
      const scale = SUBST[n] && !this.morph.has(n.toLowerCase()) ? Object.fromEntries(SUBST[n]) : null;
      for (const k of this.keysFor(n)) v.set(k, (v.get(k) || 0) + w[n] * (scale ? scale[k] : 1));
    }
    const out = new Map();
    for (const [k, x] of v) out.set(k.toLowerCase(), clamp(x, 0, capOf(k)));
    for (const [k, list] of this.morph) {
      const x = out.get(k) || 0;
      if (!x && !this.driven.has(k)) continue;
      for (const [mesh, i] of list) mesh.morphTargetInfluences[i] = x;
    }
    this.driven = new Set(out.keys());
  }
  applyBones(head, chest) {
    const turn = (key, pitch, yaw, roll) => {
      const b = this.bone[key], rest = this.rest[key]; if (!b || !rest) return;
      const pq = new Quaternion(); if (b.parent) b.parent.getWorldQuaternion(pq);
      const delta = new Quaternion().setFromEuler(new Euler(pitch * D2R, yaw * D2R, roll * D2R, "YXZ"));
      b.quaternion.copy(pq.clone().invert().multiply(delta).multiply(pq).multiply(rest));
      b.updateMatrixWorld(true);
    };
    turn("chest", -.35 * chest, 0, 0);
    turn("neck", head[0] * .4, head[1] * .4, -head[2] * .4);
    turn("head", head[0] * .6, head[1] * .6, -head[2] * .6);
  }
  applyBody(b) {
    if (!this.dec) return;
    const show = (list, x) => { for (const o of list) { o.material.opacity = x; o.visible = x > .01; } };
    show(this.dec.blush, clamp(b.blush * .55 + b.flush * .35, 0, .7));
    show(this.dec.rim, clamp(b.redness * .4, 0, .4));
    show(this.dec.nose, clamp(b.redness * .25 + b.flush * .1, 0, .3));
    show(this.dec.shine, clamp(b.tears * .7, 0, .6));
    show(this.dec.tear, smooth((b.tears - .2) / .4) * .55);
  }
}

if (!window.KosmosFace.madison) window.KosmosFace.madison = new Madison();
export default window.KosmosFace.madison;
