"use strict";
(function () {
  const TINTS = ["her", "topic", "desk", "sun", "rem", "boo"];
  const FILE = "/api/avatars/file/", NAME = /^(moo|boo|chat-[A-Za-z0-9_.-]{1,80})-[0-9]{9,11}[.]jpg$/;
  const JUNK = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u{FE00}-\u{FE0F}\u{20E3}\u{200D}\u{E0020}-\u{E007F}]/gu;
  const PICTO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{20E3}]/u;
  const LATIN = /^[\p{Script=Latin}\p{Nd}]/u;
  const DEVA = /[ऀ-ॿ꣠-ꣿ᳐-᳿]/;
  const SEG = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let store = { moo: null, boo: null, chats: {} };

  function graphemes(s) {
    s = String(s == null ? "" : s);
    return SEG ? Array.from(SEG.segment(s), g => g.segment) : s.match(/\P{M}\p{M}*|\p{M}+/gu) || [];
  }
  function initials(title) {
    const words = String(title == null ? "" : title).replace(JUNK, " ").split(/\s+/)
      .map(w => w.replace(/[^\p{L}\p{M}\p{N}]/gu, "").replace(/^\p{M}+/u, "")).filter(Boolean);
    if (!words.length) return "•";
    if (!LATIN.test(words[0])) return graphemes(words[0])[0];
    return words.slice(0, 2).filter((w, i) => !i || LATIN.test(w)).map(w => graphemes(w)[0].toUpperCase()).join("");
  }
  function spec(x) {
    if (!x || typeof x !== "object") return null;
    const one = v => typeof v === "string" && [...v].length <= 16 && v === v.trim() && !/\p{Cc}/u.test(v) ? graphemes(v).length : 0;
    if (x.kind === "text" && one(x.text) >= 1 && one(x.text) <= 2) return { kind: "text", text: x.text };
    if (x.kind === "emoji" && one(x.emoji) === 1 && PICTO.test(x.emoji)) return { kind: "emoji", emoji: x.emoji };
    if (x.kind === "photo") {
      const name = typeof x.file === "string" ? x.file : typeof x.url === "string" && x.url.startsWith(FILE) ? x.url.slice(FILE.length) : "";
      if (NAME.test(name)) return { kind: "photo", url: FILE + name };
    }
    return null;
  }
  function tintOf(c) {
    if (c.id === "daily" || c.id === "learn") return "sun";
    return c.mode === "memory" ? "desk" : c.mode === "topic" ? "topic" : c.mode === "reminders" || c.id === "reminders" ? "rem" : "her";
  }
  function person(who, av) {
    const boo = who === "boo", fb = boo ? "B" : "M";
    return Object.assign(spec((av || store)[boo ? "boo" : "moo"]) || { kind: "text", text: fb }, { tint: boo ? "boo" : "her", fb });
  }
  function of(c, av) {
    c = c || {}; av = av || store;
    const tint = tintOf(c);
    const fb = tint === "her" ? "M" : tint === "rem" ? "R" : initials(c.title || (tint === "sun" ? "Daily update" : tint === "desk" ? "Memory" : ""));
    const own = av.chats && Object.prototype.hasOwnProperty.call(av.chats, c.id) ? spec(av.chats[c.id]) : null;
    if (own) return Object.assign(own, { tint, fb });
    return tint === "her" ? person("moo", av) : { kind: "text", text: fb, tint, fb };
  }
  function html(s, size) {
    const tint = s && TINTS.includes(s.tint) ? s.tint : "her", fb = s && typeof s.fb === "string" ? s.fb : "";
    const px = Number(size) > 0 ? ` style="--s:${Math.round(Number(size))}px"` : "";
    s = spec(s) || { kind: "text", text: fb || "•" };
    const two = t => graphemes(t).length > 1 ? " two" : "";
    if (s.kind === "photo") {
      return `<span class="mav t-${tint} photo" aria-hidden="true"${px} data-fb="${esc(fb || "•")}">`
        + `<img src="${esc(s.url)}" alt="" draggable="false" loading="lazy"></span>`;
    }
    if (s.kind === "emoji") return `<span class="mav t-${tint} emoji" aria-hidden="true"${px}>${esc(s.emoji)}</span>`;
    return `<span class="mav t-${tint}${two(s.text)}" aria-hidden="true"${px}>${esc(s.text)}</span>`;
  }
  function hasDeva(s) { return DEVA.test(String(s == null ? "" : s)); }

  if (typeof document !== "undefined" && document && typeof document.addEventListener === "function") {
    document.addEventListener("error", e => {
      const img = e.target, box = img && img.parentNode;
      if (!img || img.tagName !== "IMG" || !box || !box.classList || !box.classList.contains("mav")) return;
      const t = box.getAttribute("data-fb") || "•";
      box.classList.remove("photo");
      if (graphemes(t).length > 1) box.classList.add("two");
      box.textContent = t;
    }, true);
  }

  const KEY = "moo-av", AGE = 60000, MAX = 15 * 1024 * 1024, VIEW = 280;
  const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  const EMOJI = ["🌸", "💕", "❤️", "😘", "🥰", "😊", "🌙", "⭐", "☀️", "🌈", "🦋", "🐱",
                 "🐶", "🐼", "🍓", "🍕", "☕", "🎵", "📚", "✈️", "🏖️", "🎂", "🌻", "🍀"];
  const IC = {
    photo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-9 8"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    text: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14M12 6v13"/></svg>',
    emoji: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>',
    reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6M4 4v4.6h4.6"/></svg>',
  };
  const has = name => typeof document !== "undefined" && document && typeof document[name] === "function";
  let loaded = -Infinity, picker = null, picking = null, lastUrl = "";

  function norm(d) {
    d = d && typeof d === "object" ? d : {};
    const chats = {}, c = d.chats && typeof d.chats === "object" ? d.chats : {};
    Object.keys(c).forEach(k => { if (/^[A-Za-z0-9-][A-Za-z0-9_.-]{0,79}$/.test(k) && spec(c[k])) chats[k] = c[k]; });
    return { moo: spec(d.moo) ? d.moo : null, boo: spec(d.boo) ? d.boo : null, chats, call_photo: d.call_photo === true };
  }
  function keep(d) {
    store = norm(d);
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* this page only */ }
    paintCall(); paintFoot();
    try { window.dispatchEvent(new Event("moo:avatars")); } catch (e) { /* no events here */ }
  }
  function load() {
    if (typeof fetch !== "function") return Promise.resolve(store);
    loaded = Date.now();
    return fetch("/api/avatars", { cache: "no-store" }).then(r => (r && r.ok ? r.json() : null))
      .then(d => { if (d && typeof d === "object") keep(d); return store; }).catch(() => store);
  }

  function call(el) {
    if (!el || typeof el !== "object") return false;
    el.innerHTML = html(person("moo"));
    return true;
  }
  function paintCall() {
    if (!has("querySelector")) return;
    const el = document.querySelector("#callBg:not(.has) .call-avatar");
    if (el && typeof el.querySelector === "function" && el.querySelector(".mav")) call(el);
  }
  function paintFoot() {
    if (!has("querySelector")) return;
    const el = document.querySelector("#profileBtn .avatar");
    if (!el) return;
    if (!spec(store.boo)) { if (el.textContent !== "B") el.textContent = "B"; return; }
    el.innerHTML = html(person("boo"), 26);
  }

  function oops(e) {
    let m = e && (!e.name || e.name === "Error") ? String(e.message || "") : "";
    try { const d = JSON.parse(m).detail; if (typeof d === "string") m = d; } catch (x) { /* plain words */ }
    m = m && m.length < 140 && !/^\d+$/.test(m) ? m[0].toUpperCase() + m.slice(1) + (/[.!?]$/.test(m) ? "" : ".") : "That didn't work. Try again.";
    if (typeof toast === "function") toast(m);
    return null;
  }
  const num = (v, d) => (typeof v === "number" && isFinite(v) ? v : d);
  const query = k => "cx=" + num(k && k.cx, 0.5).toFixed(4) + "&cy=" + num(k && k.cy, 0.5).toFixed(4) + "&side=" + num(k && k.side, 1).toFixed(4);

  function chatOf(id) {
    const s = typeof S !== "undefined" && S ? S : {}, cur = s.cur && s.cur.meta;
    if (cur && cur.id === id) return cur;
    return (Array.isArray(s.chats) && s.chats.find(c => c && c.id === id)) || { id };
  }
  function target(kind, id) {
    const who = kind === "you" ? "boo" : kind;
    if (who === "moo" || who === "boo") {
      return { who, title: who === "moo" ? "Her picture" : "Your picture", base: "/api/avatars/" + who,
               now: person(who), def: person(who, { chats: {} }), talk: false };
    }
    if (who !== "chat" || typeof id !== "string" || !id) return null;
    const c = chatOf(id), def = of(c, { moo: store.moo, chats: {} });
    return { who, id, title: "This chat's picture", base: "/api/chats/" + encodeURIComponent(id) + "/avatar",
             now: of(c), def, talk: tintOf(c) === "her" };
  }
  function done(t, s) {
    const d = norm(store), v = s && s.kind !== "default" && spec(s) ? s : null;
    if (t.who === "chat") { if (v) d.chats[t.id] = v; else delete d.chats[t.id]; } else d[t.who] = v;
    keep(d);
    if (typeof closeSheet === "function") closeSheet();
    if (typeof toast === "function") toast(v ? "Picture changed." : "Back to the default.");
    load();
    return v;
  }
  const answer = (t, p) => p.then(s => done(t, s), oops).catch(() => null);
  function save(t, body) {
    if (typeof api !== "function") return Promise.resolve(null);
    return answer(t, api(t.base, { method: "PUT", body }));
  }
  const actions = (go = "Save", off = false) => '<div class="row-actions"><button class="btn ghost" type="button" data-close>Cancel</button>'
    + `<button class="btn" type="button" id="avSave"${off ? " disabled" : ""}>${go}</button></div>`;

  function pictureSheet(kind, id) {
    const t = target(kind, id);
    if (!t || typeof window.sheet !== "function") return false;
    const callPhoto = t.who === "moo" && (store.call_photo || (typeof S !== "undefined" && S && !!S.photo));
    window.sheet(`<h3>${t.title}</h3><div class="av-prev">${html(t.now, 96)}</div><div class="menu av-menu">`
      + `<button type="button" data-av="photo">${IC.photo}Choose a photo…</button>`
      + (callPhoto ? `<button type="button" data-av="call">${IC.call}Use her call photo</button>` : "")
      + `<button type="button" data-av="text">${IC.text}Letters…</button>`
      + `<button type="button" data-av="emoji">${IC.emoji}Emoji…</button>`
      + `<button type="button" data-av="reset">${IC.reset}${t.talk ? "Use Moo's picture" : "Reset to default"}<span class="meta">${html(t.def, 26)}</span></button></div>`
      + '<div class="row-actions"><button class="btn ghost" type="button" data-close>Cancel</button></div>', b => {
      b.querySelector(".av-menu").addEventListener("click", e => {
        const x = e.target.closest("[data-av]"), a = x && x.dataset.av;
        if (a === "photo") choose(t);
        else if (a === "call") crop(t, null, (typeof S !== "undefined" && S && S.photo) || "/api/photo");
        else if (a === "text") letters(t);
        else if (a === "emoji") emojis(t);
        else if (a === "reset") save(t, { kind: "default" });
      });
    });
    return true;
  }
  function letters(t) {
    const start = t.now.kind === "text" ? t.now.text : "", tint = t.now.tint, fb = t.def.fb || "•";
    window.sheet(`<h3>Letters</h3><div class="av-prev">${html({ kind: "text", text: start || fb, tint }, 96)}</div>`
      + `<div class="field"><label for="avText">One or two letters</label><input id="avText" value="${esc(start)}" autocomplete="off" spellcheck="false" enterkeyhint="done"></div>`
      + actions(), b => {
      const inp = b.querySelector("#avText"), prev = b.querySelector(".av-prev"), go = b.querySelector("#avSave");
      const paint = () => {
        const g = graphemes(inp.value.trim());
        if (g.length > 2) inp.value = g.slice(0, 2).join("");
        const v = inp.value.trim(), ok = !!spec({ kind: "text", text: v });
        prev.innerHTML = html({ kind: "text", text: ok ? v : fb, tint }, 96);
        go.disabled = !ok;
      };
      inp.addEventListener("input", paint);
      inp.addEventListener("keydown", e => { if (e.key === "Enter" && !go.disabled) { e.preventDefault(); go.click(); } });
      go.addEventListener("click", () => { go.disabled = true; save(t, { kind: "text", text: inp.value.trim() }).then(() => { go.disabled = false; }); });
      paint();
    });
  }
  function emojis(t) {
    window.sheet('<h3>Emoji</h3><div class="av-grid">' + EMOJI.map(e => `<button type="button" data-e="${e}">${e}</button>`).join("") + "</div>"
      + '<div class="field"><label for="avEmoji">Or any emoji from the keyboard</label><input id="avEmoji" autocomplete="off" spellcheck="false" enterkeyhint="done"></div>'
      + actions("Save", true), b => {
      const inp = b.querySelector("#avEmoji"), go = b.querySelector("#avSave");
      const ok = () => !!spec({ kind: "emoji", emoji: inp.value.trim() });
      b.querySelector(".av-grid").addEventListener("click", e => { const x = e.target.closest("[data-e]"); if (x) save(t, { kind: "emoji", emoji: x.dataset.e }); });
      inp.addEventListener("input", () => { go.disabled = !ok(); });
      inp.addEventListener("keydown", e => { if (e.key === "Enter" && ok()) { e.preventDefault(); go.click(); } });
      go.addEventListener("click", () => { if (ok()) save(t, { kind: "emoji", emoji: inp.value.trim() }); });
    });
  }
  function choose(t) {
    if (!has("createElement") || !document.body) return;
    if (!picker) {
      picker = document.createElement("input");
      picker.type = "file"; picker.accept = TYPES.join(","); picker.hidden = true;
      picker.addEventListener("change", () => {
        const f = picker.files && picker.files[0], to = picking;
        picker.value = ""; picking = null;
        if (f && to) crop(to, f);
      });
      document.body.appendChild(picker);
    }
    picking = t;
    picker.click();
  }

  function cropBox(natW, natH, view, zoom, panX, panY) {
    if (!(natW > 0 && natH > 0 && view > 0 && isFinite(natW) && isFinite(natH) && isFinite(view))) return { cx: 0.5, cy: 0.5, side: 1, panX: 0, panY: 0 };
    zoom = Math.min(Math.max(num(Number(zoom), 1), 1), 4);
    const scale = view / Math.min(natW, natH) * zoom, mx = (natW * scale - view) / 2, my = (natH * scale - view) / 2;
    panX = Math.min(Math.max(num(Number(panX), 0), -mx), mx) || 0;
    panY = Math.min(Math.max(num(Number(panY), 0), -my), my) || 0;
    return { cx: (natW / 2 - panX / scale) / natW, cy: (natH / 2 - panY / scale) / natH, side: 1 / zoom, panX, panY };
  }
  function crop(t, file, url) {
    if (file && file.size > MAX) return oops({ message: "up to 15 MB, please" });
    if (file && file.type && !TYPES.includes(file.type)) return oops({ message: "a JPG, PNG, WebP or GIF, please" });
    if (lastUrl) { try { URL.revokeObjectURL(lastUrl); } catch (e) { /* gone already */ } lastUrl = ""; }
    const src = file ? (lastUrl = URL.createObjectURL(file)) : url;
    window.sheet('<h3>Move and zoom</h3><p class="sub">Drag the photo to place it in the circle.</p>'
      + '<div class="av-crop"><img alt="" draggable="false"><span class="av-mask"></span></div>'
      + '<div class="av-zoom"><label for="avZoom">Zoom</label><button type="button" class="icon-btn" data-z="-1" aria-label="Zoom out">−</button>'
      + '<input type="range" id="avZoom" min="1" max="4" step="0.01" value="1"><button type="button" class="icon-btn" data-z="1" aria-label="Zoom in">+</button></div>'
      + actions("Use photo", true), b => {
      const box = b.querySelector(".av-crop"), img = box.querySelector("img"), zoom = b.querySelector("#avZoom"), go = b.querySelector("#avSave");
      const st = { w: 0, h: 0, zoom: 1, panX: 0, panY: 0 };
      let drag = null;
      const view = () => box.clientWidth || VIEW;
      const place = () => {
        if (!st.w) return;
        const v = view(), k = cropBox(st.w, st.h, v, st.zoom, st.panX, st.panY), s = v / Math.min(st.w, st.h) * st.zoom;
        st.panX = k.panX; st.panY = k.panY;
        img.style.width = st.w * s + "px"; img.style.height = st.h * s + "px";
        img.style.transform = `translate(${(v - st.w * s) / 2 + k.panX}px, ${(v - st.h * s) / 2 + k.panY}px)`;
      };
      const setZoom = z => {
        z = Math.min(Math.max(Number(z) || 1, 1), 4);
        st.panX *= z / st.zoom; st.panY *= z / st.zoom; st.zoom = z; zoom.value = String(z); place();
      };
      img.addEventListener("load", () => { st.w = img.naturalWidth; st.h = img.naturalHeight; go.disabled = false; place(); });
      img.addEventListener("error", () => {
        box.classList.add("none"); go.disabled = false;
        b.querySelector(".sub").textContent = "This browser can't show it. Use photo sends it, and the PC takes its middle.";
      });
      box.addEventListener("pointerdown", e => {
        if (!st.w) return;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: st.panX, py: st.panY };
        try { box.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ }
        e.preventDefault();
      });
      box.addEventListener("pointermove", e => {
        if (!drag || e.pointerId !== drag.id) return;
        st.panX = drag.px + e.clientX - drag.x; st.panY = drag.py + e.clientY - drag.y; place();
      });
      const end = e => { if (drag && e.pointerId === drag.id) drag = null; };
      box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
      box.addEventListener("wheel", e => { e.preventDefault(); setZoom(st.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); }, { passive: false });
      zoom.addEventListener("input", () => setZoom(zoom.value));
      b.querySelectorAll("[data-z]").forEach(x => x.addEventListener("click", () => setZoom(st.zoom + 0.25 * Number(x.dataset.z))));
      go.addEventListener("click", () => {
        go.disabled = true;
        const k = cropBox(st.w, st.h, view(), st.zoom, st.panX, st.panY);
        const sent = file ? upload(t.who, t.id, file, k)
          : typeof api === "function" ? answer(t, api("/api/avatars/moo/from-call?" + query(k), { method: "POST" })) : Promise.resolve(null);
        sent.then(() => { go.disabled = false; });
      });
      img.src = src;
    });
  }
  function upload(kind, id, file, k) {
    const t = target(kind, id);
    if (!t || !file || typeof fetch !== "function") return Promise.resolve(null);
    return answer(t, fetch(t.base + "/photo?" + query(k), { method: "POST", headers: { "Content-Type": file.type || "application/octet-stream" }, body: file })
      .then(r => (r.ok ? r.json() : r.text().then(x => { throw new Error(x || String(r.status)); }))));
  }

  try { store = norm(JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) { /* none yet, or no storage */ }
  if (has("addEventListener")) {
    document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - loaded >= AGE) load(); });
  }
  paintFoot();
  load();

  window.MooAv = { initials, of, person, html, hasDeva, load, sheet: pictureSheet, cropBox, upload, call, paintFoot };
})();
