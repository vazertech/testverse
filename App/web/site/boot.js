"use strict";
(function () {
  const doc = document.documentElement;
  const FIRST = 4000, AGAIN = 600;
  const NEW_FILES = ["boot.js", "ui.js", "hold.js", "outbound.js", "push-client.js", "avatars.js", "reminders.js", "icons.js", "life.js"];

  function vvVars(vv, innerH, sy, full) {
    if (!vv || !vv.height || (vv.scale || 1) > 1.01) return { appH: Math.round(innerH), top: 0, bottom: 0, kb: false };
    const h = vv.height, top = h >= innerH ? Math.min(Math.max(0, vv.offsetTop || 0), Math.max(0, sy || 0)) : Math.max(0, vv.offsetTop || 0);
    return { appH: Math.round(h), top: Math.round(top), bottom: Math.max(0, Math.round(innerH - top - h)), kb: Math.max(innerH, full || 0) - h > 120 };
  }

  function counts(filename) {
    const f = String(filename || "").split(/[?#]/)[0];
    return NEW_FILES.includes(f.slice(f.lastIndexOf("/") + 1));
  }

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return undefined; } }
  function keep(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function mm(q) { try { return window.matchMedia(q).matches; } catch (e) { return false; } }
  function json(k) { try { return JSON.parse(read(k) || "null"); } catch (e) { return null; } }

  const params = new URLSearchParams(location.search), deep = params.get("chat"), nosw = params.get("nosw") === "1";
  const pick = { ui: "v2", why: "the only layout" };
  let hash = location.hash, clean = false;
  if (params.has("ui")) { params.delete("ui"); clean = true; }
  if (read("moo-ui") || read("moo-ui-fallback")) { keep("moo-ui", null); keep("moo-ui-fallback", null); }
  if (deep) { params.delete("chat"); hash = "#/c/" + encodeURIComponent(deep); clean = true; }
  if (nosw && navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
    navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))).catch(() => { /* none to drop */ });
  }
  if (nosw) { params.delete("nosw"); clean = true; }
  if (clean) {
    const rest = params.toString();
    try { history.replaceState(history.state, "", location.pathname + (rest ? "?" + rest : "") + hash); } catch (e) { /* stays */ }
  }
  doc.classList.add(pick.ui);
  doc.classList.toggle("at-chat", /^#\/(c\/.|new$)/.test(hash));
  if (window.MooDesk && window.MooDesk.platform === "ios") doc.classList.add("ios-app");
  const standalone = !!(navigator.standalone || mm("(display-mode: standalone)") || mm("(display-mode: fullscreen)"));
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  let devId = "";
  function dev() {
    if (devId) return devId;
    const had = read("moo-dev");
    if (had && /^[A-Za-z0-9_-]{8,40}$/.test(had)) return (devId = had);
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    let s = "";
    try { window.crypto.getRandomValues(new Uint8Array(16)).forEach(x => { s += abc[x & 63]; }); }
    catch (e) { s = ""; for (let k = 0; k < 16; k++) s += abc[Math.floor(Math.random() * 64)]; }
    keep("moo-dev", s);
    return (devId = s);
  }

  let failed = false;
  function fail(why, err) {
    if (failed) return;
    failed = true;
    console.error("Moo: " + why, err || "");
    try { navigator.sendBeacon("/api/ui/fallback", JSON.stringify({ why: String(why).slice(0, 200), standalone })); } catch (e) { /* the log line only */ }
    keep("moo-ui-lastfall", JSON.stringify({ t: Date.now(), why: String(why).slice(0, 200) }));
  }
  function call(mod, fn, ...args) {
    const m = window[mod];
    if (!m || typeof m[fn] !== "function") return undefined;
    try {
      const r = m[fn](...args);
      return r && typeof r.then === "function" ? r.catch(e => { fail(mod + "." + fn, e); }) : r;
    } catch (e) {
      fail(mod + "." + fn, e);
      return undefined;
    }
  }
  window.addEventListener("error", e => {
    if (counts(e.filename)) fail("error in " + String(e.filename).split(/[?#]/)[0].split("/").pop() + ":" + e.lineno + " " + String(e.message || "").slice(0, 120), e.error);
  });
  function lastFall() { const f = json("moo-ui-lastfall"); return f && f.why !== undefined ? f : null; }

  let painted = "", tallest = 0, tallW = 0;
  function paint() {
    const vv = window.visualViewport, ih = window.innerHeight, finger = typing() && mm("(pointer: coarse)");
    if (window.innerWidth !== tallW) { tallW = window.innerWidth; tallest = 0; }
    if (!finger) tallest = Math.max(tallest, ih);
    if (vv && (vv.scale || 1) <= 1.01 && vv.height >= ih - 1 && (window.scrollY || 0) > 0) window.scrollTo(0, 0);
    const v = vvVars(vv, window.innerHeight, window.scrollY, finger ? tallest : 0), s = doc.style, now = [v.appH, v.top, v.bottom, v.kb].join();
    if (now === painted) return;
    painted = now;
    s.setProperty("--app-h", v.appH + "px"); s.setProperty("--vv-top", v.top + "px"); s.setProperty("--vv-bottom", v.bottom + "px");
    doc.classList.toggle("kb", v.kb);
  }
  let frame = 0;
  const soon = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(); }); };
  const settle = () => { requestAnimationFrame(() => requestAnimationFrame(paint)); setTimeout(paint, 350); };
  if (window.visualViewport) { visualViewport.addEventListener("resize", soon); visualViewport.addEventListener("scroll", soon); }
  window.addEventListener("resize", soon);
  window.addEventListener("scroll", soon);
  document.addEventListener("focusin", settle);
  document.addEventListener("focusout", settle);
  document.addEventListener("focusout", () => setTimeout(() => { if (!typing()) { window.scrollTo(0, 0); paint(); } }, 350));
  paint();

  function typing() {
    const a = document.activeElement;
    if (!a) return false;
    if (a.tagName === "TEXTAREA" || a.isContentEditable) return true;
    return a.tagName === "INPUT" && !/^(checkbox|radio|range|file|button|submit|reset|color|image)$/i.test(a.type || "");
  }
  function numbers() {
    const vv = window.visualViewport || {}, at = sel => {
      const el = typeof document.querySelector === "function" ? document.querySelector(sel) : null;
      if (!el) return "-";
      const r = el.getBoundingClientRect();
      return Math.round(r.top) + "/" + Math.round(r.bottom);
    };
    return ["ih" + window.innerHeight, "vh" + Math.round(vv.height || 0), "vt" + Math.round(vv.offsetTop || 0),
      "vs" + (vv.scale || 1).toFixed(2), "sy" + Math.round(window.scrollY || 0), "app" + at("#app"), "top" + at(".top"),
      "box" + at(".composer-wrap"), doc.classList.contains("kb") ? "kb" : "", typing() ? "typing" : ""].join(" ").trim();
  }

  function visibleAfter(ms, fn) {
    let left = ms, since = 0, t = 0, done = false;
    const go = () => { since = Date.now(); t = setTimeout(() => { t = 0; stop(); fn(); }, left); };
    const vis = () => {
      if (done) return;
      if (document.hidden) { if (t) { clearTimeout(t); t = 0; left = Math.max(0, left - (Date.now() - since)); } }
      else if (!t) go();
    };
    const stop = () => { done = true; if (t) clearTimeout(t); t = 0; document.removeEventListener("visibilitychange", vis); };
    document.addEventListener("visibilitychange", vis);
    if (!document.hidden) go();
    return stop;
  }
  let good = false, check = null, misses = 0, again = 0, probed = false;
  const stops = [];
  function ok(fn) {
    if (typeof fn === "function") check = fn;
    if (good) return;
    good = true;
    stops.splice(0).forEach(s => s());
  }
  function resized() {
    if (!good || !check || failed) return;
    clearTimeout(again);
    again = setTimeout(() => {
      let fine = false;
      try { fine = !!check(); } catch (e) { fine = false; }
      if (doc.classList.contains("kb") || (typing() && mm("(pointer: coarse)"))) {
        if (!fine && !probed) {
          probed = true;
          try { navigator.sendBeacon("/api/ui/fallback", JSON.stringify({ why: ("kb-probe " + numbers()).slice(0, 200), standalone })); } catch (e) { /* no line */ }
        }
        return;
      }
      misses = fine ? 0 : misses + 1;
      if (misses >= 2) fail("layout " + numbers());
    }, AGAIN);
  }
  const late = () => {
    if (good) return;
    if (!window.innerWidth || !window.innerHeight) { stops.push(visibleAfter(1000, late)); return; }
    fail("no first render in 4 s");
  };
  document.addEventListener("DOMContentLoaded", () => {
    if (good) return;
    stops.push(visibleAfter(FIRST, late));
  });
  if (window.visualViewport) visualViewport.addEventListener("resize", resized);
  window.addEventListener("resize", resized);

  window.MooBoot = { ui: pick.ui, why: pick.why, standalone, ios, nosw, call, fail, ok, lastFall, dev, vvVars, counts };
})();
