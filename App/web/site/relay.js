"use strict";
(function () {
  const KEY = "moo-relay-key", CACHE = "moo-lifeline-1", EVERY = 60000, AWAY = 15000;
  const SHELL = ["/static/lifeline.html?v=4", "/static/lifeline.css?v=5", "/static/relay_crypto.js?v=2", "/static/lifeline.js?v=5"];
  let bar = null, timer = 0, busy = false, off = false;

  function stored() {
    try { return goodKey(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; }
  }
  function goodKey(k) {
    const j = k && typeof k === "object" ? k.jwk : null;
    const b64 = v => typeof v === "string" && /^[A-Za-z0-9_-]{43}$/.test(v);
    if (!j || typeof k.kid !== "string" || !/^[A-Za-z0-9_-]{4,64}$/.test(k.kid)) return null;
    if (j.kty !== "EC" || j.crv !== "P-256" || !b64(j.x) || !b64(j.y) || "d" in j) return null;
    return { kid: k.kid, jwk: { kty: "EC", crv: "P-256", x: j.x, y: j.y } };
  }
  function forget() {
    try { localStorage.removeItem(KEY); } catch (e) { /* none kept */ }
    if (window.caches) caches.delete(CACHE).catch(() => { /* none */ });
    away(null);
  }
  async function keepShell() {
    if (!window.caches) return;
    try {
      const c = await caches.open(CACHE), have = await Promise.all(SHELL.map(u => c.match(u)));
      if (have.every(Boolean)) return;
      await caches.delete(CACHE);
      await (await caches.open(CACHE)).addAll(SHELL);
    } catch (e) { /* the next open tries again */ }
  }
  async function getKey() {
    try {
      const r = await fetch("/api/relay/key", { cache: "no-store", credentials: "same-origin" });
      if (r.status === 404) return forget();
      if (!r.ok) return;
      const k = goodKey(await r.json());
      if (!k) return;
      localStorage.setItem(KEY, JSON.stringify(k));
      await keepShell();
    } catch (e) { /* offline, or a page without the PC: the kept key stays */ }
  }

  function lastSeen(ms, now) {
    const d = new Date(Number(ms) || NaN), n = new Date(now === undefined ? Date.now() : now);
    if (!Number(ms) || isNaN(d) || isNaN(n)) return "offline";
    const hm = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const gap = Math.round((day(n) - day(d)) / 864e5);
    const on = gap <= 0 ? "today" : gap === 1 ? "yesterday"
      : d.toLocaleDateString([], d.getFullYear() === n.getFullYear() ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" });
    return "last seen " + on + " at " + hm;
  }
  function presence(t) {
    const h = window.MooHooks;
    if (h && typeof h.presence === "function") try { h.presence(t); } catch (e) { /* ui.js's own */ }
  }
  function below() {
    try {
      const h = document.querySelector("header.top"), y = h ? h.getBoundingClientRect().bottom : 0;
      if (y > 0) return Math.round(y + 8) + "px";
    } catch (e) { /* no header */ }
    return "calc(env(safe-area-inset-top, 0px) + 8px)";
  }
  function show(last) {
    if (last === null) { if (bar) bar.hidden = true; return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "lifelineBar";
      bar.setAttribute("role", "status");
      bar.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);"
        + "z-index:9999;display:flex;gap:10px;align-items:center;max-width:calc(100% - 32px);padding:8px 8px 8px 14px;"
        + "border-radius:999px;background:rgba(32,31,29,.92);color:#fff;font:14px/1.3 system-ui,-apple-system,sans-serif;"
        + "box-shadow:0 2px 10px rgba(0,0,0,.18)";
      const t = document.createElement("span"), b = document.createElement("button");
      t.className = "lifeline-text";
      b.type = "button";
      b.textContent = "Write to her";
      b.style.cssText = "border:0;border-radius:999px;padding:6px 12px;background:#fff;color:#201f1d;font:inherit;font-size:13px";
      b.addEventListener("click", () => location.assign("/"));
      bar.append(t, b);
      document.body.appendChild(bar);
    }
    bar.style.top = below();
    bar.querySelector(".lifeline-text").textContent = "Moo is offline" + (last ? " · " + lastSeen(last) : "");
    bar.hidden = false;
  }
  function away(last) {
    const was = off;
    off = last !== null;
    show(last);
    presence(off ? lastSeen(last) : "");
    if (off !== was) arm();
  }
  async function check() {
    if (busy || document.visibilityState === "hidden" || !stored()) return;
    busy = true;
    try {
      const r = await fetch("/relay/status", { cache: "no-store", credentials: "same-origin" });
      const j = r.ok ? await r.json() : null;
      away(j && j.on === false ? (Number(j.last_seen) || 0) : null);
    } catch (e) { away(null); } finally { busy = false; }
  }
  function arm() {
    clearInterval(timer);
    if (document.visibilityState !== "hidden") timer = setInterval(check, off ? AWAY : EVERY);
  }
  function front() {
    clearInterval(timer);
    if (document.visibilityState === "hidden") return;
    check();
    arm();
  }

  getKey().then(front);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") getKey(); front(); });
  window.addEventListener("online", front);
  window.MooRelay = { check, stored, lastSeen, SHELL, CACHE };
})();
