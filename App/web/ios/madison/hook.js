(() => {
  "use strict";
  const ME = "momo3d", MOO = "moo3d", SRC = "/ios/madison/momo.js?v=112", $ = id => document.getElementById(id);
  let asked = false, why = "", tries = 0;
  const need = () => {
    if (asked) return; asked = true;
    const s = document.createElement("script");
    s.type = "module"; s.src = SRC + (tries++ ? "&again=" + tries : ""); s.onerror = () => K.fallback($("face")?.dataset.style || ME, "Momo’s own code didn’t open in the app.");
    document.head.appendChild(s);
    setTimeout(() => { if (!K.momo3d) K.fallback($("face")?.dataset.style || ME, why || "Momo’s own code didn’t start in the app."); }, 15000);
  };
  addEventListener("error", e => {
    if (/momo\.js/.test(e.filename || "") && !K.momo3d?.ready) K.fallback($("face")?.dataset.style || ME, "Momo’s code stopped: " + String(e.message || "").slice(0, 200) + " (" + e.lineno + ":" + e.colno + ")");
  });
  const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
  const K = window.KosmosFace = {
    mooAvailable: false, momo3d: null, rig: null, touch: null, playing: null, events: [], listeners: new Set(), post,
    on(f) { this.listeners.add(f); for (const ev of this.events) { try { f(ev); } catch (_) {} } },
    emit(ev) {
      this.events.push(ev); if (this.events.length > 40) this.events.shift();
      for (const f of this.listeners) { try { f(ev); } catch (_) {} }
    },
    get(k) { try { return window.MooDesk?.getItem ? window.MooDesk.getItem(k) : localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { if (window.MooDesk?.setItem) window.MooDesk.setItem(k, String(v)); else localStorage.setItem(k, String(v)); } catch (_) {} },
    fallback(name, reason) {
      if (!this.momo3d) asked = false;
      if (name === "photo") return;
      if ($("face")?.dataset.style !== name) return;
      if (name === MOO) {
        this.mooAvailable = false;
        K.set("kosmos.video.model", "photo");
        $("style-select")?.querySelector?.('option[value="moo3d"]')?.remove();
      }
      why = reason || "Momo couldn’t load."; wear("photo");
    },
    trouble(say) { why = say; this.tell(); },
    tell() { clearTimeout(this.telling); this.telling = setTimeout(() => post({ momo: window.KosmosCall.state() }), 40); },
  };
  const current = () => {
    const who = $("face")?.dataset.style;
    return who === "photo" || (who === MOO && K.mooAvailable) ? who : ME;
  };
  const wear = who => {
    const face = $("face"), sel = $("style-select");
    if (face && face.dataset.style !== who) face.dataset.style = who;
    if (sel) sel.value = who;
  };
  let choices = 0;
  async function discover(restore = false) {
    if (K.mooAvailable || K.probing) return;
    K.probing = true;
    const epoch = choices;
    const abort = new AbortController(), timeout = setTimeout(() => abort.abort(), 9000);
    try {
      const r = await fetch("/api/avatar/moo.json", { cache: "no-store", signal: abort.signal });
      if (!r.ok) return;
      let bytes = await r.arrayBuffer();
      if (new Uint8Array(bytes)[0] === 31) bytes = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
      const data = JSON.parse(new TextDecoder().decode(bytes));
      if (!data?.cfg?.looks || !data.moves?.rest || !data.light) return;
      K.mooAvailable = true;
      const option = document.createElement("option");
      option.value = MOO; option.textContent = "Moo 3D";
      $("style-select")?.appendChild(option);
      if (restore && choices === epoch && current() === "photo") wear(MOO);
      K.tell();
    } catch (_) {
    } finally { clearTimeout(timeout); K.probing = false; }
  }

  window.KosmosCall = {
    state() {
      const m = K.momo3d, v = m?.stage?.v, L = window.MooDeskLight?.get?.() || {}, w = document.body?.dataset.wake || "", who = current(), model = who !== "photo" && (!m?.identity || m.identity === who);
      return {
        who, mooAvailable: K.mooAvailable, ready: model && !!m?.ready, why: why || (who === ME && m?.closet?.makeup?.why) || "",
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
        ++choices;
        const pick = val === MOO ? (K.mooAvailable ? MOO : "photo") : val === "photo" ? "photo" : ME;
        why = "";
        K.set("kosmos.video.model", pick);
        wear(pick);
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

  const live = face => face?.dataset.style === ME || (face?.dataset.style === MOO && K.mooAvailable);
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
    const o = document.createElement("option"); o.value = ME; o.textContent = "Momo"; select.insertBefore(o, select.firstChild);
    const saved = K.get("kosmos.video.model");
    const crashed = +(new URLSearchParams(location.search).get("stopped") || 0) >= 2;
    let pick = saved === MOO || (saved === "photo" && K.get("kosmos.video.two") === "1") ? "photo" : ME;
    K.set("kosmos.video.two", "1");
    if (crashed && (pick === ME || saved === MOO)) { pick = "photo"; why = "3D was interrupted. Choose a model to retry."; }
    if (saved !== MOO || crashed) K.set("kosmos.video.model", pick);
    wear(pick);
    const mark = () => {
      const s = face.dataset.style;
      if (s !== "photo" && !live(face)) return wear(why || K.get("kosmos.video.model") !== ME ? "photo" : ME);
      document.documentElement.classList.toggle("kosmos-" + ME, live(face));
      if (live(face)) { need(); face.setAttribute("aria-label", (s === MOO ? "Moo" : "Momo") + ", live. Drag to turn, pinch to zoom."); }
      K.tell();
    };
    const css = document.createElement("style");
    css.textContent = "html.kosmos-nocc #cap{display:none!important}";
    document.head.appendChild(css);
    document.documentElement.classList.toggle("kosmos-nocc", K.get("kosmos.video.cc") === "0");
    new MutationObserver(mark).observe(face, { attributes: true, attributeFilter: ["data-style"] });
    new MutationObserver(() => K.tell()).observe(document.body, { attributes: true, attributeFilter: ["data-wake"] });
    mark();
    discover(saved === MOO && !crashed);
    addEventListener("online", () => discover());
    document.addEventListener("visibilitychange", () => { if (!document.hidden) discover(); });
  });
})();
