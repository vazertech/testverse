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
html[data-moo-page], html[data-moo-page] body { background: #FFFFFF !important; -webkit-tap-highlight-color: transparent; }
html[data-moo-page] body { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif !important; }
html[data-moo-page] :is(h1, h1 span, h2, h2 span, strong, b) { font-weight: 600 !important; }
[data-moo-hide] { display: none !important; }
[data-moo-room] { margin-top: var(--moo-room, 0px) !important; }
[data-moo-pill] { border-color: transparent !important; background: #F2F2F4 !important; }
[data-moo-pill] > div, [data-moo-pill] > div > div { background: transparent !important; }
html[data-moo-page="one"], html[data-moo-page="one"] body { overflow: hidden !important; overscroll-behavior: none !important; }
html[data-moo-page="story"], html[data-moo-page="story"] body { background: #000000 !important; overflow: hidden !important; overscroll-behavior: none !important; }
html[data-moo-page="story"] body { -webkit-touch-callout: none; }
html[data-moo-page="story"] body :not(input, textarea, [contenteditable], [contenteditable] *) { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
[data-moo-one] { overflow: hidden !important; overscroll-behavior: none !important; height: 100% !important; max-height: none !important; }
[data-moo-x] { opacity: 0 !important; pointer-events: none !important; }
[data-moo-down] { translate: 0 var(--moo-st, 0px) !important; }
[data-moo-up] { translate: 0 calc(-1 * var(--moo-sb, 0px)) !important; }
html[data-moo-page="chat"] [data-moo-acts]:not([data-moo-acts-on]) { opacity: 0 !important; pointer-events: none !important; }
html[data-moo-page="chat"] [data-moo-acts-on] { opacity: 1 !important; }
html[data-moo-page="chat"] body { -webkit-touch-callout: none; }
html[data-moo-page="chat"] body :not(input, textarea, [contenteditable], [contenteditable] *) { -webkit-user-select: none; user-select: none; }
html[data-moo-page="list"], html[data-moo-page="list"] .__fb-light-mode { --ig-highlight-background: 255, 255, 255 !important;
  --hover-overlay: transparent !important; --press-overlay: transparent !important; }
html[data-moo-page="list"] body { -webkit-touch-callout: none; }
html[data-moo-page="list"] body :not(input, textarea, [contenteditable], [contenteditable] *) { -webkit-user-select: none; user-select: none; }
html[data-moo-page="list"] [role=navigation] :is([role=button], a[href^="/direct/t/"]):is(:hover, :active, :focus, :focus-visible) {
  background-color: transparent !important; outline: none !important; }
html[data-moo-quiet] [role=dialog] { opacity: 0 !important; }
.moo-heart { position: fixed; z-index: 2147483647; pointer-events: none; font-size: 54px; line-height: 1; translate: -50% -50%;
  animation: moo-heart 420ms cubic-bezier(.2, .9, .3, 1.2) forwards; }
@keyframes moo-heart { 0% { scale: .3; opacity: 0; } 35% { scale: 1.15; opacity: 1; } 70% { scale: 1; opacity: 1; } 100% { scale: 1.05; opacity: 0; } }
html[data-moo-rv], html[data-moo-rv] body { background: #000000 !important; }
html[data-moo-rv] [data-moo-rvroot] { background: #000000 !important; }
html[data-moo-rv] [data-moo-rvroot] * { visibility: hidden !important; }
html[data-moo-rv] [data-moo-pop], html[data-moo-rv] [data-moo-pop] * { visibility: visible !important; }
html[data-moo-rv] [data-moo-rvroot] [data-moo-rvv] { visibility: visible !important; position: fixed !important; inset: 0 !important;
  width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; margin: 0 !important;
  object-fit: contain !important; background: #000000 !important; z-index: 2147483000 !important;
  transform: scale(var(--moo-z, 1)) !important; transform-origin: var(--moo-zo, 50% 50%) !important;
  transition: transform var(--moo-zt, 0ms) ease-out !important; }
#moo-rv { display: none; position: fixed; inset: 0; z-index: 2147483600; pointer-events: none; color: #FFFFFF;
  font: 15px/1.35 -apple-system, "SF Pro Text", system-ui, sans-serif; -webkit-user-select: none; user-select: none; }
html[data-moo-rv]:not([data-moo-rvpop]) #moo-rv { display: block; }
html[data-moo-rv] #moo-rv, html[data-moo-rv] #moo-rv * { visibility: visible !important; }
#moo-rv button { all: unset; pointer-events: auto; position: absolute; width: 44px; height: 44px; display: grid; place-items: center;
  -webkit-tap-highlight-color: transparent; }
#moo-rv button svg { width: 26px; height: 26px; filter: drop-shadow(0 1px 3px rgba(0, 0, 0, .55)); }
#moo-rv .s { top: calc(var(--moo-st, 0px) + 4px); right: 8px; }
#moo-rv .fs { right: 8px; bottom: calc(var(--moo-sb, 0px) + 280px); }
#moo-rv .pp { right: 8px; bottom: calc(var(--moo-sb, 0px) + 230px); }
#moo-rv .k { right: 8px; bottom: calc(var(--moo-sb, 0px) + 180px); }
#moo-rv .f { right: 8px; bottom: calc(var(--moo-sb, 0px) + 130px); }
#moo-rv .v { right: 8px; bottom: calc(var(--moo-sb, 0px) + 80px); }
#moo-rv .m { right: 8px; bottom: calc(var(--moo-sb, 0px) + 30px); }
#moo-rv .r { top: calc(var(--moo-st, 0px) + 4px); right: 56px; font: 600 15px/1 -apple-system, "SF Pro Text", system-ui, sans-serif;
  text-shadow: 0 1px 3px rgba(0, 0, 0, .6); }
#moo-rv .x2 { display: none; position: absolute; top: calc(var(--moo-st, 0px) + 60px); left: 50%; translate: -50% 0; padding: 8px 14px;
  border-radius: 999px; background: rgba(0, 0, 0, .55); font-weight: 600; font-size: 14px; }
html[data-moo-fast] #moo-rv .x2 { display: block; }
#moo-rv .p { position: absolute; left: 12px; right: 12px; bottom: calc(var(--moo-sb, 0px) + 4px); height: 26px; pointer-events: auto; }
#moo-rv .p b, #moo-rv .p i { position: absolute; left: 0; top: 12px; height: 2px; border-radius: 2px; }
#moo-rv .p b { right: 0; background: rgba(255, 255, 255, .3); }
#moo-rv .p i { width: 0; background: #FFFFFF; }
html[data-moo-scrub] #moo-rv .p b, html[data-moo-scrub] #moo-rv .p i { top: 10px; height: 5px; }
#moo-rv .t { display: none; position: absolute; left: 0; right: 0; bottom: calc(var(--moo-sb, 0px) + 40px); text-align: center;
  font-weight: 600; font-variant-numeric: tabular-nums; text-shadow: 0 1px 3px rgba(0, 0, 0, .6); }
html[data-moo-scrub] #moo-rv .t { display: block; }
html:is([data-moo-bare], [data-moo-scrub]) #moo-rv :is(button, .c) { opacity: 0 !important; pointer-events: none !important; }
html[data-moo-bare] #moo-rv .p { opacity: 0; }
#moo-rv .c { position: absolute; left: 16px; right: 64px; bottom: calc(var(--moo-sb, 0px) + 36px); pointer-events: auto;
  text-shadow: 0 1px 3px rgba(0, 0, 0, .6); display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden;
  white-space: pre-line; }
#moo-rv .c.open { -webkit-line-clamp: 14; overflow-y: auto; max-height: 45vh; }
#moo-rv .c:empty { display: none; }
html[data-moo-hop], html[data-moo-hop] body { background: #000000 !important; }
html[data-moo-hop] body > * { visibility: hidden !important; }
`;

  const post = m => { try { window.webkit.messageHandlers.insta.postMessage(m); } catch (e) { /* not in the app */ } };
  const fetch0 = window.fetch;
  const chats = p => /^\/direct(\/|$)/.test(p);
  const listPath = p => /^\/direct(\/inbox)?\/?$/.test(p || "");
  const signIn = p => /^\/(accounts|challenge|auth_platform|two_factor|consent)(\/|$)/.test(p) || p.startsWith("/privacy/checks");
  const shared = p => /^\/(p|reel|reels|tv)\/[^/]+/.test(p) || /^\/(?!direct\/)[^/]+\/(p|reel|tv)\/[^/]+/.test(p) || /^\/stories\/[^/]+\/[^/]+/.test(p);
  const story = p => /^\/stories\//.test(p || "");
  const inChat = () => location.pathname.startsWith("/direct/t/");
  const savedPage = p => /^\/[^/]+\/saved(\/|$)/.test(p || "");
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

  const NOT_PEOPLE = new Set(["direct", "explore", "reels", "reel", "p", "tv", "stories", "accounts", "about", "legal",
    "developer", "web", "emails", "challenge", "privacy", "your_activity", "settings", "notifications", "session", "oauth",
    "api", "graphql", "ajax", "static", "directory", "topics", "locations", "music", "audio", "create", "lite", "help", "terms"]);
  const personOf = a => {
    let u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { return ""; }
    if (!/(^|\.)instagram\.com$/.test(u.hostname)) return "";
    const m = /^\/([A-Za-z0-9._]{1,30})\/?$/.exec(u.pathname);
    return m && !NOT_PEOPLE.has(m[1].toLowerCase()) ? m[1] : "";
  };
  const pageOf = p => {
    const m = /^\/([A-Za-z0-9._]{1,30})(?:\/(?:(?:reels|tagged|reposts|guides|channel|feed|followers|following)(?:\/[^/]+)?\/?)?)?$/.exec(p || "");
    return m && !NOT_PEOPLE.has(m[1].toLowerCase()) && !signIn(p) ? m[1].toLowerCase() : "";
  };
  const PK = "moo.person";
  const WK = "moo.insta.who";
  let whoMap = null, whoSave = 0, learnedAt = 0;
  const picKey = s => { try { return (new URL(s, location.href).pathname.split("/").pop() || "").toLowerCase(); } catch (e) { return ""; } };
  const whoAll = () => {
    if (!whoMap) { try { whoMap = JSON.parse(localStorage.getItem(WK) || "{}") || {}; } catch (e) { whoMap = {}; } }
    return whoMap;
  };
  const learn = (src, who) => {
    const k = picKey(src);
    if (k.length < 8 || !/^[A-Za-z0-9._]{1,30}$/.test(who || "")) return;
    const m = whoAll();
    if (m[k] === who) return;
    delete m[k];
    m[k] = who;
    const ks = Object.keys(m);
    for (let i = 0; i < ks.length - 800; i++) delete m[ks[i]];
    clearTimeout(whoSave);
    whoSave = setTimeout(() => { try { localStorage.setItem(WK, JSON.stringify(m)); } catch (e) { /* full */ } }, 800);
  };
  const whoOf = src => whoAll()[picKey(src)] || "";
  const learnTop = () => {
    if (Date.now() - learnedAt < 1500) return;
    learnedAt = Date.now();
    for (const a of document.querySelectorAll("a[href]")) {
      const r = a.getBoundingClientRect();
      if (r.width === 0 || r.top > 160 || r.bottom < 0) continue;
      const who = personOf(a), i = who && a.querySelector("img");
      if (i && (i.currentSrc || i.src)) learn(i.currentSrc || i.src, who);
    }
  };
  const walk = (o, d) => {
    if (!o || typeof o !== "object" || d > 30) return;
    if (Array.isArray(o)) { for (const x of o) walk(x, d + 1); return; }
    const p = o.profile_pic_url || o.profile_pic_url_hd || o.profilePicUrl || o.profile_picture_url;
    if (typeof o.username === "string" && typeof p === "string") learn(p, o.username);
    for (const k in o) { const v = o[k]; if (v && typeof v === "object") walk(v, d + 1); }
  };
  const takeIn = s => {
    if (typeof s !== "string" || s.length > 4e6 || s.indexOf('"username"') < 0) return;
    s = s.replace(/^for \(;;\);/, "");
    try { walk(JSON.parse(s), 0); return; } catch (e) { /* line by line */ }
    for (const l of s.split("\n")) if (l.indexOf('"username"') >= 0) { try { walk(JSON.parse(l), 0); } catch (e) { /* not JSON */ } }
  };
  if (!quiet()) {
    const ours = u => {
      try {
        const x = new URL(u, location.href);
        return /(^|\.)instagram\.com$/.test(x.hostname) && /^\/(api\/graphql|graphql\/query|api\/v1\/)/.test(x.pathname);
      } catch (e) { return false; }
    };
    const X = XMLHttpRequest.prototype, open = X.open;
    X.open = function (m, u) {
      if (chats(location.pathname) && ours(u)) this.addEventListener("load", function () {
        try {
          if (this.responseType === "" || this.responseType === "text") takeIn(this.responseText);
          else if (this.responseType === "json") walk(this.response, 0);
        } catch (e) { /* as it was */ }
      });
      return open.apply(this, arguments);
    };
    const f = window.fetch;
    if (f) window.fetch = function (input) {
      const p = f.apply(this, arguments);
      try {
        const u = typeof input === "string" ? input : input && (input.url || input.href);
        if (u && chats(location.pathname) && ours(u)) p.then(r => { if (r && r.ok) r.clone().text().then(takeIn, () => {}); }, () => {});
      } catch (e) { /* as it was */ }
      return p;
    };
  }
  const listWho = (t, e) => {
    const row = t.closest("[role=navigation] [role=button], [role=navigation] a[href^='/direct/t/']");
    if (!row) return "";
    const pics = [...row.querySelectorAll("img")].filter(i => { const r = i.getBoundingClientRect(); return r.width >= 24 && r.left < 110; });
    if (pics.length !== 1) return "";
    const r = pics[0].getBoundingClientRect();
    if (e.clientX < r.left - 6 || e.clientX > r.right + 6 || e.clientY < r.top - 6 || e.clientY > r.bottom + 6) return "";
    const m = /^([A-Za-z0-9._]{1,30})'s profile picture$/.exec(pics[0].alt || "");
    return m ? m[1] : whoOf(pics[0].currentSrc || pics[0].src);
  };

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
  const theme = () => {
    if (quiet()) return;
    const c = document.documentElement.classList;
    if (c.contains("__fb-dark-mode")) c.remove("__fb-dark-mode");
    if (!c.contains("__fb-light-mode")) c.add("__fb-light-mode");
  };
  const page = () => {
    const d = document.documentElement.dataset, p = location.pathname;
    const k = quiet() ? "" : chats(p) ? (inChat() ? "chat" : "list") : savedPage(p) ? "saved" : story(p) ? "story" : shared(p) ? "one" : pageOf(p) ? "profile" : "other";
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
      if (ms.some(v => v > 1)) st.transitionDuration = ms.map(v => Math.min(v, 1) + "ms").join(", ");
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
  const mine = el => !el || !el.closest || !!el.closest("#moo-rv, .moo-heart, [data-moo-slide]");
  const done = a => {
    try { if (a.playState !== "finished" && a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }
    catch (e) { /* one it can't end */ }
  };
  const ends = e => { const t = e.target; if (t instanceof Element && !mine(t)) t.getAnimations().forEach(done); };
  addEventListener("animationstart", ends, true);
  addEventListener("transitionrun", ends, true);
  const animate0 = Element.prototype.animate;
  if (animate0) Element.prototype.animate = function (...a) { const x = animate0.apply(this, a); if (!mine(this)) done(x); return x; };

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

  const ICON = {
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6M17 9l6 6"/></svg>',
    cmt: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.7 16.4A9 9 0 1 0 17.3 20l3.7 1-0.3-4.6z"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-4.2-6 4.2z"/></svg>',
    saved: '<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-4.2-6 4.2z"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="#fff"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    pip: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><rect x="12" y="12" width="7" height="5" rx="1" fill="#fff"/></svg>',
    ff: '<svg viewBox="0 0 24 24" fill="#fff" width="13" height="13" style="vertical-align:-1px;margin-right:6px"><path d="M2 5v14l10-7zM12 5v14l10-7z"/></svg>'
  };
  const RATES = [1, 1.5, 2, 0.5];
  let rvRate = 1, holdOn = false, Z = null, scrubbing = false;
  const rateText = r => r + "\u00D7";
  const setRate = r => {
    rvRate = r;
    if (rvV && !holdOn) rvV.playbackRate = r;
    const b = rvEl && rvEl.querySelector(".r");
    if (b) b.textContent = rateText(r);
  };
  const holdStart = () => {
    if (!rvV) return;
    holdOn = true;
    rvV.playbackRate = 2;
    if (rvV.paused) rvV.play().catch(() => {});
    document.documentElement.setAttribute("data-moo-fast", "");
    document.documentElement.setAttribute("data-moo-bare", "");
    buzz(10);
  };
  const holdEnd = () => {
    if (!holdOn) return;
    holdOn = false;
    if (rvV) rvV.playbackRate = rvRate;
    document.documentElement.removeAttribute("data-moo-fast");
    if (!Z) document.documentElement.removeAttribute("data-moo-bare");
  };
  const zoomEnd = () => {
    const v = rvV;
    Z = null;
    if (v) {
      v.style.setProperty("--moo-zt", "220ms");
      v.style.setProperty("--moo-z", "1");
      setTimeout(() => v.style.setProperty("--moo-zt", "0ms"), 260);
    }
    if (!holdOn) document.documentElement.removeAttribute("data-moo-bare");
  };
  const clockOf = t => { const n = Math.max(0, Math.floor(isFinite(t) ? t : 0)); return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); };
  const lineTick = () => {
    if (!rvEl || !rvV || scrubbing || !document.documentElement.hasAttribute("data-moo-rv")) return;
    const d = rvV.duration, p = rvEl.querySelector(".p");
    const ok = isFinite(d) && d > 0;
    p.style.display = ok ? "" : "none";
    if (ok) p.lastElementChild.style.width = Math.min(100, rvV.currentTime / d * 100).toFixed(2) + "%";
  };
  const scrubTo = (e, end) => {
    const v = rvV, p = rvEl && rvEl.querySelector(".p"), t = e.touches[0] || e.changedTouches[0];
    if (!v || !p || !t || !isFinite(v.duration) || v.duration <= 0) return;
    const r = p.getBoundingClientRect(), f = Math.min(1, Math.max(0, (t.clientX - r.left) / Math.max(1, r.width)));
    const at = f * v.duration;
    p.lastElementChild.style.width = (f * 100).toFixed(2) + "%";
    rvEl.querySelector(".t").textContent = clockOf(at) + " / " + clockOf(v.duration);
    if (!end && typeof v.fastSeek === "function") v.fastSeek(at); else v.currentTime = at;
  };
  const fullEnd = () => post({ full: false });
  const goFull = () => {
    const v = rvV;
    if (!v || typeof v.webkitEnterFullscreen !== "function") return;
    post({ full: true });
    try { v.webkitEnterFullscreen(); } catch (e) { /* not now */ }
    setTimeout(() => { if (!v.webkitDisplayingFullscreen) fullEnd(); }, 1500);
  };
  const goPip = () => {
    const v = rvV;
    if (!v) return;
    try { v.disablePictureInPicture = false; v.removeAttribute("disablepictureinpicture"); } catch (e) { /* as it is */ }
    try {
      if (v.webkitSupportsPresentationMode && v.webkitSupportsPresentationMode("picture-in-picture")) v.webkitSetPresentationMode("picture-in-picture");
      else if (v.requestPictureInPicture) v.requestPictureInPicture().catch(() => {});
    } catch (e) { /* not now */ }
  };
  const curVideo = () => {
    const mid = innerHeight / 2, d = v => { const r = v.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - mid); };
    return [...document.querySelectorAll("video")].filter(v => { const r = v.getBoundingClientRect(); return r.width >= innerWidth * 0.6 && r.height > 120; })
      .sort((a, b) => d(a) - d(b))[0] || null;
  };
  const itemOf = v => { let e = v; while (e.parentElement && e.parentElement !== document.body && e.parentElement.querySelectorAll("video").length === 1) e = e.parentElement; return e; };
  const btnIn = (scopes, re) => {
    for (const sc of scopes) {
      if (!sc) continue;
      const x = [...sc.querySelectorAll("svg[aria-label]")].find(s => re.test(s.getAttribute("aria-label")) && !s.closest("#moo-rv"));
      if (x) return x.closest("[role=button], button, a") || x.parentElement;
    }
    return null;
  };
  const MORE = /\s*(…|\.\.\.)\s*more\s*$/i;
  const capOf = (item, onPage) => {
    const c = capEl(item);
    const raw = c ? c.textContent.trim() : "";
    if (onPage) {
      const t = document.title.split(" | ");
      if (t.length >= 3 && t[t.length - 1].trim() === "Instagram") {
        const full = t.slice(1, -1).join(" | ").replace(/^[\s\u200e\u200f]+|[\s\u200e\u200f]+$/g, "");
        if (full.length >= raw.replace(MORE, "").length) return { t: full, el: c, cut: false };
      }
    }
    const tail = !!c && [...c.querySelectorAll("span, div, [role=button]")].some(n => /^more$/i.test(n.textContent.trim()));
    return { t: raw.replace(tail ? /\s*(…|\.\.\.)?\s*more\s*$/i : MORE, ""), el: c, cut: tail || MORE.test(raw) };
  };
  const capEl = item => {
    const c = [...item.querySelectorAll("div[dir=auto], span[dir=auto], h1")].filter(e => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.top > innerHeight * 0.45 && r.top < innerHeight && !e.closest("a, button, [data-moo-up], #moo-rv");
    }).sort((a, b) => b.textContent.length - a.textContent.length)[0];
    return c || null;
  };
  let rvEl = null, rvV = null, rvRoot = null, rvPage = false, rvCap = { t: "", el: null, cut: false }, rvOpen = false;
  const showPop = (had, v) => {
    const POP = "[role=dialog], [role=menu], [aria-modal=true]";
    const pop = [...document.querySelectorAll(POP)].find(d => !had.has(d) && !d.contains(v));
    if (!pop) return false;
    const html = document.documentElement;
    pop.setAttribute("data-moo-pop", "");
    html.setAttribute("data-moo-rvpop", "");
    const w = setInterval(() => { if (!pop.isConnected || !shown(pop)) { clearInterval(w); html.removeAttribute("data-moo-rvpop"); } }, 250);
    return true;
  };
  const capOpen = async () => {
    const el = rvCap.el, v = rvV;
    if (!el || !rvCap.cut) return;
    const x = [...el.querySelectorAll("span, div, [role=button]")].reverse().find(n => /^(…|\.\.\.)?\s*more$/i.test(n.textContent.trim()))
      || el.closest("[role=button]") || el;
    const had = new Set(document.querySelectorAll("[role=dialog], [role=menu], [aria-modal=true]"));
    x.click();
    for (let i = 0; i < 8; i++) { await sleep(120); if (showPop(had, v)) return; rvSync(); if (!rvCap.cut) return; }
  };
  const SNK = "moo.rv.sound";
  const wantSound = () => { try { return localStorage.getItem(SNK) === "1"; } catch (e) { return false; } };
  const soundOn = v => [60, 350, 900, 1800].forEach(t => setTimeout(() => {
    if (v !== rvV || !v.muted || !wantSound()) return;
    const b = btnIn([itemOf(v), rvRoot, document], /^(Audio is muted|Unmute|Toggle audio)/i);
    if (b) b.click(); else v.muted = false;
    setTimeout(() => {
      if (v !== rvV || !wantSound()) return;
      if (v.muted) v.muted = false;
      if (v.paused) v.play().catch(() => {});
      rvIcons();
    }, 120);
  }, t));
  const SAVE = /^(Save|Remove|Unsave)$/i;
  const saveSvg = () => {
    for (const sc of [rvV && itemOf(rvV), rvRoot, document]) {
      if (!sc) continue;
      const x = [...sc.querySelectorAll("svg[aria-label]")].find(n => SAVE.test(n.getAttribute("aria-label")) && !n.closest("#moo-rv"));
      if (x) return x;
    }
    return null;
  };
  const rvIcons = () => {
    if (!rvEl || !rvV) return;
    const s = rvEl.querySelector(".s"), m = rvV.muted ? "off" : "on";
    if (s.dataset.m !== m) { s.dataset.m = m; s.innerHTML = ICON[m]; s.setAttribute("aria-label", rvV.muted ? "Sound on" : "Sound off"); }
    const v = rvEl.querySelector(".v"), x = saveSvg(), sv = x && /^(Remove|Unsave)$/i.test(x.getAttribute("aria-label")) ? "saved" : "save";
    if (v && v.dataset.m !== sv) { v.dataset.m = sv; v.innerHTML = ICON[sv]; v.setAttribute("aria-label", sv === "saved" ? "Remove from saved" : "Save"); }
  };
  const press = async k => {
    const v = rvV;
    if (!v) return;
    const scopes = [itemOf(v), rvRoot, document];
    if (k === "s") {
      const was = v.muted, b = btnIn(scopes, /^(Audio is (muted|playing)|Toggle audio|Mute|Unmute)/i);
      if (b) b.click();
      await sleep(150);
      if (v.muted === was) v.muted = !was;
      if (!v.muted && v.paused) v.play().catch(() => {});
      try { localStorage.setItem(SNK, v.muted ? "0" : "1"); } catch (e) { /* not kept */ }
      return rvIcons();
    }
    if (k === "v") {
      const b = btnIn(scopes, SAVE);
      if (!b) return press("m");
      buzz(8);
      b.click();
      [250, 800].forEach(t => setTimeout(rvIcons, t));
      setTimeout(() => {
        const code = rvPage ? codeOf(location.pathname) : "", x = saveSvg();
        if (!code || !x || v !== rvV) return;
        if (/^Save$/i.test(x.getAttribute("aria-label"))) { post({ reelGone: code }); return; }
        const m = reelMeta.get(code) || { code }, src = v.currentSrc || v.src || "";
        if (/^https:/.test(src)) m.video = src;
        if (rvCap.t) m.caption = rvCap.t.slice(0, 2200);
        m.kind = "reel";
        reelMeta.set(code, m);
        reelSend(true);
      }, 900);
      return;
    }
    const b = btnIn(scopes, k === "m" ? /^(More|More options)$/i : k === "k" ? /^(Comment|Comments|View comments)$/i
      : /^(Share|Share post|Send|Send post|Forward)$/i);
    if (!b) {
      const code = (location.pathname.match(/\/(?:reel|reels|p|tv)\/([^/]+)/) || [])[1];
      if (k === "k" && rvPage && code) { buzz(8); location.assign("/p/" + code + "/comments/"); }
      return;
    }
    buzz(8);
    const had = new Set(document.querySelectorAll("[role=dialog], [role=menu], [aria-modal=true]"));
    b.click();
    for (let i = 0; i < 100; i++) { await sleep(40); if (showPop(had, v)) return; }
  };
  const rvUI = () => {
    if (rvEl && rvEl.isConnected) return rvEl;
    rvEl = document.createElement("div");
    rvEl.id = "moo-rv";
    rvEl.innerHTML = `<button class="s" aria-label="Sound"></button><button class="r" aria-label="Speed">${rateText(rvRate)}</button><div class="x2">${ICON.ff}2\u00D7</div><div class="c"></div><button class="fs" aria-label="Full screen">${ICON.full}</button><button class="pp" aria-label="Picture in picture">${ICON.pip}</button><button class="k" aria-label="Comments">${ICON.cmt}</button><button class="f" aria-label="Forward">${ICON.fwd}</button><button class="v" aria-label="Save">${ICON.save}</button><button class="m" aria-label="More">${ICON.more}</button><div class="t"></div><div class="p"><b></b><i></i></div>`;
    rvEl.addEventListener("click", e => {
      const c = e.target.closest(".c"), b = e.target.closest("button");
      if (c) { rvOpen = !rvOpen; c.classList.toggle("open", rvOpen); if (rvOpen) capOpen(); return; }
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      const k = b.classList[0];
      if (k === "fs") return goFull();
      if (k === "pp") return goPip();
      if (k === "r") { buzz(8); return setRate(RATES[(RATES.indexOf(rvRate) + 1) % RATES.length]); }
      press(k);
    });
    const line = rvEl.querySelector(".p"), html = document.documentElement;
    line.addEventListener("touchstart", e => { e.preventDefault(); scrubbing = true; html.setAttribute("data-moo-scrub", ""); scrubTo(e); }, { passive: false });
    line.addEventListener("touchmove", e => { e.preventDefault(); scrubTo(e); }, { passive: false });
    const lift = e => { if (!scrubbing) return; scrubTo(e, true); scrubbing = false; html.removeAttribute("data-moo-scrub"); };
    line.addEventListener("touchend", lift);
    line.addEventListener("touchcancel", lift);
    setInterval(lineTick, 100);
    document.body.appendChild(rvEl);
    return rvEl;
  };
  const rvSync = () => {
    const html = document.documentElement, k = html.dataset.mooPage;
    const st = story(location.pathname), root = vOn && !st ? viewRoot() : null;
    const v = !st && (root || k === "one") ? curVideo() : null;
    if (!v) {
      if (html.hasAttribute("data-moo-rv")) { html.removeAttribute("data-moo-rv"); html.removeAttribute("data-moo-rvpop"); }
      if (rvRoot) rvRoot.removeAttribute("data-moo-rvroot");
      if (rvV) { rvV.removeAttribute("data-moo-rvv"); rvV.removeEventListener("volumechange", rvIcons); rvV.removeEventListener("webkitendfullscreen", fullEnd); }
      rvV = rvRoot = null;
      holdEnd();
      Z = null;
      html.removeAttribute("data-moo-bare");
      return;
    }
    const r = root || document.body;
    if (rvRoot !== r) { if (rvRoot) rvRoot.removeAttribute("data-moo-rvroot"); r.setAttribute("data-moo-rvroot", ""); rvRoot = r; }
    if (rvV !== v) {
      if (rvV) { rvV.removeAttribute("data-moo-rvv"); rvV.removeEventListener("volumechange", rvIcons); rvV.removeEventListener("webkitendfullscreen", fullEnd); }
      v.setAttribute("data-moo-rvv", "");
      v.addEventListener("volumechange", rvIcons);
      v.addEventListener("webkitendfullscreen", fullEnd);
      v.style.setProperty("--moo-z", "1");
      holdEnd();
      rvV = v;
      setRate(1);
      rvOpen = false;
      soundOn(v);
      [1200, 4000].forEach(t => setTimeout(() => reelHere(v), t));
    }
    rvPage = !root;
    if (!html.hasAttribute("data-moo-rv")) html.setAttribute("data-moo-rv", "");
    if (html.hasAttribute("data-moo-rvpop") && ![...document.querySelectorAll("[data-moo-pop]")].some(p => p.isConnected && shown(p)))
      html.removeAttribute("data-moo-rvpop");
    const c = rvUI().querySelector(".c");
    rvCap = capOf(itemOf(v), rvPage);
    if (c.textContent !== rvCap.t) c.textContent = rvCap.t;
    c.classList.toggle("open", rvOpen);
    rvIcons();
  };

  const SK = "moo.saved", FK = "moo.fromSaved";
  const savedList = () => { try { const v = JSON.parse(sessionStorage.getItem(SK) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const gridLinks = () => [...document.querySelectorAll("main a[href]")].filter(a => shared(a.pathname));
  const keepGrid = () => {
    const now = gridLinks().map(a => a.getAttribute("href"));
    if (!now.length) return;
    const had = savedList(), all = had.slice();
    for (const h of now) if (!all.includes(h)) all.push(h);
    sessionStorage.setItem(SK, JSON.stringify(now.length >= had.length ? now : all));
  };
  const savedAt = () => savedList().findIndex(h => h.split("?")[0] === location.pathname);
  const fromSaved = () => sessionStorage.getItem(FK) === "1" && document.documentElement.dataset.mooPage === "one" && savedAt() >= 0;
  let hopping = false;
  const hop = async d => {
    const i = savedAt();
    if (hopping || i < 0) return;
    if (i + d < 0) { history.back(); return; }
    hopping = true;
    const html = document.documentElement;
    html.setAttribute("data-moo-hop", "");
    post({ hop: true });
    buzz(8);
    history.back();
    const target = () => { keepGrid(); const h = savedList()[i + d]; return h ? gridLinks().find(a => a.getAttribute("href") === h) : null; };
    let a = null;
    for (let n = 0; n < 40 && !a; n++) { await sleep(50); if (savedPage(location.pathname)) a = target(); }
    if (!a && savedPage(location.pathname)) {
      scrollTo(0, document.scrollingElement.scrollHeight);
      for (let n = 0; n < 50 && !a; n++) { await sleep(60); a = target(); }
    }
    if (a) { sessionStorage.setItem(FK, "1"); a.click(); }
    for (let n = 0; n < 50 && a && !(shared(location.pathname) && curVideo()); n++) await sleep(60);
    html.removeAttribute("data-moo-hop");
    post({ hop: false });
    hopping = false;
  };
  const allSaved = p => /^\/[^/]+\/saved\/?(all-posts\/?)?$/.test(p || "");
  const wantReels = () => !quiet() && (savedPage(location.pathname) || fromSaved());
  const codeOf = h => (String(h || "").match(/\/(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/) || [])[1] || "";
  const pickW = (list, w) => {
    const ok = (Array.isArray(list) ? list : []).filter(x => x && typeof x.url === "string" && /^https:/.test(x.url));
    return ok.sort((a, b) => Math.abs((a.width || 0) - w) - Math.abs((b.width || 0) - w))[0] || null;
  };
  const reelMeta = new Map();
  let reelT = 0;
  const reelSend = (saved) => {
    clearTimeout(reelT);
    reelT = setTimeout(() => {
      if (!reelMeta.size) return;
      post({ reels: { items: [...reelMeta.values()], saved: !!saved } });
      reelMeta.clear();
    }, saved ? 0 : 400);
  };
  const reelOne = (j, m) => {
    const kids = Array.isArray(j.carousel_media) ? j.carousel_media : [];
    const vs = Array.isArray(j.video_versions) && j.video_versions.length ? j.video_versions : null;
    const is = (j.image_versions2 && j.image_versions2.candidates) || (kids[0] && kids[0].image_versions2 && kids[0].image_versions2.candidates);
    const v = vs ? pickW(vs, 720) : null, c = pickW(is, 480);
    const mt = j.media_type;
    if (vs || mt === 2 || j.product_type === "clips" || j.is_video === true) m.kind = "reel";
    else if (!m.kind && (mt === 1 || mt === 8 || kids.length)) m.kind = "post";
    if (v) { m.video = v.url; m.w = v.width || 0; m.h = v.height || 0; }
    if (c) m.cover = c.url;
    const cap = j.caption && typeof j.caption.text === "string" ? j.caption.text : "";
    if (cap) m.caption = cap.slice(0, 2200);
    const who = (j.user && j.user.username) || (j.owner && j.owner.username) || "";
    if (who) m.user = String(who).slice(0, 60);
    return m;
  };
  const reelWalk = (j, depth) => {
    if (!j || typeof j !== "object" || depth > 14) return;
    if (Array.isArray(j)) { for (const x of j) reelWalk(x, depth + 1); return; }
    if (typeof j.code === "string" && /^[A-Za-z0-9_-]{5,40}$/.test(j.code) && (j.video_versions || j.image_versions2)) {
      reelMeta.set(j.code, reelOne(j, reelMeta.get(j.code) || { code: j.code }));
      reelSend();
      return;
    }
    for (const k in j) { const x = j[k]; if (x && typeof x === "object") reelWalk(x, depth + 1); }
  };
  const reelText = (t, walk = reelWalk) => {
    if (typeof t !== "string" || t.length < 20 || t.length > 12e6 || t.indexOf("_versions") < 0) return;
    const one = x => { try { walk(JSON.parse(x.replace(/^for \(;;\);/, "")), 0); return true; } catch (e) { return false; } };
    if (!one(t)) t.split("\n").forEach(l => { if (l.indexOf("_versions") >= 0) one(l); });
  };
  const wantStory = () => !quiet() && story(location.pathname);
  const storyMeta = new Map();
  const storyId = j => {
    const s = [j.id, j.pk, j.strong_id__].find(x => typeof x === "string" && /^\d{5,25}(_\d+)?$/.test(x));
    return s ? s.split("_")[0] : "";
  };
  const biggest = list => (Array.isArray(list) ? list : []).filter(x => x && typeof x.url === "string" && /^https:/.test(x.url))
    .sort((a, b) => (b.width || 0) * (b.height || 0) - (a.width || 0) * (a.height || 0))[0] || null;
  const fileOf = u => { try { return new URL(u).pathname.split("/").pop(); } catch (e) { return ""; } };
  const storyOne = (j, id) => {
    const vs = Array.isArray(j.video_versions) && j.video_versions.length > 0, video = vs || j.media_type === 2 || j.is_video === true;
    const x = video ? biggest(j.video_versions) : biggest(j.image_versions2 && j.image_versions2.candidates);
    const who = (j.user && j.user.username) || (j.owner && j.owner.username) || "", at = Number(j.taken_at);
    return { id, kind: video ? "video" : "photo", url: x ? x.url : "", user: String(who).slice(0, 60), at: at > 1e9 && at < 1e11 ? at : 0,
      files: [j.video_versions, j.image_versions2 && j.image_versions2.candidates].flatMap(l => Array.isArray(l) ? l : []).map(v => fileOf(v && v.url)).filter(Boolean) };
  };
  const storyWalk = (j, depth) => {
    if (!j || typeof j !== "object" || depth > 26) return;
    if (Array.isArray(j)) { for (const x of j) storyWalk(x, depth + 1); return; }
    const id = j.video_versions || j.image_versions2 ? storyId(j) : "";
    if (id) {
      const m = storyOne(j, id), had = storyMeta.get(id);
      if (storyMeta.size > 600) storyMeta.clear();
      if (m.url || !had) storyMeta.set(id, m);
      return;
    }
    for (const k in j) { const x = j[k]; if (x && typeof x === "object") storyWalk(x, depth + 1); }
  };
  const overMiddle = e => {
    const x = innerWidth / 2, y = innerHeight / 2, r = e.getBoundingClientRect();
    return r.width >= innerWidth * 0.5 && r.height >= innerHeight * 0.3 && r.left < x && r.right > x && r.top < y && r.bottom > y;
  };
  const storyHere = () => {
    const on = overMiddle, v = [...document.querySelectorAll("video")].find(on);
    if (v) { const s = v.currentSrc || v.src || ""; return /^https:/.test(s) ? { kind: "video", url: s } : null; }
    const i = [...document.querySelectorAll("img")].filter(e => on(e) && e.naturalWidth >= 300).sort((a, b) => b.naturalWidth * b.naturalHeight - a.naturalWidth * a.naturalHeight)[0];
    if (!i) return null;
    const set = (i.getAttribute("srcset") || "").split(/,\s+(?=https:)/).map(s => s.trim().split(/\s+/)).filter(p => /^https:/.test(p[0] || ""))
      .sort((a, b) => parseFloat(b[1] || "0") - parseFloat(a[1] || "0"))[0];
    const s = set ? set[0] : i.currentSrc || i.src || "";
    return /^https:/.test(s) ? { kind: "photo", url: s } : null;
  };
  const storyOn = (id, here) => {
    const at = new Set();
    for (const e of document.querySelectorAll("video, img")) if (overMiddle(e)) for (const u of [e.currentSrc, e.src, e.poster]) if (u && /^https:/.test(u)) at.add(fileOf(u));
    const of = f => [...storyMeta.values()].filter(m => m.files.some(f)).map(m => m.id), ids = of(x => at.has(x));
    if (!ids.length || ids.includes(id)) return id;
    if (ids.length === 1) return ids[0];
    return id || (here && of(x => x === fileOf(here.url))[0]) || "";
  };
  Object.defineProperty(window, Symbol.for("moo.insta.story"), { value: async () => {
    if (quiet()) return { status: -2 };
    const seg = location.pathname.split("/").filter(Boolean);
    if (seg[0] !== "stories") return { status: -4 };
    const user = seg[1] !== "highlights" && /^[A-Za-z0-9._]{1,30}$/.test(seg[1] || "") ? seg[1] : "";
    const here = storyHere();
    let id = user && /^\d{5,25}$/.test(seg[2] || "") ? seg[2] : "";
    id = storyOn(id, here);
    if (!id) {
      for (const sc of document.querySelectorAll('script[type="application/json"]')) reelText(sc.textContent || "", storyWalk);
      id = storyOn("", here);
    }
    const out = m => ({ status: 200, id, kind: m.kind, url: m.url, user: user || m.user || "", at: m.at || 0 });
    if (!id) return here ? out(here) : { status: 404 };
    const has = () => { const m = storyMeta.get(id); return m && m.url ? m : null; };
    if (!has()) for (const sc of document.querySelectorAll('script[type="application/json"]')) {
      const t = sc.textContent || "";
      if (t.indexOf(id) >= 0) reelText(t, storyWalk);
    }
    if (has()) return out(has());
    const a = await igGet("/api/v1/media/" + id + "/info/");
    if (a.status === 200) {
      const it = Array.isArray(a.j.items) ? a.j.items[0] : null, m = it ? storyOne(it, id) : null;
      if (m && m.url) { storyMeta.set(id, m); return out(m); }
      if (m && here && m.kind !== here.kind) return { status: 404 };
    }
    if (here) return out(here);
    return { status: a.status === 200 ? 404 : a.status };
  } });
  {
    const f = window.fetch;
    if (f) window.fetch = function () {
      const r = f.apply(this, arguments), reels = wantReels(), st = wantStory();
      if (reels || st) r.then(x => {
        if (x && x.ok && !/^(image|video|audio|font)\//.test(x.headers.get("content-type") || "")) x.clone().text().then(t => {
          if (reels) reelText(t);
          if (st) reelText(t, storyWalk);
        }, () => {});
      }, () => {});
      return r;
    };
    const X = XMLHttpRequest.prototype, send = X.send;
    X.send = function () {
      for (const walk of [wantReels() && reelWalk, wantStory() && storyWalk]) if (walk) this.addEventListener("load", () => {
        try {
          if (this.responseType === "" || this.responseType === "text") reelText(this.responseText, walk);
          else if (this.responseType === "json" && this.response) walk(this.response, 0);
        } catch (e) { /* not one to read */ }
      });
      return send.apply(this, arguments);
    };
  }
  let gridSent = "";
  const reelGrid = () => {
    if (quiet() || !savedPage(location.pathname)) return;
    const order = [], seen = new Set();
    for (const a of gridLinks()) {
      const code = codeOf(a.getAttribute("href"));
      if (!code || seen.has(code)) continue;
      seen.add(code);
      const img = a.querySelector("img"), src = img ? img.currentSrc || img.src || "" : "";
      const ic = [...a.querySelectorAll("svg[aria-label]")].map(x => x.getAttribute("aria-label")).join(" ");
      order.push({ code, cover: /^https:/.test(src) ? src : "", kind: /clip|reel|video/i.test(ic) ? "reel" : /carousel/i.test(ic) ? "post" : "" });
    }
    if (!order.length) return;
    const all = allSaved(location.pathname), top = all && (document.scrollingElement || document.documentElement).scrollTop < 200;
    const key = (top ? "t" : "") + (all ? "a" : "") + order.map(o => o.code + (o.cover ? "+" : "")).join(",");
    if (key === gridSent) return;
    gridSent = key;
    post({ reels: { order, top, all } });
  };
  const reelHere = v => {
    if (!fromSaved() || v !== rvV) return;
    const code = codeOf(location.pathname), src = v.currentSrc || v.src || "";
    if (!code) return;
    const m = reelMeta.get(code) || { code };
    if (/^https:/.test(src) && !m.video) { m.video = src; m.kind = "reel"; }
    if (!m.caption && rvCap.t) m.caption = rvCap.t.slice(0, 2200);
    if (!m.cover && /^https:/.test(v.poster || "")) m.cover = v.poster;
    if (!m.kind) m.kind = "reel";
    reelMeta.set(code, m);
    reelSend();
    post({ reels: { watched: code } });
  };
  const pkOf = code => {
    const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    let n = 0n;
    for (const ch of code.slice(0, 11)) { const i = A.indexOf(ch); if (i < 0) return ""; n = n * 64n + BigInt(i); }
    return n.toString();
  };
  let igApp = "", igAsbd = "";
  const learnH = (k, v) => {
    k = String(k || "").toLowerCase(); v = String(v == null ? "" : v);
    if (!igApp && k === "x-ig-app-id" && /^\d{6,20}$/.test(v)) igApp = v;
    if (!igAsbd && k === "x-asbd-id" && /^\d{3,12}$/.test(v)) igAsbd = v;
  };
  {
    const X = XMLHttpRequest.prototype, set = X.setRequestHeader;
    X.setRequestHeader = function (k, v) { learnH(k, v); return set.apply(this, arguments); };
    const f = window.fetch;
    if (f) window.fetch = function (input, init) {
      if (!igApp || !igAsbd) try {
        const h = (init && init.headers) || (input && typeof input === "object" && input.headers);
        if (h && typeof h.forEach === "function" && !Array.isArray(h)) h.forEach((v, k) => learnH(k, v));
        else if (Array.isArray(h)) h.forEach(p => Array.isArray(p) && learnH(p[0], p[1]));
        else if (h && typeof h === "object") for (const k in h) learnH(k, h[k]);
      } catch (e) { /* not one to read */ }
      return f.apply(this, arguments);
    };
  }
  const appId = () => {
    if (igApp) return igApp;
    for (const sc of document.scripts) {
      if (sc.src) continue;
      const t = sc.textContent || "";
      if (t.length > 3e6 || !/App-ID|appId|APP_ID/.test(t)) continue;
      const m = /"(?:X-IG-App-ID|appId|APP_ID)"\s*:\s*"(\d{6,20})"/.exec(t);
      if (m) return (igApp = m[1]);
    }
    return /iPhone|iPad|Android|Mobile/.test(navigator.userAgent) ? "1217981644879628" : "936619743392459";
  };
  const igGet = async (path, alt) => {
    const id = appId(), other = id === "936619743392459" ? "1217981644879628" : "936619743392459";
    const h = { "Accept": "*/*", "X-IG-App-ID": alt ? other : id, "X-Requested-With": "XMLHttpRequest",
      "X-IG-WWW-Claim": sessionStorage.getItem("www-claim-v2") || "0" };
    if (igAsbd) h["X-ASBD-ID"] = igAsbd;
    try {
      const csrf = (document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/) || [])[1];
      if (csrf) h["X-CSRFToken"] = decodeURIComponent(csrf);
      const r = await fetch0.call(window, path, { credentials: "include", headers: h });
      if (r.status === 401 || /\/accounts\/login/.test(r.url || "")) return { status: -5 };
      if (!r.ok) return r.status === 400 && !alt && !igApp ? igGet(path, true) : { status: r.status };
      if (!/json/.test(r.headers.get("content-type") || "")) return { status: -6 };
      const j = await r.json();
      if (!j || j.require_login) return { status: -5 };
      return { status: 200, j };
    } catch (e) { return { status: -1 }; }
  };
  const oneOf = (j, code) => {
    const list = j && Array.isArray(j.items) ? j.items : [];
    const it = list.find(x => x && x.code === code) || list[0];
    return it ? Object.assign(reelOne(it, { code }), { code, status: 200 }) : null;
  };
  Object.defineProperty(window, Symbol.for("moo.insta.reel"), { value: async code => {
    if (quiet()) return { status: -2 };
    if (typeof code !== "string" || !/^[A-Za-z0-9_-]{5,40}$/.test(code)) return { status: -4 };
    const pk = pkOf(code);
    if (!pk) return { status: -4 };
    const a = await igGet("/api/v1/media/" + pk + "/info/");
    if (a.status === 200) return oneOf(a.j, code) || { status: 404 };
    if (a.status === -5 || a.status === 429 || a.status === -1) return a;
    const b = await igGet("/reel/" + code + "/?__a=1&__d=dis");
    if (b.status === 200) { const m = oneOf(b.j, code); if (m) return m; }
    return a;
  } });
  Object.defineProperty(window, Symbol.for("moo.insta.saved"), { value: async next => {
    if (quiet()) return { status: -2 };
    if (typeof next !== "string" || (next && !/^[\x21-\x7e]{1,400}$/.test(next))) return { status: -4 };
    const g = await igGet("/api/v1/feed/saved/posts/" + (next ? "?max_id=" + encodeURIComponent(next) : ""));
    if (g.status !== 200) return { status: g.status };
    if (g.j.status === "fail") return { status: -7, msg: String(g.j.message || "").slice(0, 80) };
    const list = Array.isArray(g.j.items) ? g.j.items : [], items = [];
    for (const x of list) {
      const it = x && (x.media || x);
      if (!it || typeof it.code !== "string" || !/^[A-Za-z0-9_-]{5,40}$/.test(it.code)) continue;
      items.push(reelOne(it, { code: it.code }));
    }
    const more = g.j.more_available === true && g.j.next_max_id != null && String(g.j.next_max_id) !== "";
    return { status: 200, items, n: list.length, next: more ? String(g.j.next_max_id).slice(0, 400) : "" };
  } });
  Object.defineProperty(window, Symbol.for("moo.insta.me"), { value: () => {
    const h = document.querySelector("[role=navigation] [role=button] h2, [role=navigation] button h2");
    const n = h ? h.textContent.trim() : "";
    return /^[A-Za-z0-9._]{1,30}$/.test(n) ? n : "";
  } });

  const up = (e, ok, n = 14) => { for (let i = 0; e && i < n; i++, e = e.parentElement) if (ok(e)) return e; return null; };
  const hide = e => { if (e && !e.hasAttribute("data-moo-hide")) e.setAttribute("data-moo-hide", ""); };
  const wide = e => e.offsetWidth >= innerWidth - 4;
  const pinned = e => { const s = getComputedStyle(e); return (s.position === "fixed" || s.position === "sticky") && wide(e); };
  const isActs = g => g.offsetWidth > 0 && g.offsetWidth < 140 && g.querySelectorAll("[role=button]").length >= 3;
  const scrollOf = e => {
    for (let x = e; x && x !== document.body && x !== document.documentElement; x = x.parentElement)
      if (/auto|scroll/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight + 2) return x;
    return document.scrollingElement || document.documentElement;
  };
  const roomTop = (main, sc) => {
    let top = Infinity, n = 0;
    const w = document.createTreeWalker(main, NodeFilter.SHOW_ELEMENT);
    for (let e = w.nextNode(), i = 0; e && n < 24 && i < 600; e = w.nextNode(), i++) {
      const leaf = /^(IMG|VIDEO|CANVAS|INPUT|svg)$/.test(e.tagName) || [...e.childNodes].some(c => c.nodeType === 3 && c.data.trim());
      if (!leaf) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || getComputedStyle(e).visibility === "hidden") continue;
      n++;
      top = Math.min(top, r.top);
    }
    if (n < 4) return;
    const has = main.hasAttribute("data-moo-room"), now = parseFloat(getComputedStyle(main).marginTop) || 0;
    if (!has) main.mooRoom = now;
    const base = main.mooRoom || 0, at = top + sc.scrollTop;
    if (at > 220 || (has ? Math.abs(at - 16) < 2 : at <= 24)) return;
    const to = Math.round(Math.min(base, Math.max(base - 200, now - (at - 16))));
    if (to >= base) { main.removeAttribute("data-moo-room"); return; }
    main.style.setProperty("--moo-room", to + "px");
    if (!has) main.setAttribute("data-moo-room", "");
  };
  let want = "", wantAt = 0;
  function tidy(k) {
    if (k === "list" || k === "chat") sessionStorage.removeItem(FK);
    if (k === "saved") {
      keepGrid();
      const links = gridLinks(), main = document.querySelector("main");
      if (links.length && main) {
        for (let e = links[0]; e && e !== main; e = e.parentElement)
          for (let s = e.previousElementSibling; s; s = s.previousElementSibling) if (!links.some(a => s.contains(a))) hide(s);
        document.querySelectorAll("header, nav, [role=tablist]").forEach(h => { if (!links.some(a => h.contains(a))) hide(h); });
        for (const y of [innerHeight - 8, innerHeight - 40, innerHeight - 70]) {
          const b = up(document.elementFromPoint(innerWidth / 2, y), x => pinned(x) && x.offsetHeight < 200, 20);
          if (b && !b.contains(main) && !links.some(a => b.contains(a))) hide(b);
        }
      }
    }
    if (k === "list") {
      const nav = document.querySelector("[role=navigation]");
      if (!nav) return;
      nav.querySelectorAll("[data-moo-hide]").forEach(e => e.removeAttribute("data-moo-hide"));
      const box = nav.querySelector("input");
      const rows = [...nav.querySelectorAll("div[role=button], a[href^='/direct/t/']")]
        .filter(b => b.offsetHeight >= 44 && b.offsetHeight <= 110 && b.offsetWidth >= innerWidth - 40 && !b.closest("ul, [role=list]") && !(box && b.contains(box)));
      const row = rows[0];
      let from = row;
      if (row && rows.length > 1) while (from.parentElement && from.parentElement !== nav && !from.contains(rows[1])) from = from.parentElement;
      if (!from && box) {
        from = box;
        while (from.parentElement && from.parentElement !== nav && from.parentElement.offsetHeight <= 64) from = from.parentElement;
        hide(from);
      }
      for (let e = from; e && e !== nav; e = e.parentElement)
        for (let s = e.previousElementSibling; s; s = s.previousElementSibling) if (!rows.some(r => s.contains(r))) hide(s);
      if (box && want && box.value !== want && Date.now() - wantAt > 700) fill(box, want);
    }
    if (k === "chat") {
      document.querySelectorAll("[role=group]").forEach(g => { if (!g.hasAttribute("data-moo-acts") && isActs(g)) g.setAttribute("data-moo-acts", ""); });
      learnTop();
    }
    if (k === "one") {
      const b = [...document.querySelectorAll('svg[aria-label="Back"]')].find(x => { const r = x.getBoundingClientRect(); return r.width > 0 && r.top < 80; });
      const btn = b && b.closest("[role=button], a, button");
      if (btn && !btn.closest("[data-moo-hide]")) hide(btn);
    }
    if (k === "list" || k === "chat") sessionStorage.removeItem(PK);
    if (k === "profile") {
      sessionStorage.setItem(PK, pageOf(location.pathname));
      const main = document.querySelector("main"), bar = (y, h) => up(document.elementFromPoint(innerWidth / 2, y), x => pinned(x) && x.offsetHeight < h, 20);
      const own = b => b && !(main && b.contains(main)) && !b.querySelector("[role=tablist]") && !b.closest("[role=dialog]") && !gridLinks().some(a => b.contains(a));
      const sc = main && scrollOf(main);
      if (!sc || sc.scrollTop < 4) {
        let t = bar(10, 110);
        if (own(t) && t.getBoundingClientRect().top < 10) {
          while (main && t.parentElement && t.parentElement !== document.body && !t.parentElement.contains(main) && !main.contains(t)
            && t.parentElement.offsetHeight < 140 && t.parentElement.textContent.trim() === t.textContent.trim()) t = t.parentElement;
          t.setAttribute("data-moo-hide", "p");
        }
        if (main) roomTop(main, sc);
      }
      for (const y of [innerHeight - 8, innerHeight - 40, innerHeight - 70]) { const b = bar(y, 200); if (own(b)) b.setAttribute("data-moo-hide", "p"); }
    } else document.querySelectorAll('[data-moo-hide="p"], [data-moo-room]').forEach(e => { if (e.getAttribute("data-moo-hide") === "p") e.removeAttribute("data-moo-hide"); e.removeAttribute("data-moo-room"); });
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
  const onPicture = (a, e) => [...a.querySelectorAll("img")].some(i => {
    const r = i.getBoundingClientRect();
    return r.width > 0 && e.clientX >= r.left - 6 && e.clientX <= r.right + 6 && e.clientY >= r.top - 6 && e.clientY <= r.bottom + 6;
  });
  const details = () => { const i = [...document.querySelectorAll('svg[aria-label="Conversation information"]')].find(shown); return i ? tap(i) : false; };
  addEventListener("click", e => {
    if (quiet()) return;
    noted();
    const t = e.target;
    const a = t && t.closest ? t.closest("a[href]") : null;
    if (document.documentElement.dataset.mooPage === "list" && t && t.closest) {
      const who = listWho(t, e);
      if (who) { stop(e); post({ story: who, list: true }); return; }
    }
    if (!a) return;
    const who = inChat() ? personOf(a) : "";
    if (who && onPicture(a, e)) { stop(e); post({ story: who }); return; }
    const btn = t.closest("[role=button], button");
    if (btn && btn !== a && a.contains(btn)) {
      if (inChat() && btn.querySelector('svg[aria-label="Back"]') && cameFromList()) { stop(e); history.back(); }
      return;
    }
    if (who) return;
    const w = where(a);
    if (w.k === "ok") return;
    const me = pageOf(location.pathname) || (shared(location.pathname) && sessionStorage.getItem(PK)) || "";
    if (me && w.k === "no" && (pageOf(w.p) === me || (story(w.p) ? [me, "highlights"].includes(w.p.split("/")[2].toLowerCase()) : shared(w.p)))) return;
    if (w.k === "no" && inChat() && shared(w.p) && !viewer()) return;
    if (w.k === "no" && savedPage(location.pathname) && shared(w.p)) { sessionStorage.setItem(FK, "1"); return; }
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
  const slide = (el, x, ms) => {
    el.style.transition = ms ? `translate ${ms}ms ease-out` : "none";
    el.style.translate = x;
    clearTimeout(el.mooSlide);
    if (ms) { el.setAttribute("data-moo-slide", ""); el.mooSlide = setTimeout(() => el.removeAttribute("data-moo-slide"), ms + 40); }
    else el.removeAttribute("data-moo-slide");
  };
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
  const rvLive = () => !!rvV && document.documentElement.hasAttribute("data-moo-rv") && !document.documentElement.hasAttribute("data-moo-rvpop");
  addEventListener("touchstart", e => {
    if (e.touches.length === 2 && rvLive() && !quiet() && !scrubbing) {
      const g = G;
      if (g) {
        clearTimeout(g.hold);
        if (g.mode === "down" || g.mode === "up") slide(g.root || document.body, "0 0", 90);
      }
      holdEnd();
      const a = e.touches[0], b = e.touches[1], r = rvV.getBoundingClientRect();
      Z = { d0: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1 };
      rvV.style.setProperty("--moo-zt", "0ms");
      rvV.style.setProperty("--moo-zo", `${(a.clientX + b.clientX) / 2 - r.left}px ${(a.clientY + b.clientY) / 2 - r.top}px`);
      G = null;
      return;
    }
    G = null;
    if (quiet() || e.touches.length !== 1) return;
    const t = e.target, p = e.touches[0], k = document.documentElement.dataset.mooPage;
    const g = { x: p.clientX, y: p.clientY, t: Date.now(), el: t, mode: "" };
    if (vOn || k === "one") {
      if (t.closest('[role=dialog], input, textarea, [role=textbox], [contenteditable="true"], #moo-rv button, #moo-rv .c, #moo-rv .p, [data-moo-pop]')) return;
      G = Object.assign(g, { kind: "view", root: viewRoot(), close: closeSvg() });
      if (rvLive()) g.hold = setTimeout(() => {
        if (G !== g || g.mode) return;
        g.held = true;
        holdStart();
      }, 350);
      return;
    }
    if (k === "saved") {
      const a = t.closest("a[href]");
      if (a && shared(a.pathname)) G = Object.assign(g, { kind: "grid", a });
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
    if (Z) {
      if (e.touches.length === 2 && rvV) {
        e.preventDefault();
        const a = e.touches[0], b = e.touches[1];
        const z = Math.min(4, Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / Z.d0));
        rvV.style.setProperty("--moo-z", z.toFixed(3));
        if (z > 1.01) document.documentElement.setAttribute("data-moo-bare", "");
      }
      return;
    }
    const g = G;
    if (!g || e.touches.length !== 1) return;
    const p = e.touches[0], dx = p.clientX - g.x, dy = p.clientY - g.y;
    if (!g.mode) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      clearTimeout(g.hold);
      if (g.held) g.mode = "held";
      else if (g.kind === "view") g.mode = fromSaved() && -dy > Math.abs(dx) ? "up" : dy > 0 && Math.abs(dx) < dy ? "down" : "other";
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
    if (g.mode === "down" || g.mode === "up") {
      e.preventDefault();
      const el = g.root || document.body, y = g.mode === "down" ? Math.max(0, dy) : Math.min(0, dy);
      slide(el, `0 ${y}px`, 0);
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
    } else if (g.kind === "view" && g.mode === "held") e.preventDefault();
    else if (g.kind === "chat" && g.mode === "other" && dy > 34 && typing()) typing().blur();
  }, { capture: true, passive: false });

  addEventListener("touchend", e => {
    if (Z) { if (e.touches.length < 2) zoomEnd(); G = null; return; }
    const g = G;
    G = null;
    if (!g) return;
    clearTimeout(g.hold);
    if (g.kind === "view" && g.held) { e.preventDefault(); holdEnd(); return; }
    const p = e.changedTouches[0], dx = p.clientX - g.x, dy = p.clientY - g.y, fast = Date.now() - g.t < 260;
    if (g.mode === "down" || g.mode === "up") {
      const el = g.root || document.body, far = Math.abs(dy) > 110 || (fast && Math.abs(dy) > 50);
      if (far && fromSaved()) { slide(el, "", 0); el.style.opacity = ""; hop(g.mode === "up" ? 1 : -1); return; }
      if (far && g.mode === "down") {
        const x = g.root && (g.close || closeSvg());
        if (g.root && !x) { slide(el, "0 0", 90); return; }
        const was = location.pathname;
        const v0 = [rvV, el.querySelector && el.querySelector("video")].find(v => v && v.isConnected && shown(v));
        const gone = () => !el.isConnected || (v0 ? !(v0.isConnected && shown(v0)) : location.pathname !== was);
        slide(el, `0 ${innerHeight}px`, 140);
        setTimeout(() => {
          el.style.visibility = "hidden";
          el.removeAttribute("data-moo-slide");
          if (x) tap(x); else post({ back: 1 });
          let n = 0;
          const w = setInterval(() => {
            if (!gone() && ++n < 25) return;
            clearInterval(w);
            requestAnimationFrame(() => requestAnimationFrame(() => { slide(el, "", 0); el.style.visibility = ""; el.style.opacity = ""; }));
          }, 30);
        }, 140);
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
    if (g.kind === "grid") { if (!g.mode && Date.now() - g.t < 450) { e.preventDefault(); sessionStorage.setItem(FK, "1"); g.a.click(); } return; }
    if (g.kind === "view" && !g.mode && Date.now() - g.t < 350 && rvV && document.documentElement.hasAttribute("data-moo-rv")
        && !document.documentElement.hasAttribute("data-moo-rvpop")) {
      e.preventDefault();
      if (rvV.paused) rvV.play().catch(() => {}); else rvV.pause();
      return;
    }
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
    if (Z) zoomEnd();
    const g = G;
    G = null;
    if (!g) return;
    clearTimeout(g.hold);
    if (g.held && g.kind === "view") holdEnd();
    if (g.mode === "down" || g.mode === "up") { const el = g.root || document.body; slide(el, "0 0", 90); el.style.opacity = ""; }
  }, { capture: true, passive: true });
  addEventListener("gesturestart", e => { if (rvLive()) e.preventDefault(); }, { passive: false });

  addEventListener("touchcancel", () => {
    const g = G;
    G = null;
    if (!g) return;
    clearTimeout(g.hold);
    if (g.mode === "reply" && g.move) slide(g.move, "0 0", 90);
    if ((g.mode === "pull" || g.mode === "chip") && g.nav) slide(g.nav, "0 0", 90);
    if (g.mode === "down" || g.mode === "up") { const el = g.root || document.body; slide(el, "0 0", 90); el.style.opacity = ""; }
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
      rvSync();
      reelGrid();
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
      rvSync();
    });
  };
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(() => { later(); soon(); }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("popstate", later);
  document.addEventListener("DOMContentLoaded", later);
  later();
})();
