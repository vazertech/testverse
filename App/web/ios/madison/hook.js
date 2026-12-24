(() => {
  "use strict";
  const ME = "momo3d", MOO = "moo3d", SRC = "/ios/madison/momo.js?v=113", $ = id => document.getElementById(id);
  const she = who => who === MOO ? "Moo" : "Momo";
  let asked = false, why = "", tries = 0;
  let want = ME, away = false;
  const need = () => {
    if (asked) return; asked = true;
    const s = document.createElement("script");
    s.type = "module"; s.src = SRC + (tries++ ? "&again=" + tries : ""); s.onerror = () => K.fallback($("face")?.dataset.style || ME, "Her 3D code didn’t open in the app.");
    document.head.appendChild(s);
    setTimeout(() => { if (!K.momo3d) K.fallback($("face")?.dataset.style || ME, why || "Her 3D code didn’t start in the app."); }, 15000);
  };
  addEventListener("error", e => {
    if (/momo\.js/.test(e.filename || "") && !K.momo3d?.ready) K.fallback($("face")?.dataset.style || ME, "Her 3D code stopped: " + String(e.message || "").slice(0, 200) + " (" + e.lineno + ":" + e.colno + ")");
  });
  const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
  const K = window.KosmosFace = {
    momo3d: null, rig: null, touch: null, playing: null, events: [], listeners: new Set(), post,
    on(f) { this.listeners.add(f); for (const ev of this.events) { try { f(ev); } catch (_) {} } },
    emit(ev) {
      this.events.push(ev); if (this.events.length > 40) this.events.shift();
      for (const f of this.listeners) { try { f(ev); } catch (_) {} }
    },
    get(k) { try { return window.MooDesk?.getItem ? window.MooDesk.getItem(k) : localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { if (window.MooDesk?.setItem) window.MooDesk.setItem(k, String(v)); else localStorage.setItem(k, String(v)); } catch (_) {} },
    fallback(name, reason) {
      if (!this.momo3d) asked = false;
      if (name === "photo" || $("face")?.dataset.style !== name) return;
      why = reason || she(name) + " couldn’t load.";
      away = true; wear("photo");
      note(she(name) + "’s 3D didn’t load. " + why);
    },
    trouble(say) { why = say; this.tell(); },
    tell() { clearTimeout(this.telling); this.telling = setTimeout(() => post({ momo: window.KosmosCall.state() }), 40); },
  };
  const current = () => {
    const who = $("face")?.dataset.style;
    return who === "photo" || who === MOO ? who : ME;
  };
  const wear = who => {
    const face = $("face"), sel = $("style-select");
    if (face && face.dataset.style !== who) face.dataset.style = who;
    if (sel) sel.value = who;
  };
  let noted, noting;
  const note = text => {
    clearTimeout(noting);
    const face = $("face");
    if (!text || !face) { noted?.remove(); noted = null; return; }
    if (!noted) { noted = document.createElement("div"); noted.id = "kosmos-face-note"; noted.setAttribute("role", "status"); }
    noted.textContent = text + " Showing Moo’s pictures.";
    face.appendChild(noted);
    noting = setTimeout(note, 12000);
  };

  window.KosmosCall = {
    state() {
      const m = K.momo3d, v = m?.stage?.v, L = window.MooDeskLight?.get?.() || {}, w = document.body?.dataset.wake || "", who = current(), model = who !== "photo" && (!m?.identity || m.identity === who);
      return {
        who, want, ready: model && !!m?.ready, why: why || (who === ME && m?.closet?.makeup?.why) || "",
        view: model ? m?.stage?.room?.back.m || v?.m || "waist" : K.rig?.framing === "full" ? "full" : "face",
        moved: !!v && model && (Math.abs(v.z - 1) > .02 || Math.hypot(v.x, v.y) > .01 || Math.abs(Math.sin(v.t / 2)) > .02),
        look: m?.lookShown?.() || "auto", rooms: who === ME ? m?.roomList?.() || [] : [], bright: m?.bright || +K.get("kosmos.momo.bright") || 1,
        light: [+L.bright || 1, Number.isFinite(+L.edge) ? +L.edge : 1, Number.isFinite(+L.colour) ? +L.colour : 1],
        captions: K.get("kosmos.video.cc") !== "0",
        quiet: !!$("motion-toggle")?.checked, awake: !!$("always-active")?.checked,
        taught: !!w && w !== "untrained", wake: $("wake-toggle")?.textContent === "Mute Momo",
        room: who === ME && m?.closet ? m.closet.state() : null,
      };
    },
    set(key, val) {
      const m = K.momo3d, c = current() === ME && !m?.fixed ? m?.closet : null;
      if (key === "who") {
        want = val === MOO ? MOO : ME; away = false; why = ""; note();
        K.set("kosmos.video.model", want); K.set("kosmos.video.rest", "0");
        wear(want);
      }
      else if (key === "view") { if (current() !== "photo") m?.frameView(val); else K.rig?.frameView?.(val === "full" ? "full" : "closeup"); }
      else if (key === "reset") m?.stage?.reset();
      else if (key === "look") m?.light(val); else if (key === "bright") m?.light(null, val);
      else if (key === "light") window.MooDeskLight?.set?.({ bright: val[0], edge: val[1], colour: val[2] });
      else if (key === "lightReset") window.MooDeskLight?.reset?.();
      else if (key === "captions") { K.set("kosmos.video.cc", val ? "1" : "0"); document.documentElement.classList.toggle("kosmos-nocc", !val); }
      else if (key === "quiet") flip("motion-toggle", !!val); else if (key === "awake") flip("always-active", !!val);
      else if (key === "wake") { if (($("wake-toggle")?.textContent === "Mute Momo") !== !!val) $("wake-toggle")?.click(); }
      else if (key === "teach") $("retrain")?.click(); else if (key === "forget") $("forget-voice")?.click();
      else if (key === "room") { if (val) c?.enter(+val); else c?.leave(); }
      else if (key === "tab") c?.go(val); else if (key === "wear") c?.wear(val[0], val[1]);
      else if (key === "libraryEmote") return c?.library(val) || "";
      else if (key === "releasePose") c?.release();
      else if (key === "pausePose") c?.pause(val);
      else if (key === "poseMode") c?.playback(val);
      else if (key === "refreshFit" && c) m?.refreshFit?.();
      else if (key === "shuffle") c?.shuffle(); else if (key === "first") c?.reset();
      K.tell();
    },
  };

  const realFetch = window.fetch.bind(window);
  const wait = (ms, signal) => new Promise((resolve, reject) => {
    const stop = () => { clearTimeout(timer); reject(new DOMException("Call interrupted", "AbortError")); };
    const timer = setTimeout(() => { signal?.removeEventListener("abort", stop); resolve(); }, ms);
    if (signal?.aborted) stop(); else signal?.addEventListener("abort", stop, { once: true });
  });
  const sendTurn = async (url, init) => {
    let r = await realFetch(url, init);
    for (let n = 0; r.status === 409 && n < 12; n++) {
      const error = await r.clone().json().catch(() => null);
      if (error?.detail !== "Desk is already responding") break;
      await wait(Math.min(120 * 2 ** n, 1500), init.signal);
      r = await realFetch(url, init);
    }
    return r;
  };

  const event = block => {
    const body = block.split("\n").filter(l => l.startsWith("data:")).map(l => l.slice(5).trimStart()).join("\n");
    if (!body) return false;
    try {
      const ev = JSON.parse(body);
      if (ev.type === "final" || ev.type === "audio") K.emit(ev);
      return ev.type === "done";
    } catch (_) { return false; }
  };
  const reply = (r, signal) => {
    const reader = r.body.getReader(), dec = new TextDecoder();
    let buf = "", closed = false, controller;
    const finish = (cancel, error) => {
      if (closed) return;
      closed = true; signal?.removeEventListener("abort", abort);
      if (cancel) reader.cancel().catch(() => {});
      reader.releaseLock();
      if (error) controller.error(error);
    };
    const abort = () => finish(true, new DOMException("Call interrupted", "AbortError"));
    const body = new ReadableStream({
      start(c) {
        controller = c;
        if (signal?.aborted) abort(); else signal?.addEventListener("abort", abort, { once: true });
      },
      async pull(c) {
        try {
          const { done, value } = await reader.read();
          if (closed) return;
          if (done) {
            buf += dec.decode(); if (buf.trim()) event(buf);
            c.close(); finish(false); return;
          }
          buf = (buf + dec.decode(value, { stream: true })).replace(/\r\n/g, "\n");
          c.enqueue(value);
          let i;
          while ((i = buf.indexOf("\n\n")) >= 0) {
            const end = event(buf.slice(0, i)); buf = buf.slice(i + 2);
            if (end) { c.close(); finish(true); return; }
          }
        } catch (e) { finish(true, e); }
      },
      cancel() { finish(true); }
    });
    return new Response(body, { status: r.status, statusText: r.statusText, headers: r.headers });
  };
  window.fetch = async (input, init) => {
    const url = String(input && input.url || input);
    const route = /\/api\/desk\/voice\/sessions\/[^/?]+\/(send|live)(?:\?|$)/.exec(url)?.[1];
    const r = route === "send" && typeof input === "string" && init?.method === "POST" && typeof init.body === "string"
      ? await sendTurn(input, init) : await realFetch(input, init);
    if (route && r.ok && r.body) return reply(r, init?.signal ?? input?.signal);
    try {
      if (r.ok && /\/api\/desk\/voice\/sessions\/[^/?]+\/hello/.test(url)) r.clone().json().then(t => { if (t?.url) K.emit({ type: "line", url: t.url, text: String(t.text || "") }); }).catch(() => {});
      if (r.ok && /\/api\/desk\/voice\/sessions\/[^/?]+\/transcribe/.test(url)) r.clone().json().then(t => { if (t && t.accepted === true && t.text) K.emit({ type: "heard", text: String(t.text) }); }).catch(() => {});
    } catch (_) {}
    return r;
  };

  const watched = new WeakSet(), play = HTMLMediaElement.prototype.play;
  const voice = src => /\/(?:api\/desk\/voice\/sessions\/[^/]+\/audio\/|static\/desk-prompts\/(?!sfx-)|audio\/reply\/)/.test(src);
  HTMLMediaElement.prototype.play = function () {
    if (this instanceof HTMLAudioElement && !watched.has(this)) {
      watched.add(this);
      const clear = () => { if (K.playing === this) K.playing = null; };
      for (const name of ["pause", "waiting", "seeking", "ended", "emptied", "error", "abort"]) this.addEventListener(name, clear);
      this.addEventListener("playing", () => {
        if (!this.paused && !this.ended && voice(this.currentSrc || this.src)) K.playing = this;
        else clear();
      });
    }
    return play.apply(this, arguments);
  };

  let Recorder;
  Object.defineProperty(window, "MooMicrophone", {
    configurable: true, get: () => Recorder,
    set(Mic) {
      Recorder = class extends Mic {
        async stop() {
          const context = this.ctx, closed = super.stop();
          if (!context) return closed;
          let timer;
          try { await Promise.race([closed, new Promise(resolve => { timer = setTimeout(resolve, 650); })]); }
          finally { clearTimeout(timer); }
        }
      };
    }
  });

  const live = face => face?.dataset.style === ME || face?.dataset.style === MOO;
  const wrap = Cls => {
    if (!Cls || Cls.__kosmos) return Cls;
    const p = Cls.prototype, frame = p.frame;
    p.frame = function (now) {
      K.rig = this;
      if (live(this.face)) {
        this.raf = requestAnimationFrame(this.frame);
        if (this.legacy) { this.legacy.destroy(); this.legacy = null; }
        if (this.photo) { this.photo.destroy(); this.photo = null; }
        K.momo3d?.show(this.face);
        return;
      }
      K.momo3d?.hide();
      return frame.call(this, now);
    };
    for (const name of ["speak", "set", "blink", "touch", "releaseTouch", "gazeTo"]) {
      const o = p[name];
      if (typeof o !== "function") continue;
      p[name] = function (...a) {
        if (this.face?.dataset.style === MOO && (name === "touch" || name === "releaseTouch")) return;
        const r = o.apply(this, a);
        if (live(this.face)) { try { K.momo3d?.[name]?.(...a); } catch (_) {} }
        return r;
      };
    }
    Cls.__kosmos = true;
    return Cls;
  };
  let Ref, Touch;
  Object.defineProperty(window, "MooReferenceRig", { configurable: true, get: () => Ref, set: v => { Ref = wrap(v); } });
  Object.defineProperty(window, "MooFaceTouch", { configurable: true, get: () => Touch, set: v => { if (v?.bind) { const b = v.bind; v.bind = o => { K.touch = o; return b(o); }; } Touch = v; } });

  addEventListener("DOMContentLoaded", () => {
    const face = $("face"), select = $("style-select");
    if (!face || !select) return;
    for (const o of [...select.options]) if (o.value !== "photo") o.remove();
    for (const who of [MOO, ME]) { const o = document.createElement("option"); o.value = who; o.textContent = she(who); select.insertBefore(o, select.firstChild); }
    const saved = K.get("kosmos.video.model");
    const crashed = +(new URLSearchParams(location.search).get("stopped") || 0) >= 2;
    want = saved === MOO || saved === "photo" ? MOO : ME;
    if (saved !== want) K.set("kosmos.video.model", want);
    if (crashed) K.set("kosmos.video.rest", "1");
    if (crashed || K.get("kosmos.video.rest") === "1") { away = true; why = "The phone stopped her 3D twice in two minutes."; }
    wear(away ? "photo" : want);
    if (away) note(why);
    const mark = () => {
      const s = face.dataset.style;
      if (s === "photo" ? !away : !live(face)) return wear(away ? "photo" : want);
      document.documentElement.classList.toggle("kosmos-" + ME, live(face));
      if (live(face)) { need(); face.setAttribute("aria-label", she(s) + ", live. Drag to turn, pinch to zoom."); }
      K.tell();
    };
    const css = document.createElement("style");
    css.textContent = "html.kosmos-nocc #cap{display:none!important}"
      + "#kosmos-face-note{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:6;box-sizing:border-box;width:max-content;max-width:min(80vw,340px);"
      + "padding:13px 18px;border-radius:20px;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);"
      + "color:#fff;font:600 15px/1.35 -apple-system,system-ui,sans-serif;text-align:center;pointer-events:none}";
    document.head.appendChild(css);
    document.documentElement.classList.toggle("kosmos-nocc", K.get("kosmos.video.cc") === "0");
    new MutationObserver(mark).observe(face, { attributes: true, attributeFilter: ["data-style"] });
    new MutationObserver(() => K.tell()).observe(document.body, { attributes: true, attributeFilter: ["data-wake"] });
    mark();
  });
})();
