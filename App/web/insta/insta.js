(() => {
  const ME = Symbol.for("moo.insta");
  if (window[ME]) return;
  Object.defineProperty(window, ME, { value: true });

  const CSS = `
html[data-moo-page], html[data-moo-page] .__fb-light-mode {
  --ig-primary-background: 255, 255, 255 !important;
  --ig-secondary-background: 242, 242, 244 !important;
  --ig-elevated-background: 255, 255, 255 !important;
  --ig-highlight-background: 242, 242, 244 !important;
  --ig-primary-text: 0, 0, 0 !important;
  --ig-secondary-text: 118, 118, 123 !important;
  --ig-separator: 227, 227, 232 !important;
  --ig-elevated-separator: 227, 227, 232 !important;
  --ig-stroke: 227, 227, 232 !important;
  --ig-primary-button: 0, 0, 0 !important;
  --ig-primary-button-hover: 28, 28, 30 !important;
  --ig-badge: 17, 136, 63 !important;
  --ig-colors-button-primary-background: 0, 0, 0 !important;
  --ig-bubble-background: 243, 243, 245 !important;
  --ig-incoming-message-bubble: 243, 243, 245 !important;
  --ig-outgoing-message-bubble: 17, 17, 19 !important;
  --chat-outgoing-message-bubble-background-color: #111113 !important;
  --chat-incoming-message-bubble-background-color: #F3F3F5 !important;
  --chat-replied-message-background-color: #F3F3F5 !important;
  --bubbleContentUserBackgroundColor: #111113 !important;
  --bubbleContentUserColor: #FFFFFF !important;
  --igd-outgoing-message-text-color: #FFFFFF !important;
  --igd-incoming-message-text-color: #000000 !important;
  --chat-bubble-border-radius: 22px !important;
  --chat-bubble-padding-vertical: 9px !important;
  --chat-bubble-padding-horizontal: 14px !important;
  --web-wash: #FFFFFF !important;
  --font-family-system: -apple-system, "SF Pro Text", system-ui, sans-serif !important;
}
html[data-moo-page][data-moo-dark], html[data-moo-page][data-moo-dark] .__fb-light-mode, html[data-moo-page][data-moo-dark] .__fb-dark-mode {
  --ig-primary-background: 0, 0, 0 !important;
  --ig-secondary-background: 28, 28, 30 !important;
  --ig-elevated-background: 28, 28, 30 !important;
  --ig-highlight-background: 28, 28, 30 !important;
  --ig-primary-text: 255, 255, 255 !important;
  --ig-secondary-text: 141, 141, 147 !important;
  --ig-separator: 44, 44, 46 !important;
  --ig-elevated-separator: 44, 44, 46 !important;
  --ig-stroke: 44, 44, 46 !important;
  --ig-primary-button: 255, 255, 255 !important;
  --ig-primary-button-hover: 229, 229, 234 !important;
  --ig-badge: 48, 209, 88 !important;
  --ig-colors-button-primary-background: 255, 255, 255 !important;
  --ig-text-on-color: 0, 0, 0 !important;
  --ig-bubble-background: 28, 28, 30 !important;
  --ig-incoming-message-bubble: 28, 28, 30 !important;
  --ig-outgoing-message-bubble: 255, 255, 255 !important;
  --chat-outgoing-message-bubble-background-color: #FFFFFF !important;
  --chat-incoming-message-bubble-background-color: #1C1C1E !important;
  --chat-replied-message-background-color: #1C1C1E !important;
  --bubbleContentUserBackgroundColor: #FFFFFF !important;
  --bubbleContentUserColor: #000000 !important;
  --igd-outgoing-message-text-color: #000000 !important;
  --igd-incoming-message-text-color: #FFFFFF !important;
  --mwp-message-row-background: #000000 !important;
  --web-wash: #000000 !important;
}
html[data-moo-page], html[data-moo-page] body { background: #FFFFFF !important; -webkit-tap-highlight-color: transparent; }
html[data-moo-page][data-moo-dark], html[data-moo-page][data-moo-dark] body { background: #000000 !important; }
html[data-moo-page] body { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif !important; }
html[data-moo-page] :is(h1, h1 span, h2, h2 span, strong, b) { font-weight: 600 !important; }
[data-moo-hide] { display: none !important; }
[data-moo-pill] { border-color: transparent !important; background: #F2F2F4 !important; }
html[data-moo-dark] [data-moo-pill] { background: #1C1C1E !important; }
[data-moo-pill] > div, [data-moo-pill] > div > div { background: transparent !important; }
html[data-moo-page="one"], html[data-moo-page="one"] body { overflow: hidden !important; overscroll-behavior: none !important; }
[data-moo-one] { overflow: hidden !important; overscroll-behavior: none !important; height: 100% !important; max-height: none !important; }
[data-moo-x] { opacity: 0 !important; pointer-events: none !important; }
[data-moo-down] { translate: 0 var(--moo-st, 0px) !important; }
[data-moo-up] { translate: 0 calc(-1 * var(--moo-sb, 0px)) !important; }
html[data-moo-page="chat"] [data-moo-acts]:not([data-moo-acts-on]) { opacity: 0 !important; pointer-events: none !important; }
html[data-moo-page="chat"] [data-moo-acts-on] { opacity: 1 !important; }
html[data-moo-page="chat"] body { -webkit-touch-callout: none; }
html[data-moo-page="chat"] body :not(input, textarea, [contenteditable], [contenteditable] *) { -webkit-user-select: none; user-select: none; }
html[data-moo-quiet] [role=dialog] { opacity: 0 !important; }
.moo-heart { position: fixed; z-index: 2147483647; pointer-events: none; font-size: 54px; line-height: 1; translate: -50% -50%;
  animation: moo-heart 420ms cubic-bezier(.2, .9, .3, 1.2) forwards; }
@keyframes moo-heart { 0% { scale: .3; opacity: 0; } 35% { scale: 1.15; opacity: 1; } 70% { scale: 1; opacity: 1; } 100% { scale: 1.05; opacity: 0; } }
`;

  const post = m => { try { window.webkit.messageHandlers.insta.postMessage(m); } catch (e) { /* not in the app */ } };
  const chats = p => /^\/direct(\/|$)/.test(p);
  const listPath = p => /^\/direct(\/inbox)?\/?$/.test(p || "");
  const signIn = p => /^\/(accounts|challenge|auth_platform|two_factor|consent)(\/|$)/.test(p) || p.startsWith("/privacy/checks");
  const shared = p => /^\/(p|reel|reels|tv)\/[^/]+/.test(p) || /^\/(?!direct\/)[^/]+\/(p|reel|tv)\/[^/]+/.test(p) || /^\/stories\/[^/]+\/[^/]+/.test(p);
  const inChat = () => location.pathname.startsWith("/direct/t/");
  const quiet = () => !/(^|\.)instagram\.com$/.test(location.hostname) || signIn(location.pathname);
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  if (!quiet()) {
    const EN = "en-US,en;q=0.9", K = Symbol("moo.en");
    const ig = u => { try { return /(^|\.)instagram\.com$/.test(new URL(u, location.href).hostname); } catch (e) { return false; } };
    const X = XMLHttpRequest.prototype, open = X.open, send = X.send;
    X.open = function (m, u) { this[K] = ig(u); return open.apply(this, arguments); };
    X.send = function () {
      if (this[K] && !quiet()) { try { this.setRequestHeader("Accept-Language", EN); } catch (e) { /* already sent */ } }
      return send.apply(this, arguments);
    };
    const f = window.fetch;
    if (f) window.fetch = function (input, init) {
      try {
        const u = typeof input === "string" ? input : input && (input.url || input.href);
        if (u && ig(u) && !quiet()) {
          const h = new Headers((init && init.headers) || (input instanceof Request ? input.headers : undefined));
          if (!h.has("Accept-Language")) { h.set("Accept-Language", EN); init = Object.assign({}, init, { headers: h }); }
        }
      } catch (e) { /* as it was */ }
      return f.call(this, input, init);
    };
  }

  const told = new Set();
  const tell = s => {
    s = String(s).replace(/\s+/g, " ").slice(0, 160);
    if (!s || told.has(s) || told.size >= 40) return;
    told.add(s);
    post({ why: s });
  };
  const bare = u => { try { const x = new URL(u, location.href); return x.host + x.pathname; } catch (e) { return ""; } };
  addEventListener("error", e => {
    if (!quiet()) return;
    const t = e.target;
    if (t && t !== window && (t.src || t.href)) tell("didn't load: " + bare(t.src || t.href));
    else tell("page error: " + (e.message || "unknown"));
  }, true);
  addEventListener("unhandledrejection", e => {
    if (!quiet()) return;
    const r = e.reason;
    tell("page error: " + ((r && (r.message || r.name)) || String(r || "unknown")));
  });
  try {
    new PerformanceObserver(l => {
      if (!quiet()) return;
      for (const r of l.getEntries()) {
        if (!/fetch|xmlhttprequest|beacon/.test(r.initiatorType)) continue;
        if (!/login|bloks|ajax|graphql|\/api\//i.test(r.name)) continue;
        const st = typeof r.responseStatus === "number" && r.responseStatus ? " " + r.responseStatus : "";
        tell("call: " + bare(r.name) + st);
      }
    }).observe({ type: "resource", buffered: true });
  } catch (e) { /* no resource timing */ }

  const style = () => {
    if (document.getElementById("moo-insta")) return;
    const s = document.createElement("style");
    s.id = "moo-insta";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  };
  const darkQ = matchMedia("(prefers-color-scheme: dark)");
  const theme = () => {
    if (quiet()) return;
    const d = document.documentElement, c = d.classList, dk = darkQ.matches;
    const want = dk ? "__fb-dark-mode" : "__fb-light-mode", not = dk ? "__fb-light-mode" : "__fb-dark-mode";
    if (c.contains(not)) c.remove(not);
    if (!c.contains(want)) c.add(want);
    if (dk !== d.hasAttribute("data-moo-dark")) d.toggleAttribute("data-moo-dark", dk);
  };
  try { darkQ.addEventListener("change", theme); } catch (e) { darkQ.addListener(theme); }
  const page = () => {
    const d = document.documentElement.dataset, p = location.pathname;
    const k = quiet() ? "" : chats(p) ? (inChat() ? "chat" : "list") : shared(p) ? "one" : "other";
    if (k) { if (d.mooPage !== k) d.mooPage = k; } else if (d.mooPage) delete d.mooPage;
    return k;
  };
  const sheetN = new WeakMap();
  const quickRules = rs => {
    for (const r of rs) {
      if (r.cssRules && !r.style) { quickRules(r.cssRules); continue; }
      const st = r.style, d = st && st.transitionDuration;
      if (!d) continue;
      const ms = d.split(",").map(x => { x = x.trim(); return parseFloat(x) * (x.endsWith("ms") ? 1 : 1000) || 0; });
      if (ms.some(v => v > 90)) st.transitionDuration = ms.map(v => Math.min(v, 90) + "ms").join(", ");
    }
  };
  const quick = () => {
    for (const ss of document.styleSheets) {
      let rs;
      try { rs = ss.cssRules; } catch (e) { continue; }
      if (sheetN.get(ss) === rs.length) continue;
      sheetN.set(ss, rs.length);
      try { quickRules(rs); } catch (e) { /* a sheet it can't change */ }
    }
  };

  const viewer = () => [...document.querySelectorAll("[data-moo-one]")].some(e => e.isConnected && e.offsetHeight > 0);
  const seen = new WeakSet();
  const one = v => {
    if (seen.has(v)) return;
    let e = v.parentElement;
    for (let i = 0; e && i < 24; i++, e = e.parentElement) {
      const s = getComputedStyle(e);
      if (!s.scrollSnapType.includes("y") || !/auto|scroll/.test(s.overflowY)) continue;
      seen.add(v);
      if (e.hasAttribute("data-moo-one")) return;
      e.setAttribute("data-moo-one", "");
      let top = null;
      setTimeout(() => { top = e.scrollTop; }, 600);
      e.addEventListener("scroll", () => { if (top !== null && Math.abs(e.scrollTop - top) > 1) e.scrollTop = top; }, { passive: true });
      e.addEventListener("touchmove", ev => { if (ev.target.closest("[data-moo-one]") === e && !inner(ev.target, e)) ev.preventDefault(); }, { passive: false });
      return;
    }
  };
  const inner = (t, stop) => {
    for (let e = t; e && e !== stop; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (/auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 2) return true;
    }
    return false;
  };

  const shown = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const closeSvg = () => [...document.querySelectorAll('svg[aria-label="Close"]')].filter(s => shown(s) && s.getBoundingClientRect().top < 140).pop();
  const viewRoot = () => {
    const x = closeSvg();
    if (!x) return null;
    for (let e = x.parentElement; e && e !== document.body; e = e.parentElement) {
      if (e.offsetWidth < innerWidth - 2 || e.offsetHeight < innerHeight - 2) continue;
      const pos = getComputedStyle(e).position;
      if (pos !== "fixed" && pos !== "absolute") continue;
      const big = [...e.querySelectorAll("video, img")].some(m => m.getBoundingClientRect().width >= innerWidth * 0.6);
      return big ? e : null;
    }
    return null;
  };
  let vOn = false, markAt = 0, markRoot = null;
  const vSync = () => {
    const root = viewRoot(), on = !!root || viewer();
    if (root && (root !== markRoot || Date.now() - markAt > 500)) {
      markRoot = root;
      markAt = Date.now();
      const x = closeSvg(), b = x && (x.closest("[role=button], button") || x);
      if (b && !b.hasAttribute("data-moo-x")) b.setAttribute("data-moo-x", "");
      root.querySelectorAll('svg[aria-label]').forEach(s => {
        const r = s.getBoundingClientRect(), b = s.closest("[role=button], button");
        if (!b || b.hasAttribute("data-moo-x") || b.hasAttribute("data-moo-down") || r.width === 0) return;
        if (r.top < 90 && !b.closest("[data-moo-down]")) b.setAttribute("data-moo-down", "");
      });
      root.querySelectorAll("*").forEach(e => {
        if (e.hasAttribute("data-moo-up") || e.closest("[data-moo-up]")) return;
        const s = getComputedStyle(e);
        if (s.position !== "fixed" || e === root) return;
        const r = e.getBoundingClientRect();
        if (r.bottom >= innerHeight - 28 && r.height < 140 && r.width >= innerWidth - 4) e.setAttribute("data-moo-up", "");
      });
    }
    if (on !== vOn) { vOn = on; post({ viewer: on }); }
  };

  const up = (e, ok, n = 14) => { for (let i = 0; e && i < n; i++, e = e.parentElement) if (ok(e)) return e; return null; };
  const hide = e => { if (e && !e.hasAttribute("data-moo-hide")) e.setAttribute("data-moo-hide", ""); };
  const wide = e => e.offsetWidth >= innerWidth - 4;
  const pinned = e => { const s = getComputedStyle(e); return (s.position === "fixed" || s.position === "sticky") && wide(e); };
  const isActs = g => g.offsetWidth > 0 && g.offsetWidth < 140 && g.querySelectorAll("[role=button]").length >= 3;
  let want = "", wantAt = 0;
  function tidy(k) {
    if (k === "list") {
      const nav = document.querySelector("[role=navigation]");
      if (!nav) return;
      nav.querySelectorAll("[data-moo-hide]").forEach(e => e.removeAttribute("data-moo-hide"));
      const box = nav.querySelector("input");
      const row = [...nav.querySelectorAll("div[role=button], a[href^='/direct/t/']")]
        .find(b => b.offsetHeight >= 44 && b.offsetHeight <= 110 && b.offsetWidth >= innerWidth - 40 && !b.closest("ul, [role=list]") && !(box && b.contains(box)));
      let from = row;
      if (!from && box) {
        from = box;
        while (from.parentElement && from.parentElement !== nav && from.parentElement.offsetHeight <= 64) from = from.parentElement;
        hide(from);
      }
      for (let e = from; e && e !== nav; e = e.parentElement)
        for (let s = e.previousElementSibling; s; s = s.previousElementSibling) if (!(row && s.contains(row))) hide(s);
      if (box && want && box.value !== want && Date.now() - wantAt > 700) fill(box, want);
    }
    if (k === "chat") {
      document.querySelectorAll("[role=group]").forEach(g => { if (!g.hasAttribute("data-moo-acts") && isActs(g)) g.setAttribute("data-moo-acts", ""); });
    }
    if (k === "one") {
      const b = [...document.querySelectorAll('svg[aria-label="Back"]')].find(x => { const r = x.getBoundingClientRect(); return r.width > 0 && r.top < 80; });
      const btn = b && b.closest("[role=button], a, button");
      if (btn && !btn.closest("[data-moo-hide]")) hide(btn);
    }
    document.querySelectorAll('a[href="/"], a[href="/explore/"], a[href="/reels/"], a[href*="apps.apple.com"], a[href*="itunes.apple.com"], a[href^="itms-apps:"], a[href^="instagram:"]')
      .forEach(a => { if (a.closest("[data-moo-one]")) return; const bar = up(a, pinned); if (bar) hide(bar); else if (a.getAttribute("href") !== "/") hide(a); });
    const vc = document.querySelector('svg[aria-label="Voice Clip"], svg[aria-label="Add Photo or Video"], svg[aria-label="Choose a GIF or sticker"]');
    const pill = vc && up(vc, e => parseFloat(getComputedStyle(e).borderTopWidth) > 0 && parseFloat(getComputedStyle(e).borderRadius) >= 16, 10);
    if (pill && !pill.hasAttribute("data-moo-pill")) pill.setAttribute("data-moo-pill", "");
    document.querySelectorAll("video").forEach(one);
  }

  const trail = [];
  const noted = () => { const p = location.pathname; if (trail[trail.length - 1] !== p) { trail.push(p); if (trail.length > 30) trail.shift(); } };
  const cameFromList = () => inChat() && listPath(trail[trail.length - 2]);

  const where = a => {
    let u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { return { k: "no", p: "" }; }
    if (!/^https?:$/.test(u.protocol)) return { k: "no", p: "" };
    if (u.hostname === "l.instagram.com") { const to = u.searchParams.get("u"); return to ? { k: "out", to } : { k: "no", p: "" }; }
    if (!/(^|\.)instagram\.com$/.test(u.hostname)) return { k: "out", to: u.href };
    if (chats(u.pathname)) return { k: "ok" };
    return { k: "no", p: u.pathname };
  };
  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  const details = () => { const i = [...document.querySelectorAll('svg[aria-label="Conversation information"]')].find(shown); return i ? tap(i) : false; };
  addEventListener("click", e => {
    if (quiet()) return;
    noted();
    const t = e.target;
    const a = t && t.closest ? t.closest("a[href]") : null;
    if (!a) return;
    const btn = t.closest("[role=button], button");
    if (btn && btn !== a && a.contains(btn)) {
      if (inChat() && btn.querySelector('svg[aria-label="Back"]') && cameFromList()) { stop(e); history.back(); }
      return;
    }
    const w = where(a);
    if (w.k === "ok") return;
    if (w.k === "no" && inChat() && shared(w.p) && !viewer()) return;
    stop(e);
    if (w.k === "no" && inChat() && a.getBoundingClientRect().top < 100 && details()) return;
    if (w.k === "out") post({ out: w.to }); else post({ locked: w.p });
  }, true);

  const tap = s => { (s.closest("[role=button], button, a") || s).click(); return true; };
  Object.defineProperty(window, Symbol.for("moo.insta.back"), { value: () => {
    if (quiet()) return false;
    const top = s => s.getBoundingClientRect().top < 140;
    const close = closeSvg();
    if (close) return tap(close);
    const back = [...document.querySelectorAll('svg[aria-label="Back"]')].filter(s => shown(s) && top(s)).pop();
    if (back) return tap(back);
    return false;
  } });
  const fill = (box, q) => {
    wantAt = Date.now();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(box, q);
    box.dispatchEvent(new Event("input", { bubbles: true }));
  };
  Object.defineProperty(window, Symbol.for("moo.insta.find"), { value: q => {
    want = q;
    const box = document.querySelector("[role=navigation] input");
    if (!box) return false;
    if (box.value !== q) fill(box, q);
    if (!q) [150, 500, 1100].forEach(t => setTimeout(() => {
      const now = document.querySelector("[role=navigation] input");
      if (want || !now || now.value) return;
      const b = [...document.querySelectorAll('svg[aria-label="Back"]')].map(s => s.closest("[role=button], button, a"))
        .find(b => b && b.parentElement && b.parentElement.contains(now));
      if (b) b.click();
    }, t));
    return true;
  } });
  Object.defineProperty(window, Symbol.for("moo.insta.top"), { value: () => {
    const nav = document.querySelector("[role=navigation]");
    if (!nav) return false;
    [nav, ...nav.querySelectorAll("*")].forEach(e => { if (e.scrollTop > 0 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.scrollTo({ top: 0, behavior: "smooth" }); });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  } });

  const buzz = n => post({ buzz: n });
  const typing = () => { const a = document.activeElement; return a && (a.matches("input, textarea, [contenteditable=true], [role=textbox]") || a.isContentEditable) ? a : null; };
  const INTER = "[role=button], [role=link], a[href], button, video[controls]";
  const msgRow = t => {
    for (let e = t, i = 0; e && e !== document.body && i < 32; e = e.parentElement, i++) {
      if (e.matches("[data-moo-acts]")) continue;
      const n = e.querySelectorAll("[data-moo-acts]").length;
      if (n === 1) return e;
      if (n > 1) return null;
    }
    return null;
  };
  const ACT = { react: [/^React/i, 0], reply: [/^Reply/i, 1], more: [/options|^More/i, 2] };
  const act = (row, k) => {
    const g = row && row.querySelector("[data-moo-acts]");
    if (!g) return null;
    const bs = [...g.querySelectorAll("[role=button]")];
    return bs.find(b => ACT[k][0].test(b.getAttribute("aria-label") || (b.querySelector("[aria-label]") || {}).getAttribute?.("aria-label") || "")) || bs[ACT[k][1]] || null;
  };
  const actsOn = row => {
    document.querySelectorAll("[data-moo-acts-on]").forEach(x => x.removeAttribute("data-moo-acts-on"));
    const g = row && row.querySelector("[data-moo-acts]");
    if (g) g.setAttribute("data-moo-acts-on", "");
  };
  const pop = (x, y) => {
    const h = document.createElement("div");
    h.className = "moo-heart";
    h.textContent = "❤️";
    h.style.left = x + "px"; h.style.top = y + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 480);
  };
  const heart = async (row, x, y) => {
    const b = act(row, "react");
    if (!b) return;
    pop(x, y);
    buzz(10);
    const html = document.documentElement;
    html.setAttribute("data-moo-quiet", "");
    const had = new Set(document.querySelectorAll("[role=dialog]"));
    b.click();
    let dlg = null;
    for (let i = 0; i < 25 && !dlg; i++) { await sleep(40); dlg = [...document.querySelectorAll("[role=dialog]")].find(d => !had.has(d) && shown(d)); }
    const h = dlg && [...dlg.querySelectorAll("[role=button], button")].find(x => /^❤/.test(x.textContent.trim()));
    if (h) h.click(); else if (dlg) b.click();
    setTimeout(() => html.removeAttribute("data-moo-quiet"), 160);
  };
  const slide = (el, x, ms) => { el.style.transition = ms ? `translate ${ms}ms ease-out, opacity ${ms}ms ease-out` : "none"; el.style.translate = x; };
  const scroller = t => {
    for (let e = t; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (/auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 2) return e;
    }
    return document.scrollingElement;
  };
  const composerTop = () => {
    const b = document.querySelector('[role=textbox], textarea, [contenteditable="true"]');
    return b ? b.getBoundingClientRect().top - 14 : innerHeight;
  };
  const headerBottom = () => {
    const b = [...document.querySelectorAll('svg[aria-label="Back"], svg[aria-label="Conversation information"]')].filter(s => shown(s) && s.getBoundingClientRect().top < 120);
    return b.length ? Math.max(...b.map(s => s.getBoundingClientRect().bottom)) + 12 : 0;
  };

  let G = null, last = { t: 0, row: null };
  addEventListener("touchstart", e => {
    G = null;
    if (quiet() || e.touches.length !== 1) return;
    const t = e.target, p = e.touches[0], k = document.documentElement.dataset.mooPage;
    const g = { x: p.clientX, y: p.clientY, t: Date.now(), el: t, mode: "" };
    if (vOn || k === "one") {
      if (t.closest('[role=dialog], input, textarea, [role=textbox], [contenteditable="true"]')) return;
      G = Object.assign(g, { kind: "view", root: viewRoot(), close: closeSvg() });
      return;
    }
    if (k === "list") {
      if (t.closest("input, textarea")) return;
      G = Object.assign(g, { kind: "list", sc: scroller(t), nav: document.querySelector("[role=navigation]") });
      G.top0 = G.sc ? G.sc.scrollTop : 0;
      return;
    }
    if (k !== "chat" || t.closest('[role=dialog], [role=menu], [role=listbox], input, textarea, [role=textbox], [contenteditable="true"]')) return;
    if (p.clientY < headerBottom() || p.clientY > composerTop()) return;
    const row = msgRow(t);
    G = Object.assign(g, { kind: "chat", row });
    if (row) G.hold = setTimeout(() => {
      if (G !== g || g.mode) return;
      g.held = true;
      buzz(14);
      if (typing()) typing().blur();
      actsOn(row);
      const b = act(row, "react");
      if (b) b.click();
    }, 430);
  }, { capture: true, passive: true });

  addEventListener("touchmove", e => {
    const g = G;
    if (!g || e.touches.length !== 1) return;
    const p = e.touches[0], dx = p.clientX - g.x, dy = p.clientY - g.y;
    if (!g.mode) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      clearTimeout(g.hold);
      if (g.held) g.mode = "held";
      else if (g.kind === "view") g.mode = dy > 0 && Math.abs(dx) < dy ? "down" : "other";
      else if (g.kind === "list") {
        const finding = !!want;
        if (Math.abs(dx) > Math.abs(dy) * 1.4) g.mode = "chip";
        else if (dy > 0 && !finding && g.top0 <= 0 && (!g.sc || g.sc.scrollTop <= 0)) g.mode = "pull";
        else g.mode = "other";
      } else if (g.row && dx > 0 && Math.abs(dy) < dx * 0.6 && g.x > 28) {
        g.mode = "reply";
        g.move = g.row;
      } else g.mode = "other";
    }
    if (g.mode === "down") {
      e.preventDefault();
      const el = g.root || document.body;
      slide(el, `0 ${Math.max(0, dy)}px`, 0);
      el.style.opacity = String(Math.max(0.4, 1 - dy / 700));
    } else if (g.mode === "pull") {
      e.preventDefault();
      const d = Math.max(0, Math.min(dy * 0.45, 96));
      if (g.nav) slide(g.nav, `0 ${d}px`, 0);
      const armed = d >= 64;
      if (armed !== !!g.armed) { g.armed = armed; if (armed) buzz(10); }
    } else if (g.mode === "chip") {
      e.preventDefault();
      const armed = Math.abs(dx) >= 72;
      if (g.nav) slide(g.nav, `${Math.max(-40, Math.min(40, dx * 0.25))}px 0`, 0);
      if (armed !== !!g.armed) { g.armed = armed; if (armed) buzz(8); }
    } else if (g.mode === "reply") {
      e.preventDefault();
      const x = Math.max(0, Math.min(dx, 120)) * 0.6;
      slide(g.move, `${x}px 0`, 0);
      const armed = x >= 50;
      if (armed !== !!g.armed) { g.armed = armed; if (armed) buzz(8); }
    } else if (g.kind === "chat" && g.mode === "other" && dy > 34 && typing()) typing().blur();
  }, { capture: true, passive: false });

  addEventListener("touchend", e => {
    const g = G;
    G = null;
    if (!g) return;
    clearTimeout(g.hold);
    const p = e.changedTouches[0], dx = p.clientX - g.x, dy = p.clientY - g.y, fast = Date.now() - g.t < 260;
    if (g.mode === "down") {
      const el = g.root || document.body;
      if (dy > 110 || (fast && dy > 50)) {
        if (g.root) { const x = g.close || closeSvg(); if (x) tap(x); setTimeout(() => { slide(el, "", 0); el.style.opacity = ""; }, 200); }
        else { slide(el, "", 0); el.style.opacity = ""; post({ back: 1 }); }
      } else { slide(el, "0 0", 90); el.style.opacity = ""; }
      return;
    }
    if (g.mode === "pull") { if (g.nav) slide(g.nav, "0 0", 90); if (g.armed) post({ refresh: 1 }); return; }
    if (g.mode === "chip") { if (g.nav) slide(g.nav, "0 0", 90); if (g.armed) post({ chip: dx < 0 ? 1 : -1 }); return; }
    if (g.mode === "reply") { slide(g.move, "0 0", 90); if (g.armed) {
      const b = act(g.row, "reply"); if (b) b.click();
      const box = document.querySelector('[role=textbox], textarea, [contenteditable="true"]');
      if (box) box.focus();
    } return; }
    if (g.kind !== "chat") return;
    if (g.held) { e.preventDefault(); return; }
    if (g.mode || Date.now() - g.t > 450) return;
    if (!g.row) { if (typing()) typing().blur(); actsOn(null); return; }
    e.preventDefault();
    const hit = g.el.closest(INTER);
    if (hit && g.row.contains(hit) && !hit.closest("[data-moo-acts]:not([data-moo-acts-on])")) {
      last = { t: 0, row: null };
      if (!hit.closest("[data-moo-acts]")) actsOn(null);
      hit.click();
      return;
    }
    if (typing()) typing().blur();
    actsOn(null);
    if (last.row === g.row && Date.now() - last.t < 330) { last = { t: 0, row: null }; heart(g.row, p.clientX, p.clientY); }
    else last = { t: Date.now(), row: g.row };
  }, { capture: true, passive: false });

  addEventListener("touchcancel", () => {
    const g = G;
    G = null;
    if (!g) return;
    clearTimeout(g.hold);
    if (g.mode === "reply" && g.move) slide(g.move, "0 0", 90);
    if ((g.mode === "pull" || g.mode === "chip") && g.nav) slide(g.nav, "0 0", 90);
    if (g.mode === "down") { const el = g.root || document.body; slide(el, "0 0", 90); el.style.opacity = ""; }
  }, true);

  let queued = false;
  function later() {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      const k = page();
      if (!k) return;
      noted();
      style();
      theme();
      quick();
      tidy(k);
      vSync();
    }, 200);
  }
  let fastF = 0;
  const soon = () => {
    if (fastF) return;
    fastF = requestAnimationFrame(() => {
      fastF = 0;
      if (quiet()) return;
      document.querySelectorAll("video").forEach(one);
      vSync();
    });
  };
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(() => { later(); soon(); }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("popstate", later);
  document.addEventListener("DOMContentLoaded", later);
  later();
})();
