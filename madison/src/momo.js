import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { gunzipSync } from "three/addons/libs/fflate.module.js";
import * as A from "./affect.js";
import { clamp, smooth, bell, NOD, MOVE, POSE, Feel } from "./feel.js";
import { Talk } from "./talk.js";
import { fixedProfile, requireFixedOutfit } from "./fixed.js";
import { Stage } from "./stage.js";
import { Closet } from "./closet.js";
import { Lips } from "./lips.js";
import { MomoFace } from "./momo/momo_face.js";
import { applyMomoLook, addHook, momoPores, momoWrinkles } from "./momo/momo_look.js";
import { momoTone } from "./momo/momo_tone.js";
import { MomoWardrobe, bindClothedFit } from "./momo/momo_wardrobe.js";
import { MomoSprings } from "./momo/momo_physics.js";
import { MomoMoves } from "./momo/momo_moves.js";
import { MomoContact } from "./momo/momo_contact.js";
import { MomoSolid } from "./momo/momo_solid.js";
import { MomoNodes } from "./momo/momo_nodes.js";

const BASE = "/api/avatar/", ME = "momo3d";
const K = window.KosmosFace || (window.KosmosFace = { on() {}, get() { return null; }, set() {} });
const V3 = THREE.Vector3;
const PHONE = { hold: 4, turn: 1.05, shake: 1, most: 19.6, ease: .04 };
const DOWN = new V3(0, -1, 0);

const SMILE = { mouthSmile: .55, cheekSquint: .32, momoSmileWide: .22, momoNasolabial: .12, eyeSquint: .10, mouthDimple: .08 };
const FACE = {
  soft: { mouthSmile: .62, cheekSquint: .26, mouthDimple: .14, eyeSquint: .05 },
  happy: { mouthSmile: 1.05, momoSmileWide: .62, cheekSquint: .75, eyeSquint: .38, mouthUpperUp: .42, mouthLowerDown: .12, momoNasolabial: .32, browInnerUp: .12, browOuterUp: .14, jaw: .03 },
  love: { mouthSmile: .86, momoSmileWide: .26, cheekSquint: .5, eyeSquint: .28, browInnerUp: .34, momoNasolabial: .16 },
  shy: { mouthSmile: .74, cheekSquint: .38, mouthPress: .18, mouthRollLower: .12, browInnerUp: .26, eyeBlink: .10, down: 6, pitch: 3.5 },
  playful: { mouthSmileLeft: 1.05, mouthSmileRight: .66, momoSmileWideLeft: .4, cheekSquint: .46, eyeSquint: .18, browOuterUpLeft: .55, browInnerUp: .06, mouthDimple: .16 },
  excited: { mouthSmile: 1, momoSmileWide: .5, cheekSquint: .5, eyeWide: .30, mouthUpperUp: .30, browInnerUp: .42, browOuterUp: .45, momoNasolabial: .26, jaw: .08 },
  surprised: { eyeWide: .66, browInnerUp: .86, browOuterUp: .95, mouthFunnel: .14, jaw: .13, pitch: -1.5 },
  tired: { eyeBlink: .34, browInnerUp: .16, mouthFrown: .08, mouthShrugLower: .08, down: 3, pitch: 2.5 },
  worried: { browInnerUp: 1, browDown: .16, eyeWide: .14, mouthStretch: .28, mouthPress: .26, mouthFrown: .20 },
  sad: { browInnerUp: 1.2, browDown: .12, eyeBlink: .18, mouthFrown: .50, mouthShrugLower: .40, mouthPress: .10, down: 6, pitch: 4 },
  hurt: { browInnerUp: 1, browDown: .24, eyeSquint: .20, eyeBlink: .14, mouthFrown: .42, mouthShrugLower: .42, mouthPress: .20, mouthStretch: .14, down: 5, pitch: 3.5 },
  crying: { browInnerUp: 1, browDown: .34, eyeSquint: .42, eyeBlink: .24, cheekSquint: .20, mouthFrown: .60, mouthShrugLower: .55, mouthStretch: .30, noseSneer: .16, down: 7, pitch: 5 },
  pouty: { mouthPucker: .52, mouthShrugLower: .55, mouthFrown: .14, browInnerUp: .36, browDown: .16, down: 2 },
  annoyed: { browDown: 1.2, eyeSquint: .36, mouthPress: .45, mouthFrown: .26, noseSneer: .14 },
  angry: { browDown: 1.3, eyeSquint: .46, noseSneer: .38, mouthPress: .55, mouthFrown: .40, pitch: 2 },
};
const ACCENT = {
  grin: [{ mouthSmile: .42, momoSmileWide: .46, cheekSquint: .34, eyeSquint: .12, mouthUpperUp: .30, momoNasolabial: .12 }, .25, .8],
  smile: [SMILE, .5, .8],
  giggle: [{ mouthSmile: .35, momoSmileWide: .2, cheekSquint: .40, eyeSquint: .24, jaw: .06 }, .12, .5],
  laugh: [{ mouthSmile: .40, momoSmileWide: .35, cheekSquint: .50, eyeSquint: .34, mouthUpperUp: .25, jaw: .16 }, .10, .6],
  smirk: [{ mouthSmileLeft: .50, cheekSquintLeft: .25, mouthDimpleLeft: .2, browOuterUpLeft: .15 }, .2, .5],
  wink: [{ eyeBlinkLeft: 1, cheekSquintLeft: .55, mouthSmileLeft: .35 }, .08, .15],
  sigh: [{ eyeBlink: .35, browInnerUp: .20, mouthFunnel: .10, jaw: .04 }, .3, .6],
  gasp: [{ eyeWide: .55, browInnerUp: .45, browOuterUp: .45, jaw: .18 }, .12, .6],
  eyeroll: [{ browOuterUp: .25, eyeBlink: .12, mouthPress: .15, up: 12 }, .2, .3],
  sniffle: [{ noseSneer: .35, mouthUpperUp: .10, mouthShrugLower: .15 }, .08, .25],
};
Object.assign(ACCENT, {
  brows: [{ browInnerUp: .34, browOuterUp: .50, eyeWide: .18, mouthSmile: .10 }, .18, .5],
  onebrow: [{ browOuterUpLeft: .72, browInnerUp: .10, browDownRight: .22, mouthSmileLeft: .22, mouthDimpleLeft: .18 }, .22, .5],
  scrunch: [{ noseSneer: .40, cheekSquint: .42, eyeSquint: .22, mouthSmile: .26, momoNasolabial: .12 }, .16, .4],
  melt: [{ browInnerUp: .46, eyeBlink: .20, mouthSmile: .24, cheekSquint: .16, down: 1 }, .5, .9],
  bite: [{ mouthRollLower: .42, mouthSmile: .22, cheekSquint: .20, browInnerUp: .20 }, .3, .5],
  puff: [{ cheekPuff: .30, mouthPucker: .30, mouthShrugLower: .34, browDown: .24, mouthFrown: .10 }, .25, .5],
  press: [{ mouthPress: .40, mouthRollLower: .16, browInnerUp: .34, mouthFrown: .12 }, .3, .6],
});
const VARY = {
  soft: [{ browInnerUp: .20, browOuterUp: .16, mouthSmile: .16, tilt: 2.5 }, { cheekSquint: .30, eyeSquint: .14, mouthSmile: .26, momoSmileWide: .10 }, { browOuterUpLeft: .34, mouthSmileLeft: .22, mouthDimpleLeft: .16, turn: 3, tilt: -1.5 }, { eyeWide: .14, browOuterUp: .20, mouthSmile: .12, pitch: -1.5 }],
  happy: [{ eyeSquint: .12, cheekSquint: .16, noseSneer: .12, tilt: 3 }, { browInnerUp: .26, browOuterUp: .34, eyeWide: .14, pitch: -2 }, { mouthUpperUp: -.34, momoSmileWide: -.42, browInnerUp: .12, tilt: -3, pitch: 1.5 }, { browOuterUpRight: .36, turn: -3, tilt: 1.5 }],
  love: [{ eyeBlink: .13, browInnerUp: .20, mouthSmile: .08, tilt: -4 }, { cheekSquint: .24, eyeSquint: .10, momoSmileWide: .16, tilt: 2 }, { browInnerUp: .34, mouthRollLower: .12, down: 2, pitch: 2 }],
  playful: [{ noseSneer: .30, cheekSquint: .24, eyeSquint: .14, tilt: 4 }, { browOuterUpRight: .52, browOuterUpLeft: -.40, mouthSmileRight: .36, mouthSmileLeft: -.34, turn: -4 }, { browInnerUp: .28, browOuterUp: .34, eyeWide: .18, pitch: -2 }, { browDown: .30, eyeSquint: .16, mouthDimple: .12, pitch: 5, up: 4 }],
  excited: [{ eyeWide: .22, browOuterUp: .20, pitch: -2.5 }, { eyeSquint: .24, cheekSquint: .30, noseSneer: .14, browOuterUp: -.22, eyeWide: -.28, tilt: 3 }],
  surprised: [{ mouthSmile: .44, cheekSquint: .18 }, { browDown: .30, eyeSquint: .26, eyeWide: -.50, browInnerUp: -.40, browOuterUpRight: -.50, tilt: 4, turn: -3 }, {}],
  shy: [{ browInnerUp: .16, turn: 5, tilt: -2 }, { mouthRollLower: .16, cheekSquint: .16, turn: -5, tilt: 2 }],
  worried: [{ eyeSquint: .14, tilt: 3.5 }, { mouthPress: .12, browDown: .10, pitch: 1.5 }, { eyeWide: .14, browOuterUp: .14, pitch: -1.5 }],
  sad: [{}, { mouthRollLower: .14, turn: 3 }, { mouthSmile: .16, browInnerUp: .10, tilt: -3 }], hurt: [{}, { turn: 5, mouthRollLower: .12 }], tired: [{}, { mouthSmile: .20, tilt: 3 }],
  pouty: [{ mouthPucker: -.30, mouthFrown: .22, eyeSquint: .24, turn: -6 }, { noseSneer: .14, browInnerUp: .16, tilt: 3 }, {}],
  annoyed: [{ browOuterUpLeft: .44, browDownLeft: -.50, tilt: -3.5, turn: 2 }, { eyeBlink: .14, pitch: -2 }, {}], angry: [{}, { eyeWide: .18, pitch: 2 }],
};
const MOUTH = /^mouth(Frown|Shrug|Press|Stretch|Pucker|Roll|Upper|Funnel)/;
const TIP = [-.10, -.22, -.30, -.30];
const MAX = { jawOpen: .42, eyeSquint: .6, noseSneer: .4, mouthUpperUp: .58, eyeWide: .75, browInnerUp: 1.25, browOuterUp: 1.3, browDown: 1.35, mouthSmile: 1.12, momoSmileWide: 1.1 };

const ROOMS = ["morning", "day", "evening", "night"];
const ROOM_NAME = { morning: "Morning", day: "Day", evening: "Evening", night: "Night" };
const ROOM_BG = { morning: ["#9c8a70", "#4b3f31"], day: ["#a99d90", "#544c44"], evening: ["#6e4b31", "#2b1d13"], night: ["#211d1d", "#0b0a0a"] };

let reads = true;
const WRAP = { 33071: THREE.ClampToEdgeWrapping, 33648: THREE.MirroredRepeatWrapping, 10497: THREE.RepeatWrapping };
const astc = parser => ({
  name: "MOMO_astc",
  loadTexture(i) {
    const d = parser.json.textures[i], e = d.extensions?.MOMO_astc;
    if (!e) return null;
    if (!reads) K.trouble?.("This phone can’t read her skin and cloth pictures (no ASTC).");
    return parser.getDependency("bufferView", e.bufferView).then(buf => {
      let o = 0;
      const mips = e.levels.map(([width, height, n]) => { const m = { data: new Uint8Array(buf, o, n), width, height }; o += n; return m; });
      const t = new THREE.CompressedTexture(mips, mips[0].width, mips[0].height, THREE.RGBA_ASTC_4x4_Format), s = parser.json.samplers?.[d.sampler] || {};
      Object.assign(t, { wrapS: WRAP[s.wrapS] || THREE.RepeatWrapping, wrapT: WRAP[s.wrapT] || THREE.RepeatWrapping, flipY: false,
        magFilter: THREE.LinearFilter, minFilter: mips.length > 1 ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, needsUpdate: true });
      t.onUpdate = () => { for (const m of mips) m.data = null; t.onUpdate = null; };
      parser.associations.set(t, { textures: i });
      return t;
    });
  },
});

class Momo {
  constructor() {
    this.identity = ME; this.fixed = false;
    this.hidden = true; this.ready = false; this.stage = new Stage(K); this.talk = new Talk(); this.lips = new Lips(K);
    this.voice = { v: 0, round: 0, hum: false, at: 0 }; this.lip = { j: 0, r: 0, h: 0, w: 0, peak: 0, want: 0 };
    this.feel = new Feel(); this.look = K.get("kosmos.momo.room") || "auto"; this.bright = parseFloat(K.get("kosmos.momo.bright") || "1") || 1;
    this.touchKick = null; this.last = 0; this.raf = 0; this.step = 0; this.q = { level: 0, sum: 0, n: 0, was: 0, done: false };
    this.tq = new THREE.Quaternion(); this.tx = new V3(1, 0, 0); this.loop = this.loop.bind(this);
    K.on(ev => { if (ev.type === "heard") this.talk.note = ev.text; else if (ev.type === "line") this.lips.event({ ...ev, type: "audio" }); else { this.lips.event(ev); this.feel.event(ev); } });
    this.stage.bind({ on: e => this.here(e), top: () => (this.box?.top || 1.7) + (this.wr?.lift || 0), tap: (x, y, long) => this.tap(x, y, long), twice: () => { if (this.stage.room) this.stage.resetWardrobe(); else this.stage.reset(); }, down: () => { try { if (!this.fixed) K.touch?.onTouchStart?.(); } catch (_) {} } });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !this.hidden) this.start(); });
    this.mood();
    setInterval(() => this.mood(), 60000);
  }
  async mood() { try { const r = await fetch("/api/mood", { cache: "no-store" }); if (r.ok) this.feel.setMood(await r.json()); } catch (_) {} }

  speak(v, round = 0, hum = false) { this.voice = { src: K.playing?.currentSrc || K.playing?.src, v: +v || 0, round: +round || 0, hum: !!hum, at: performance.now() }; this.lips.meter(+v || 0); }
  set(name) { this.feel.cue(String(name || ""), performance.now()); }
  blink() { this.moves?._blink(); }
  touch(kind, side = "left") {
    if (this.fixed) return;
    const now = performance.now(), s = side === "right" ? 1 : -1, F = this.feel, M = this.moves, T = this.talk, n = this.pokes = (this.pokes || []).filter(t => now - t < 9000).concat(now);
    if (!M || !this.ready) return;
    const free = !M.busy && !(K.playing && !K.playing.paused), act = (name, every) => free && T.ok(name, now, every) && T.play(M, name, now);
    this.touchKick = { side: s, t0: now, k: { noseboop: .3, chinrub: .4, body: .5 }[kind] ?? 1, up: kind === "chinrub" ? 1 : 0 };
    if (kind === "praise") { F.cue("blush", now); F.accent("smile", 1, now); act(Math.random() < .5 ? "cheeks" : "touched", 15); }
    else if (kind === "headpat" || kind === "headstroke") { F.accent("smile", .9, now); this.lids = { t0: now, dur: 900, k: .55 }; if (n.length > 2) F.cue("blush", now); }
    else if (kind === "noseboop") { F.accent("sniffle", 1, now); setTimeout(() => F.accent("giggle", .9, performance.now()), 260); this.lids = { t0: now, dur: 260, k: .9 }; if (n.length > 2) act("laugh", 20); }
    else if (kind === "eyepoke") { this.lids = { t0: now, dur: 420, k: 1 }; F.accent("grin", .6, now + 300); }
    else if (kind === "lips") { F.cue("blush", now); F.accent("smile", .8, now); if (n.length > 1) act("kiss", 25); }
    else if (kind === "chinrub") { F.accent("smile", 1, now); this.lids = { t0: now, dur: 1100, k: .45 }; }
    else if (kind === "body") { F.accent("giggle", 1, now); if (n.length > 2) act("laugh", 20); }
    else if (kind === "tease") { F.cue("pouty", now); if (!act("nono", 20)) this.talk.stance(M, "annoyed", now, true); }
    else if (kind === "earpoke" || kind === "cheekpoke" || kind === "cheekpull" || kind === "cheekstroke") { F.accent(n.length > 1 ? "giggle" : "smile", .9, now); if (kind === "cheekstroke") F.cue("blush", now); }
    else F.accent("smile", .6, now);
  }
  releaseTouch() {}
  sideView() {}
  frameView(mode) { const m = { closeup: "face", face: "face", waist: "waist", full: "full" }[mode]; if (m && !this.stage.room) this.stage.pick(m); }
  gazeTo(x = 0, y = 0) { if (x || y) this.glance = { x: clamp(+x || 0, -1, 1) * 9, y: clamp(-(+y || 0), -1, 1) * 6, until: performance.now() + 1500 }; }

  here(e) { if (this.hidden || !this.ready || document.documentElement.dataset.deskDialog) return false; const f = document.getElementById("face"), t = e.target; return !!f && (t === f || f.contains(t)) && !t.closest?.("button,a,input,select,dialog"); }
  tap(x, y, long) {
    if (this.fixed) return;
    const o = K.touch, p = this.spot(x, y); if (this.stage.room) { if (!long) this.closet?.clear(); else if (p.area !== "background") this.touch(p.kind === "tap" ? "body" : p.kind, p.side); return; }
    if (!o || o.canInteract?.() === false) return;
    let kind = long && p.kind === "headpat" ? "praise" : p.kind; const now = Date.now(), H = this.pats || (this.pats = []), B = this.boops || (this.boops = []);
    if (kind === "headpat") { while (H.length && now - H[0] > 2600) H.shift(); H.push(now); if (H.length >= 3) { kind = "praise"; H.length = 0; } }
    if (["cheekpoke", "eyepoke", "noseboop"].includes(kind)) { while (B.length && now - B[0] > 2600) B.shift(); B.push(now); if (B.length >= 4) { kind = "tease"; B.length = 0; } }
    this.touch(kind, p.side); const page = { lips: "chinrub", body: "tap" }[kind] || kind;
    if (page !== "tap") o.onGesture?.({ type: page, gesture: page, side: p.side, area: p.area });
    o.onTouchEnd?.();
  }
  spot(x, y) {
    const a = this.eyes || (this.eyes = [this.root.getObjectByName("l_eye"), this.root.getObjectByName("r_eye")]), m = a[0].getWorldPosition(new V3()).add(a[1].getWorldPosition(new V3())).multiplyScalar(.5), q = m.clone().project(this.cam), mp = this.stage.now.V / innerHeight;
    const turned = Math.abs(this.stage.now.t) > 1.1, px = ((q.x + 1) / 2 * innerWidth - x) * -mp, py = ((1 - q.y) / 2 * innerHeight - y) * mp, side = px > 0 ? "left" : "right", ax = Math.abs(px), got = (kind, area) => ({ kind, area, side });
    if (py > .03 && py < .21 && ax < .12) return got("headpat", "head");
    if (!turned) {
      if (ax < .016 && py < -.018 && py > -.052) return got("noseboop", "nose");
      if (ax < .03 && py <= -.052 && py > -.082) return got("lips", "mouth");
      if (ax < .035 && py <= -.082 && py > -.125) return got("chinrub", "chin");
      if (ax > .012 && ax < .055 && py <= .022 && py > -.016) return got("eyepoke", "eye-" + side);
      if (ax > .016 && ax < .075 && py <= -.012 && py > -.10) return got("cheekpoke", "cheek-" + side);
      if (ax >= .06 && ax < .10 && py < .03 && py > -.06) return got("earpoke", "ear-" + side);
    } else if (ax < .1 && py > -.12 && py <= .03) return got("headpat", "head");
    if (py <= -.10 && ax < (py < -.75 ? .2 : .24) && m.y + py > 0) return got("body", "body");
    return got("tap", "background");
  }

  show(face) {
    const next = face.dataset.style === "moo3d" ? "moo3d" : ME;
    if (this.identity !== next) {
      this.hide();
      clearTimeout(this.off); this.off = 0;
      this.free();
      this.identity = next; this.fixed = next === "moo3d";
      this.motion = this.shake = this.touchKick = this.lids = this.glance = null;
      this.stage.pts.clear(); this.stage.last = null; this.stage.spin = 0; clearTimeout(this.stage.wait);
      this.talk = new Talk();
      this.q = { level: 0, sum: 0, n: 0, was: 0, done: false };
      K.tell?.();
    }
    if (this.off) { clearTimeout(this.off); this.off = 0; }
    if (!this.canvas) { this.mount(face); if (!this.canvas) return; }
    if (this.hidden) { this.hidden = false; this.canvas.style.display = "block"; if (this.note) this.note.hidden = this.ready; this.start(); K.tell?.(); }
  }
  hide() {
    if (!this.canvas || this.hidden) return;
    this.hidden = true; this.canvas.style.display = "none"; this.note.hidden = true; cancelAnimationFrame(this.raf);
    this.off = setTimeout(() => this.free(), 5000);
  }
  start() { cancelAnimationFrame(this.raf); this.last = 0; this.raf = requestAnimationFrame(this.loop); }
  free() {
    if (!this.hidden || !this.canvas) return;
    this.run = (this.run || 0) + 1; this.ready = false; this.watch?.disconnect(); this.tone?.dispose();
    this.floorSpots = this.cfg = this.holder = this.wrinkles = this.headBone = this.tongue = this.blush = null;
    this.refreshFit = null;
    this.closet?.makeup?.dispose();
    this.relighting = null;
    this.roomOn = null;
    this.scene?.traverse(o => { if (o.isMesh) { o.geometry.dispose(); for (const v of Object.values(o.material)) if (v?.isTexture) v.dispose(); o.material.dispose(); } });
    this.renderer?.dispose(); this.renderer?.forceContextLoss(); this.canvas.remove(); this.note.remove();
    for (const k of ["renderer", "canvas", "scene", "tone", "root", "moves", "nodes", "contact", "springs", "face", "wr", "spots", "note", "key", "eyes", "closet"]) this[k] = null;
    this.stage.leave(); this.stage.s = null;
  }

  mount(face) {
    const c = this.canvas = document.createElement("canvas");
    c.id = "momo3d"; c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;";
    face.insertBefore(c, face.firstChild);
    c.addEventListener("webglcontextlost", () => {
      if (this.canvas !== c) return;
      const now = Date.now(); this.lost = (this.lost || []).filter(t => now - t < 60000).concat(now);
      if (this.lost.length > 2) return this.fail("The phone stopped her graphics three times in a minute. Close a few apps, then pick her again.");
      cancelAnimationFrame(this.raf); this.hidden = true; this.free();
    });
    const n = this.note = document.createElement("div");
    n.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:600 17px -apple-system,system-ui,sans-serif;color:rgba(255,255,255,.86);";
    n.textContent = this.fixed ? "Moo is getting ready" : "Momo is getting ready"; n.hidden = true; face.insertBefore(n, c.nextSibling);
    if (!document.getElementById("momo3d-css")) {
      const css = document.createElement("style"); css.id = "momo3d-css";
      css.textContent = `[data-style="${ME}"] #art,[data-style="${ME}"] #photo,[data-style="moo3d"] #art,[data-style="moo3d"] #photo{visibility:hidden!important} #momo3d~[hidden]{display:none!important}`;
      document.head.appendChild(css);
    }
    this.faceEl = face; const bg = ROOM_BG[this.roomNow()] || ROOM_BG.day; face.style.background = `linear-gradient(${bg[0]},${bg[1]})`;
    try { this.renderer = new THREE.WebGLRenderer({ canvas: c, antialias: false, powerPreference: "high-performance" }); }
    catch (e) { this.fail("The phone gives no 3D graphics here (" + (e && e.message || e) + ")."); return; }
    const r = this.renderer;
    r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap; r.shadowMap.autoUpdate = false;
    r.debug.onShaderError = (gl, p, v, f) => { const t = [gl.getProgramInfoLog(p), gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)].map(x => (x || "").replace(/\0/g, "").trim()).filter(Boolean).join(" · "); console.error("Momo shader:", t); K.trouble?.("A part of Momo can’t be drawn: " + t.slice(0, 220)); };
    reads = r.extensions.has("WEBGL_compressed_texture_astc");
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(24, 1, .05, 30);
    const run = this.run = (this.run || 0) + 1;
    this.load(run).catch(e => { if (run === this.run) this.fail(e && e.say && /\.$/.test(e.say) ? e.say : "Momo couldn’t load: " + String(e && e.message || e).slice(0, 220)); });
  }
  fail(why) {
    console.warn("Momo:", why); this.why = why;
    this.hide(); clearTimeout(this.off); this.off = 0; this.free();
    K.fallback?.(this.identity, this.fixed ? "Moo 3D is unavailable. Showing photos." : why);
  }

  size() {
    const c = this.canvas, w = c?.clientWidth || innerWidth, h = c?.clientHeight || innerHeight, r = this.renderer;
    if (!r || !w || !h) return;
    r.setPixelRatio(Math.min([2, 1.6, 1.3][this.q.level], window.devicePixelRatio || 1)); r.setSize(w, h, false);
    const s = r.getDrawingBufferSize(new THREE.Vector2()); this.tone?.setSize(s.x, s.y);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }

  async file(n) {
    const run = this.run;
    for (let go = 0; ; go++) {
      try { return await this.fetched(n); }
      catch (e) {
        if (e.last || go > 2 || run !== this.run) throw e;
        if (this.note) this.note.textContent = "Momo is getting ready. Trying again";
        await new Promise(r => setTimeout(r, [1500, 4000, 8000][go]));
        if (run !== this.run) throw e;
      }
    }
  }
  async fetched(n) {
    const stop = (say, last) => Object.assign(new Error(say), { last, say }), r = await fetch(BASE + n);
    if (r.status === 401) throw stop("This phone isn’t paired with Moo. Pair it in Setup, then pick Momo again.", true);
    if (r.status === 404) throw stop("Moo doesn’t have Momo’s file " + n + ".", true);
    if (r.status >= 500) throw stop("Moo’s PC can’t be reached just now (" + r.status + "). Pick Momo again when it is on.");
    if (!r.ok) throw stop(n + ": " + r.status);
    const total = +r.headers.get("content-length") || 0; let b;
    if (r.body && total > 5e6) {
      const R = r.body.getReader(), out = new Uint8Array(total); let o = 0;
      for (;;) { const { done, value } = await R.read(); if (done) break; if (o + value.length > total) throw new Error(n + " size"); out.set(value, o); o += value.length; const p = Math.round(o / total * 100); if (this.note && p % 5 === 0) this.note.textContent = (this.fixed ? "Moo is getting ready, " : "Momo is getting ready, ") + p + "%"; }
      if (o < total) throw stop(n + " stopped at " + Math.round(o / total * 100) + "%");
      b = out;
    } else b = new Uint8Array(await r.arrayBuffer());
    if (!b.length) throw stop(n + " came empty");
    if (b[0] !== 0x1f || b[1] !== 0x8b) return b;
    if (typeof DecompressionStream === "undefined") return gunzipSync(b);
    return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  }

  async model(n) { const b = await this.file(n); return new GLTFLoader().register(astc).parseAsync(b.buffer.byteLength === b.length ? b.buffer : b.slice().buffer, ""); }
  async her(fixed) {
    const g = await this.model(fixed ? "moo.glb" : "momo.glb"), ex = g.parser.json.extras, part = i => g.parser.getDependency("bufferView", i);
    return [g.scene, await part(ex.lut), await part(ex.hdr), ex.plate === undefined ? null : await part(ex.plate)];
  }

  async load(run) {
    const r = this.renderer, gone = () => run !== this.run;
    const fixed = this.fixed;
    const raw = JSON.parse(new TextDecoder().decode(await this.file(fixed ? "moo.json" : "momo.json")));
    if (gone()) return;
    const cfg = this.cfg = fixed ? fixedProfile(raw) : raw;
    const readFit = () => this.fetched("momo-fit-v2.json").then(b => JSON.parse(new TextDecoder().decode(b))).catch(() => null);
    const fitted = fixed ? null : readFit();
    const pores = fixed ? null : this.fetched("momo-pores.json").then(b => JSON.parse(new TextDecoder().decode(b))).catch(() => null);
    const [root, lut, hdr, plate] = await this.her(fixed); if (gone()) return;
    if (fixed) requireFixedOutfit(root, cfg.fixedOutfit);
    this.root = root;
    const tone = await momoTone(r, lut);
    if (gone()) { tone.dispose(); return; }
    this.tone = tone;
    const L = cfg.light, S = this.scene; this.roomOn = cfg.rooms?.built || null;
    const key = this.key = new THREE.DirectionalLight(); S.add(key, key.target); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -1.2, right: 1.2, top: 1.2, bottom: -1.2 });
    Object.assign(key.shadow, { radius: 6.25, blurSamples: 10, bias: -.0004, normalBias: .003 });
    this.sky(hdr, L); this.keyAt(L.key);
    if (plate) {
      const background = await this.plateTex(plate);
      if (gone()) { background.dispose(); return; }
      this.tone.plate(background);
    }
    const holder = new THREE.Group(); holder.add(root); S.add(holder); this.holder = holder;
    applyMomoLook(root, cfg.cfg, S, { aniso: 4 });
    if (!fixed) try { await momoPores(root, await pores, { aniso: 4 }); } catch (e) { console.warn("Momo: no pores", e); } if (gone()) return;
    if (cfg.wrinkles) try { const wg = await this.model(cfg.wrinkles.file); this.wrinkles = momoWrinkles(root, await wg.parser.getDependency("texture", 0), cfg.wrinkles); } catch (e) { console.warn("Momo: no wrinkles", e); }
    if (gone()) return;
    const face = this.face = new MomoFace(root, cfg.cfg);
    this.names = face.names; face.update();
    if (fixed) this.blush = { value: new THREE.Vector2() };
    else this.blushOn(root);
    let wr;
    if (fixed) {
      wr = this.wr = { lift: 0, shoePose: {} };
    } else {
      wr = this.wr = new MomoWardrobe({ root, wardrobe: cfg.wardrobe, base: "", loader: { loadAsync: n => this.model(n) }, scene: S, look: { aniso: 4 } });
      wr.relit = (tag, scene) => { const to = this.relighting || this.roomOn; return to && to !== cfg.rooms?.built ? this.litLoad(to, tag, scene).then(x => this.litApply(x)) : null; };
      wr.coverLight(key, { size: 1024 });
      root.traverse(m => { if (m.isMesh && /Legs/.test(m.material.name)) m.receiveShadow = false; });
      await wr.wear(Closet.last(K, cfg.wardrobe)).catch(() => wr.wear(cfg.wardrobe.default)); if (gone()) return;
      const fit = async request => {
        if (gone() || wr.fitStatus === "loading" || wr.updateFit) return;
        wr.fitStatus = "loading"; K.tell?.();
        const data = await request;
        if (gone()) return;
        try { if (data?.version === 2) bindClothedFit(wr, data); }
        catch (err) { console.warn("Momo: fit", err); }
        if (!wr.updateFit) wr.fitStatus = "unavailable";
        K.tell?.();
      };
      this.refreshFit = () => { if (!wr.updateFit && wr.fitStatus !== "loading" && !gone()) fit(readFit()); };
      fit(fitted);
    }
    const heels = fixed ? () => {} : wr.barefoot();
    const contact = this.contact = fixed ? null : new MomoContact(root);
    if (!fixed) {
      this.nodes = new MomoNodes(root, contact, cfg.wardrobe.items);
      contact.dress(); this.nodes.dress();
    }
    this.springs = new MomoSprings(root, Object.fromEntries(Object.entries(cfg.cfg.looks.jiggle || {}).filter(([k]) => !/pectoral|glute/.test(k))), { colliders: cfg.cfg.looks.colliders || [], contact: null });
    const mv = this.moves = new MomoMoves(root, cfg.moves, { face, contact, seed: (Math.random() * 1e9) | 0 });
    if (!fixed) try { mv.solid = new MomoSolid(await MomoSolid.open(await this.file("momo-solid.json")), mv, root); mv.solid.dress(wr); } catch (e) { mv.solid = null; console.warn("Momo: her hands aren't solid", e); } if (gone()) return;      // her hands stop at her skin
    mv.mood = "none"; this.box = { top: 0, low: 0 };
    root.updateMatrixWorld(true);
    this.tongue = ["tongue02", "tongue03", "tongue04", "tongue05"].map(n => root.getObjectByName(n)).filter(Boolean).map(b => [b, b.quaternion.clone()]);
    const head = root.getObjectByName("head"); this.headBone = head; this.box.top = head.getWorldPosition(new V3()).y + .2;
    if (cfg.rooms && this.roomNow() !== this.roomOn) { await this.relight(this.roomNow()); if (gone()) return; }
    this.feet(); heels(); this.applyLook(); this.size(); this.frameNow(1, true);
    if (!fixed) {
      this.closet = new Closet(this, K);
      this.closet.makeup?.restore();
    }
    this.watch = new ResizeObserver(() => this.size()); this.watch.observe(this.canvas);
    for (let i = 0; i < 3; i++) this.pose(1 / 60, performance.now());
    r.shadowMap.needsUpdate = true;
    if (r.compileAsync) await r.compileAsync(S, this.cam).catch(() => {});
    if (gone()) return;
    this.draw(1 / 60);
    root.traverse(o => { if (/^Wear_/.test(o.name)) return; for (const l of Object.values(o.geometry?.morphAttributes || {})) for (const a of l) if (a.isBufferAttribute) a.array = new a.array.constructor(0); });
    this.lips.start(n => this.fetched(n));
    this.ready = true; this.note.hidden = true; document.getElementById("face").style.background = "";
    K.tell?.();
  }

  blushOn(root) {
    let m = null; root.traverse(o => { if (o.isMesh && o.material.name === "phone_Head") m = o; });
    const eye = root.getObjectByName("l_eye"), eyeR = root.getObjectByName("r_eye"); this.blush = { value: new THREE.Vector2(0, 0) };
    if (!m || !eye || !eyeR) return;
    root.updateMatrixWorld(true);
    const P = m.geometry.attributes.position, U = m.geometry.attributes.uv, a = eye.getWorldPosition(new V3()), b = eyeR.getWorldPosition(new V3()), p = new V3(), mid = a.clone().add(b).multiplyScalar(.5);
    const near = (x, y, not) => { let best = -1, bz = -1; for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); if (Math.hypot(p.x - x, p.y - y) < .004 && p.z > bz && i !== not) { bz = p.z; best = i; } } return best; };
    const spot = (x, y) => { const i = near(x, y), j = near(x, y - .012, i), k = near(x * .86, y, i); if (i < 0 || j < 0 || k < 0) return null; const u = new THREE.Vector2(U.getX(i), U.getY(i)); return [u, Math.hypot(U.getX(j) - u.x, U.getY(j) - u.y) / .012]; };
    const L = spot(a.x * 1.22, a.y - .036), R = spot(b.x * 1.22, b.y - .036), N = spot(mid.x + .001, mid.y - .042);
    if (!L || !R || !N) return;
    const f = x => x.toFixed(5), g = (s, w, h) => `exp( - dot( ( vMapUv - vec2( ${f(s[0].x)}, ${f(s[0].y)} ) ) / vec2( ${f(s[1] * w)}, ${f(s[1] * h)} ), ( vMapUv - vec2( ${f(s[0].x)}, ${f(s[0].y)} ) ) / vec2( ${f(s[1] * w)}, ${f(s[1] * h)} ) ) )`;
    const un = this.blush;
    addHook(m.material, "momo-blush", sh => {
      sh.uniforms.momoBlush = un;
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec2 momoBlush;")
        .replace("#include <map_fragment>", `#include <map_fragment>\n { float k = ( ${g(L, .022, .017)} + ${g(R, .022, .017)} ) * momoBlush.x + ${g(N, .012, .011)} * momoBlush.y; diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.0, 0.60, 0.62 ), clamp( k, 0.0, 1.0 ) ); }`);
    });
  }

  feet() {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), U = this.root;
    this.spots = ["l_foot", "r_foot"].map(n => {
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: .6 } },
        vertexShader: "varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
        fragmentShader: "varying vec2 v; uniform float k; void main() { float d = 1.0 - clamp( length( v ), 0.0, 1.0 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, k * d * d * ( 3.0 - 2.0 * d ) ); }" }));
      m.scale.set(.46, 1, .62); m.position.y = .002; m.renderOrder = -5; this.scene.add(m); return [m, U.getObjectByName(n)];
    }).filter(([, b]) => b);
    this.floorSpots = [];
    if (this.spots.length) for (let i = 0; i < 6; ++i) {
      const spot = this.spots[0][0].clone();
      spot.material = spot.material.clone();
      spot.visible = false;
      spot.scale.set(.44, 1, .44);
      this.scene.add(spot);
      this.floorSpots.push(spot);
    }
    const p = new V3(); this.spots.forEach(([, b], i) => { this.spots[i].push(b.getWorldPosition(p).y); });
  }
  feetNow() {
    const p = this.tmp || (this.tmp = new V3());
    const floor = this.stage.room && this.moves.poseSupport;
    const mix = floor?.weight || 0;
    for (const [i, spot] of (this.floorSpots || []).entries()) {
      const point = floor?.points?.[i];
      spot.visible = !!point && mix > .001;
      if (!spot.visible) continue;
      spot.position.set(point.x, -.005, point.z);
      spot.material.uniforms.k.value = mix * .52 * clamp(1 - point.y / .08, 0, 1);
    }
    for (const [m, b, y] of this.spots || []) { b.getWorldPosition(p); m.position.x = p.x; m.position.z = p.z + .06; m.material.uniforms.k.value = (1 - mix) * .72 * clamp(1 - (p.y - y) / .12, .15, 1); }
  }

  applyLook() {
    const R = this.cfg?.rooms?.list?.[this.roomOn], bg = R?.bg || ROOM_BG[this.roomOn] || ROOM_BG.day, c = v => new THREE.Color(v);
    this.tone?.exposure(Math.pow(2, R ? R.exposure : this.cfg?.light?.exposure || 0) * this.bright).tint(1, 1, 1).background(c(bg[0]), c(bg[1]));
    if (this.faceEl) this.faceEl.style.background = `linear-gradient(${bg[0]},${bg[1]})`;
  }
  roomList() { const L = this.cfg?.rooms?.list || {}; return ROOMS.filter(r => L[r]).map(r => [r, ROOM_NAME[r]]); }
  lookShown() { return ROOMS.includes(this.look) && this.cfg?.rooms?.list?.[this.look] ? this.look : "auto"; }
  roomNow() {
    if (this.fixed) return "day";
    const RS = this.cfg?.rooms; if (ROOMS.includes(this.look) && (!RS || RS.list[this.look])) return this.look;
    const h = new Date().getHours(), H = RS?.hours || { morning: [6, 10], day: [10, 17], evening: [17, 20], night: [20, 6] };
    for (const [k, [a, b]] of Object.entries(H)) if (a < b ? h >= a && h < b : h >= a || h < b) if (!RS || RS.list[k]) return k;
    return RS?.built || "day";
  }
  sky(hdr, L) {
    const h = new HDRLoader().parse(hdr), t = new THREE.DataTexture(h.data, h.width, h.height, THREE.RGBAFormat, h.type);
    Object.assign(t, { colorSpace: THREE.LinearSRGBColorSpace, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, flipY: true, mapping: THREE.EquirectangularReflectionMapping, needsUpdate: true });
    const pm = new THREE.PMREMGenerator(this.renderer), S = this.scene, old = S.environment, oldI = S.environmentIntensity, env = pm.fromEquirectangular(t).texture; pm.dispose(); t.dispose();
    S.environment = env; S.environmentIntensity = (L.hdri_strength ?? 1) * .3 * .85; S.environmentRotation.set(0, Math.PI + (L.hdri_turn || 0) * Math.PI / 180, 0);
    if (old) {
      this.root?.traverse(o => { const m = o.isMesh && o.material; if (!m || m.envMap !== old) return; m.envMap = env; m.envMapRotation.copy(S.environmentRotation); m.envMapIntensity *= S.environmentIntensity / (oldI || 1); });
      old.dispose();
    }
  }
  keyAt(K) {
    const B = v => new V3(v[0], v[2], -v[1]), at = B(K.at), kp = B(K.loc), d = kp.distanceTo(at), R = K.size / 2, key = this.key;
    key.color.setRGB(...K.color, THREE.LinearSRGBColorSpace); key.intensity = K.power / (Math.PI * (d * d + R * R)) * .85;
    key.position.copy(kp); key.target.position.copy(at); key.target.updateMatrixWorld();
    Object.assign(key.shadow.camera, { near: Math.max(.05, d - 1.5), far: d + 1.5 }); key.shadow.camera.updateProjectionMatrix();
  }
  async plateTex(bytes) {
    const url = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
    try { const t = await new THREE.TextureLoader().loadAsync(url); return Object.assign(t, { colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, minFilter: THREE.LinearFilter, needsUpdate: true }); }
    finally { URL.revokeObjectURL(url); }
  }
  async litLoad(room, tag, scene) {
    const R = this.cfg.rooms.list[room], n = tag === "momo" ? R.file : R.items?.[tag]; if (!n) return { out: [] };
    const g = await this.model(n), lit = g.parser.json.extras?.lit || {}, mats = {}, out = [];
    scene.traverse(o => { if (o.isMesh && o.material?.emissiveMap) (mats[o.material.name] ||= new Set()).add(o.material); });
    for (const [mn, [i, k]] of Object.entries(lit)) {
      if (!mats[mn]) continue;
      const t = await g.parser.getDependency("texture", i); Object.assign(t, { colorSpace: THREE.SRGBColorSpace, anisotropy: 4 });
      for (const m of mats[mn]) out.push([m, t, k]);
    }
    return { out, g };
  }
  litApply({ out }, room = this.roomOn) {
    const gone = new Set(), makeup = this.closet?.makeup;
    for (const [m, t, k] of out) {
      const styled = makeup?.head === m;
      const old = styled ? makeup.relight(t, room) : m.emissiveMap;
      if (old && old !== t) gone.add(old);
      if (!styled) m.emissiveMap = t;
      m.emissiveIntensity = k;
    }
    for (const t of gone) if (!out.some(([m]) => m.emissiveMap === t)) t.dispose();
  }
  async relight(room) {
    const RS = this.cfg?.rooms, R = RS?.list?.[room]; if (!R || room === this.roomOn || this.relighting) return;
    const generation = this.run;
    this.relighting = room;
    try {
      const base = await this.litLoad(room, "momo", this.root), ex = base.g.parser.json.extras, part = i => base.g.parser.getDependency("bufferView", i);
      const all = [base]; for (const [tag, p] of Object.entries(this.wr?.got || {})) all.push(await this.litLoad(room, tag, p.scene));
      const plate = ex.plate === undefined ? null : await this.plateTex(await part(ex.plate)), hdr = await part(ex.hdr);
      if (!this.root || generation !== this.run || this.fixed) { plate?.dispose(); return; }
      for (const x of all) this.litApply(x, room);
      this.sky(hdr, R); this.keyAt(R.key); this.tone.plate(plate); this.roomOn = room; this.applyLook();
      if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    } catch (e) { console.warn("Momo: the room's light", room, e); }
    finally { if (generation === this.run) this.relighting = null; }
    if (generation !== this.run) return;
    if (this.ready && this.roomNow() !== room && this.roomNow() !== this.roomOn) this.relight(this.roomNow());
  }

  phone(gx, gy, gz, ax, ay, az) { if (this.fixed) return; this.motion = gx == null ? null : { g: new V3(gx, gy, gz), a: new V3(ax, ay, az), t: performance.now() }; }
  shook(dt) {
    const m = this.motion, s = this.shake || (this.shake = { b: null, q: new THREE.Quaternion(), cq: new THREE.Quaternion(), d: new V3(), to: new V3(), push: new V3() });
    s.to.set(0, 0, 0);
    if (m && performance.now() - m.t < 500 && m.g.lengthSq() > .01) {
      const g = s.d.copy(m.g).normalize();
      if (!s.b) s.b = g.clone();
      s.b.lerp(g, 1 - Math.exp(-dt / PHONE.hold)).normalize();
      const off = s.b.angleTo(g); if (off > PHONE.turn) s.b.lerp(g, 1 - PHONE.turn / off).normalize();
      g.applyQuaternion(s.q.setFromUnitVectors(s.b, DOWN)).sub(DOWN).multiplyScalar(9.8).addScaledVector(m.a, -9.8 * PHONE.shake);
      s.to.copy(g).applyQuaternion(this.cam.getWorldQuaternion(s.cq)).clampLength(0, PHONE.most);
    } else if (!m) s.b = null;
    s.push.lerp(s.to, 1 - Math.exp(-dt / (m ? PHONE.ease : .3)));
    this.springs.push.copy(s.push); this.nodes.push.copy(s.push);
  }
  frameNow(dt = 1 / 60, now = false) { this.stage.frame(this.cam, this.headBone.getWorldPosition(this.hp || (this.hp = new V3())), this.box.top + this.wr.lift, dt, now); }
  light(look, bright) {
    if (look === "auto" || ROOMS.includes(look)) { this.look = look; K.set("kosmos.momo.room", look); }
    if (bright) { this.bright = clamp(+bright || 1, .6, 1.5); K.set("kosmos.momo.bright", this.bright); }
    this.applyLook();
    if (this.ready && this.cfg?.rooms && this.roomNow() !== this.roomOn) this.relight(this.roomNow());
  }

  loop(t) {
    this.raf = requestAnimationFrame(this.loop);
    if (this.hidden || document.hidden || !this.ready) return;
    if (this.q.level === 2 && this.last && t - this.last < 30) return;
    const real = this.last ? (t - this.last) / 1000 : 1 / 60; this.last = t;
    const dt = Math.min(.05, real);
    try { this.pose(dt, t); this.draw(dt); } catch (e) { this.fail("drawing stopped (" + (e && e.message || e) + ")"); return; }
    if (this.cfg?.rooms && t - (this.roomAt || 0) > 30000) { this.roomAt = t; if (!this.relighting && this.roomNow() !== this.roomOn) this.relight(this.roomNow()); }
    this.pace(real);
  }
  draw(dt) {
    this.frameNow(dt); this.feetNow();
    if (this.step++ % 2 === 0) this.renderer.shadowMap.needsUpdate = true;
    this.tone.render(this.scene, this.cam, this.stage.now, !!this.stage.room);
  }
  pace(dt) {
    const q = this.q; if (q.done || dt > .25) return;
    q.sum += dt; if (++q.n < 150) return;
    const ms = q.sum / q.n * 1000; q.sum = q.n = 0; this.ms = ms;
    if (q.was && ms > q.was * .9) { q.level = Math.max(0, q.level - 1); q.done = true; this.size(); return; }
    if (ms > 23 && q.level < 2) { q.was = q.level === 1 ? 0 : ms; q.level++; this.size(); if (q.level === 2) q.done = true; } else q.was = 0;
  }

  pose(dt, now) {
    if (this.stage.room && this.moves.paused) return;
    const F = this.feel, M = this.moves; F.tick(dt, now, K.playing, this.lips);
    const T = this.talk, quiet = document.body.classList.contains("quiet"), room = !!this.stage.room;
    T.tick(now, dt, { F, M, audio: K.playing, state: document.getElementById("face")?.dataset.state, quiet: quiet || room, lips: this.lips }); if (room) { M.auto = false; this.closet?.tick(now); }
    const w = {}, X = { jaw: 0, down: 0, up: 0, pitch: 0, turn: 0, tilt: 0 }, head = [0, 0, 0]; let chest = 0;
    const add = (keys, k) => { if (k) for (const n in keys) if (n in X) X[n] += keys[n] * k; else w[n] = (w[n] || 0) + keys[n] * k; };
    const s = F.x, own = this.own = (this.own ?? 1) + ((M.busy && M.em.e.face.length ? .5 : 1) - (this.own ?? 1)) * (1 - Math.exp(-dt / .22)), up = x => Math.min(1.05, .42 + x * .9), burst = 1 + .18 * bell(clamp((now - F.tc - 250) / 1300, 0, 1), .25, .65);
    const C = K.playing && !K.playing.paused ? this.lips.read(K.playing) : null, en = this.en = (this.en || 0) + ((C ? clamp(C.loud[Math.min(C.T - 1, Math.max(0, Math.round((K.playing.currentTime || 0) * 100)))] * 9, 0, 1) : .55) - (this.en || 0)) * (1 - Math.exp(-dt / .28));
    add(FACE[F.e], F.w * up(s) * own * burst * (.86 + .26 * en));
    if (F.from !== F.e) add(FACE[F.from], (1 - F.w) * up(s) * own);
    const meter = now - this.voice.at < 120 && this.voice.src === (K.playing?.currentSrc || K.playing?.src) ? this.voice.v : 0;
    const Q = this.lips.at(K.playing, now, dt, meter), speaks = this.lips.audible;
    const V = this.vary || (this.vary = { e: "", i: -1, n: -1, t: 0, on: [] }), list = VARY[F.e] || [];
    if (F.e !== V.e || (speaks && F.seg?.tr && F.seg.i !== V.i && now - V.t > 1100) || now - V.t > (speaks ? 4600 : 7500)) {
      const c = list.map((_, i) => i).filter(i => F.e !== V.e || i !== V.n); V.n = c.length ? c[Math.floor(Math.random() * c.length)] : -1; V.e = F.e; V.i = F.seg?.i ?? -1; V.t = now; if (V.n >= 0 && !V.on.some(v => v.k === list[V.n])) V.on.push({ k: list[V.n], w: 0 });
    }
    for (const v of V.on) { v.w += ((v.k === list[V.n] ? 1 : 0) - v.w) * (1 - Math.exp(-dt / .24)); add(v.k, v.w * up(s) * own * (quiet ? .5 : 1)); } V.on = V.on.filter(v => v.w > .004 || v.k === list[V.n]);
    const n1 = (a, b) => Math.sin(now * a + b) * .6 + Math.sin(now * a * 2.3 + b * 3) * .4, live = speaks ? 1 : .55, lv = this.lv = (this.lv || 0) + ((speaks ? 1 : 0) - (this.lv || 0)) * (1 - Math.exp(-dt / .5));
    add({ browInnerUp: .07 * n1(.0011, 1), browOuterUpLeft: .08 * n1(.0009, 2), browOuterUpRight: .08 * n1(.00083, 5), mouthSmileLeft: .06 * lv * n1(.0007, 3), mouthSmileRight: .06 * lv * n1(.00076, 7), cheekSquint: .05 * lv * n1(.0006, 4) }, live);
    const nod = F.w * (NOD[F.e] ?? 1) + (1 - F.w) * (NOD[F.from] ?? 1), posture = (e, k) => { const p = POSE[e]; if (p) { head[1] += p[0] * k; head[2] += p[1] * k; } };
    posture(F.e, F.w * s * 1.6); if (F.from !== F.e) posture(F.from, (1 - F.w) * s * 1.6);
    for (const g of F.acc) {
      const u = (now - g.t0) / g.dur, def = ACCENT[g.name], pk = g.peak || 1;
      if (def) { const L = g.dur / 1000; add(def[0], pk * own * bell(u, Math.min(.45, def[1] / L), Math.min(.5, def[2] / L))); }
      const mv = MOVE[g.name]?.(u, pk);
      if (mv) { const k = bell(u, .1, .3); if (mv.h) for (let i = 0; i < 3; i++) head[i] += mv.h[i] * k; chest += (mv.c || 0) * k; }
    }
    const L = this.lip, talking = speaks && meter > .045, v = talking ? meter : 0;
    if (!talking) { L.j = L.r = L.h = L.w = L.peak = L.want = 0; L.rise = false; }
    const jt = clamp((v - .05) * .5, 0, .30), rt = talking ? smooth((this.voice.round - .5) / .45) * .85 : 0, to = (a, b, tau) => a + (b - a) * (1 - Math.exp(-dt / tau));
    if (v > L.peak + .06) { if (!L.rise) { L.rise = true; L.want = Math.random() * 2 - 1; } L.peak = v; } else if (v < L.peak - .08) { L.rise = false; L.peak = v; }
    L.j = to(L.j, jt, jt > L.j ? .035 : .06); L.r = to(L.r, rt, .07); L.h = to(L.h, talking && this.voice.hum ? 1 : 0, .04); L.w = to(L.w, talking ? L.want : 0, .07);
    const qm = Q ? Q.on : 0, say = this.say = to(this.say || 0, Q ? Q.on * Q.talk : 0, Q && Q.on * Q.talk > (this.say || 0) ? .04 : .16), ql = 1 - qm, shut = Q ? Q.shut * qm : 0, tuck = Q ? Q.tuck * qm : 0;
    const j = L.j * ql, r = L.r, open = clamp((j + (Q ? Q.jaw * qm : 0)) / .3, 0, 1), on = clamp(j / .05, 0, 1), hum = L.h * ql, wide = Math.max(0, L.w) * (1 - r), slim = Math.max(0, -L.w);
    const beat = clamp((j + (Q ? Q.beat * qm : 0)) / .3, 0, 1);
    const fm = this.fm || (this.fm = {}); for (const k in fm) if (!(k in w)) w[k] = 0; for (const k in w) if (/^(mouth|momo|jaw|cheek)/.test(k)) { const v = fm[k] = to(fm[k] || 0, w[k], .085); w[k] = v; if (Math.abs(v) < 1e-4) delete fm[k]; }
    const part = 1 - Math.max(shut, tuck * .7), ring = Q ? clamp((Q.puc + Q.fun) * 1.3, 0, 1) * qm : 0;
    for (const k in w) if (MOUTH.test(k)) w[k] *= (1 - .7 * clamp(j / .14, 0, 1)) * (1 - .85 * say) * part; else if (/^mouth(Smile|Dimple)|^momoSmile/.test(k)) w[k] *= (1 - .38 * open) * (1 - .25 * say) * (1 - .55 * ring) * (/Wide/.test(k) ? part : 1);
    X.jaw *= (1 - on) * (1 - say);
    if (Q) {
      const J = Q.jaw * qm * (1 - .3 * tuck) + X.jaw; X.jaw = 0; w.mouthLowerDown = (w.mouthLowerDown || 0) * (1 - say);
      add({ jawOpen: J, mouthClose: J * Math.max(shut, .75 * tuck), mouthLowerDown: Q.low * qm * part * (1 - tuck), mouthUpperUp: Q.up * qm * part + .24 * tuck, mouthStretch: Q.wide * .8 * qm * (1 - .6 * shut), mouthFunnel: Q.fun * qm * part, mouthPucker: Q.puc * qm * (1 - .35 * shut),
        mouthPress: .20 * shut, mouthRollLower: .09 * shut + .50 * tuck, mouthRollUpper: .07 * shut, tongueOut: Q.out * .36 * qm }, 1);
    }
    const tip = Q ? Q.tip * qm : 0; if (tip > 0 || this.tipped) { this.tipped = tip > 0; for (const [i, [b, q]] of this.tongue.entries()) b.quaternion.copy(q).multiply(this.tq.setFromAxisAngle(this.tx, TIP[i] * tip)); }
    add({ jawOpen: j * (1 - .35 * r) * (1 - hum) + X.jaw, mouthLowerDown: (.03 + .10 * open) * on * (1 - .7 * r), mouthUpperUp: (.06 + .16 * open) * on * (1 - .7 * r), mouthStretch: .26 * wide * on,
      mouthFunnel: (.46 * r + .10 * slim) * on, mouthPucker: (.50 * r + .12 * slim) * on, mouthPress: .4 * hum, mouthRollLower: .22 * hum, mouthClose: 0 }, 1);
    const ts = now / 1000; head[0] += -2.2 * (j + (Q ? Q.beat * qm : 0)) * nod * 2 + (talking ? 1.1 * Math.sin(ts * 2.1) * beat * nod : 0); head[1] += 1.6 * Math.sin(ts * 1.3) * beat; head[2] += 1.1 * Math.sin(ts * .9 + 1) * beat;
    if (talking) w.browInnerUp = (w.browInnerUp || 0) + .16 * clamp((v - .5) * 2, 0, 1);
    add(T.face, 1); for (let i = 0; i < 3; i++) head[i] += T.head[i];
    if (T.state === "listening") add({ browInnerUp: .16, browOuterUp: .16, mouthSmile: .14, eyeWide: .06 }, clamp((now - T.since) / 700, 0, 1));
    const rest = !speaks && !room;
    if (rest) for (const k in w) if (/^(jaw|tongue|mouth(Upper|Lower|Funnel|Pucker|Stretch|Roll|Shrug|Press|Close))/.test(k)) w[k] = 0;
    if (this.lids) { const u = (now - this.lids.t0) / this.lids.dur; if (u > 1) this.lids = null; else add({ eyeBlink: this.lids.k, cheekSquint: .3 * this.lids.k }, bell(u, .22, .4)); }
    if (this.touchKick) { const C = this.touchKick, u = (now - C.t0) / 900; if (u > 1) this.touchKick = null; else { const k = bell(u, .2, .5) * C.k; head[2] += 6 * C.side * k; head[1] += 3 * C.side * k; head[0] -= 5 * C.up * k; } }
    head[0] += X.pitch; head[1] += X.turn; head[2] += X.tilt;
    this.H = (this.H || [0, 0, 0]).map((a, i) => to(a, head[i], .075)); this.P = to(this.P || 0, T.push || 0, .12);
    const out = {};
    for (const n in w) for (const k of this.keys(n)) out[k] = (out[k] || 0) + w[n];
    for (const k in out) { const m = MAX[k.replace(/(Left|Right)$/, "")] ?? 1, v = out[k] / m; out[k] = m * Math.max(0, v < .86 ? v : 1 - .14 * Math.exp(-(v - .86) / .3)); }
    const e = this.eye || (this.eye = new V3()), G = this.glance && now < this.glance.until ? this.glance : T.gaze ? { x: T.gaze[0], y: T.gaze[1] } : null;
    M.extraFace = out; M.talk = rest ? 1 : Math.max(clamp(j / .08, 0, 1) * .8, say * .95); M.shoes = this.wr.shoePose || {}; M.eye = this.cam.getWorldPosition(e); M.look = [G ? G.x : 0, (G ? G.y : 0) - X.down + X.up];
    M.energy = (.85 + .4 * A.EMOTIONS[F.e][1]) * (quiet ? .6 : 1);
    M.extraTurn = { neck1: this.H.map(x => x * .25), neck2: this.H.map(x => x * .25), head: this.H.map(x => x * .5), spine4: [-.5 * chest + T.lean * .6 + 1.5 * this.P, this.H[1] * .12, this.H[2] * .14], spine3: [T.lean * .4 + .8 * this.P, this.H[1] * .08, 0] };
    M.lift = this.wr.lift;
    M.update(dt);
    const b = F.body; this.blush.value.set(clamp(b.blush * .75 + b.flush * .4 + (F.e === "shy" || F.e === "love" ? .12 * s : 0), 0, .8), clamp(b.redness * .5, 0, .5));
    this.holder.updateMatrixWorld(true);
    if (!this.fixed) this.shook(dt);
    this.springs.update(dt);
    this.nodes?.update(dt);
    this.face.update();
  }
  keys(n) {
    const m = this.kn || (this.kn = new Map()); let k = m.get(n);
    if (!k) { k = this.names.has(n) ? [n] : this.names.has(n + "Left") ? [n + "Left", n + "Right"] : []; m.set(n, k); if (!k.length) console.warn("Momo: no face key", n); }
    return k;
  }
}

if (!K.momo3d) K.momo3d = new Momo();
export default K.momo3d;
