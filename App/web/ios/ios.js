(() => {
  if (window.__mooIOS) return;
  window.__mooIOS = true;
  const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
  const SVG = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const FILL = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="none">${d}</svg>`;
  const I = {
    plus: SVG('<path d="M12 5v14M5 12h14"/>'),
    brief: SVG('<path d="M5.4 4.4h10.2a1.6 1.6 0 0 1 1.6 1.6v11.6a2 2 0 0 0 2 2H6.2a2.4 2.4 0 0 1-2.4-2.4V6a1.6 1.6 0 0 1 1.6-1.6z"/><path d="M17.2 9.2h2.2a1.2 1.2 0 0 1 1.2 1.2v7.8a1.4 1.4 0 0 1-1.4 1.4"/><path d="M7.4 8.2h6.2v3.2H7.4zM7.4 14.6h6.2M7.4 16.9h3.8" stroke-width="1.7"/>'),
    video: SVG('<rect x="2.8" y="6.3" width="12.9" height="11.4" rx="3"/><path d="m15.7 10.4 4.6-2.7a.6.6 0 0 1 .9.5v7.6a.6.6 0 0 1-.9.5l-4.6-2.7"/>'),
    phone: SVG('<path d="M7.2 3.6h-1A2.4 2.4 0 0 0 3.8 6.2c.6 7.7 6.3 13.4 14 14a2.4 2.4 0 0 0 2.6-2.4v-1a1.2 1.2 0 0 0-.9-1.2l-3.1-.8a1.2 1.2 0 0 0-1.2.4l-1 1.2a11 11 0 0 1-5.6-5.6l1.2-1a1.2 1.2 0 0 0 .4-1.2l-.8-3.1a1.2 1.2 0 0 0-1.2-.9z"/>'),
    mic: SVG('<rect x="8.6" y="2.8" width="6.8" height="11.6" rx="3.4"/><path d="M5.3 11.2a6.7 6.7 0 0 0 13.4 0M12 17.9v3.3"/>'),
    camera: SVG('<path d="M3.6 8.6a2 2 0 0 1 2-2h2.1l1.6-2.1h5.4l1.6 2.1h2.1a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2H5.6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.6" r="3.6"/>'),
    send: SVG('<path d="M12 19.5V5M5.8 11 12 4.8l6.2 6.2"/>'),
    back: SVG('<path d="M15 5.5 8.5 12l6.5 6.5"/>'),
    reply: SVG('<path d="M9.6 6.8 4.4 12l5.2 5.2"/><path d="M4.6 12h9.2a5.8 5.8 0 0 1 5.8 5.8v1"/>'),
    x: SVG('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    up: SVG('<path d="M6.5 14.5 12 9l5.5 5.5"/>'),
    sun: SVG('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/>'),
    book: SVG('<path d="M4.5 5.6A1.8 1.8 0 0 1 6.3 3.8H18a1.5 1.5 0 0 1 1.5 1.5v11.4H6.4a1.9 1.9 0 0 0-1.9 1.9"/><path d="M4.5 5.6v12.9a1.9 1.9 0 0 0 1.9 1.7h13.1v-3.5M9 8.2h6"/>'),
    pin: FILL('<path d="M14.9 2.6a1.1 1.1 0 0 1 1.6 0l4.9 4.9a1.1 1.1 0 0 1 0 1.6l-.6.6a1.6 1.6 0 0 1-1.6.4l-3.3 3.3.4 3.9a1.1 1.1 0 0 1-.3.9l-.9.9a1.1 1.1 0 0 1-1.6 0l-3.2-3.2-4.6 4.6a1 1 0 0 1-1.4-1.4l4.6-4.6-3.2-3.2a1.1 1.1 0 0 1 0-1.6l.9-.9a1.1 1.1 0 0 1 .9-.3l3.9.4 3.3-3.3a1.6 1.6 0 0 1 .4-1.6z"/>')
  };
  const PF = {
    gmail: FILL('<path d="M2.8 7.4A2.4 2.4 0 0 1 5.2 5h13.6a2.4 2.4 0 0 1 2.4 2.4v.2L12 13.3 2.8 7.6z"/><path d="M2.8 9.9v6.7A2.4 2.4 0 0 0 5.2 19h13.6a2.4 2.4 0 0 0 2.4-2.4V9.9l-8.6 5.3a1.2 1.2 0 0 1-1.2 0z"/>'),
    pulse: SVG('<path stroke-width="2.4" d="M2.8 12.5h3.8l2.6-6.3 5 12.3 2.7-6h4.3"/>'),
    reminders: FILL('<path d="M12 2.8a6.2 6.2 0 0 0-6.2 6.2v3.5L4 15.3a1.1 1.1 0 0 0 .9 1.7h14.2a1.1 1.1 0 0 0 .9-1.7l-1.8-2.8V9A6.2 6.2 0 0 0 12 2.8z"/><path d="M9.3 18.6a2.7 2.7 0 0 0 5.4 0z"/>'),
    learn: FILL('<path d="M11.5 3.6a1.2 1.2 0 0 1 1 0l9.3 4.6a.8.8 0 0 1 0 1.4l-9.3 4.6a1.2 1.2 0 0 1-1 0L2.2 9.6a.8.8 0 0 1 0-1.4z"/><path d="M6 12.6v3.6c0 1.8 2.7 3.3 6 3.3s6-1.5 6-3.3v-3.6l-5 2.5a2.2 2.2 0 0 1-2 0z"/><path d="M20.6 10.2v5.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
    daily: FILL('<circle cx="12" cy="12" r="4.6"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 2.6v1.8M12 19.6v1.8M2.6 12h1.8M19.6 12h1.8M5.4 5.4l1.3 1.3M17.3 17.3l1.3 1.3M5.4 18.6l1.3-1.3M17.3 6.7l1.3-1.3"/>'),
    today: FILL('<path d="M5 4.5h11.5A1.5 1.5 0 0 1 18 6v12.2a1.8 1.8 0 0 0 1.8 1.8H6.2A3.2 3.2 0 0 1 3 16.8V6.5a2 2 0 0 1 2-2z"/><path d="M19 9h1.5a.5.5 0 0 1 .5.5v8.7a1.8 1.8 0 0 1-2 1.8z"/><rect x="6.2" y="7.6" width="8.6" height="3.4" rx=".8" fill="var(--pf-bg)"/><path d="M6.6 14h7.8M6.6 16.8h5.6" stroke="var(--pf-bg)" stroke-width="1.6" stroke-linecap="round"/>')
  };
  const ICONS = { gmail: 1, pulse: 1, reminders: 1, learn: 1, daily: 1 };

  const accent = n => { document.documentElement.dataset.accent = /^[a-z]+$/.test(n || "") ? n : "green"; };
  accent(window.__mooAccent);
  window.MooIOS = { accent };

  function compose() {
    const b = document.getElementById("uiCompose");
    if (!b) return;
    if (!b.dataset.ios) {
      b.dataset.ios = "1";
      b.innerHTML = I.brief;
      b.removeAttribute("title");
      b.addEventListener("click", e => { e.preventDefault(); e.stopImmediatePropagation(); post({ open: "brief" }); }, true);
    }
    const n = Math.max(0, Math.floor(Number(window.__mooBrief) || 0));
    const say = "Today's briefing" + (n ? ", " + n + (n > 1 ? " need you" : " needs you") : "");
    if (b.getAttribute("aria-label") !== say) b.setAttribute("aria-label", say);
    if (b.classList.contains("waits") !== !!n) b.classList.toggle("waits", !!n);
  }
  addEventListener("moo:brief", compose);

  const swapSvg = s => { const t = document.createElement("span"); t.innerHTML = I.back; t.firstChild.dataset.ios = "1"; s.replaceWith(t.firstChild); };
  function icons() {
    [["callBtn", "phone"], ["micBtn", "mic"], ["sendBtn", "send"], ["uiPlus", "plus"], ["camBtn", "camera"]].forEach(([id, n]) => {
      const b = document.getElementById(id);
      if (b && b.dataset.ios !== n) { b.dataset.ios = n; b.innerHTML = I[n]; }
    });
    document.querySelectorAll("#uiBack > svg:not([data-ios]), #uiPage .v2-pback > svg:not([data-ios])").forEach(swapSvg);
  }

  function callCap() {
    const call = document.getElementById("callBtn");
    if (!call || call.parentElement.classList.contains("ios-cap")) return;
    const cap = document.createElement("span");
    cap.className = "ios-cap";
    const v = document.createElement("button");
    v.type = "button"; v.className = "icon-btn"; v.id = "iosVideo";
    v.setAttribute("aria-label", "Video call"); v.title = "Video call";
    v.innerHTML = I.video;
    v.addEventListener("click", () => post({ video: true }));
    call.parentElement.insertBefore(cap, call);
    cap.append(v, call);
  }

  function pic(m, id) {
    if (!m || m.dataset.ico === id) return;
    m.dataset.ico = id;
    m.classList.add("ios-ico");
    m.innerHTML = PF[id];
  }
  function chatIcons() {
    document.querySelectorAll("#chatList li[data-id]").forEach(li => {
      const id = li.dataset.id;
      if (ICONS[id]) pic(li.querySelector(".mav"), id);
      const pin = li.querySelector(".v2-l1 > .v2-pin"), l2 = li.querySelector(".v2-l2");
      if (pin && l2) { pin.innerHTML = I.pin; l2.insertBefore(pin, l2.querySelector(".v2-pill")); }
    });
    document.querySelectorAll("#uiStatus > .v2-st:not(.ios-story)").forEach(b => {
      const label = (b.querySelector("small") || {}).textContent || "";
      const id = /remind/i.test(label) ? "reminders" : b.dataset.act === "today" ? "today" : b.dataset.id;
      if (!PF[id]) return;
      const m = b.querySelector(".v2-ring > .mav, .v2-ring > .v2-sti");
      if (m) pic(m, id);
    });
  }

  let filter = "all";
  function chips() {
    const list = document.getElementById("chatList"), search = document.querySelector(".side .side-search");
    if (!list || !search) return;
    let c = document.getElementById("iosChips");
    if (!c) {
      c = document.createElement("div");
      c.id = "iosChips";
      c.className = "ios-chips";
      c.setAttribute("role", "tablist");
      c.innerHTML = [["all", "All"], ["slack", "Slack"], ["insta", "Instagram"], ["unread", "Unread"], ["pinned", "Pinned"], ["momo", "Momo"],
                     ["updates", "Updates"], ["archived", "Archived"]]
        .map(([k, t]) => `<button type="button" role="tab" data-f="${k}"><span>${t}</span><small></small></button>`).join("");
      c.addEventListener("click", e => {
        const b = e.target.closest("button[data-f]");
        if (!b) return;
        if (iHeld) { iHeld = false; return; }
        if (b.dataset.f === "insta" && filter === "insta") { post({ instaTop: 1 }); return; }
        filter = b.dataset.f;
        post({ vibrate: 8 });
        chips();
      });
      c.addEventListener("pointerdown", e => {
        const b = e.target.closest('button[data-f="insta"]');
        clearTimeout(iHoldT);
        iHeld = false;
        if (!b) return;
        iX = e.clientX; iY = e.clientY;
        iHoldT = setTimeout(() => {
          iHeld = true;
          post({ vibrate: 14 });
          if (filter !== "insta") { filter = "insta"; chips(); }
          const r = (c.querySelector('button[data-f="insta"]') || b).getBoundingClientRect(), vv = window.visualViewport;
          post({ instaMenu: { x: Math.round(r.left), y: Math.round(r.bottom - (vv ? vv.offsetTop : 0)) } });
        }, 480);
      });
      c.addEventListener("pointermove", e => { if (Math.abs(e.clientX - iX) > 8 || Math.abs(e.clientY - iY) > 8) clearTimeout(iHoldT); });
      ["pointerup", "pointercancel", "pointerleave"].forEach(t => c.addEventListener(t, () => clearTimeout(iHoldT)));
      c.addEventListener("contextmenu", e => { if (e.target.closest('button[data-f="insta"]')) e.preventDefault(); });
      search.after(c);
    }
    archMark(list);
    pinMark(list);
    const q = !!String((document.getElementById("search") || {}).value || "").trim();
    if (list.classList.contains("ios-q") !== q) list.classList.toggle("ios-q", q);
    const L = s => list.querySelectorAll(s + ":not(.ios-arch)").length;
    const rows = L("li.v2-row"), mine = L('li.v2-row[data-id^="c"]'), slack = L("li.sk-row"), staff = L("li.ch-row");
    const n = { unread: L("li.v2-row.unread"), pinned: L("li.v2-row.pinned"), momo: mine, slack: L("li.sk-row.unread"), updates: rows - mine - slack - staff,
                archived: list.querySelectorAll("li.v2-row.ios-arch").length, insta: +window.__mooInsta || 0 };
    c.querySelectorAll("button").forEach(b => {
      const on = b.dataset.f === filter, k = b.dataset.f, t = k === "all" || !n[k] ? "" : n[k] > 99 ? "99+" : String(n[k]);
      if (b.classList.contains("on") !== on) { b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); }
      const s = b.querySelector("small");
      if (s.textContent !== t) s.textContent = t;
    });
    if (list.dataset.f !== filter) list.dataset.f = filter;
    instaSync();
  }

  let iHeld = false, iHoldT = 0, iX = 0, iY = 0, instaOn = null, instaTop = -1, findT = 0, syncF = 0;
  function instaSync() {
    const on = filter === "insta", c = document.getElementById("iosChips");
    const vv = window.visualViewport;
    const top = on && c ? Math.round(c.getBoundingClientRect().bottom - (vv ? vv.offsetTop : 0) + 2) : 0;
    if (on !== instaOn) {
      const s = document.getElementById("search");
      if (s) {
        s.placeholder = on ? "Search Instagram" : "Search chats";
        if (s.value) { s.value = ""; s.dispatchEvent(new Event("input", { bubbles: true })); }
      }
      if (instaOn && !on) post({ instaFind: "" });
    }
    if (on === instaOn && (!on || Math.abs(top - instaTop) < 1)) return;
    instaOn = on;
    instaTop = top;
    post({ insta: { on, top } });
  }
  const instaMoved = () => { if (instaOn) { cancelAnimationFrame(syncF); syncF = requestAnimationFrame(instaSync); } };
  addEventListener("scroll", instaMoved, true);
  addEventListener("resize", instaMoved);
  if (window.visualViewport) { visualViewport.addEventListener("resize", instaMoved); visualViewport.addEventListener("scroll", instaMoved); }
  document.addEventListener("input", e => {
    if (!e.target || e.target.id !== "search" || filter !== "insta") return;
    clearTimeout(findT);
    const q = e.target.value;
    findT = setTimeout(() => post({ instaFind: q }), 220);
  }, true);

  const ARK = "ios.archived";
  const arch = new Set((() => { try { const v = JSON.parse(localStorage.getItem(ARK) || "[]"); return Array.isArray(v) ? v.map(String) : []; } catch (_) { return []; } })());
  const skArch = () => post({ slack: { act: "archived", ids: [...arch].filter(x => x.startsWith("sk-")).map(x => x.slice(3)) } });
  setTimeout(skArch, 1500);
  addEventListener("moo:insta", () => chips());
  window.iosChip = k => { filter = k; chips(); const l = document.getElementById("chatList"); if (l) l.scrollTop = 0; };
  window.iosChipStep = d => {
    const c = document.getElementById("iosChips");
    if (!c) return;
    const keys = [...c.querySelectorAll("button[data-f]")].map(b => b.dataset.f);
    const i = keys.indexOf(filter), k = keys[i + (d > 0 ? 1 : -1)];
    if (i < 0 || !k) return;
    filter = k;
    post({ vibrate: 8 });
    chips();
    const b = c.querySelector(`button[data-f="${k}"]`);
    if (b) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };
  function archMark(list) {
    list.querySelectorAll(":scope > li.v2-row[data-id]").forEach(li => {
      const a = arch.has(li.dataset.id);
      if (li.classList.contains("ios-arch") !== a) li.classList.toggle("ios-arch", a);
    });
  }
  const dispatch0 = window.dispatchEvent.bind(window);
  window.dispatchEvent = function (ev) {
    if (ev && ev.type === "moo:tabs" && ev.detail) {
      let off = 0;
      try {
        const g = typeof S === "object" && S && (S.chats || []).find(c => c && c.id === "gmail");
        if (g && typeof unreadOf === "function") off += Number(unreadOf(g)) || 0;
      } catch (_) {}
      if (arch.size) document.querySelectorAll('#chatList > li.v2-row[data-id]:not(.sk-row):not(.gm-row):not(.ch-row):not([data-id="gmail"])').forEach(li => {
        const p = arch.has(li.dataset.id) && li.querySelector(".v2-pill");
        if (p) off += parseInt(p.textContent, 10) || 0;
      });
      const all = parseInt(ev.detail.chats, 10) || 0, left = Math.max(0, all - off);
      if (off && all < 100) ev.detail.chats = left ? String(left) : "";
    }
    return dispatch0(ev);
  };
  const PNK = "ios.pins";
  const pins = (() => {
    try {
      const v = JSON.parse(localStorage.getItem(PNK) || "{}") || {};
      return { on: Array.isArray(v.on) ? v.on.map(String) : [], off: new Set(Array.isArray(v.off) ? v.off.map(String) : []) };
    } catch (_) { return { on: [], off: new Set() }; }
  })();
  function pinSet(id, on) {
    pins.on = pins.on.filter(x => x !== id);
    if (on) { pins.on.unshift(id); pins.off.delete(id); } else pins.off.add(id);
    try { localStorage.setItem(PNK, JSON.stringify({ on: pins.on, off: [...pins.off] })); } catch (_) {}
  }
  function pinOf(li) {
    if (li.dataset.pin0 === undefined) li.dataset.pin0 = li.classList.contains("pinned") ? "1" : "0";
    const id = li.dataset.id;
    return pins.on.includes(id) || (li.dataset.pin0 === "1" && !pins.off.has(id));
  }
  const pinRank = li => { const r = pins.on.indexOf(li.dataset.id); return r < 0 ? 1e6 : r; };
  function pinRows(rows) {
    rows.forEach(li => {
      if (!li.dataset || !li.dataset.id) return;
      const on = pinOf(li);
      if (li.classList.contains("pinned") !== on) li.classList.toggle("pinned", on);
      const l2 = li.querySelector(".v2-l2");
      let p = li.querySelector(".v2-pin");
      if (on && !p && l2) {
        p = document.createElement("span");
        p.className = "v2-pin";
        p.setAttribute("aria-hidden", "true");
        p.innerHTML = I.pin;
        l2.insertBefore(p, l2.querySelector(".v2-pill"));
      }
      if (!on && p) p.remove();
    });
  }
  window.iosPinMark = pinRows;
  window.iosPinRank = pinRank;
  function pinMark(list) {
    const rows = Array.from(list.querySelectorAll(":scope > li.v2-row[data-id]"));
    if (!rows.length) return;
    pinRows(rows);
    const top = rows.filter(li => li.classList.contains("pinned")).sort((a, b) => pinRank(a) - pinRank(b));
    const want = top.concat(rows.filter(li => !li.classList.contains("pinned")));
    if (want.every((li, k) => rows[k] === li)) return;
    const after = rows[rows.length - 1].nextSibling;
    want.forEach(li => list.insertBefore(li, after));
  }
  function pinDo(li) {
    const on = !li.classList.contains("pinned");
    pinSet(li.dataset.id, on);
    post({ vibrate: 12 });
    swClear(li);
    if (li.parentElement) pinMark(li.parentElement);
    if (typeof window.toast === "function") window.toast(on ? "Pinned" : "Unpinned");
    soon();
  }
  const PIN_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M9 3.5h6l-1 6 3.5 3.5v1.5h-11V13L10 9.5z"/><path d="M12 14.5V21"/></svg>';
  const UNPIN_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M9 3.5h6l-1 6 3.5 3.5v1.5h-11V13L10 9.5z"/><path d="M12 14.5V21M4 4l16 16"/></svg>';

  const ACT = 88, SW = { li: null, x: 0, y: 0, dx: 0, base: 0, on: false, open: null, openX: 0, eat: false };
  const ARCH_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v9.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4"/></svg>';
  function swAt(li, x, anim) {
    li.classList.toggle("ios-swanim", !!anim);
    li.style.setProperty("--sw", x + "px");
    li.style.setProperty("--swa", Math.max(0, -x) + "px");
    li.style.setProperty("--swp", Math.max(0, x) + "px");
  }
  function swBtn(li, cls, fn) {
    let a = li.querySelector(":scope > ." + cls);
    if (!a) {
      a = document.createElement("button");
      a.type = "button";
      a.className = cls;
      a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); fn(li); });
      li.appendChild(a);
    }
    return a;
  }
  function swPrep(li) {
    li.classList.add("ios-sw");
    const a = swBtn(li, "ios-swact", swDo);
    const t = arch.has(li.dataset.id) ? "Unarchive" : "Archive";
    if (a.dataset.t !== t) { a.dataset.t = t; a.innerHTML = ARCH_SVG + `<span>${t}</span>`; a.setAttribute("aria-label", t); }
    const p = swBtn(li, "ios-swpin", pinDo);
    const u = li.classList.contains("pinned") ? "Unpin" : "Pin";
    if (p.dataset.t !== u) { p.dataset.t = u; p.innerHTML = (u === "Pin" ? PIN_SVG : UNPIN_SVG) + `<span>${u}</span>`; p.setAttribute("aria-label", u); }
  }
  function swClear(li) {
    if (SW.open === li) SW.open = null;
    li.classList.remove("ios-sw", "ios-swanim");
    li.style.removeProperty("--sw"); li.style.removeProperty("--swa"); li.style.removeProperty("--swp");
    li.querySelectorAll(":scope > .ios-swact, :scope > .ios-swpin").forEach(b => b.remove());
  }
  function swClose(li) {
    li = li || SW.open;
    if (SW.open === li) SW.open = null;
    if (!li) return;
    swAt(li, 0, true);
    setTimeout(() => { if (SW.open !== li && SW.li !== li) swClear(li); }, 230);
  }
  function swDo(li) {
    const id = li.dataset.id, on = !arch.has(id);
    if (on) arch.add(id); else arch.delete(id);
    try { localStorage.setItem(ARK, JSON.stringify([...arch])); } catch (_) {}
    if (id.startsWith("sk-")) skArch();
    post({ vibrate: 12 });
    swClear(li);
    li.classList.toggle("ios-arch", on);
    if (typeof window.toast === "function") window.toast(on ? "Archived" : "Back in your chats");
    soon();
    if (typeof window.renderList === "function") window.renderList();
  }
  document.addEventListener("touchstart", e => {
    const t0 = e.target, act = t0.closest && t0.closest(".ios-swact, .ios-swpin");
    const li = e.touches.length === 1 && !act && t0.closest && t0.closest("#chatList > li.v2-row[data-id]");
    if (SW.open && !SW.open.isConnected) SW.open = null;
    SW.eat = !!SW.open && !act;
    if (SW.open && !act && li !== SW.open) swClose();
    if (!li) { SW.li = null; return; }
    const t = e.touches[0];
    Object.assign(SW, { li, x: t.clientX, y: t.clientY, dx: 0, on: false, base: SW.open === li ? SW.openX : 0 });
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", e => {
    if (!SW.li || e.touches.length !== 1) { SW.li = null; return; }
    const t = e.touches[0], dx = t.clientX - SW.x, dy = t.clientY - SW.y;
    if (!SW.on) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { SW.li = null; return; }
      if (Math.abs(dx) < 10) return;
      SW.on = true;
      swPrep(SW.li);
    }
    e.preventDefault();
    const w = SW.li.offsetWidth || 375;
    SW.dx = Math.min(w, Math.max(-w, SW.base + dx));
    swAt(SW.li, SW.dx, false);
  }, { passive: false, capture: true });
  const swEnd = e => {
    const li = SW.li;
    SW.li = null;
    if (!li) return;
    if (!SW.on) { if (SW.eat && SW.open === li) swClose(li); return; }
    const w = li.offsetWidth || 375;
    if (e.type === "touchcancel") swClose(li);
    else if (SW.dx < -w * 0.6) { swAt(li, -w, true); SW.open = null; setTimeout(() => swDo(li), 200); }
    else if (SW.dx < -ACT / 2) { swAt(li, -ACT, true); SW.open = li; SW.openX = -ACT; }
    else if (SW.dx > w * 0.6) { swAt(li, 0, true); SW.open = null; setTimeout(() => pinDo(li), 200); }
    else if (SW.dx > ACT / 2) { swAt(li, ACT, true); SW.open = li; SW.openX = ACT; }
    else swClose(li);
  };
  document.addEventListener("touchend", swEnd, { capture: true });
  document.addEventListener("touchcancel", swEnd, { capture: true });
  document.addEventListener("click", e => {
    if (!SW.eat) return;
    SW.eat = false;
    if (e.target.closest && e.target.closest(".ios-swact, .ios-swpin")) return;
    e.preventDefault(); e.stopPropagation();
  }, true);

  let reply = null;
  function replyBar() {
    const comp = document.getElementById("composer");
    let r = document.getElementById("iosReply");
    if (!reply) { if (r) r.remove(); return; }
    if (!comp) return;
    if (!r) {
      r = document.createElement("div");
      r.id = "iosReply";
      r.className = "ios-reply";
      r.innerHTML = `<span class="ios-rq"><b></b><span></span></span><button type="button" aria-label="Don't reply to it">${I.x}</button>`;
      r.querySelector("button").addEventListener("click", () => { reply = null; replyBar(); });
      comp.parentNode.insertBefore(r, comp);
    }
    if (r.querySelector("b").textContent !== reply.who) r.querySelector("b").textContent = reply.who;
    if (r.querySelector(".ios-rq > span").textContent !== reply.text) r.querySelector(".ios-rq > span").textContent = reply.text;
  }
  function quote() {
    const box = document.getElementById("input");
    if (!reply || !box || !box.value.trim()) return;
    box.value = "> " + reply.text + "\n\n" + box.value;
    reply = null;
    setTimeout(replyBar, 0);
  }
  document.addEventListener("keydown", e => {
    if (e.target && e.target.id === "input" && e.key === "Enter" && !e.shiftKey && !e.isComposing) quote();
  }, true);
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#sendBtn")) quote(); }, true);
  addEventListener("hashchange", () => { reply = null; replyBar(); });

  let drag = null;
  const LIMIT = 76, FIRE = 58;
  document.addEventListener("touchstart", e => {
    const row = e.touches.length === 1 && e.target.closest && e.target.closest(".messages .row.moo, .messages .row.me");
    if (!row || e.target.closest("button, a, input, textarea, audio, video")) { drag = null; return; }
    const t = e.touches[0];
    drag = { row, x: t.clientX, y: t.clientY, dx: 0, on: false, fired: false };
  }, { passive: true });
  document.addEventListener("touchmove", e => {
    if (!drag) return;
    const t = e.touches[0], dx = t.clientX - drag.x, dy = t.clientY - drag.y;
    if (!drag.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      if (dx < 12) { if (dx < -12) drag = null; return; }
      drag.on = true;
      drag.row.classList.add("ios-drag");
      drag.ico = document.createElement("span");
      drag.ico.className = "ios-rico";
      drag.ico.innerHTML = I.reply;
      drag.row.prepend(drag.ico);
    }
    e.preventDefault();
    drag.dx = Math.max(0, Math.min(LIMIT, dx * 0.62));
    drag.row.style.transform = `translateX(${drag.dx}px)`;
    const k = Math.min(1, drag.dx / FIRE);
    drag.ico.style.opacity = String(k);
    drag.ico.style.transform = `translateX(${-drag.dx}px) scale(${0.6 + 0.4 * k})`;
    if (!drag.fired && drag.dx >= FIRE) { drag.fired = true; post({ vibrate: 12 }); }
    if (drag.fired && drag.dx < FIRE - 8) drag.fired = false;
  }, { passive: false });
  const dragEnd = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.on) return;
    d.row.classList.remove("ios-drag");
    d.row.style.transition = "transform .22s cubic-bezier(.2,.8,.2,1)";
    d.row.style.transform = "";
    setTimeout(() => { d.row.style.transition = ""; if (d.ico) d.ico.remove(); }, 240);
    if (!d.fired) return;
    const body = d.row.querySelector(".md") || d.row.querySelector(".bubble") || d.row.querySelector(".body");
    const text = ((body && body.textContent) || "").replace(/\s+/g, " ").trim();
    if (!text) return;
    const her = d.row.classList.contains("moo");
    reply = { who: her ? ((document.getElementById("chatTitle") || {}).textContent || "Moo").trim() : "You", text: text.length > 140 ? text.slice(0, 139) + "…" : text };
    replyBar();
    const box = document.getElementById("input");
    if (box) box.focus();
  };
  document.addEventListener("touchend", dragEnd, true);
  document.addEventListener("touchcancel", dragEnd, true);

  function backs() {
    document.querySelectorAll(".v2-pback:not([aria-label])").forEach(b => {
      const s = b.querySelector("span");
      b.setAttribute("aria-label", "Back" + (s && s.textContent.trim() ? " to " + s.textContent.trim() : ""));
    });
  }

  function settings() {
    if (document.documentElement.dataset.tab === "health") {
      document.querySelectorAll("#uiPage .item-title b").forEach(b => {
        const li = b.closest("li"), f = li && li.querySelector(".item-footer");
        if (b.textContent.trim() === "Pulse" && f && /read only/i.test(f.textContent) && li.style.display !== "none") li.style.display = "none";
      });
    }
    if (document.documentElement.dataset.tab !== "settings") return;
    document.querySelectorAll('#uiPage [data-act="panel-pc"] small').forEach(s => {
      const t = "Wake and Sleep, today's time and apps";
      if (s.textContent !== t) s.textContent = t;
    });
    const pcg = document.querySelector('#uiPage [data-act="panel-pc"]'), g = pcg && pcg.closest(".v2-group");
    const sec = g && g.previousElementSibling;
    if (sec && sec.matches("h2.v2-sec") && !document.querySelector("#uiPage [data-ios-day]")) {
      const chev = SVG('<path d="m9.5 6 6 6-6 6"/>');
      const row = (to, ic, name, sub) => `<button type="button" class="v2-item" data-mxopen="${to}">${SVG(ic)}<span><b>${name}</b><small>${sub}</small></span>${chev}</button>`;
      sec.insertAdjacentHTML("beforebegin", '<h2 class="v2-sec" data-ios-day>Alarms and break timer</h2><div class="v2-group">'
        + row("alarms", '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.8H4.4z"/><path d="M10 20.6a2.1 2.1 0 0 0 4 0"/>', "Alarms", "What rings, when, and for how long")
        + row("timer", '<circle cx="12" cy="13.4" r="7.4"/><path d="M12 13.4V9.2M9.6 2.9h4.8"/>', "Break timer on my PC", "Get the code to connect it") + "</div>");
    }
    document.querySelectorAll("#uiPage h2.v2-sec").forEach(h => {
      const next = h.nextElementSibling;
      if (h.textContent.trim() === "Notifications" && next && next.classList.contains("v2-push") && h.style.display !== "none") {
        h.style.display = "none"; next.style.display = "none";
      }
    });
  }

  let nav = null, navText = null, navBack = null;
  function navTitle() {
    if (!nav) {
      nav = document.createElement("div");
      nav.id = "iosNav";
      navText = document.createElement("span");
      navText.setAttribute("aria-hidden", "true");
      navBack = document.createElement("button");
      navBack.type = "button"; navBack.className = "ios-navback ios-gl"; navBack.hidden = true;
      navBack.setAttribute("aria-label", "Back");
      navBack.innerHTML = I.back;
      navBack.addEventListener("click", () => { const b = document.querySelector("#uiPage .v2-pback"); if (b) b.click(); });
      nav.append(navBack, navText);
      document.body.appendChild(nav);
    }
    const page = document.getElementById("uiPage");
    const h = page && page.offsetParent !== null && page.querySelector(".v2-ph h1, .v2-you h1");
    const top = (parseFloat(getComputedStyle(nav).paddingTop) || 0) + 44;
    const on = !!h && h.getBoundingClientRect().bottom < top;
    const t = on ? (h.closest(".v2-you") ? "You" : h.textContent.trim()) : navText.textContent;
    if (navText.textContent !== t) navText.textContent = t;
    const back = on && page.querySelector(".v2-pback");
    if (navBack.hidden !== !back) navBack.hidden = !back;
    if (document.documentElement.classList.contains("ios-scrolled") !== on) document.documentElement.classList.toggle("ios-scrolled", on);
  }

  const ADD = {
    activity: { mode: "task", kinds: ["did", "felt", "note"], label: "Add a task or a journal line" },
    health: { mode: "event", kinds: ["ate"], label: "Log what you ate, or a glass of water" }
  };
  function headPlus(from) {
    const head = document.querySelector("#uiPage > .v2-ph:not(.v2-sub), #uiPage .v2-ph:not(.v2-sub)");
    if (!head) return;
    let plus = head.querySelector(".ios-hplus");
    if (plus && plus.dataset.iosAdd === from) return;
    if (!plus) {
      plus = document.createElement("button");
      plus.type = "button";
      plus.className = "ios-hplus";
      plus.innerHTML = I.plus;
      head.appendChild(plus);
    }
    plus.dataset.iosAdd = from;
    plus.setAttribute("aria-label", ADD[from].label);
  }
  function healthPlus() {
    if (document.documentElement.dataset.tab === "health") headPlus("health");
  }
  function keepKind(box, from) {
    const want = ADD[from].kinds;
    if (box.dataset.mode === "event" && !want.includes(box.dataset.kind)) {
      const b = box.querySelector(`[data-a="kind"][data-v="${want[0]}"]`);
      if (b) b.click();
    }
  }
  function openAdd(from) {
    if (!window.MooLife || !MooLife.add) return;
    MooLife.add(ADD[from].mode);
    let tries = 0;
    const tag = () => {
      const box = document.getElementById("lifeAdd");
      if (!box) { if (++tries < 20) requestAnimationFrame(tag); return; }
      box.dataset.iosFrom = from;
      keepKind(box, from);
      new MutationObserver(() => keepKind(box, from)).observe(box, { attributes: true, attributeFilter: ["data-mode", "data-kind"] });
      if (from === "health") glassRow(box);
      if (PAST.day) pastRow(box);
    };
    tag();
  }
  const PAST = { day: "", n: 0 };
  const ago = n => { const d = new Date(Date.now() - 6 * 36e5); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
  const dayText = n => ago(n).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
  const dayLine = n => n === 1 ? `For yesterday, ${dayText(1)}` : `For ${dayText(n)}`;
  const PAST_AT = "21:00";
  const pastAt = at => {
    if (!/^0?[0-5]:/.test(at)) return PAST.day + " " + at;
    const d = new Date(PAST.day + "T12:00:00"); d.setDate(d.getDate() + 1);
    return ymd(d) + " " + at;
  };
  function openPast(from, n) {
    const sh = document.getElementById("sheet");
    if (sh && !sh.dataset.iosPast) {
      sh.dataset.iosPast = "1";
      new MutationObserver(() => { if (sh.hidden) PAST.day = ""; }).observe(sh, { attributes: true, attributeFilter: ["hidden"] });
    }
    PAST.n = n;
    PAST.day = ymd(ago(n));
    openAdd(from);
  }
  function pastRow(box) {
    const row = document.createElement("label");
    row.className = "ios-pastday";
    row.innerHTML = SVG('<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>')
      + `<span></span>${SVG('<path d="M7 10l5 5 5-5"/>')}<select aria-label="Day to log for">`
      + [1, 2, 3, 4, 5, 6].map(n => `<option value="${n}">${n === 1 ? "Yesterday · " : ""}${dayText(n)}</option>`).join("")
      + "</select>";
    const sel = row.querySelector("select");
    const show = () => { row.querySelector("span").textContent = dayLine(PAST.n); sel.value = String(PAST.n); };
    sel.addEventListener("change", () => {
      PAST.n = Number(sel.value);
      PAST.day = ymd(ago(PAST.n));
      show();
      if (box.dataset.iosFrom === "health") glassLoad(box);
    });
    show();
    box.before(row);
    const fill = () => {
      if (!PAST.day) return;
      box.querySelectorAll('form:not([data-a="task"]) input[name="at"]').forEach(i => { if (!i.value && !i.dataset.iosPast) { i.dataset.iosPast = "1"; i.value = PAST_AT; } });
    };
    fill();
    new MutationObserver(fill).observe(box, { childList: true, subtree: true });
  }
  const fetch0 = window.fetch.bind(window);
  window.fetch = function (url, o) {
    const path = typeof url === "string" ? url.replace(/^[a-z]+:\/\/[^/]+/i, "").split("?")[0] : "";
    if (PAST.day && o && o.method === "POST" && typeof o.body === "string" && (path === "/api/journal" || path === "/api/tasks")) {
      try {
        const b = JSON.parse(o.body);
        if (path === "/api/tasks") b.day = PAST.day;
        else if (!/^\d{4}-/.test(String(b.at || ""))) b.at = pastAt(String(b.at || PAST_AT));
        o = Object.assign({}, o, { body: JSON.stringify(b) });
      } catch (_) { /* sent as it was */ }
    }
    return fetch0(url, o);
  };
  let hold = 0, held = false, hx = 0, hy = 0;
  document.addEventListener("touchstart", e => {
    const b = e.target.closest && e.target.closest(".ios-hplus[data-ios-add]");
    held = false;
    clearTimeout(hold);
    if (!b || e.touches.length !== 1) return;
    hx = e.touches[0].clientX; hy = e.touches[0].clientY;
    hold = setTimeout(() => { held = true; post({ vibrate: 12 }); openPast(b.dataset.iosAdd, 1); }, 450);
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", e => {
    const t = e.touches[0];
    if (t && Math.hypot(t.clientX - hx, t.clientY - hy) > 10) clearTimeout(hold);
  }, { passive: true, capture: true });
  document.addEventListener("touchcancel", () => clearTimeout(hold), { passive: true, capture: true });
  document.addEventListener("touchend", e => { clearTimeout(hold); if (held) { held = false; e.preventDefault(); } }, { passive: false, capture: true });
  const GLASS = 0.25;
  const W = { l: null, goal: 2.5 };
  const litres = n => String(Math.round(n * 100) / 100);
  function glassSvg(f) {
    const top = 3.6 + 17 * (1 - Math.max(0, Math.min(1, f)));
    return '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><defs><clipPath id="iosGlassIn">'
      + '<path d="M6.4 3.6h11.2l-1.5 16.1a1.6 1.6 0 0 1-1.6 1.5H9.5a1.6 1.6 0 0 1-1.6-1.5z"/></clipPath></defs>'
      + `<rect class="ios-gw" x="4" y="${top.toFixed(2)}" width="16" height="20" clip-path="url(#iosGlassIn)"/>`
      + '<path class="ios-gl" d="M6.4 3.6h11.2l-1.5 16.1a1.6 1.6 0 0 1-1.6 1.5H9.5a1.6 1.6 0 0 1-1.6-1.5z"/></svg>';
  }
  function glassPaint(row) {
    if (!row) return;
    const has = W.l !== null;
    const f = has && W.goal ? W.l / W.goal : 0;
    row.querySelector(".ios-gi").innerHTML = glassSvg(f);
    row.querySelector(".ios-gt small").textContent = has
      ? `${litres(W.l)} of ${litres(W.goal)} L ${PAST.day ? "that day" : "today"} · ${Math.round(W.l / GLASS)} glass${Math.round(W.l / GLASS) === 1 ? "" : "es"}`
      : "250 ml a tap";
  }
  function glassRow(box) {
    const put = () => {
      if (box.dataset.iosFrom !== "health" || box.querySelector(".ios-water")) return;
      const form = box.querySelector('form.v2-aform[data-a="log"]');
      if (!form) return;
      const row = document.createElement("div");
      row.className = "ios-water";
      row.innerHTML = '<span class="ios-gi"></span><span class="ios-gt"><b>Water</b><small></small></span>'
        + '<button type="button" class="ios-gadd" aria-label="Add a glass of water, 250 ml">' + I.plus + "Glass</button>";
      form.after(row);
      glassPaint(row);
    };
    put();
    new MutationObserver(put).observe(box, { childList: true });
    glassLoad(box);
  }
  function glassLoad(box) {
    if (typeof api !== "function") return;
    const day = PAST.day;
    W.l = null;
    glassPaint(box.querySelector(".ios-water"));
    Promise.all([api("/api/health"), day ? api("/api/health/days?n=1&end=" + day) : null]).then(([h, d]) => {
      if (day !== PAST.day) return;
      const r = (day ? d && d.days && d.days[0] : h && h.row) || {}, t = (h && h.targets) || {};
      W.l = Number(r.water_l) || 0;
      if (Number(t.water_l)) W.goal = Number(t.water_l);
      glassPaint(box.querySelector(".ios-water"));
    }).catch(() => {});
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".ios-water .ios-gadd");
    if (!b || typeof api !== "function") return;
    e.preventDefault();
    e.stopPropagation();
    const row = b.closest(".ios-water");
    const before = W.l;
    W.l = (W.l || 0) + GLASS;
    glassPaint(row);
    row.classList.remove("ios-gpop");
    void row.offsetWidth;
    row.classList.add("ios-gpop");
    api("/api/journal", { method: "POST", body: { kind: "water", data: { liters: GLASS }, at: "" } }).then(() => {
      if (typeof toast === "function") toast("A glass of water logged.");
      try { window.dispatchEvent(new CustomEvent("moo:life", { detail: { kind: "water", from: "add" } })); } catch (x) { /* no redraw */ }
    }).catch(() => {
      W.l = before;
      glassPaint(document.querySelector("#lifeAdd .ios-water"));
      if (typeof toast === "function") toast("Couldn't log the glass. Try again.");
    });
  }, true);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".ios-hplus[data-ios-add]");
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    if (held) { held = false; return; }
    PAST.day = "";
    openAdd(b.dataset.iosAdd);
  }, true);
  function dayCard() {
    const card = document.querySelector("#uiPage .v2-today");
    if (!card) return;
    headPlus("activity");
    const stack = card.parentElement;
    if (stack && stack.firstElementChild !== card) stack.insertBefore(card, stack.firstElementChild);
    card.querySelectorAll(".v2-row2 > button[data-act]").forEach(b => {
      if (b.dataset.ios) return;
      const k = b.dataset.act === "log-more" ? ["Log an event", I.plus, "Log an event: food, water, sleep, the gym, how you feel"]
        : b.dataset.act === "journal" ? ["Open journal", I.book, "Open your journal: every day so far"] : null;
      if (!k) return;
      b.dataset.ios = "1";
      b.classList.add("ios-dbtn", b.dataset.act === "log-more" ? "ios-dmain" : "ios-dalt");
      b.innerHTML = k[1] + `<span>${k[0]}</span>`;
      b.setAttribute("aria-label", k[2]);
    });
    const ul = document.getElementById("uiDay");
    if (!ul) return;
    ul.querySelectorAll(':scope > li[data-k="pc"]').forEach(li => li.remove());
    const shown = ul.querySelectorAll(":scope > li[data-k]").length, more = ul.querySelector(":scope > .v2-more");
    const n = document.getElementById("uiDayN"), all = shown + (more ? parseInt(more.textContent, 10) || 0 : 0), t = all ? String(all) : "";
    if (n && n.textContent !== t) n.textContent = t;
    if (!shown && !ul.querySelector(":scope > .v2-wait")) {
      const none = document.createElement("li");
      none.className = "v2-wait";
      none.textContent = "Nothing yet today. A line here goes to your journal.";
      ul.prepend(none);
    }
  }

  const call = (p, o) => (typeof api === "function" ? api(p, o) : Promise.reject(new Error("not ready")));
  const chatList = () => { try { return (typeof S === "object" && S && S.chats) || []; } catch (_) { return []; } };
  const keep = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  };
  const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const plain = s => String(s || "").replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^#{1,6}\s*/gm, "").replace(/^\s*[-*•]\s+/gm, "• ")
    .replace(/(\*\*|__|\*|`|~~)/g, "").replace(/\n{3,}/g, "\n\n").trim();
  const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

  let brief = { day: "", has: false, at: 0 };
  function briefCheck() {
    if (Date.now() - brief.at < 600000) return;
    brief.at = Date.now();
    call("/api/today").then(t => {
      brief = { day: (t && t.day) || "", has: !!(t && t.briefing && t.briefing.md) && t.day === ymd(new Date()), at: Date.now() };
      soon();
    }).catch(() => {});
  }
  const RING_GAP = 8;
  const ring = n => {
    if (n <= 1) return "var(--ios-accent)";
    const s = 360 / n, h = RING_GAP / 2, p = [];
    for (let k = 0; k < n; k++) p.push(`transparent ${k * s}deg ${k * s + h}deg`, `var(--ios-accent) ${k * s + h}deg ${(k + 1) * s - h}deg`, `transparent ${(k + 1) * s - h}deg ${(k + 1) * s}deg`);
    return `conic-gradient(${p.join(", ")})`;
  };
  const reportKinds = { "week-diet":"Diet", "week-time":"Hours" };
  function weekly(id) {
    const days = (window.__mooRoutine || {}).week || [], food = id === "week-diet";
    const labels = days.map(x => new Date(x.day+"T12:00:00").toLocaleDateString("en",{weekday:"short"}));
    const projects = new Map();
    const hours = days.map(x => Object.entries(x.work || {}).reduce((sum,[name,m]) => {
      projects.set(name,(projects.get(name)||0)+m); return sum+m;
    },0)/60);
    let streak = 0;
    for(const x of days.slice().reverse()){ if(!x.logged) break; streak++; }
    const now = days.at(-1) || {};
    const slides = food ? [
      {kicker:"Protein · last seven days",text:now.logged ? now.protein+" g today" : "No food logged today",values:days.map(x=>x.logged?x.protein:null),unit:"g",labels},
      {kicker:"Plan minus intake · kcal",text:streak+" day"+(streak===1?"":"s")+" of food logs",values:days.map(x=>x.logged?x.gap:null),unit:"",labels}
    ] : [
      {kicker:"Work · last seven days",text:hours.reduce((a,b)=>a+b,0).toFixed(1)+" hours",values:hours.map(x=>+x.toFixed(1)),unit:"h",labels},
      {kicker:"Time by project",text:[...projects].sort((a,b)=>b[1]-a[1]).slice(0,7).map(([n,m])=>n+"   "+(m/60).toFixed(1)+" h").join("\n") || "No work logged yet."}
    ];
    return {slides,from:0};
  }
  const TEAM = "pulse-team";
  async function teamReport() {
    const data=await call("/api/highlights?channel=pulse").catch(()=>null);
    const slides=(data?.slides || []).filter(x=>x.section==="team");
    if (!slides.length) return {slides:[{section:"team", kicker:"Pulse · Team overview",
      text:"No report saved yet. Your PC prepares one when idle. Open Pulse for live work.", rows:[]}],from:0};
    const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kolkata"}).format(new Date());
    return {slides:slides.map(x=>({...x, edition:data.day, stale:data.day!==today, missing:data.missing,
      source:(data.day===today ? "Snapshot · " : "Earlier report · ")+data.asOf})),from:0};
  }
  function teamRows(card,s) {
    const el=(tag,css,txt)=>{
      const node=document.createElement(tag); node.className=css;
      if(txt)node.textContent=txt;
      return node;
    };
    const panel=el("div","sv-extra team-list");
    if(s.stale)panel.append(el("p","team-note","Saved report. Dates and counts refer to this snapshot."));
    if(s.missing?.length)panel.append(el("p","team-note","Partial coverage · "+s.missing.join(", ")));
    if(s.edition && !s.audio)panel.append(el("p","team-note","Audio is not available yet."));
    const rows=s.rows || [], entries=[];
    if(rows.length && (s.rows.length>5 || rows.some(row=>row.items?.length))) {
      const search=el("input","team-search");
      search.type="search"; search.autocomplete="off"; search.spellcheck=false;
      search.placeholder="Search this card";
      search.setAttribute("aria-label","Search this card");
      const result=el("div","team-found");
      result.setAttribute("role","status");
      search.onfocus=()=>{ SV.reading=true; };
      search.onkeydown=e=>{ e.stopPropagation(); if(e.key==="Enter")search.blur(); };
      search.oninput=()=>{
        const q=search.value.trim().toLowerCase();
        let matches=0;
        for(const {row,box} of entries) {
          const nameMatch=(row.label+" "+row.detail).toLowerCase().includes(q);
          const keep=row.items?.filter(x=>x.toLowerCase().includes(q)) || [];
          box.hidden=!nameMatch && !keep.length;
          if(!box.hidden) matches++;
          if(box.tagName==="DETAILS") {
            box.querySelector("ul")?.remove();
            box.open=false;
            if(q && keep.length) {
              populateTeamItems(box,keep);
              box.open=true;
            }
          }
        }
        result.textContent=!q?"":matches?matches+(matches===1?" matching group":" matching groups"):"No matches on this card.";
      };
      panel.append(search,result);
    }
    function populateTeamItems(box,items) {
      const ul=el("ul","team-items");
      for(const item of items) ul.append(el("li","",item));
      box.append(ul);
    }
    const countOf=row=>Number(/^(\d+) (?:open |work )?items?$/.exec(row.detail)?.[1]);
    const overview=rows.length && /^Team overview/.test(s.kicker) && rows.every(r=>Number.isFinite(countOf(r)));
    const highest=overview ? Math.max(1,...rows.map(countOf)) : 1;
    for(const row of rows) {
      const more=!!row.items?.length;
      const box=el(more?"details":"div","team-line");
      const head=el(more?"summary":"div","team-head");
      head.append(el("b","",row.label),el("span","",row.detail));
      if(overview){
        head.classList.add("team-count");
        const mark=el("i","team-scale");
        mark.setAttribute("aria-hidden","true");
        mark.style.setProperty("--amount",(100*countOf(row)/highest)+"%");
        head.append(mark);
      }
      box.append(head);
      if(more)box.addEventListener("toggle",()=>{
        if(!box.open || box.childElementCount>1)return;
        populateTeamItems(box,row.items);
      });
      entries.push({row,box});
      panel.append(box);
    }
    panel.addEventListener("touchmove",()=>{ SV.reading=true; },{passive:true});
    panel.addEventListener("click",e=>{ e.stopPropagation(); SV.reading=true; });
    card.append(panel);
  }
  async function storyData(h) {
    if(h.id===TEAM) return teamReport();
    if(reportKinds[h.id]) return weekly(h.id);
    if(h.kind==="brief" || h.id==="daily" || h.id==="learn") {
      try {
        const data = await call("/api/highlights");
        const slides = data.slides.filter(x=>h.id==="learn" ? x.section==="learn" : x.section!=="learn");
        if(slides.length && data.day===ymd(new Date())) { SV.briefDay=data.day; return {slides,from:0}; }
      } catch (_) {}
    }
    return h.kind==="brief" ? call("/api/today").then(briefSlides) : call("/api/chats/"+encodeURIComponent(h.id)).then(c=>chatSlides(h,c));
  }
  function highlights() {
    const st = document.getElementById("uiStatus");
    if (!st) return;
    briefCheck();
    let team=st.querySelector('[data-id="pulse-team"]');
    if(!team) {
      team=document.createElement("button");
      team.type="button"; team.className="v2-st"; team.dataset.id=TEAM;
      team.setAttribute("aria-label","Pulse team briefing");
      team.innerHTML='<span class="v2-ring"><span class="sv-emblem team-pulse">'+PF.pulse+'</span></span><small>Team</small>';
      const first=st.querySelector(":scope > .v2-st");
      if(first)first.after(team); else st.prepend(team);
    }
    if(window.__mooRoutine?.week) for(const [id,label] of Object.entries(reportKinds)) {
      if(st.querySelector('[data-id="'+id+'"]')) continue;
      const el=document.createElement("button");
      el.type="button"; el.className="v2-st"; el.dataset.id=id;
      el.innerHTML='<span class="v2-ring"><span class="sv-emblem">'+(id==="week-diet"?"◒":"▥")+'</span></span><small>'+label+'</small>';
      st.append(el);
    }
    if (!document.getElementById("iosHlHead")) {
      const h = document.createElement("h2");
      h.id = "iosHlHead";
      h.className = "v2-sec ios-hlh";
      h.textContent = "Highlights";
      st.before(h);
    }
    const b = st.querySelector(':scope > .v2-st[data-act="today"]');
    if (b) {
      const on = brief.has && keep.get("ios.seen.brief") !== brief.day;
      if (b.classList.contains("new") !== on) b.classList.toggle("new", on);
    }
    const chats = chatList();
    st.querySelectorAll(":scope > .v2-st").forEach(x => {
      let v = "";
      if (x.classList.contains("new")) {
        const c = x.dataset.id && chats.find(y => y.id === x.dataset.id);
        v = ring(Math.min(Math.max((c && c.unread) || 1, 1), 8));
      }
      if (x.style.getPropertyValue("--ring") !== v) { if (v) x.style.setProperty("--ring", v); else x.style.removeProperty("--ring"); }
    });
    window.MooTales?.draw();
  }

  const SV = { on: false, seq: [], at: 0, slides: [], i: 0, ms: 0, dur: 6000, last: 0, raf: 0, held: false, tok: 0, chat: null,
               seen: new Set(), touched: 0, briefDay: "", reader:null, readerID:0 };

  function sequence() {
    const st = document.getElementById("uiStatus");
    if (!st) return [];
    const all = [...st.querySelectorAll(":scope > .v2-st")];
    return all.filter(b => b.classList.contains("new")).concat(all.filter(b => !b.classList.contains("new"))).map(b => {
      const pulse = b.classList.contains("ios-story"), brf = b.dataset.act === "today";
      return { kind: pulse ? "pulse" : brf ? "brief" : "chat", id: pulse ? b.dataset.story : brf ? "today" : b.dataset.id || "",
               label: ((b.querySelector("small") || {}).textContent || "").trim(), pic: (b.querySelector(".v2-ring") || {}).innerHTML || "",
               fresh: b.classList.contains("new") };
    }).filter(h => h.id);
  }
  const button = h => document.querySelector(h.kind === "pulse" ? `#uiStatus > .ios-story[data-story="${CSS.escape(h.id)}"]`
    : h.kind === "brief" ? '#uiStatus > .v2-st[data-act="today"]' : `#uiStatus > .v2-st[data-id="${CSS.escape(h.id)}"]`);

  window.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#uiStatus > .v2-st");
    if (!b || b.dataset.iosPass || window.MooTales?.on()) return;
    const seq = sequence(), key = b.classList.contains("ios-story") ? b.dataset.story : b.dataset.act === "today" ? "today" : b.dataset.id;
    const at = seq.findIndex(h => h.id === key);
    if (at < 0) return;
    e.preventDefault();
    e.stopPropagation();
    SV.seq = seq;
    SV.seen = new Set();
    show(at, 0);
  }, true);

  function show(at, start) {
    const h = SV.seq[at];
    if (!h) return close();
    if (h.kind === "pulse") {
      let a = at, z = at;
      while (a > 0 && SV.seq[a - 1].kind === "pulse") a--;
      while (z + 1 < SV.seq.length && SV.seq[z + 1].kind === "pulse") z++;
      post({ pulse: { act: "story", story: h.id, slide: start < 0 ? 999 : 0, block: SV.seq.slice(a, z + 1).map(x => x.id), prev: a > 0, more: z + 1 < SV.seq.length } });
      close(true);
      return;
    }
    const v = viewer(), dir = !SV.on ? "" : at > SV.at ? "next" : at < SV.at ? "prev" : "";
    SV.at = at;
    SV.tok++;
    const tok = SV.tok;
    SV.chat = null;
    SV.slides = [{ wait: true }];
    SV.i = 0;
    if (!SV.on) {
      SV.on = true;
      v.hidden = false;
      document.documentElement.classList.add("ios-sv-open");
      post({ story: true });
      requestAnimationFrame(() => v.classList.add("on"));
      run();
    }
    v.dataset.k = h.kind === "brief" ? "today" : /remind/i.test(h.label) ? "reminders" : h.id;
    v.querySelector(".sv-av").innerHTML = h.pic;
    v.querySelector(".sv-who b").textContent = h.id===TEAM ? "Pulse team" : h.label;
    draw(dir);
    storyData(h)
      .catch(() => ({ slides: [{ text: "Couldn't load this. Open Updates again to try again.", small: true }], from: 0 }))
      .then(r => {
        if (tok !== SV.tok) return;
        SV.slides = r.slides.length ? r.slides : [{ text: "Nothing new here.", small: true }];
        SV.i = start < 0 ? SV.slides.length - 1 : Math.min(r.from || 0, SV.slides.length - 1);
        draw(dir);
      });
  }

  function chatSlides(h, c) {
    const turns = ((c && c.turns) || []).filter(t => t.role !== "user" && t.i >= 0 && (plain(t.content) || (t.assets && t.assets.length)));
    const day = ymd(new Date());
    let hers = turns.filter(t => String(t.t || "").slice(0, 10) === day);
    if (!hers.length) hers = turns.slice(-3);
    hers = hers.slice(-8);
    SV.chat = c;
    const meta = chatList().find(x => x.id === h.id), unread = (meta && meta.unread) || 0;
    const slides = hers.map(t => ({ text: clip(plain(t.content) || "A photo: open the chat to see it.", 520), time: t.t || "", voice: t.kind === "voice" }));
    return { slides, from: h.fresh && unread ? Math.max(0, slides.length - unread) : 0 };
  }
  function briefSlides(t) {
    const out = [], today = t && t.day === ymd(new Date());
    if (today && t.briefing && t.briefing.md) {
      const secs = [];
      let cur = null;
      String(t.briefing.md).split("\n").forEach(line => {
        const m = /^#{1,4}\s+(.+)/.exec(line);
        if (m) { cur = { k: plain(m[1]), lines: [] }; secs.push(cur); return; }
        if (!line.trim()) return;
        if (!cur) { cur = { k: "Today's briefing", lines: [] }; secs.push(cur); }
        cur.lines.push(line);
      });
      secs.filter(s => s.lines.length && !/^(sources?|links?|references?)$/i.test(s.k.trim())).slice(0, 7).forEach(s => out.push({ kicker: s.k, text: clip(plain(s.lines.slice(0, 5).join("\n")), 420) }));
    }
    if (today && t.words && t.words.md) out.push({ kicker: "Words of the day", text: clip(plain(t.words.md), 420) });
    if (!out.length) out.push({ kicker: "Briefing", text: "No briefing yet today.", make: true });
    SV.briefDay = (t && t.day) || "";
    return { slides: out, from: 0 };
  }

  const reelIcons = {
    sound: SVG('<path d="M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 0 1 0 7M18.8 5.5a9 9 0 0 1 0 13"/>'),
    silent: SVG('<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>'),
    play: FILL('<path d="M6 4.7a1.3 1.3 0 0 1 2-1.1l12 7.3a1.3 1.3 0 0 1 0 2.2L8 20.4a1.3 1.3 0 0 1-2-1.1z"/>'),
    pause: FILL('<rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/>'),
    retry: SVG('<path d="M4 10a8 8 0 1 1 2.3 7.6M4 4v6h6"/>')
  };
  const muteKey="ios.stories.muted";
  SV.muted=keep.get(muteKey)==="1";
  function paintMute(v) {
    const btn=v.querySelector(".sv-mute"), muted=SV.muted;
    const label=muted ? "Unmute" : "Mute";
    btn.innerHTML=muted ? reelIcons.silent : reelIcons.sound;
    btn.setAttribute("aria-label",label+" story audio");
    btn.title=label+" story audio";
  }
  function toggleMute(v) {
    const a=SV.sound;
    if(!a)return;
    SV.muted=!SV.muted;
    a.muted=SV.muted;
    a.defaultMuted=SV.muted;
    keep.set(muteKey,SV.muted?"1":"0");
    paintMute(v);
    if(SV.player?.blocked && a.paused && !SV.player.failed)playClip(SV.player);
  }
  function playerUI(v) {
    const mute=document.createElement("button");
    mute.type="button";mute.hidden=true;mute.className="sv-mute";
    v.querySelector(".sv-x").before(mute);
    paintMute(v);
    mute.onclick=e=>{e.stopPropagation();toggleMute(v);};
    const panel=document.createElement("div");
    panel.hidden=true;panel.className="sv-player";
    panel.innerHTML='<div class="sv-subs"><span aria-hidden="true"></span><span class="sv-transcript"></span></div>'
      +'<div class="sv-track"><button class="sv-play" type="button" aria-label="Play"></button>'
      +'<div class="sv-scrub"><input class="sv-seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Story playback position"></div>'
      +'<span class="sv-time"></span></div><div class="sv-state" role="status"></div>';
    v.querySelector(".sv-foot").before(panel);
    panel.onclick=e=>e.stopPropagation();
    panel.querySelector(".sv-play").onclick=()=>{
      const r=SV.player;
      if(!r)return;
      if(r.audio.paused || r.audio.ended || r.failed)playClip(r);
      else r.audio.pause();
    };
    const seek=panel.querySelector(".sv-seek");
    seek.oninput=()=>{
      const r=SV.player;
      if(!r || !Number.isFinite(r.audio.duration))return;
      r.audio.currentTime=(Number(seek.value)/1000)*r.audio.duration;
      syncClip(r);
    };
    document.addEventListener("visibilitychange",()=>{
      if(document.hidden && SV.sound && !SV.sound.paused)SV.sound.pause();
    });
  }
  function clock(seconds) {
    const v=Math.max(0,Math.floor(seconds || 0));
    return Math.floor(v/60)+":"+String(v%60).padStart(2,"0");
  }
  function playIcon(r,icon,label) {
    if(SV.player!==r)return;
    r.button.innerHTML=reelIcons[icon];
    r.button.setAttribute("aria-label",label);
    r.button.title=label;
  }
  function playClip(r) {
    if(SV.player!==r || SV.reader)return;
    const a=r.audio;
    if(r.failed) {
      r.failed=false;r.cue=-1;r.sub.parentElement.classList.remove("sv-full");
      a.load();
    }
    if(a.ended)a.currentTime=0;
    a.muted=SV.muted;
    r.blocked=false;
    const attempt=++r.attempt;
    a.play().catch(err=>{
      if(SV.player!==r || r.failed || attempt!==r.attempt || err?.name==="AbortError")return;
      r.blocked=true;
      r.status.textContent="Tap play to start the narration.";
      playIcon(r,"play","Play narration");
    });
  }
  function syncClip(r) {
    if(SV.player!==r || r.failed)return;
    const a=r.audio, dur=a.duration, t=a.currentTime||0;
    const known=Number.isFinite(dur) && dur>0;
    const fraction=known ? Math.max(0,Math.min(1,t/dur)) : 0;
    if(known)SV.dur=dur*1000+800;
    if(!a.ended)SV.ms=fraction*(SV.dur-800);
    const value=Math.round(fraction*1000);
    if(r.pos!==value) {
      r.pos=value;r.seek.value=String(value);
      r.seek.parentElement.style.setProperty("--played",value/10+"%");
      if(r.pic?.isConnected && !r.reduce)r.pic.style.transform="scale("+(1+fraction*.07)+")";
    }
    const time=clock(t)+" / "+(known ? clock(dur) : "–:––");
    if(time!==r.time.textContent){
      r.time.textContent=time;
      r.seek.setAttribute("aria-valuetext",time);
      r.seek.disabled=!known;
    }
    let i=r.cues.length-1;
    while(i>0 && r.cues[i][0]>fraction)i--;
    if(i>=0 && i!==r.cue) {
      r.cue=i;r.sub.textContent=r.cues[i][1];
      if(!r.reduce && r.sub.animate) r.sub.animate([{opacity:.55,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:140,easing:"ease-out"});
    }
  }
  function resetClip(v,closing=false) {
    const old=SV.sound;
    clearTimeout(SV.photoTimer);
    SV.player=null;SV.sound=null;
    if(old){ old.pause();old.remove(); }
    SV.expanded=false;
    if(closing)return;
    v.classList.remove("sv-voiced","sv-cover","sv-page","sv-news","sv-expanded");
    v.querySelector(".sv-mute").hidden=true;
    v.querySelector(".sv-player").hidden=true;
  }
  function storyArt(card,lesson) {
    const art=document.createElement("div");
    art.className="sv-extra sv-art";
    art.setAttribute("aria-hidden","true");
    const shapes=lesson ?
      '<ellipse cx="161" cy="180" rx="107" ry="12" fill="#ac97e7"/>'
      +'<g stroke="#332950" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'
      +'<path d="M46 67q54-16 114 13 58-29 114-13v106q-57-10-114 13-57-23-114-13Z" fill="#634cbb"/>'
      +'<path d="M57 60q51-12 103 20 49-32 103-20v104q-53-10-103 16-50-26-103-16Z" fill="#e5deff"/>'
      +'<path d="M68 47q51-6 92 33 44-39 92-33v106q-50-4-92 25-45-29-92-25Z" fill="#fffaf0"/>'
      +'<path d="M160 80v98M86 76q30 1 52 21M86 93q30 3 52 21M86 111q17 2 35 12M184 97q20-17 50-21M184 114q20-17 50-21M184 131q10-11 29-15"/>'
      +'<path d="M213 53v48l11-14 10 6V47Z" fill="#ff7144"/>'
      +'<path d="M151 10l5 16 16 5-16 6-5 17-6-17-16-6 16-5Z" fill="#ffca4b"/>'
      +'<path d="M103 14l8 14M199 15l-9 14M286 110h16m-8-8v16M18 106h15m-7-7v14"/></g>'
      : '<ellipse cx="160" cy="207" rx="85" ry="6" fill="#8cc8dc"/>'
      +'<g stroke="#122f4a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-18 160 112)">'
      +'<circle cx="160" cy="109" r="83" fill="#2b8cfa"/><path d="M84 77q74-16 152 0M84 141q78 16 152 0M78 109h164M160 27v164" stroke="#93cdff" stroke-width="1.5"/>'
      +'<ellipse cx="160" cy="109" rx="51" ry="82" stroke="#93cdff" stroke-width="1.5"/>'
      +'<path d="M108 45l21 3 14-4 13 9-7 12-15 5-2 13-16 8-6 11-12-6-6-14-8-7q7-18 24-30ZM107 119l8-14 23 8 5 12 15 6-5 12-18 10-4 19-12-11-2-19Z" fill="#83e5a5"/>'
      +'<path d="M189 33l-1 12 18 8-6 10-15 1-14 14 7 10 19-1 7 15 21-3 12-14q-13-38-48-52ZM174 107l24-4 17 22-9 10-3 22-13 8-7-17-11-7-9-17Z" fill="#83e5a5"/>'
      +'<path d="M76 97c-68 28-36 71 79 58s172-60 89-69" stroke-width="4"/>'
      +'<circle cx="236" cy="135" r="11" fill="#ff7144"/><circle cx="51" cy="113" r="5" fill="#fff"/>'
      +'<path d="M260 34l4 14 14 5-14 4-4 14-5-14-13-4 13-5Z" fill="#ffd34d"/></g>'
      +'<path d="M40 57h16m-8-8v16M266 167h13m-6-6v12" stroke="#122f4a" stroke-width="3" stroke-linecap="round"/>';
    art.innerHTML='<svg viewBox="0 0 320 224" fill="none">'+shapes+'</svg>';
    card.prepend(art);
  }
  function expandNews(v,open) {
    if(!v.querySelector(".sv-hero.loaded"))return;
    const btn=v.querySelector(".sv-expand");
    SV.expanded=open;
    v.classList.toggle("sv-expanded",open);
    v.classList.toggle("sv-page",open);
    v.querySelector(".sv-card").scrollTop=0;
    btn.setAttribute("aria-expanded",String(open));
    btn.setAttribute("aria-label",open?"Collapse story":"Expand story");
    btn.innerHTML=SVG(open
      ? '<path d="M9 3v6H3m6 0L3 3m12 18v-6h6m-6 0 6 6"/>'
      : '<path d="M4 10V4h6M4 4l6 6m10 4v6h-6m6 0-6-6"/>');
  }

  function newsPhoto(v,card,s) {
    const art=card.querySelector(".sv-art"), pic=new Image();
    const layer=document.createElement("div");
    layer.className="sv-hero";
    pic.className="sv-photo"; pic.alt=""; pic.referrerPolicy="no-referrer";
    layer.append(pic); art.append(layer);
    const byline=document.createElement("div");
    byline.className="sv-extra sv-byline";
    byline.innerHTML='<span class="sv-mark" aria-hidden="true"></span><span class="sv-publisher"><b></b><small></small></span><button type="button" class="sv-expand" hidden></button>';
    const name=String(s.source || s.topic || "Daily update");
    byline.querySelector(".sv-mark").textContent=Array.from(name.trim())[0]?.toUpperCase() || "";
    byline.querySelector("b").textContent=name;
    const day=SV.briefDay ? new Date(SV.briefDay+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}) : "";
    byline.querySelector("small").textContent=[s.topic!==name?s.topic:"",day].filter(Boolean).join(" · ");
    const btn=byline.querySelector("button");
    btn.onclick=e=>{ e.stopPropagation(); expandNews(v,!SV.expanded); };
    card.querySelector(".sv-copy").prepend(byline);
    const credit=card.querySelector(".sv-credit");
    if(credit)credit.textContent=s.credit && s.credit!==s.source ? "Photo by "+s.credit : "";
    const dots=card.querySelector(".sv-pixels").cloneNode(true);
    art.append(dots);
    v.classList.add("sv-news");
    v.classList.remove("sv-page");

    function finish(ok) {
      if(!layer.isConnected || !SV.on)return;
      clearTimeout(SV.photoTimer);
      dots.remove();
      if(!ok || pic.naturalWidth<2 || pic.naturalHeight<2) {
        layer.remove(); byline.remove();
        if(credit)credit.textContent=s.source || "";
        v.classList.remove("sv-news");
        v.classList.add("sv-page");
        card.scrollTop=0;
        return;
      }
      btn.hidden=false;
      layer.classList.add("loaded");
      expandNews(v,false);
    }
    pic.onerror=()=>finish(false);
    pic.onload=()=>finish(true);
    SV.photoTimer=setTimeout(()=>finish(false),4000);
    pic.src=s.photo;
    return pic;
  }

  function loadClip(v,s,pic) {
    const panel=v.querySelector(".sv-player"), el=q=>panel.querySelector(q);
    const a=new Audio(s.audio);
    a.muted=SV.muted;a.defaultMuted=SV.muted;a.controls=false;a.hidden=true;
    a.preload="auto";panel.append(a);
    let cues=Array.isArray(s.cues)?s.cues.filter(x=>Array.isArray(x)&&Number.isFinite(x[0])&&typeof x[1]==="string"):[];
    if(!cues.length && s.section!=="team" && s.text) {
      const words=s.text.trim().split(/\s+/);
      for(let i=0;i<words.length;i+=8)cues.push([i/words.length, words.slice(i,i+8).join(" ")]);
    }
    const r=SV.player={audio:a,cues,pic,attempt:0,sub:el(".sv-subs span"),time:el(".sv-time"),
      button:el(".sv-play"),seek:el(".sv-seek"),status:el(".sv-state"),reduce:matchMedia("(prefers-reduced-motion: reduce)").matches};
    SV.sound=a;
    panel.hidden=false;
    v.querySelector(".sv-mute").hidden=false;
    paintMute(v);
    el(".sv-subs").classList.remove("sv-full");
    el(".sv-subs").scrollTop=0;
    el(".sv-subs").hidden=!cues.length;
    el(".sv-transcript").textContent=cues.map(x=>x[1]).join(" ");
    r.status.textContent="";
    playIcon(r,"play","Play narration");
    a.onloadedmetadata=a.ondurationchange=a.onseeked=()=>syncClip(r);
    a.onwaiting=()=>{ if(SV.player===r && !r.failed)r.status.textContent="Loading audio…"; };
    a.onplaying=()=>{
      if(SV.player!==r)return;
      if(SV.reader){a.pause();return;}
      SV.reading=!!v.querySelector("details[open]"); r.blocked=false;
      r.status.textContent="";playIcon(r,"pause","Pause narration");syncClip(r);
    };
    a.onpause=()=>{
      if(SV.player!==r || a.ended || r.failed)return;
      SV.reading=true;
      playIcon(r,"play","Play narration");
    };
    a.onended=()=>{
      if(SV.player!==r)return;
      SV.ms=SV.dur-800;playIcon(r,"retry","Replay narration");
    };
    a.onerror=()=>{
      if(SV.player!==r)return;
      r.failed=true;
      r.sub.parentElement.classList.add("sv-full");
      r.sub.textContent=r.cues.map(x=>x[1]).join(" ");
      r.status.textContent="Audio unavailable. Tap retry to reconnect.";
      playIcon(r,"retry","Retry narration");
    };
    syncClip(r);
    playClip(r);
  }

  function viewer() {
    let v = document.getElementById("iosSV");
    if (v) return v;
    v = document.createElement("div");
    v.id = "iosSV";
    v.className = "ios-sv";
    v.hidden = true;
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-modal", "true");
    v.innerHTML = '<div class="sv-stage"><div class="sv-bars"></div>'
      + `<div class="sv-head"><span class="sv-channel"><span class="sv-av" aria-hidden="true"></span><span class="sv-who"><b></b><small></small></span></span><button type="button" class="sv-x" aria-label="Close">${I.x}</button></div>`
      + '<div class="sv-deck"><div class="sv-card" aria-live="polite"><div class="sv-copy"><div class="sv-k"></div><div class="sv-t"></div></div><span class="sv-pixels" role="status" aria-label="Loading highlight"><i></i><i></i><i></i><i></i><i></i></span></div></div>'
      + `<div class="sv-foot"><button type="button" class="sv-go"><span></span>${I.up}</button></div></div>`;
    document.body.appendChild(v);
    playerUI(v);
    const stage = v.querySelector(".sv-deck");
    for(const [label,glyph,fn] of [["Previous","‹",prev],["Next","›",next]]) {
      const btn=document.createElement("button");
      btn.type="button"; btn.className="team-nav"; btn.textContent=glyph;
      btn.setAttribute("aria-label",label+" highlight");
      btn.addEventListener("click",e=>{e.stopPropagation();fn();});
      const foot=v.querySelector(".sv-foot");
      if(fn===prev)foot.prepend(btn);else foot.append(btn);
    }
    v.querySelector(".sv-x").addEventListener("click", e => { e.stopPropagation(); close(); });
    v.querySelector(".sv-go").addEventListener("click", e => { e.stopPropagation(); go(); });
    let g = null;
    const controls=".sv-x, .sv-go, .sv-mute, .sv-player, .team-nav, .team-list, .sv-expand, .sv-expanded .sv-summary";
    const photoTarget=".sv-news:not(.sv-expanded) .sv-card:has(.sv-hero.loaded), .sv-hero.loaded";
    v.addEventListener("touchstart", e => {
      const sourceButton=e.target.closest(".sv-go") && v.classList.contains("sv-linked");
      if (SV.reader || (!sourceButton && e.target.closest(controls)) || e.touches.length !== 1) return;
      const t = e.touches[0];
      g = { x: t.clientX, y: t.clientY, t: Date.now(), dx: 0, dy: 0, photo:e.target.closest(photoTarget) };
      const card=v.querySelector(".sv-card");
      g.button=!!sourceButton;
      g.canRead=v.classList.contains("sv-linked") && (g.button || card.scrollTop+card.clientHeight>=card.scrollHeight-2);
      SV.held = true;
      if(g.button)return;
      v.classList.add("held");
      g.hold=setTimeout(()=>{
        if(!g || !SV.sound || SV.sound.paused || Math.abs(g.dx)+Math.abs(g.dy)>10)return;
        g.resume=SV.player;SV.sound.pause();
      },220);
    }, { passive: true });
    v.addEventListener("touchmove", e => {
      if (!g) return;
      const t = e.touches[0];
      g.dx = t.clientX - g.x; g.dy = t.clientY - g.y;
      const scroll=v.querySelector(".sv-card");
      if(g.canRead && g.dy<0 && Math.abs(g.dy)>Math.abs(g.dx)) {
        if(e.cancelable)e.preventDefault();
        return;
      }
      if(g.button)return;
      if ((v.dataset.k===TEAM || scroll.scrollHeight>scroll.clientHeight+1) && Math.abs(g.dy)>Math.abs(g.dx)) {
        g.scrolling=true;
        if(Math.abs(g.dy)>8)SV.reading=true;
        return;
      }
      if (g.dy > 0 && g.dy > Math.abs(g.dx)) stage.style.transform = `translateY(${g.dy * 0.7}px) scale(${1 - Math.min(g.dy, 400) / 2400})`;
      else if (Math.abs(g.dx) > 6) stage.style.transform = `translateX(${g.dx * 0.55}px)`;
      e.preventDefault();
    }, { passive: false });
    const end = event => {
      if (!g) return;
      const d = g;
      clearTimeout(d.hold);
      g = null;
      SV.held = false;
      SV.touched = Date.now();
      v.classList.remove("held");
      stage.style.transition = "transform .22s cubic-bezier(.2,.8,.2,1)";
      stage.style.transform = "";
      setTimeout(() => { stage.style.transition = ""; }, 240);
      if(d.resume && !document.hidden)playClip(d.resume);
      if(event.type==="touchcancel" || d.resume || (d.scrolling && Math.abs(d.dy)>8))return;
      if(d.canRead && d.dy < -64 && -d.dy>Math.abs(d.dx)*1.25)return go();
      if(d.button)return;
      if (v.dataset.k!==TEAM && d.dy > 110 && d.dy > Math.abs(d.dx)) return SV.expanded ? expandNews(v,false) : close();
      if (Math.abs(d.dx) > 60 && Math.abs(d.dx) > Math.abs(d.dy)) return d.dx < 0 ? jump(1) : jump(-1);
      if (Date.now() - d.t < 350 && Math.abs(d.dx) < 12 && Math.abs(d.dy) < 12) {
        if(d.photo?.isConnected)return expandNews(v,!SV.expanded);
        d.x < innerWidth / 3 ? prev() : next();
      }
    };
    v.addEventListener("touchend", end);
    v.addEventListener("touchcancel", end);
    v.addEventListener("click", e => {
      if (Date.now() - SV.touched < 700 || e.target.closest(controls)) return;
      if(e.target.closest(photoTarget))return expandNews(v,!SV.expanded);
      (e.clientX < innerWidth / 3 ? prev : next)();
    });
    document.addEventListener("keydown", e => {
      if (!SV.on || SV.reader || e.target.closest?.("input, textarea")) return;
      if(e.key==="m" && !e.ctrlKey && !e.metaKey)toggleMute(v);
      else if (e.key === "Escape") SV.expanded ? expandNews(v,false) : close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    });
    return v;
  }

  function draw(direction = "next") {
    const v = viewer(), h = SV.seq[SV.at], s = SV.slides[SV.i] || {};
    const bars = v.querySelector(".sv-bars"), n = SV.slides.length;
    if (bars.children.length !== n) bars.innerHTML = "<i><b></b></i>".repeat(n);
    [...bars.children].forEach((x, k) => { x.firstChild.style.width = k < SV.i ? "100%" : "0%"; });
    const card = v.querySelector(".sv-card");
    card.dataset.direction = direction;
    card.setAttribute("aria-busy", s.wait ? "true" : "false");
    SV.reading=false;
    card.scrollTop=0;
    card.classList.toggle("wait", !!s.wait);
    v.querySelector(".sv-k").textContent = (s.topic ? s.topic + " · " : "") + (s.kicker || (s.voice ? "Voice note" : ""));
    const t = v.querySelector(".sv-t"), txt = s.wait ? "" : s.text || "";
    t.textContent = txt;
    card.querySelectorAll(".sv-extra").forEach(x=>x.remove());
    resetClip(v);
    const voiced=!!s.audio && /^\/api\/highlights\/[0-9-]+\/[a-z0-9]+$/.test(s.audio);
    const photo=typeof s.photo==="string" && /^https:\/\/[^/\s]/i.test(s.photo);
    const cover=!s.wait && s.section!=="team" && (voiced || photo || s.section==="learn" || !!(s.section && s.kicker));
    v.classList.toggle("sv-voiced",voiced);
    v.classList.toggle("sv-cover",cover);
    v.classList.toggle("sv-page",cover || h.id===TEAM || !!reportKinds[h.id]);
    const copy=card.querySelector(".sv-copy");
    if(cover) {
      v.querySelector(".sv-k").textContent=s.topic || (s.section==="learn"?"Daily lesson":"Briefing");
      storyArt(card,s.section==="learn");
      t.textContent=s.kicker || txt;
      t.dataset.size=t.textContent.length>90?"long":t.textContent.length>55?"medium":"short";
    }
    if((s.source || (photo && s.credit)) && !(cover && s.section==="learn" && s.source==="Daily learning")) {
      const credit=document.createElement("small"); credit.className="sv-extra sv-credit";
      credit.textContent=s.source || "";
      copy.append(credit);
    }
    if(cover && txt && txt!==t.textContent) {
      const summary=document.createElement("div");
      summary.className="sv-extra sv-summary";
      summary.textContent=txt;
      copy.append(summary);
    }
    const hero=cover && photo ? newsPhoto(v,card,s) : null;
    if(s.values) {
      const bars=document.createElement("div"); bars.className="sv-extra sv-chart";
      const high=Math.max(1,...s.values.map(x=>Math.abs(x||0)));
      s.values.forEach((x,i)=>{
        const col=document.createElement("div"), bar=document.createElement("i");
        bar.style.height=(x==null?0:Math.max(2,100*Math.abs(x)/high))+"px";
        if(x<0)bar.className="negative";
        col.append(x==null?"–":String(x)+s.unit,bar,s.labels[i]); bars.append(col);
      });
      card.append(bars);
    }
    if(s.section==="team") teamRows(card,s);
    t.dataset.len = s.small ? "l" : txt.length < 70 ? "s" : txt.length < 160 ? "m" : txt.length < 320 ? "l" : "xl";
    const tm = /^\d{4}-\d{2}-\d{2}[ T](\d{2}:\d{2})/.exec(s.time || ""), d = String(s.time || "");
    v.querySelector(".sv-who small").textContent = tm ? (d.slice(0, 10) === ymd(new Date()) ? "Today " : d.slice(8, 10) + "/" + d.slice(5, 7) + " ") + tm[1]
      : h.kind === "brief" ? "Today" : "";
    v.querySelector(".sv-go span").textContent = h.kind === "brief" ? (s.make ? "Make today's briefing" : "Open the briefing") : "Open chat";
    const article=h.id!==TEAM && !!sourceLink(s);
    v.classList.toggle("sv-linked",article);
    const action=v.querySelector(".sv-go");
    if(article) {
      action.querySelector("span").textContent="Read article";
      action.setAttribute("aria-label","Read article in Kosmos. Tap or swipe up.");
    } else action.removeAttribute("aria-label");
    if(h.id===TEAM)v.querySelector(".sv-go span").textContent="Open Pulse";
    if(cover || voiced)v.querySelector(".sv-who small").textContent=n>1 ? (SV.i+1)+" of "+n : s.section==="learn" ? "Listen & learn" : "Today";
    v.querySelector(".sv-go").hidden = !!s.wait || !!reportKinds[h.id];
    v.setAttribute("aria-label", `${h.label}, ${SV.i + 1} of ${n}`);
    card.classList.remove("in");
    void card.offsetWidth;
    if (!s.wait) card.classList.add("in");
    SV.ms = 0;
    SV.dur = s.wait ? Infinity : Math.min(15000, Math.max(5000, 3500 + txt.length * 38));
    if (voiced)loadClip(v,s,hero);
    if (!s.wait && SV.i === n - 1) seen(h);
  }

  function seen(h) {
    SV.seen.add(h.kind + ":" + h.id);
    if (h.kind === "brief") { if (SV.briefDay) keep.set("ios.seen.brief", SV.briefDay); return; }
    if(h.id===TEAM) return;
    const c = SV.chat, meta = chatList().find(x => x.id === h.id);
    if (!c || !c.meta || typeof shows !== "function") return;
    const s = shows(c);
    if (meta && (meta.seen || 0) >= s.count && (meta.seen_calls || 0) >= s.calls) return;
    call(`/api/chats/${encodeURIComponent(h.id)}/seen`, { method: "POST", body: { count: s.count, calls: s.calls, rev: s.rev } })
      .then(r => { if (meta && r) Object.assign(meta, { seen: r.seen, seen_calls: r.seen_calls, unread: r.unread }); }).catch(() => {});
  }

  function run() {
    cancelAnimationFrame(SV.raf);
    SV.last = performance.now();
    const tick = now => {
      if (!SV.on) return;
      if(SV.reader)return;
      if(SV.player && !SV.sound.ended)syncClip(SV.player);
      else if(!SV.held && !SV.reading && !SV.expanded && !document.hidden)SV.ms+=Math.min(now-SV.last,100);
      SV.last = now;
      const p = Math.min(1, SV.ms / SV.dur), b = document.querySelector("#iosSV .sv-bars > i:nth-child(" + (SV.i + 1) + ") > b");
      if (b) b.style.width = (p * 100).toFixed(2) + "%";
      if (p >= 1 && !SV.expanded) next();
      SV.raf = requestAnimationFrame(tick);
    };
    SV.raf = requestAnimationFrame(tick);
  }
  function next() {
    if (SV.slides[SV.i] && SV.slides[SV.i].wait) return;
    if (SV.i + 1 < SV.slides.length) { SV.i++; draw(); } else jump(1);
  }
  function prev() { if (SV.i > 0) { SV.i--; draw("prev"); } else jump(-1); }
  function jump(d) {
    const to = SV.at + d;
    if (to >= 0 && to < SV.seq.length) return show(to, d < 0 ? -1 : 0);
    if (d > 0) close(); else SV.ms = 0;
  }
  function sourceLink(slide) {
    if(typeof slide?.link!=="string" || !/^https:\/\//i.test(slide.link))return "";
    try {
      const u=new URL(slide.link);
      return u.protocol==="https:" && u.hostname && !u.username && !u.password ? u.href : "";
    } catch (_) {return "";}
  }
  window.MooIOS.articleClosed=(id,opened)=>{
    const r=SV.reader;
    if(!r || r.id!==id)return;
    SV.reader=null;
    if(!SV.on || r.token!==SV.tok || r.index!==SV.i)return;
    SV.reading=r.reading;
    run();
    const action=viewer().querySelector(".sv-go");
    action.querySelector("span").textContent=opened?"Read article":"Try again";
    action.focus({preventScroll:true});
    if(r.resume && !document.hidden && !r.resume.audio.ended)playClip(r.resume);
  };
  function go() {
    if(!SV.on || SV.reader)return;
    const h = SV.seq[SV.at];
    const link=sourceLink(SV.slides[SV.i]);
    if(h.id!==TEAM && link) {
      const id=++SV.readerID;
      SV.reader={id,token:SV.tok,index:SV.i,reading:SV.reading,
        resume:SV.sound && !SV.sound.paused && !SV.sound.ended ? SV.player : null};
      cancelAnimationFrame(SV.raf);
      SV.sound?.pause();
      try { webkit.messageHandlers.shell.postMessage({article:link,readerID:id}); }
      catch (_) { window.MooIOS.articleClosed(id,false); }
      return;
    }
    close();
    if(h.id===TEAM) {post({open:"pulse"});return;}
    const b = button(h);
    if (!b) return;
    b.dataset.iosPass = "1";
    b.click();
    delete b.dataset.iosPass;
  }
  function close(handoff) {
    if (!SV.on) return;
    SV.reader=null;
    resetClip(document.getElementById("iosSV"),true);
    SV.on = false;
    SV.tok++;
    cancelAnimationFrame(SV.raf);
    const v = document.getElementById("iosSV");
    if (v) {
      v.classList.remove("on");
      if (handoff) v.hidden = true; else setTimeout(() => { if (!SV.on) v.hidden = true; }, 260);
    }
    document.documentElement.classList.remove("ios-sv-open");
    if (!handoff) post({ story: false });
    SV.seen.forEach(k => {
      const i = k.indexOf(":"), b = button({ kind: k.slice(0, i), id: k.slice(i + 1) });
      if (b && k.startsWith("chat:")) b.classList.remove("new");
    });
    soon();
  }
  function after(id) {
    const k = SV.seq.findIndex(h => h.kind === "pulse" && h.id === id);
    if (k >= 0 && k + 1 < SV.seq.length) show(k + 1, 0); else post({ story: false });
  }
  function before(id) {
    const k = SV.seq.findIndex(h => h.kind === "pulse" && h.id === id);
    if (k > 0) show(k - 1, -1); else post({ story: false });
  }
  window.MooIOS.tales = { data: storyData, seen: seen };
  window.MooIOS.after = after;
  window.MooIOS.before = before;

  const her = () => chatList().find(c => c.mode === "talk" && !ICONS[c.id]);
  function inHerChat(then) {
    const c = her();
    if (!c) { location.hash = "#/new"; return; }
    location.hash = "#/c/" + encodeURIComponent(c.id);
    let n = 0;
    const t = setInterval(() => {
      let here = false;
      try { here = !!(S.cur && S.cur.meta && S.cur.meta.id === c.id) && document.documentElement.classList.contains("at-chat"); } catch (_) {}
      if (here || ++n > 40) { clearInterval(t); if (here && then) then(); }
    }, 100);
  }
  const typeHere = () => { const box = document.getElementById("input"); if (box) box.focus(); };
  const tap = id => { const b = document.getElementById(id); if (b) b.click(); };
  const QUICK = {
    call: () => inHerChat(() => { const b = document.getElementById("callBtn"); if (b && !b.hidden) b.click(); }),
    video: () => post({ video: true }),
    today: () => tap("todayBtn"),
    word: () => tap("wordBtn")
  };
  const hello = () => { const h = new Date().getHours(); return h < 5 ? "Still up?" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 22 ? "Good evening" : "Good night"; };
  let moo = null, mooTop = 0;
  function newQuick() {
    const box = document.querySelector('#messages .seg[aria-label="Kind of chat"]');
    const hello = box && box.parentElement;
    if (!hello || hello.querySelector(".ios-newq")) return;
    const q = document.createElement("div");
    q.className = "ios-quick ios-newq";
    q.innerHTML = [["call", "Call", I.phone], ["video", "Video", I.video], ["today", "Briefing", I.sun], ["word", "New word", I.book]]
      .map(([k, t, i]) => `<button type="button" data-q="${k}">${i}<span>${t}</span></button>`).join("");
    q.addEventListener("click", e => {
      const b = e.target.closest("button[data-q]");
      if (!b) return;
      e.stopPropagation();
      post({ vibrate: 8 });
      QUICK[b.dataset.q]();
    });
    const chipsRow = hello.querySelector(".chips");
    if (chipsRow) chipsRow.replaceWith(q); else hello.appendChild(q);
  }
  function mooCard() {
    newQuick();
    if (moo && moo.isConnected) moo.remove();
  }

  function herPics() {
    const src = document.querySelector(".top .v2-hav > .mav");
    if (!src) return;
    const key = location.hash + "|" + ((src.querySelector("img") || {}).src || src.textContent);
    document.querySelectorAll("#messages .row.moo.r-last > .av").forEach(a => {
      if (a.dataset.k !== key) { a.dataset.k = key; a.innerHTML = src.outerHTML; }
    });
  }

  function pulseRow() {
    const head = document.getElementById("uiHead");
    if (!head) return;
    const had = head.querySelector(".ios-seg");
    if (had) { pulseCount(had); return; }
    const r = document.createElement("div");
    r.className = "ios-seg";
    r.setAttribute("role", "tablist");
    r.innerHTML = '<button type="button" role="tab" class="on" aria-selected="true">Chats</button>'
      + '<button type="button" role="tab" aria-selected="false" data-mxopen="pulse">Pulse</button>';
    r.firstChild.addEventListener("click", () => { const l = document.getElementById("chatList"); if (l) l.scrollTo({ top: 0, behavior: "smooth" }); });
    head.prepend(r);
    pulseCount(r);
  }
  function pulseCount(r) {
    const b = r.querySelector('[data-mxopen="pulse"]');
    if (!b) return;
    const n = Math.max(0, Math.floor(Number(window.__mooPulse) || 0));
    let i = b.querySelector(".ios-segn");
    if (!n) {
      if (i) i.remove();
      if (b.getAttribute("aria-label") !== "Pulse") b.setAttribute("aria-label", "Pulse");
      return;
    }
    if (!i) { i = document.createElement("i"); i.className = "ios-segn"; b.appendChild(i); }
    const t = n > 99 ? "99+" : String(n);
    if (i.textContent !== t) i.textContent = t;
    const label = `Pulse, ${n} unread`;
    if (b.getAttribute("aria-label") !== label) b.setAttribute("aria-label", label);
  }
  addEventListener("moo:pulse", () => { const r = document.querySelector("#uiHead .ios-seg"); if (r) pulseCount(r); });

  function who() {
    const t = document.getElementById("chatTitle"), m = document.getElementById("messages");
    if (!t || !m) return;
    const n = JSON.stringify(((t.textContent || "").trim() || "Moo").slice(0, 40));
    if (m.dataset.who !== n) { m.dataset.who = n; m.style.setProperty("--who", n); }
  }

  function activity() {
    document.querySelectorAll("h1").forEach(h => { if (!h.childElementCount && h.textContent.trim() === "Updates") h.textContent = "Activity"; });
  }

  const vp = document.querySelector('meta[name="viewport"]');
  if (vp) vp.content = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover";
  document.addEventListener("gesturestart", e => e.preventDefault());
  const Z = { on: false };
  const two = t => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2, d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) });
  const picAt = t => {
    if (!t || !t.closest) return null;
    if (t.closest("#call")) return t.closest("button") ? null : document.getElementById("callBg");
    if (t.closest(".sk-viewer")) return null;
    return t.closest(".viewer img, img, .mav, [data-pic]");
  };
  function zoomEl(p) {
    if (p.closest("#call, .viewer")) return { el: p, own: true };
    const img = p.tagName === "IMG" ? p : p.querySelector("img"), src = img || p, cs = getComputedStyle(src);
    const bg = img ? `url("${img.currentSrc || img.src}")` : cs.backgroundImage;
    if (!bg || bg === "none") return null;
    const r = src.getBoundingClientRect(), c = document.createElement("div");
    c.style.cssText = `position:fixed;z-index:9999;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;`
      + `border-radius:${cs.borderRadius};background:${bg} no-repeat;background-position:${img ? cs.objectPosition : cs.backgroundPosition};`
      + `background-size:${img ? (cs.objectFit === "contain" ? "contain" : "cover") : cs.backgroundSize}`;
    document.body.appendChild(c);
    src.style.visibility = "hidden";
    return { el: c, hid: src };
  }
  document.addEventListener("touchstart", e => {
    if (Z.on || e.touches.length !== 2 || location.pathname.startsWith("/desk")) return;
    const p = picAt(e.touches[0].target) || picAt(e.touches[1].target), z = p && zoomEl(p);
    if (!z) return;
    const m = two(e.touches), r = z.el.getBoundingClientRect();
    Object.assign(Z, z, { on: true, m });
    z.el.style.transition = "none";
    z.el.style.transformOrigin = `${m.x - r.left}px ${m.y - r.top}px`;
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", e => {
    if (!Z.on || e.touches.length < 2) return;
    e.preventDefault();
    const m = two(e.touches), s = Math.min(4, Math.max(0.85, m.d / Math.max(20, Z.m.d)));
    Z.el.style.transform = `translate(${m.x - Z.m.x}px, ${m.y - Z.m.y}px) scale(${s})`;
  }, { passive: false, capture: true });
  const zoomEnd = e => {
    if (!Z.on || e.touches.length >= 2) return;
    const { el, hid, own } = Z;
    Object.assign(Z, { on: false, el: null, hid: null, own: false });
    el.style.transition = "transform .25s ease";
    el.style.transform = "";
    setTimeout(() => {
      if (own) { el.style.transition = ""; el.style.transformOrigin = ""; }
      else { el.remove(); hid.style.visibility = ""; }
    }, 260);
  };
  document.addEventListener("touchend", zoomEnd, { capture: true });
  document.addEventListener("touchcancel", zoomEnd, { capture: true });

  let queued = false;
  function wall() {
    const m = document.getElementById("main");
    if (m && !m.querySelector(":scope > .ios-wall")) m.insertAdjacentHTML("afterbegin", '<div class="ios-wall" aria-hidden="true"><i></i></div>');
  }
  function all() {
    queued = false;
    wall(); activity(); compose(); icons(); callCap(); chatIcons(); chips(); backs(); settings(); navTitle(); replyBar(); dayCard(); healthPlus(); highlights();
    mooCard(); herPics(); pulseRow(); who();
  }
  const soon = () => { if (!queued) { queued = true; requestAnimationFrame(all); } };

  let drawerTab = document.documentElement.dataset.tab;
  addEventListener("moo:tabs", () => {
    const tab = document.documentElement.dataset.tab;
    if (drawerTab === tab) return;
    drawerTab = tab;
    dispatchEvent(new Event("kosmos:tabchange"));
  });
  addEventListener("kosmos:tabchange", () => {
    const active = document.activeElement;
    if (active && active.closest("#drawer,#sheet,#side,.mx-how,#iosSV")) active.blur();
    PAST.day = "";
    window.MooHold?.close(false);
    if (typeof closeDrawer === "function" && document.getElementById("drawer")) closeDrawer();
    if (typeof closeSheet === "function" && document.getElementById("sheet")) closeSheet();
    if (typeof closeSide === "function" && document.getElementById("side")) closeSide();
    if (SV.on) close();
  });

  function start() {
    all();
    new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("scroll", e => { if (e.target && e.target.id === "uiPage") soon(); }, true);
    addEventListener("hashchange", soon);
    addEventListener("moo:tabs", soon);
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
