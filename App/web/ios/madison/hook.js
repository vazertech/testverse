(() => {
  "use strict";
  const ME = "momo3d", SRC = "/ios/madison/momo.js?v=98", $ = id => document.getElementById(id);
  let asked = false, why = "", tries = 0;
  const need = () => {
    if (asked) return; asked = true;
    const s = document.createElement("script");
    s.type = "module"; s.src = SRC + (tries++ ? "&again=" + tries : ""); s.onerror = () => K.fallback(ME, "Momo’s own code didn’t open in the app.");
    document.head.appendChild(s);
    setTimeout(() => { if (!K.momo3d) K.fallback(ME, why || "Momo’s own code didn’t start in the app."); }, 15000);
  };
  addEventListener("error", e => {
    if (/momo\.js/.test(e.filename || "") && !K.momo3d?.ready) K.fallback(ME, "Momo’s code stopped: " + String(e.message || "").slice(0, 200) + " (" + e.lineno + ":" + e.colno + ")");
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
      if ($("face")?.dataset.style !== name) return;
      why = reason || "Momo couldn’t load."; wear("photo");
    },
    trouble(say) { why = say; this.tell(); },
    tell() { clearTimeout(this.telling); this.telling = setTimeout(() => post({ momo: window.KosmosCall.state() }), 40); },
  };
  const wear = who => { const face = $("face"), sel = $("style-select"); if (face) face.dataset.style = who; if (sel) sel.value = who; };
  const flip = (id, on) => { const c = $(id); if (c && c.checked !== on) { c.checked = on; c.dispatchEvent(new Event("change")); } };

  window.KosmosCall = {
    state() {
      const m = K.momo3d, v = m?.stage?.v, L = window.MooDeskLight?.get?.() || {}, w = document.body?.dataset.wake || "", who = $("face")?.dataset.style === "photo" ? "photo" : ME;
      return {
        who, ready: who === ME && !!m?.ready, why,
        view: who === ME ? m?.stage?.room?.back.m || v?.m || "waist" : K.rig?.framing === "full" ? "full" : "face",
        moved: !!v && who === ME && (Math.abs(v.z - 1) > .02 || Math.hypot(v.x, v.y) > .01 || Math.abs(Math.sin(v.t / 2)) > .02),
        look: m?.look || K.get("kosmos.momo.look") || "studio", bright: m?.bright || +K.get("kosmos.momo.bright") || 1,
        light: [+L.bright || 1, Number.isFinite(+L.edge) ? +L.edge : 1, Number.isFinite(+L.colour) ? +L.colour : 1],
        captions: K.get("kosmos.video.cc") !== "0", voice: $("voice-provider")?.value || "elevenlabs",
        quiet: !!$("motion-toggle")?.checked, awake: !!$("always-active")?.checked,
        taught: !!w && w !== "untrained", wake: $("wake-toggle")?.textContent === "Mute Momo",
        room: who === ME && m?.closet ? m.closet.state() : null,
      };
    },
    set(key, val) {
      const m = K.momo3d, c = m?.closet;
      if (key === "who") { why = ""; K.set("kosmos.video.model", val === "photo" ? "photo" : ME); wear(val === "photo" ? "photo" : ME); }
      else if (key === "view") { if ($("face")?.dataset.style === ME) m?.frameView(val); else K.rig?.frameView?.(val === "full" ? "full" : "closeup"); }
      else if (key === "reset") m?.stage?.reset();
      else if (key === "look") m?.light(val); else if (key === "bright") m?.light(null, val);
      else if (key === "light") window.MooDeskLight?.set?.({ bright: val[0], edge: val[1], colour: val[2] });
      else if (key === "lightReset") window.MooDeskLight?.reset?.();
      else if (key === "captions") { K.set("kosmos.video.cc", val ? "1" : "0"); document.documentElement.classList.toggle("kosmos-nocc", !val); }
      else if (key === "voice") { const s = $("voice-provider"); if (s) { s.value = val; s.dispatchEvent(new Event("change")); } }
      else if (key === "quiet") flip("motion-toggle", !!val); else if (key === "awake") flip("always-active", !!val);
      else if (key === "wake") { if (($("wake-toggle")?.textContent === "Mute Momo") !== !!val) $("wake-toggle")?.click(); }
      else if (key === "teach") $("retrain")?.click(); else if (key === "forget") $("forget-voice")?.click();
      else if (key === "room") { if (val) c?.enter(+val); else c?.leave(); }
      else if (key === "tab") c?.go(val); else if (key === "wear") c?.wear(val[0], val[1]);
      else if (key === "emote") c?.act(val);
      else if (key === "shuffle") c?.shuffle(); else if (key === "first") c?.reset();
      K.tell();
    },
  };

  const realFetch = window.fetch.bind(window);
  const one = block => {
    const body = block.split("\n").filter(l => l.startsWith("data:")).map(l => l.slice(5).trimStart()).join("\n");
    if (!body) return;
    try { const ev = JSON.parse(body); if (ev.type === "final" || ev.type === "audio") K.emit(ev); } catch (_) {}
  };
  const read = async stream => {
    const reader = stream.getReader(), dec = new TextDecoder(); let buf = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf = (buf + dec.decode(value, { stream: true })).replace(/\r\n/g, "\n");
        let i; while ((i = buf.indexOf("\n\n")) >= 0) { one(buf.slice(0, i)); buf = buf.slice(i + 2); }
      }
      if (buf.trim()) one(buf);
    } catch (_) {}
  };
  window.fetch = async (input, init) => {
    const r = await realFetch(input, init);
    try {
      const url = String(input && input.url || input);
      if (r.body && /\/api\/desk\/voice\/sessions\/[^/?]+\/(send|live|speak)/.test(url)) {
        const [a, b] = r.body.tee();
        read(b);
        return new Response(a, { status: r.status, statusText: r.statusText, headers: r.headers });
      }
      if (r.ok && /\/api\/desk\/voice\/sessions\/[^/?]+\/hello/.test(url)) r.clone().json().then(t => { if (t?.url) K.emit({ type: "line", url: t.url, text: String(t.text || "") }); }).catch(() => {});
      if (r.ok && /\/api\/desk\/voice\/sessions\/[^/?]+\/transcribe/.test(url)) r.clone().json().then(t => { if (t && t.accepted === true && t.text) K.emit({ type: "heard", text: String(t.text) }); }).catch(() => {});
    } catch (_) {}
    return r;
  };

  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (this instanceof HTMLAudioElement && !/\/sfx-/.test(this.src)) K.playing = this;
    return play.apply(this, arguments);
  };

  const live = face => face?.dataset.style === ME;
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
    let pick = K.get("kosmos.video.model") === "photo" && K.get("kosmos.video.two") === "1" ? "photo" : ME;
    K.set("kosmos.video.two", "1");
    if (pick === ME && +(new URLSearchParams(location.search).get("stopped") || 0) >= 2) { pick = "photo"; why = "The phone ran out of memory for Momo. Close a few apps, then pick her again."; }
    K.set("kosmos.video.model", pick); wear(pick);
    const mark = () => {
      const s = face.dataset.style;
      if (s !== ME && s !== "photo") return wear(K.get("kosmos.video.model") === "photo" || why ? "photo" : ME);
      document.documentElement.classList.toggle("kosmos-" + ME, s === ME);
      if (s === ME) { need(); face.setAttribute("aria-label", "Momo, live. One finger turns her, two bring her closer."); }
      K.tell();
    };
    const css = document.createElement("style");
    css.textContent = "html.kosmos-nocc #cap{display:none!important}";
    document.head.appendChild(css);
    document.documentElement.classList.toggle("kosmos-nocc", K.get("kosmos.video.cc") === "0");
    new MutationObserver(mark).observe(face, { attributes: true, attributeFilter: ["data-style"] });
    new MutationObserver(() => K.tell()).observe(document.body, { attributes: true, attributeFilter: ["data-wake"] });
    mark();
  });
})();
