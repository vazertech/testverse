import { Puppet, setLightAdjust, lightAdjust } from "./puppet.js?v=35";

export const FACE = {
  soft: "F23", love: "F41", happy: "F10", giggle: "F24", excited: "F39", celebrate: "F11", pouty: "F22", sad: "F22",
  worried: "F22", sleepy: "F23", offline: "F23", reconnecting: "F23", thinking: "F23", listening: "F23", confused: "F22",
  dizzy: "F22", surprised: "F39", shy: "F41", flustered: "F24", curious: "F23", relieved: "F50", wink: "F25",
  winkRight: "F25", cheeky: "F25", smug: "F25", proud: "F10", angry: "F22", annoyed: "F22", eyeRoll: "F23",
  deadpan: "F23", acknowledged: "F50",
};
export const FRONT_FACE = {
  angry: "F55", annoyed: "F49", pouty: "F57", eyeRoll: "F03", deadpan: "F03", sad: "F57", worried: "F22",
  confused: "F22", dizzy: "F22", surprised: "F13", thinking: "F42", curious: "F31", listening: "F42",
};
const ENGAGE = new Set(["listening", "thinking"]);
export const TOUCHED = {
  headpat: "F83", headstroke: "F83", praise: "F41", cheekpull: "F81", cheekpoke: "F82", cheekstroke: "F41",
  noseboop: "F85", chinrub: "F84", earpoke: "F24", eyepoke: "F24", tease: "F25",
};
const TOUCHED_LEFT = { cheekpull: "F88", cheekpoke: "F89" };

export const MOUTH_SHAPE = { A: "closed", B: "slight", C: "ee", D: "aa", E: "o", F: "oo", G: "ff", H: "aa", X: "closed" };
const mouth = {
  audio: null, cues: new Map(),
  source(u) {
    if (/^\/audio\/reply\/reply_\d+\.ogg$/.test(u.pathname)) return u.pathname + "/mouth";
    if (/^\/api\/desk\/voice\/sessions\/[^/]+\/audio\/[^/]+$/.test(u.pathname)) return u.pathname + "/mouth" + u.search;
    if (/^\/static\/desk-prompts\/[\w-]+\.mp3$/.test(u.pathname)) return u.pathname.replace(/\.mp3$/, ".mouth2.json");
    return null;
  },
  want(url, audio) {
    if (audio) this.audio = audio;
    if (document.getElementById("face")?.dataset.style !== "photo") return;
    let u;
    try { u = new URL(url, location.href); } catch (_) { return; }
    const src = u.origin === location.origin && this.source(u);
    let got = Promise.resolve(this.cues.get(u.href) || null);
    if (src && !this.cues.has(u.href)) {
      this.cues.set(u.href, null);
      if (this.cues.size > 60) this.cues.delete(this.cues.keys().next().value);
      got = fetch(src).then((r) => (r.ok ? r.json() : null)).then((d) => {
        const c = Array.isArray(d) ? d : d?.cues;
        if (c?.length) this.cues.set(u.href, c);
        return c?.length ? c : null;
      }).catch(() => null);
    }
    if (u.origin === location.origin && this.rig?.p) talkface.want(u.href, this.rig.p, got);
  },
  now(a = this.audio) {
    const c = a && this.cues.get(a.currentSrc || a.src);
    if (!c) return null;
    const t = a.currentTime + 0.04;
    if (t < c[0][0]) return "X";
    let lo = 0, hi = c.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (c[mid][0] <= t) lo = mid; else hi = mid - 1; }
    return c[lo][1];
  },
};
window.MooPhotoMouth = mouth;

const TF_AHEAD = 4, TF_LATE = 8;
const talkface = {
  on: false, wait: 2500, sent: new Map(), clips: new Map(), stats: { clips: 0, frames: 0, late: 0, failed: 0 },
  state() {
    fetch("/api/talkface").then((r) => (r.ok ? r.json() : null)).then((d) => {
      this.on = !!d?.on; this.wait = d?.wait_ms ?? 2500;
    }).catch(() => { this.on = false; });
  },
  async source(p) {
    const s = p.talkSource();
    if (!s) return null;
    if (!this.sent.has(s.key)) {
      const send = async (c, t) => fetch(`/api/talkface/source?key=${encodeURIComponent(s.key)}${t ? "&teeth=1" : ""}`,
        { method: "POST", body: await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.93)) });
      if (!(await send(s.canvas)).ok) return null;
      if (s.teeth) await send(s.teeth, true).catch(() => null);
      this.sent.set(s.key, true);
    }
    return s;
  },
  want(href, p, cues = null) {
    if (!this.on || this.clips.has(href)) return;
    const c = { frames: [], bmp: new Map(), pending: new Set(), M: null, done: false, failed: false };
    c.ready = new Promise((ok) => { c.fire = ok; });
    this.clips.set(href, c);
    while (this.clips.size > 8) {
      const [k, old] = this.clips.entries().next().value;
      for (const b of old.bmp.values()) b.close();
      this.clips.delete(k);
    }
    this.stats.clips++;
    (async () => {
      const s = await this.source(p);
      if (!s) throw new Error("source");
      c.look = s.look;
      const clip = await (await fetch(href)).blob();
      const cl = await Promise.race([cues, new Promise((ok) => setTimeout(() => ok(null), 1500))]).catch(() => null);
      const cq = cl?.length ? "&cues=" + encodeURIComponent(cl.map(([t, x]) => `${(+t).toFixed(2)}${x}`).join(",")) : "";
      const r = await fetch(`/api/talkface/render?key=${encodeURIComponent(s.key)}${cq}`, { method: "POST", body: clip });
      if (r.status === 409) this.sent.delete(s.key);
      if (!r.ok || !r.body) throw new Error(`render ${r.status}`);
      const rd = r.body.getReader();
      let buf = new Uint8Array(0);
      for (;;) {
        const { value, done } = await rd.read();
        if (value) { const b = new Uint8Array(buf.length + value.length); b.set(buf); b.set(value, buf.length); buf = b; }
        while (buf.length >= 4) {
          const n = new DataView(buf.buffer, buf.byteOffset, 4).getUint32(0, true);
          if (n === 0) { c.done = true; break; }
          if (buf.length < 4 + n) break;
          const part = buf.slice(4, 4 + n);
          buf = buf.slice(4 + n);
          if (!c.M) { const h = JSON.parse(new TextDecoder().decode(part)); c.M = h.M; c.size = h.size; c.fps = h.fps; c.n = h.n; }
          else { c.frames.push(new Blob([part], { type: "image/jpeg" })); this.stats.frames++; if (c.frames.length === TF_LATE) c.fire(true); }
        }
        if (done || c.done) break;
      }
    })().catch(() => { c.failed = true; this.stats.failed++; }).finally(() => { c.done = true; c.fire(c.frames.length > 0); });
  },
  ready(href) {
    const c = this.on && this.clips.get(href);
    if (!c) return null;
    return Promise.race([c.ready, new Promise((ok) => setTimeout(ok, this.wait))]);
  },
  async settle(a) {
    const c = a && this.clips.get(a.currentSrc || a.src), wait = window.realSetTimeout || setTimeout;
    if (!c) return;
    await c.ready;
    const i = Math.floor(a.currentTime * (c.fps || 25));
    while (!c.done && c.frames.length <= i) await new Promise((ok) => wait(ok, 15));
    if (i < c.frames.length && !c.bmp.has(i)) {
      const b = await createImageBitmap(c.frames[i]);
      if (c.bmp.has(i)) b.close(); else c.bmp.set(i, b);
    }
  },
  draw(p, a) {
    const c = a && !a.paused && this.clips.get(a.currentSrc || a.src);
    if (!c || c.failed || !c.M) { p.setTalkFace(null); return false; }
    const i = Math.floor(a.currentTime * c.fps);
    for (let j = i; j < i + TF_AHEAD && j < c.frames.length; j++) {
      if (c.bmp.has(j) || c.pending.has(j)) continue;
      c.pending.add(j);
      createImageBitmap(c.frames[j]).then((b) => { c.pending.delete(j); c.bmp.set(j, b); }, () => c.pending.delete(j));
    }
    let k = Math.min(i, c.n - 1);
    while (k > i - TF_LATE && k >= 0 && !c.bmp.has(k)) k--;
    for (const [j, b] of c.bmp) if (j < k) { b.close(); c.bmp.delete(j); }
    if (k !== i && i < c.n) this.stats.late++;
    if (i >= c.n || k < 0 || !c.bmp.has(k)) { p.setTalkFace(null); return false; }
    p.setTalkFace({ img: c.bmp.get(k), M: c.M, size: c.size, look: c.look });
    return true;
  },
};
mouth.ready = (href) => talkface.ready(href);
window.MooTalkface = talkface;

class PhotoRig {
  constructor(face) {
    this.face = face; this.reduced = false; this.framing = "closeup"; this.side = false; this.name = "soft";
    this.lineOn = false; this.touching = null;
    this.canvas = document.getElementById("photo");
    mouth.rig = this;
    talkface.state(); setInterval(() => talkface.state(), 60000);
    const body = new URLSearchParams(location.search).get("body") === "clip" ? "clip" : "still";
    this.p = new Puppet(this.canvas, { assets: "/static/puppet-assets/", fps: 24, maxDpr: 2.5, framing: "bust", body });
    this.ready = this.p.init().then(() => this.p.followClock()).then(() => { this.set(this.name); return true; }, (e) => {
      console.warn("photo face: no pictures on this Moo", e);
      this.missing();
      return false;
    });
  }

  missing() {
    const select = document.getElementById("style-select"), option = select?.querySelector('option[value="photo"]');
    if (option) { option.disabled = true; option.textContent = "Photo · not installed on this Moo"; }
    if (this.face.dataset.style === "photo") { this.face.dataset.style = "frieren"; if (select) select.value = "frieren"; }
  }

  faceFor(name) { return (this.p.frontOf(this.p.home) && FRONT_FACE[name]) || FACE[name]; }

  set(name) {
    this.name = name || "soft";
    this.p.engage(ENGAGE.has(this.name));
    if (!this.touching) this.p.setExpression(this.faceFor(this.name) || FACE.soft);
  }

  gazeTo() { this.p.glance(null); }

  blink() { this.p.blink(); }

  speak(v, round = 0, hum = false) {
    const on = this.face.classList.contains("talk");
    if (on !== this.p.talking) this.p.talk(on);
    if (!on) { this.p.setTalkFace(null); return; }
    talkface.draw(this.p, mouth.audio);
    const shape = mouth.now();
    if (shape === null) this.p.mouth(v, 2600 - 1900 * round, hum);
    else this.p.viseme(MOUTH_SHAPE[shape] ?? null);
  }

  line(v, mood, player = null) {
    if (v === null) { if (this.lineOn) { this.lineOn = false; this.p.talk(false); this.set(this.name); } return; }
    if (!this.lineOn) { this.lineOn = true; this.p.talk(true); if (this.faceFor(mood)) this.p.setExpression(this.faceFor(mood), { overlay: false }); }
    if (player) mouth.want(player.src);
    const shape = player ? mouth.now(player) : null;
    if (shape === null) this.p.mouth(v, 1500);
    else this.p.viseme(MOUTH_SHAPE[shape] ?? null);
  }

  touch(kind, side) {
    const t = (side === "left" && TOUCHED_LEFT[kind]) || TOUCHED[kind], f = t && this.p.has(t);
    clearTimeout(this.backT);
    this.touching = kind;
    this.p.spinHome();
    if (f && this.p.expr !== f) this.p.setExpression(f);
  }

  releaseTouch(hold = 0) {
    if (!this.touching) return;
    clearTimeout(this.backT);
    this.backT = setTimeout(() => { this.touching = null; this.set(this.name); }, 1500 + Math.min(hold, 1200));
  }

  spin(dx, dy, phase) {
    if (phase === "end") { if (this.spinning) this.p.spinRelease(); this.spinning = false; return false; }
    if (!this.spinning) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < 1.2 * Math.abs(dy) || this.touching || !this.p.spinReady()) return false;
      this.spinning = true; this.spinX0 = dx; this.p.spinGrab();
    }
    this.p.spinDrag(dx - this.spinX0);
    return true;
  }

  frameView(mode) { this.framing = mode === "full" ? "full" : "closeup"; this.reframe(); }
  sideView(on) { this.side = !!on; this.reframe(); }
  reframe() { this.p.framing = this.side ? "photo" : this.framing === "full" ? "full" : "bust"; }

  setResting(value) {
    if (value) this.p.stop();
    else if (!this.p.raf && this.p.look) { this.p.start(); this.p.followClock(); }
  }

  point(clientX, clientY) {
    const q = this.p.toImage(clientX, clientY), L = this.p.look;
    if (!q || !L) return { x: -999, y: -999, zone: "background" };
    const a = L.meta.anchors, u = this.p.unit(), k = 138 / Math.max(1, a.eye_r[0] - a.eye_l[0]);
    const d = (p) => Math.hypot(q.x - p[0], q.y - p[1]) / u, side = q.x < a.nose[0] ? "left" : "right";
    const eyeY = (a.eye_l[1] + a.eye_r[1]) / 2, half = (a.eye_r[0] - a.eye_l[0]) / u;
    let zone = "background";
    if (d(a.nose) < 0.9) zone = "nose";
    else if (d(a.mouth) < 1.1 || d(a.chin) < 1.4) zone = "chin";
    else if (Math.min(d(a.cheek_l), d(a.cheek_r)) < 1.6) zone = "cheek-" + side;
    else if (Math.min(d(a.eye_l), d(a.eye_r)) < 1.3) zone = "eye-" + side;
    else if (q.y < eyeY - 0.8 * u && q.y > a.head_top[1] - 2.5 * u && Math.abs(q.x - a.head_top[0]) < 0.9 * half * u) zone = "head";
    else if (q.y > eyeY - u && q.y < a.nose[1] + u && Math.abs(q.x - a.nose[0]) / u > 0.7 * half && Math.abs(q.x - a.nose[0]) / u < 1.15 * half) zone = "ear-" + side;
    else if (q.y > a.chin[1] + 1.2 * u && Math.abs(q.x - a.nose[0]) / u < 1.6 * half) zone = "body";
    return { x: 345 + (q.x - a.nose[0]) * k, y: 448 + (q.y - a.nose[1]) * k, zone };
  }

  audit() { return { look: this.p.look?.id, expr: this.p.expr, slot: this.p.slot, framing: this.p.framing, fps: this.p.stats.fps, crop: this.p.crop }; }

  destroy() { clearTimeout(this.backT); this.p.stop(); this.p.talk(false); const c = this.canvas; c.getContext("2d").clearRect(0, 0, c.width, c.height); }
}

window.MooPhotoRig = PhotoRig;

const LIGHT_KEY = "moo.desk.light";
const LIGHT_NAMES = { "warm-lamp": "warm lamp", candle: "candlelight", "phone-glow": "phone glow", "morning-sun": "morning sun", "golden-hour": "golden hour" };
try { setLightAdjust(JSON.parse(localStorage.getItem(LIGHT_KEY) || "{}")); } catch { /* none kept */ }
const light = {
  get: lightAdjust,
  set(o) { setLightAdjust(o); try { localStorage.setItem(LIGHT_KEY, JSON.stringify(lightAdjust())); } catch { /* private mode */ } },
  reset() { light.set({ bright: 1, edge: 1, colour: 1 }); },
  now() {
    const p = mouth.rig?.p;
    if (!p?.look) return null;
    const f = p.filterFor(p.look, p.filterOverride === undefined ? p.slotFilter : p.filterOverride);
    return { id: f || null, name: f ? LIGHT_NAMES[f] || f : null };
  },
};
window.MooDeskLight = light;
{
  const $ = (id) => document.getElementById(id), ids = { bright: "light-bright", edge: "light-edge", colour: "light-colour" };
  const show = () => {
    const a = light.get(), n = light.now(), photo = document.getElementById("face")?.dataset.style === "photo";
    $("light-block").hidden = !photo;
    for (const k in ids) $(ids[k]).value = a[k];
    $("light-now").textContent = !n ? "The time of day picks it; you set the rest."
      : n.id ? "The time of day picks it: " + n.name + " now. You set the rest." : "This look has its own light now.";
  };
  if ($("light-block")) {
    for (const k in ids) $(ids[k]).addEventListener("input", (e) => light.set({ [k]: e.target.value }));
    $("light-reset").addEventListener("click", () => { light.reset(); show(); });
    $("settings-button")?.addEventListener("click", show);
    $("style-select")?.addEventListener("change", () => setTimeout(show, 0));
    show();
  }
}
