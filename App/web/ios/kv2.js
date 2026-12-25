(() => {
  if (window.KV2) return;
  const root = document.documentElement;
  const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
  let on = false, opened = null, small = false, last = 0, run = 0, sheet = false;

  const look = () => {
    if (!on) return;
    const page = document.querySelector(".v2-page:not([hidden]) > .v2-ph");
    const sub = !!(page && page.offsetParent && page.classList.contains("v2-sub"));
    root.classList.toggle("kv-sub", sub && !root.classList.contains("at-chat"));
    const sk = document.querySelector(".sk-view.in");
    const now = sub || root.classList.contains("at-chat") || !!sk;
    if (now !== opened) { opened = now; post({ kv: { opened: now } }); size(false); }
    const b = document.getElementById("sheet"), up = !!(b && !b.hidden);
    if (up !== sheet) { sheet = up; post({ kv: { sheet: up } }); }
    hers();
  };

  const S0 = () => { try { return S; } catch (_) { return null; } };
  const icon = (id, t) => ({ today: "sun.max.fill", daily: "newspaper.fill", learn: "book.fill", "pulse-team": "person.2.fill", "week-diet": "fork.knife", "week-time": "clock.fill" })[id]
    || (/remind/i.test(t) ? "bell.fill" : "bubble.left.fill");
  let told = "", brief = false;
  const line = id => {
    const c = ((S0() || {}).chats || []).find(x => x.id === id);
    try { return c && window.MooUI && MooUI.previewOf ? String(MooUI.previewOf(c) || "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").replace(/\s+/g, " ").trim().slice(0, 90) : ""; } catch (_) { return ""; }
  };
  const hers = () => {
    const row = document.getElementById("uiStatus"), chats = (S0() || {}).chats || [];
    let l = [];
    if (row) {
      l = [...row.querySelectorAll(":scope > .v2-st:not(.ios-story):not([data-tale])")].map(b => {
        const id = b.dataset.act === "today" ? "today" : b.dataset.id || "", label = (b.querySelector("small")?.textContent || "").trim();
        if (id === "today") brief = b.classList.contains("new");
        return { id, label, icon: icon(id, label), fresh: b.classList.contains("new"), line: line(id) };
      }).filter(x => x.id && x.label);
    } else if (chats.length) {
      const one = (id, label) => { const c = chats.find(x => x.id === id); return c && { id, label, icon: icon(id, label), fresh: !!c.unread, line: line(id) }; };
      const rem = chats.find(c => c.title === "Reminders") || chats.find(c => c.mode === "reminders");
      l = [one("daily", "Daily update"), one("learn", "Learning"), { id: "today", label: "Briefing", icon: "sun.max.fill", fresh: brief, line: "" }, rem && one(rem.id, "Reminders")].filter(Boolean);
    }
    const s = JSON.stringify(l);
    if (l.length && s !== told) { told = s; post({ kv: { hers: l } }); }
  };
  let warned = [], asked = 0, sent = null;
  const notes = () => {
    const s0 = S0(), U = window.MooUI;
    if (!s0 || !U) return;
    if (Date.now() - asked > 300000) {
      asked = Date.now();
      try { api("/api/health").then(h => { warned = (h && h.row && h.row.flags) || []; notes(); }).catch(() => {}); } catch (_) {}
    }
    const l = (s0.chats || []).filter(c => c.unread > 0 && c.id !== "daily" && c.id !== "learn" && c.mode !== "reminders")
      .map(c => ({ id: String(c.id), kind: "chat", title: String(c.title || "Moo"), line: line(c.id), n: Number(c.unread) || 0 }));
    const n = Number(document.getElementById("inboxLabel")?.textContent) || 0;
    if (n) l.push({ id: "ok", kind: "ok", title: "Waiting for your OK", line: n === 1 ? "One thing she wants to remember" : n + " things she wants to remember", n });
    warned.forEach((f, i) => { if (f && f.text) l.push({ id: "h" + i, kind: "health", title: String(f.text), line: "", n: 0 }); });
    const s = JSON.stringify(l);
    if (s !== sent) { sent = s; post({ kv: { notes: l } }); }
  };
  const kind = id => id === "today" ? "brief" : "chat";
  const tales = () => window.MooIOS && window.MooIOS.tales;
  let due = 0;
  const later = () => { if (!due) due = requestAnimationFrame(() => { due = 0; look(); }); };

  let now = null;
  const clock = ms => {
    const t = Math.max(0, Math.round(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = String(t % 60).padStart(2, "0");
    return h ? h + ":" + String(m).padStart(2, "0") + ":" + s : m + ":" + s;
  };
  const chip = () => {
    const box = document.querySelector("#uiHead .v2-hr");
    let b = document.getElementById("kvNow");
    if (!on || !now || !now.open || !box) { if (b) b.remove(); return; }
    if (!b) {
      b = document.createElement("button");
      b.type = "button";
      b.id = "kvNow";
      b.addEventListener("click", () => { if (now) post({ open: now.open }); });
      box.prepend(b);
    }
    const t = now.word || (now.waits ? now.title : now.to ? clock(now.to - Date.now()) : now.from ? clock(Date.now() - now.from) : now.title);
    if (b.textContent !== t) b.textContent = t;
    b.classList.toggle("waits", !!now.waits);
    if (b.getAttribute("aria-label") !== now.said) b.setAttribute("aria-label", now.said || t);
  };

  const size = s => { run = 0; if (s !== small) { small = s; post({ kv: { small: s } }); } };
  addEventListener("scroll", e => {
    if (!on) return;
    const t = e.target;
    if (!t || !(t.id === "uiPage" || t.id === "chatList" || (t.classList && t.classList.contains("v2-page")))) return;
    const y = Math.max(0, Math.min(t.scrollTop, t.scrollHeight - t.clientHeight)), d = y - last;
    last = y;
    if (y < 12) return size(false);
    if (d * run < 0) run = 0;
    run += d;
    if (run > 24) size(true); else if (run < -24) size(false);
  }, { capture: true, passive: true });

  const start = () => {
    new MutationObserver(later).observe(root, { attributes: true, attributeFilter: ["class", "data-tab"] });
    new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    addEventListener("hashchange", later);
    setInterval(() => { if (on && !document.hidden) { hers(); notes(); } }, 6000);
    setInterval(() => { if (on && now && !document.hidden) chip(); }, 1000);
    post({ kv: { now: 1 } });
    look();
  };

  window.KV2 = {
    set(v) {
      on = !!v;
      if (on) root.dataset.look = "v2"; else { delete root.dataset.look; root.classList.remove("kv-sub", "kv-page"); }
      opened = null;
      small = false; sheet = false; told = ""; sent = null;
      look();
      chip();
      if (on) notes();
    },
    now(x) { now = x && x.open ? x : null; chip(); },
    async read(id) {
      const T = tales();
      if (!T) return "[]";
      const got = await T.data({ id, kind: kind(id), label: "", fresh: true });
      return JSON.stringify(got && got.slides || []);
    },
    seen(id) {
      const T = tales();
      if (T) T.seen({ id, kind: kind(id) });
      if (id === "today") brief = false;
      told = "";
      setTimeout(hers, 900);
    },
    page(v) { root.classList.toggle("kv-page", !!v); const p = document.getElementById("uiPage"); if (p && v) p.scrollTop = 0; },
    go(what) {
      const U = window.MooUI, [a, ...r] = String(what).split("/"), id = r.join("/");
      if (!U) return;
      if (a === "chat") U.go(id);
      else if (a === "sheet") U.addSheet(id || "event");
      else if (a === "tracker") location.href = "/health";
      else if (a === "remembers") openRemembers();
      else U.tab(a);
    }
  };
  if (window.__kosmosV2) window.KV2.set(true);
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", start); else start();
})();
