"use strict";
(function () {
  const B = window.MooBoot;
  if (!B) return;
  const QUIET = 10000, RESYNC = 5 * 60 * 1000;
  const st = { reg: null, swDown: false, key: "", keyDown: false, sub: null, server: null, serverDown: false,
               busy: false, note: "", need: false, synced: 0 };
  let quietUntil = 0, badged = -1, started = false;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mm = q => { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* this page only */ } return null; }
  function perm() { try { return "Notification" in window ? Notification.permission : "unsupported"; } catch (e) { return "unsupported"; } }
  const container = () => navigator.serviceWorker || null;
  const supported = () => !!(container() && "PushManager" in window && "Notification" in window);
  const say = t => { if (typeof toast === "function") toast(t); };
  function bytes(key) {
    const s = String(key).replace(/-/g, "+").replace(/_/g, "/"), bin = atob(s + "=".repeat((4 - s.length % 4) % 4));
    return Uint8Array.from(bin, ch => ch.charCodeAt(0));
  }
  function b64(buf) {
    let s = "";
    new Uint8Array(buf).forEach(x => { s += String.fromCharCode(x); });
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  const hereOf = f => "this " + (f.ipad ? "iPad" : f.ios ? "iPhone" : "phone");
  function view(f) {
    const here = hereOf(f), v = { kind: "off", main: "", sub: "", acts: [] };
    if (!f.phone) Object.assign(v, { kind: "pc", main: "This window shows her messages while it's open", sub: "For your phone: open Moo from its Home Screen and turn them on there." });
    else if (!f.standalone || !f.https) Object.assign(v, { kind: "tab", main: "Open Moo from your Home Screen to turn on notifications", sub: f.ios ? "In Safari: Share → Add to Home Screen, then open Moo from there." : "" });
    else if (!f.support) Object.assign(v, { kind: "old", main: "Notifications need a newer " + (f.ios ? "iOS (16.4 or later)" : "browser"), sub: "Until then the chime tells you, while Moo is open." });
    else if (f.down) Object.assign(v, { kind: "down", main: "Not available right now", sub: "Try again in a bit." });
    else if (f.perm === "denied") Object.assign(v, { kind: "blocked", main: "Notifications are blocked for Moo", sub: (f.ipad ? "iPad Settings" : f.ios ? "iPhone Settings" : "Settings") + " → Notifications → Moo → Allow Notifications" });
    else if (f.busy) Object.assign(v, { kind: "busy", main: "One moment…" });
    else if (f.subscribed) Object.assign(v, { kind: "on", main: "On for " + here, acts: [["test", "Send a test", false], ["off", "Turn off", true]] });
    else if (f.need) Object.assign(v, { kind: "again", main: "Notifications stopped on " + here, sub: "One tap turns them back on.", acts: [["on", "Turn on again", false]] });
    else Object.assign(v, { main: "Off on " + here, sub: "Her messages on your lock screen, even when Moo isn't open.", acts: [["on", "Turn on notifications", false]] });
    const device = !f.phone ? "This PC's window" : f.standalone ? "Home Screen app" : f.ios ? "Safari tab" : "Browser tab";
    const permission = { granted: "Allowed", denied: "Blocked", default: "Not asked yet" }[f.perm] || "Not supported here";
    v.rows = [["This device", device], ["Permission", permission]].concat(f.down ? [["The PC", "Not available right now"]]
      : f.known ? [["Subscribed here", f.subscribed ? "Yes" : "No"], ["Devices with them on", String(f.devices)]] : []);
    v.rule = f.preview ? "The lock screen shows the chat and her first words." : "The lock screen says only what came, like “New message” or “🎤 Voice message (0:12)”, never her words.";
    return v;
  }
  function sectionHtml(v, note) {
    return `<div class="push-box" data-kind="${esc(v.kind)}"><p class="push-main"><b>${esc(v.main)}</b>${v.sub ? `<span>${esc(v.sub)}</span>` : ""}</p>`
      + (note ? `<p class="push-note" role="status">${esc(note)}</p>` : "")
      + `<dl class="push-state">${v.rows.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>`
      + (v.acts.length ? `<div class="push-acts">${v.acts.map(([a, l, ghost]) => `<button type="button" class="btn${ghost ? " ghost" : ""}" data-push="${a}">${esc(l)}</button>`).join("")}</div>` : "")
      + `<p class="push-rule">${esc(v.rule)}</p></div>`;
  }
  function bannerOf(f, hidden) {
    if (!f.standalone) return f.ios && f.phone && hidden !== "add" ? { kind: "add", text: "Add Moo to your Home Screen for notifications: Share → Add to Home Screen" } : null;
    if (!f.https || !f.phone) return null;
    if (!f.support || f.down || f.busy || f.perm === "denied" || f.subscribed) return null;
    if (f.perm === "default" && hidden !== "on") return { kind: "on", text: "Her messages on your lock screen", btn: "Turn on" };
    if (f.perm === "granted" && f.need && hidden !== "again") return { kind: "again", text: "Notifications stopped on " + hereOf(f), btn: "Turn on" };
    return null;
  }
  const SUMMARY = { pc: "This window", tab: "Home Screen app", old: "Not here", down: "Not available", blocked: "Blocked", busy: "…", on: "On", again: "Off", off: "Off" };

  const phone = () => !!B.ios || mm("(pointer: coarse)");
  const pushable = () => !!B.standalone && location.protocol === "https:" && phone() && supported();
  function facts() {
    const s = st.server, me = (s && s.this_device) || {};
    return { standalone: !!B.standalone, https: location.protocol === "https:", ios: !!B.ios, ipad: /iPad/.test(navigator.userAgent || "") || (!!B.ios && navigator.platform === "MacIntel"),
             phone: phone(), support: supported(), perm: perm(),
             down: st.swDown || st.keyDown || st.serverDown || !!(s && s.enabled === false), known: !!s,
             subscribed: !!(st.sub && me.subscribed), devices: s ? Number(s.devices) || 0 : 0, preview: !!(s && s.preview),
             need: st.need, busy: st.busy };
  }
  const pushOn = () => { const f = facts(); return f.subscribed && f.perm === "granted" && !f.down; };
  const html = () => sectionHtml(view(facts()), st.note);
  const banner = () => bannerOf(facts(), store("moo-push-hide"));
  const summary = () => SUMMARY[view(facts()).kind] || "";

  function ask(path, body) {
    const o = body === undefined ? { cache: "no-store" } : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
    let r;
    try { r = fetch(path, o); } catch (e) { r = Promise.reject(e); }
    return Promise.resolve(r).then(x => x.json().catch(() => ({})).then(j => ({ status: x.status, ok: x.ok, body: j || {} })), () => ({ status: 0, ok: false, body: {} }));
  }
  const unavailable = s => s === 0 || s === 404 || s === 502 || s === 503;
  function getKey() { return ask("/api/push/key").then(r => { st.keyDown = !r.ok; if (r.ok && typeof r.body.key === "string") st.key = r.body.key; }); }
  function getStatus() { return ask("/api/push/status?device=" + encodeURIComponent(B.dev())).then(r => { st.serverDown = !r.ok; st.server = r.ok ? r.body : null; }); }
  function send(sub) {
    const j = typeof sub.toJSON === "function" ? sub.toJSON() : {};
    return ask("/api/push/subscribe", { subscription: { endpoint: j.endpoint || sub.endpoint, keys: j.keys || {} }, origin: location.origin,
                                        device: B.dev(), ua: navigator.userAgent || "" }).then(r => {
      st.synced = Date.now();
      if (r.ok) { st.serverDown = false; return true; }
      if (unavailable(r.status)) st.serverDown = true;
      else st.note = "The PC didn't take it" + (r.body && r.body.detail ? ": " + String(r.body.detail).slice(0, 160) : ".");
      return false;
    });
  }
  function sameKey(sub, key) {
    const k = sub.options && sub.options.applicationServerKey;
    if (!k) return true;
    try { return b64(k) === String(key).replace(/=+$/, ""); } catch (e) { return true; }
  }

  function start() {
    if (started) return;
    started = true;
    const c = container();
    if (c) { try { c.addEventListener("message", onMessage); if (c.startMessages) c.startMessages(); } catch (e) { /* no taps from the worker */ } }
    let ready = Promise.resolve(null);
    if (c && !B.nosw) {
      let r;
      try { r = c.register("/sw.js", { scope: "/", updateViaCache: "none" }); } catch (e) { r = Promise.reject(e); }
      Promise.resolve(r).catch(() => { st.swDown = true; repaint(); });
      ready = Promise.resolve(c.ready).then(reg => { st.reg = reg; return reg; }, () => null);
    }
    const wants = pushable(), k = wants ? getKey() : Promise.resolve(), s = wants ? getStatus() : Promise.resolve();
    Promise.all([k, s]).then(repaint);
    Promise.all([k, s, ready]).then(() => resync()).then(() => { closeRead(); repaint(); }).catch(() => { /* as it was */ });
  }
  function resync() {
    if (!st.reg || !st.reg.pushManager || perm() !== "granted" || !pushable()) return Promise.resolve();
    st.synced = Date.now();
    const his = store("moo-push-off") === "1";
    return Promise.resolve().then(() => st.reg.pushManager.getSubscription()).then(sub => {
      if (sub && st.key && !sameKey(sub, st.key)) {
        const end = sub.endpoint;
        st.sub = null; st.need = !his;
        return Promise.resolve().then(() => sub.unsubscribe()).catch(() => false).then(() => ask("/api/push/unsubscribe", { endpoint: end }));
      }
      st.sub = sub || null; st.need = !sub && !his;
      return sub ? send(sub).then(after) : null;
    }).catch(() => { /* as it was */ });
  }
  const after = ok => (st.serverDown ? Promise.resolve(ok) : getStatus().then(() => ok));

  function turnOn() {
    if (st.busy) return Promise.resolve(false);
    if (!st.reg || !st.reg.pushManager || !st.key) {
      st.note = facts().down ? "" : "Still getting ready. Try again in a moment.";
      repaint();
      return Promise.resolve(false);
    }
    let p;
    try { p = st.reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(st.key) }); } catch (e) { p = Promise.reject(e); }
    st.busy = true; st.note = ""; repaint();
    return Promise.resolve(p).then(sub => {
      st.sub = sub; st.need = false; store("moo-push-off", null);
      return send(sub);
    }).then(ok => { if (ok) say("Notifications are on. Send a test to see one."); return ok; }, e => {
      st.note = perm() === "denied" ? "" : "Couldn't turn them on" + (e && e.name ? " (" + String(e.name).slice(0, 40) + ")" : "") + ". Try again in a bit.";
      return false;
    }).then(ok => { st.busy = false; return after(ok).then(() => { repaint(); return ok; }); });
  }
  function turnOff() {
    if (st.busy || !st.sub) return Promise.resolve(false);
    const sub = st.sub, end = sub.endpoint;
    st.busy = true; st.note = ""; store("moo-push-off", "1"); repaint();
    return Promise.resolve().then(() => sub.unsubscribe()).catch(() => false)
      .then(() => ask("/api/push/unsubscribe", { endpoint: end }))
      .then(r => { st.sub = null; st.need = false; st.busy = false; if (unavailable(r.status)) st.serverDown = true; return after(true); })
      .then(() => { repaint(); say("Notifications are off here."); return true; });
  }
  function test() {
    if (st.busy) return Promise.resolve(false);
    return ask("/api/push/test", { device: B.dev() }).then(r => {
      if (r.ok) say("A test is on its way: lock the phone, it comes in " + (Number(r.body.in) || 5) + " s.");
      else if (r.status === 429) say("One test every 30 seconds. Try again in a moment.");
      else if (unavailable(r.status)) { st.serverDown = true; repaint(); }
      else say("Not subscribed here yet: Turn on first.");
      return r.ok;
    });
  }

  function badge(n) {
    n = Math.max(0, Math.round(Number(n) || 0));
    if (n === badged || perm() !== "granted" || !navigator.setAppBadge) return;
    badged = n;
    let p;
    try { p = n ? navigator.setAppBadge(n) : navigator.clearAppBadge ? navigator.clearAppBadge() : navigator.setAppBadge(0); } catch (e) { p = Promise.reject(e); }
    Promise.resolve(p).catch(() => { badged = -1; });
  }
  function quiet() { return Date.now() < quietUntil; }
  function closeRead() {
    const m = String(location.hash || "").match(/^#\/c\/(.+)$/);
    if (!m || !st.reg || !st.reg.getNotifications || document.hidden) return;
    let id;
    try { id = decodeURIComponent(m[1]); } catch (e) { return; }
    Promise.resolve().then(() => st.reg.getNotifications({ tag: "moo-" + id })).then(ns => { (ns || []).forEach(n => n.close()); }).catch(() => { /* they stay */ });
  }
  function onMessage(e) {
    const d = e && e.data;
    if (!d || typeof d.go !== "string" || !d.go) return;
    if (B.ui === "v2" && window.MooUI) { B.call("MooUI", "go", d.go); return; }
    if (typeof closeSheet === "function") closeSheet();
    if (typeof closeDrawer === "function") closeDrawer();
    if (typeof closeSide === "function") closeSide();
    if (typeof go === "function") go(d.go);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    badged = -1;
    if (pushOn()) quietUntil = Date.now() + QUIET;
    closeRead();
    if (Date.now() - st.synced > RESYNC) resync().then(repaint);
  });
  window.addEventListener("hashchange", closeRead);

  function repaint() {
    const h = html();
    document.querySelectorAll("[data-push-box]").forEach(b => { b.innerHTML = h; });
    B.call("MooUI", "pushed");
  }
  function wire(root) {
    const boxes = root && root.querySelectorAll ? Array.from(root.querySelectorAll("[data-push-box]")) : [];
    boxes.forEach(b => {
      if (b.dataset.pushWired) return;
      b.dataset.pushWired = "1";
      b.addEventListener("click", e => {
        const a = e.target && e.target.closest ? e.target.closest("[data-push]") : null;
        if (!a || a.disabled) return;
        if (a.dataset.push === "on") turnOn(); else if (a.dataset.push === "off") turnOff(); else if (a.dataset.push === "test") test();
      });
    });
    return refresh();
  }
  function refresh() {
    const wants = pushable() && !st.key;
    return Promise.all([getStatus(), wants ? getKey() : null]).then(repaint);
  }
  function hide() { const b = banner(); if (b) store("moo-push-hide", b.kind); B.call("MooUI", "pushed"); }
  function open() {
    sheet(`<h3>Notifications</h3><div class="push-sheet" data-push-box>${html()}</div><div class="row-actions"><button class="btn ghost" data-close>Close</button></div>`, b => wire(b));
  }

  window.MooPush = { start, turnOn, turnOff, test, badge, quiet, html, wire, banner, hide, open, summary, view, sectionHtml, bannerOf };
  start();
})();
