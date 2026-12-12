(() => {
  "use strict";
  const K = window.KosmosFace = {
    madison: null, rig: null, playing: null, events: [], listeners: new Set(),
    on(f) { this.listeners.add(f); for (const ev of this.events) { try { f(ev); } catch (_) {} } },
    emit(ev) {
      this.events.push(ev); if (this.events.length > 40) this.events.shift();
      for (const f of this.listeners) { try { f(ev); } catch (_) {} }
    },
    get(k) { try { return window.MooDesk?.getItem ? window.MooDesk.getItem(k) : localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { if (window.MooDesk?.setItem) window.MooDesk.setItem(k, String(v)); else localStorage.setItem(k, String(v)); } catch (_) {} },
    view(mode) {
      mode = mode === "full" ? "full" : "closeup"; this.set("kosmos.video.view", mode);
      try { (this.rig || {}).frameView?.(mode); } catch (_) {}
      try { this.madison?.frameView(mode); } catch (_) {}
    },
    captions(on) { this.set("kosmos.video.cc", on ? "1" : "0"); document.documentElement.classList.toggle("kosmos-nocc", !on); },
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
    } catch (_) {}
    return r;
  };

  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (this instanceof HTMLAudioElement) K.playing = this;
    return play.apply(this, arguments);
  };

  const isM = face => !!face && face.dataset.style === "madison";
  const wrap = Cls => {
    if (!Cls || Cls.__kosmos) return Cls;
    const p = Cls.prototype, frame = p.frame;
    p.frame = function (now) {
      if (isM(this.face)) {
        this.raf = requestAnimationFrame(this.frame);
        if (this.legacy) { this.legacy.destroy(); this.legacy = null; }
        if (this.photo) { this.photo.destroy(); this.photo = null; }
        K.rig = this;
        K.madison?.show(this.face);
        return;
      }
      K.madison?.hide();
      return frame.call(this, now);
    };
    for (const name of ["speak", "set", "blink", "touch", "releaseTouch", "sideView", "frameView", "gazeTo"]) {
      const o = p[name];
      if (typeof o !== "function") continue;
      p[name] = function (...a) {
        const r = o.apply(this, a);
        if (isM(this.face)) { try { K.madison?.[name]?.(...a); } catch (_) {} }
        return r;
      };
    }
    Cls.__kosmos = true;
    return Cls;
  };
  let Ref;
  Object.defineProperty(window, "MooReferenceRig", { configurable: true, get: () => Ref, set: v => { Ref = wrap(v); } });

  addEventListener("DOMContentLoaded", () => {
    const face = document.getElementById("face"), select = document.getElementById("style-select");
    const s = document.createElement("script");
    s.type = "module"; s.src = "/ios/madison/madison.js?v=80";
    s.onerror = () => { if (isM(face)) { face.dataset.style = "photo"; if (select) select.value = "photo"; } };
    document.head.appendChild(s);
    if (!face || !select) return;
    const o = document.createElement("option");
    o.value = "madison"; o.textContent = "Madison · 3D, live";
    select.insertBefore(o, select.firstChild);
    const pick = K.get("kosmos.video.model") || "madison";
    if (pick === "madison") { face.dataset.style = "madison"; select.value = "madison"; }
    const mark = () => {
      document.documentElement.classList.toggle("kosmos-madison", isM(face));
      if (isM(face)) face.setAttribute("aria-label", "Madison, live. Tap to play; hold to talk.");
    };
    const css = document.createElement("style");
    css.textContent = "html.kosmos-nocc #cap{display:none!important}";
    document.head.appendChild(css);
    K.captions(K.get("kosmos.video.cc") !== "0");
    if (K.get("kosmos.video.view") === "full") setTimeout(() => K.view("full"), 600);
    select.addEventListener("change", () => { K.set("kosmos.video.model", select.value); setTimeout(mark); });
    new MutationObserver(mark).observe(face, { attributes: true, attributeFilter: ["data-style"] });
    mark();
  });
})();
