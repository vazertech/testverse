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
[data-moo-pill] { border-color: transparent !important; background: #F2F2F4 !important; }
[data-moo-pill] > div, [data-moo-pill] > div > div { background: transparent !important; }
html[data-moo-page="one"], html[data-moo-page="one"] body { overflow: hidden !important; overscroll-behavior: none !important; }
[data-moo-one] { overflow: hidden !important; overscroll-behavior: none !important; }
`;

  const post = m => { try { window.webkit.messageHandlers.insta.postMessage(m); } catch (e) { /* not in the app */ } };
  const chats = p => /^\/direct(\/|$)/.test(p);
  const signIn = p => /^\/(accounts|challenge|auth_platform|two_factor|consent)(\/|$)/.test(p) || p.startsWith("/privacy/checks");
  const shared = p => /^\/(p|reel|reels|tv)\/[^/]+/.test(p) || /^\/(?!direct\/)[^/]+\/(p|reel|tv)\/[^/]+/.test(p) || /^\/stories\/[^/]+\/[^/]+/.test(p);
  const inChat = () => location.pathname.startsWith("/direct/t/");
  const quiet = () => !/(^|\.)instagram\.com$/.test(location.hostname) || signIn(location.pathname);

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
  const light = () => {
    if (quiet()) return;
    const c = document.documentElement.classList;
    if (c.contains("__fb-dark-mode")) { c.remove("__fb-dark-mode"); c.add("__fb-light-mode"); }
  };
  const page = () => {
    const d = document.documentElement.dataset, p = location.pathname;
    const k = quiet() ? "" : chats(p) ? (inChat() ? "chat" : "list") : shared(p) ? "one" : "other";
    if (k) { if (d.mooPage !== k) d.mooPage = k; } else if (d.mooPage) delete d.mooPage;
    return k;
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

  const up = (e, ok, n = 14) => { for (let i = 0; e && i < n; i++, e = e.parentElement) if (ok(e)) return e; return null; };
  const hide = e => { if (e && !e.hasAttribute("data-moo-hide")) e.setAttribute("data-moo-hide", ""); };
  const wide = e => e.offsetWidth >= innerWidth - 4;
  const pinned = e => { const s = getComputedStyle(e); return (s.position === "fixed" || s.position === "sticky") && wide(e); };
  function tidy(k) {
    if (k === "list") {
      document.querySelectorAll("[role=navigation] [data-moo-hide]").forEach(e => e.removeAttribute("data-moo-hide"));
      const box = document.querySelector("[role=navigation] input"), nw = document.querySelector('[role=navigation] a[href="/direct/new/"]');
      const finding = !!(box && box.value);
      const kid = (p, x) => { let s = x; while (s && s.parentElement !== p) s = s.parentElement; return s; };
      let all = box && box.parentElement;
      while (all && nw && !all.contains(nw)) all = all.parentElement;
      if (all && nw && all !== document.body) {
        hide(kid(all, nw));
        const blk = kid(all, box);
        hide(finding ? kid(blk, box) : blk);
      }
      const row = [...document.querySelectorAll("[role=navigation] div[role=button]")]
        .find(b => b.offsetHeight >= 50 && b.offsetHeight <= 110 && b.offsetWidth >= innerWidth - 40 && !b.closest("ul, [role=list]"));
      const over = e => {
        let s = e;
        while (s && s.parentElement && !s.parentElement.contains(row)) s = s.parentElement;
        return s && s.parentElement && s.parentElement !== document.body && !s.contains(row) ? s : null;
      };
      if (row && !finding) document.querySelectorAll('[role=navigation] :is(a[href="/direct/new/"], a[href="/direct/requests/"], input, h1, [role=presentation])')
        .forEach(x => { if (!x.closest("[data-moo-hide]")) hide(over(x)); });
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

  const where = a => {
    let u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { return { k: "no", p: "" }; }
    if (!/^https?:$/.test(u.protocol)) return { k: "no", p: "" };
    if (u.hostname === "l.instagram.com") { const to = u.searchParams.get("u"); return to ? { k: "out", to } : { k: "no", p: "" }; }
    if (!/(^|\.)instagram\.com$/.test(u.hostname)) return { k: "out", to: u.href };
    if (chats(u.pathname)) return { k: "ok" };
    return { k: "no", p: u.pathname };
  };
  addEventListener("click", e => {
    if (quiet()) return;
    const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    const w = where(a);
    if (w.k === "ok") return;
    if (w.k === "no" && inChat() && shared(w.p) && !viewer()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (w.k === "out") post({ out: w.to }); else post({ locked: w.p });
  }, true);

  const shown = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const tap = s => { (s.closest("[role=button], button, a") || s).click(); return true; };
  Object.defineProperty(window, Symbol.for("moo.insta.back"), { value: () => {
    if (quiet()) return false;
    const top = s => s.getBoundingClientRect().top < 140;
    const close = [...document.querySelectorAll('svg[aria-label="Close"]')].filter(s => shown(s) && top(s)).pop();
    if (close) return tap(close);
    const back = [...document.querySelectorAll('svg[aria-label="Back"]')].filter(s => shown(s) && top(s)).pop();
    if (back) return tap(back);
    return false;
  } });
  Object.defineProperty(window, Symbol.for("moo.insta.find"), { value: q => {
    const box = document.querySelector("[role=navigation] input");
    if (!box) return false;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(box, q);
    box.dispatchEvent(new Event("input", { bubbles: true }));
    if (!q) [150, 500, 1100].forEach(t => setTimeout(() => {
      const now = document.querySelector("[role=navigation] input");
      if (!now || now.value) return;
      const b = [...document.querySelectorAll('svg[aria-label="Back"]')].map(s => s.closest("[role=button], button, a"))
        .find(b => b && b.parentElement && b.parentElement.contains(now));
      if (b) b.click();
    }, t));
    return true;
  } });

  let queued = false;
  function later() {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      const k = page();
      if (!k) return;
      style();
      light();
      tidy(k);
    }, 250);
  }
  new MutationObserver(light).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("popstate", later);
  document.addEventListener("DOMContentLoaded", later);
  later();
})();
