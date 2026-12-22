"use strict";
(function () {
  const B = window.MooBoot;
  let built = false, override = "";
  window.MooHooks = Object.assign(window.MooHooks || {}, { presence(text) { override = String(text || ""); if (built) paintStatus(); } });
  if (!B || B.ui !== "v2") return;

  const byId = id => document.getElementById(id);
  const phone = () => matchMedia("(max-width: 859px)").matches;
  const ready = () => typeof S !== "undefined";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const two = n => String(n).padStart(2, "0");
  const clock = s => { s = Math.max(0, Math.round(Number(s) || 0)); return Math.floor(s / 60) + ":" + two(s % 60); };
  const cut = (s, n = 40) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
  const cssUrl = u => String(u || "").replace(/['"()\\\s<>]/g, "");
  const SVG = p => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
  const IC = {
    back: SVG('<path d="M14.5 5 7.5 12l7 7"/>'),
    compose: SVG('<path d="M4.5 19.5h4l10-10-4-4-10 10zM13 7l4 4"/>'),
    chev: SVG('<path d="m9.5 6 6 6-6 6"/>'),
    chats: SVG('<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/>'),
    today: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>'),
    memory: SVG('<path d="M9.5 4.5a3 3 0 0 0-3 3v.2A3 3 0 0 0 5 13a3 3 0 0 0 2 4.8 3 3 0 0 0 5 .7V6.5a2 2 0 0 0-2.5-2zM14.5 4.5a3 3 0 0 1 3 3v.2A3 3 0 0 1 19 13a3 3 0 0 1-2 4.8 3 3 0 0 1-5 .7"/>'),
    settings: SVG('<path d="M4 7h9.5M18.5 7H20M4 17h3.5M12.5 17H20"/><circle cx="16" cy="7" r="2.5"/><circle cx="10" cy="17" r="2.5"/>'),
    word: SVG('<path d="M4 19.5 9 5h1.8l5 14.5M6 14.5h7.6"/><path d="M18.5 4.5v5M16 7h5"/>'),
    daily: SVG('<path d="M5 5.5h14v13H5z"/><path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4"/>'),
    lesson: SVG('<path d="M12 6.5c-2-1.5-4.5-2-7.5-2v13c3 0 5.5.5 7.5 2 2-1.5 4.5-2 7.5-2v-13c-3 0-5.5.5-7.5 2zM12 6.5v13"/>'),
    desk: SVG('<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/><path d="M12 8v4.5M9.8 10.2h4.4"/>'),
    knows: SVG('<path d="M5 4.5h10.5A3.5 3.5 0 0 1 19 8v11.5H8.5A3.5 3.5 0 0 1 5 16z"/><path d="M12 14.5s-3-1.8-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.2-3 4-3 4z"/>'),
    learned: SVG('<path d="M12 3.5a5.5 5.5 0 0 0-3.2 10c.7.5 1.2 1.3 1.2 2.1v.9h4v-.9c0-.8.5-1.6 1.2-2.1a5.5 5.5 0 0 0-3.2-10z"/><path d="M10 19.5h4M10.8 22h2.4"/>'),
    music: SVG('<path d="M9 18.5V6l10-2.5v12"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    gif: SVG('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M10 10.2H8.6a1.6 1.6 0 0 0 0 3.6H10v-1.6M12.5 10.2v3.6M15 13.8v-3.6h2.2M15 12h1.8"/>'),
    globe: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>'),
    bell: SVG('<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2h-14zM10 20.5a2.2 2.2 0 0 0 4 0"/>'),
    health: SVG('<path d="M3 12h4l2-5 4 10 2-5h6"/>'),
    profile: SVG('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-3.9 3.8-6 7.5-6s6.7 2.1 7.5 6"/>'),
    pc: SVG('<rect x="3.5" y="4.5" width="17" height="11" rx="1.5"/><path d="M9 19.5h6M12 15.5v4"/>'),
  };

  const PH = (n, z, fb) => (window.MooIcons && window.MooIcons.svg(n, z)) || fb || "";

  const TABS = { "#/updates": "updates", "#/health": "health", "#/you": "you", "#/gym": "gym", "#/journal": "journal",
                 "#/settings": "settings", "#/today": "updates", "#/profile": "you", "#/memory": "you" };
  const PARENT = { gym: "health", journal: "you", settings: "you" };
  const TITLE = { chats: "Chats", updates: "Updates", health: "Health", you: "You" };
  function routeOf(hash, onPhone) {
    hash = String(hash || "");
    if (/^#\/c\/./.test(hash)) return { view: "chat", tab: "", mine: false };
    if (hash === "#/new") return { view: "new", tab: "", mine: false };
    if (TABS[hash]) return { view: "home", tab: TABS[hash], mine: true };
    if (!onPhone) return { view: "chat", tab: "", mine: false };
    return { view: "home", tab: "chats", mine: true };
  }
  function previewOf(c) {
    const p = String(c.preview || "").replace(/\*\*|__|`/g, "").replace(/^\s*(#{1,6}|>)\s+/, ""), k = c.last_kind || "";
    if (c.mode === "reminders") return (Number(c.open) > 0 ? c.open + " open" + (p ? " · " : "") : "") + p;
    if (k === "call") return p || "📞 Call";
    let s = p;
    if (k === "voice" || (k === "mix" && c.last_dur)) s = "🎤 " + (c.last_dur ? clock(c.last_dur) : "Voice message");
    else if (k === "photo") s = "📷 " + (p && p !== "📷" ? p : "Photo");
    else if (k === "gif") s = "GIF";
    else if (k === "file") s = "📎 " + (p || "File");
    else if (k === "spotify") s = "🎵 " + (p || "Song");
    if (!s) return c.mode === "topic" && c.topic ? "Topic · " + c.topic : "";
    return (c.last_role === "user" ? "You: " : "") + s;
  }
  function avatarHtml(c) {
    return window.MooAv ? MooAv.html(MooAv.of(c)) : '<span class="mav t-her" aria-hidden="true">M</span>';
  }
  function rowHtml(c, o) {
    const n = Number(o.unread) || 0;
    const pin = c.mode === "reminders", live = o.live || "";
    return `<li class="chat-li v2-row${n ? " unread" : ""}${pin ? " pinned" : ""}" data-id="${esc(c.id)}" tabindex="0" role="button" aria-label="${esc(c.title)}${pin ? ", pinned" : ""}${n ? ", " + n + " unread" : ""}">`
      + avatarHtml(c) + `<span class="v2-mid"><span class="v2-l1"><span class="t">${esc(c.title)}</span>${pin ? `<span class="v2-pin" aria-hidden="true">${MI.pin}</span>` : ""}<span class="w">${esc(o.time || "")}</span></span>`
      + `<span class="v2-l2"><span class="p${live ? " live" : ""}">${esc(live || previewOf(c))}</span>${n ? `<span class="v2-pill">${n > 99 ? "99+" : n}</span>` : ""}</span></span></li>`;
  }
  function runLine(id) {
    if (!run.cid || run.cid !== id) return "";
    return run.state === "rec" ? "recording audio…" : run.state === "typing" || run.state === "status" ? "typing…" : "";
  }
  function paintRunRow(id) {
    const ul = id && byId("chatList"), c = ul && (S.chats || []).find(x => x.id === id);
    const li = c && Array.from(ul.querySelectorAll("li.v2-row[data-id]")).find(x => x.dataset.id === id);
    const p = li && li.querySelector(".v2-l2 > .p"); if (!p) return;
    const live = runLine(id);
    p.textContent = live || previewOf(c); p.classList.toggle("live", !!live);
  }
  function presenceOf(o) {
    if (o.override) return { text: o.override, kind: "relay" };
    const m = o.meta; if (!m) return { text: "", kind: "" };
    const cs = String(o.chatStatus || "");
    if (/^recording/i.test(cs)) return { text: "recording audio…", kind: "rec" };
    if (/still replying/i.test(cs)) return { text: "still replying…", kind: "busy" };
    if (/^reconnecting/i.test(cs)) return { text: "connecting…", kind: "net" };
    if (cs) return { text: cut(cs), kind: "busy" };
    const r = o.run;
    if (r && r.cid === m.id) {
      if (r.state === "rec") return { text: "recording audio…", kind: "rec" };
      if (r.state === "status" && r.text) return { text: cut(r.text), kind: "busy" };
      if (r.state === "typing") return { text: "typing…", kind: "busy" };
    }
    if (o.net) return { text: "connecting…", kind: "net" };
    if (m.mode === "topic") return { text: cut("Topic · " + (m.topic || m.title || "")), kind: "" };
    if (m.mode === "memory") return { text: "Memory desk", kind: "" };
    if (m.mode === "reminders") return { text: Number(m.open) > 0 ? m.open + " open" : "All done", kind: "" };
    return { text: "online", kind: "" };
  }

  let view = null, tab = "chats", backTo = "", fromHome = false, shown = null, netDown = false, chatStat = "";
  let drawn = { banners: null, status: null, hav: null, page: null, notes: null }, noteT = 0;
  const run = { cid: "", cur: null, state: "", text: "" };
  const meBtn = () => `<button type="button" class="v2-me" data-act="me" aria-label="You"><span data-pic="boo">${pic("boo") || "B"}</span></button>`;
  const isIos = () => document.documentElement.classList.contains("ios-app");
  const cur = () => (PARENT[tab] ? backTo || PARENT[tab] : tab);
  function setup() {
    if (built) return;
    built = true;
    const side = byId("side"), app = byId("app"), tb = byId("titleBtn");
    const ti = z => ({ chats: PH("chat-circle", z, IC.chats), updates: PH("bell", z, IC.bell), health: PH("heart", z, IC.health),
                       you: `<span class="v2-tbme" data-pic="boo" data-z="${z + 1}">${picz("boo", z + 1) || PH("user-circle", z, IC.profile)}</span>` });
    const big = ti(25), small = ti(18);
    side.insertAdjacentHTML("afterbegin", `<div class="v2-head" id="uiHead"><div><p>Moo</p><h1>Chats</h1></div><span class="v2-hr">`
      + `<button class="icon-btn" id="uiCompose" type="button" aria-label="New chat" title="New chat">${PH("note-pencil-r", 24, IC.compose)}</button>${meBtn()}</span></div>`);
    side.querySelector(".side-search").insertAdjacentHTML("afterend", '<div class="v2-banners" id="uiBanners"></div>');
    app.insertAdjacentHTML("beforeend", '<section class="v2-page" id="uiPage"></section>'
      + '<nav class="v2-tabs" id="uiTabs" aria-label="Moo">' + [["chats", "Chats"], ["updates", "Updates"], ["health", "Health"], ["you", "You"]]
        .map(([k, l]) => `<button type="button" data-tab="${k}">${big[k]}<span>${l}</span><b class="v2-tb" id="uiTb-${k}"></b></button>`).join("") + "</nav>"
      + '<div class="v2-note" id="uiNote" role="status" hidden></div>');
    const links = side.querySelector(".side-links");
    if (links) links.insertAdjacentHTML("beforebegin", '<nav class="v2-nav" id="uiNav" aria-label="Your day">'
      + [["updates", "Updates"], ["health", "Health"], ["you", "You"]].map(([k, l]) =>
        `<button type="button" class="side-link" data-tab="${k}">${small[k]}<span>${l}</span><span class="side-meta" id="uiNv-${k}"></span></button>`).join("") + "</nav>");
    const brief = byId("todayBtn") && byId("todayBtn").querySelector("span");
    if (brief) brief.textContent = "Briefing";
    tb.insertAdjacentHTML("beforebegin", `<button class="icon-btn v2-back" id="uiBack" type="button" aria-label="Back to your chats">${PH("caret-left-r", 24, IC.back)}<span id="uiBackN"></span></button>`
      + '<span class="v2-hav" id="uiHav" aria-hidden="true"></span><div class="v2-tt" id="uiTT" role="button" tabindex="0" aria-label="Chat info"></div>');
    byId("uiTT").append(tb);
    byId("uiTT").insertAdjacentHTML("beforeend", '<span class="v2-presence" id="uiPresence"></span>');
    tb.tabIndex = -1; tb.setAttribute("aria-label", "Chat info");
    byId("sheet").insertAdjacentHTML("afterbegin", '<div class="v2-sheetbar"><button type="button" class="v2-sheetback" data-close>‹ Back</button></div>');

    byId("uiCompose").addEventListener("click", () => { location.hash = "#/new"; });
    byId("uiBack").addEventListener("click", back);
    const onTab = e => {
      const b = e.target.closest("[data-tab]");
      if (b) toTab(b.dataset.tab);
    };
    byId("uiTabs").addEventListener("click", onTab);
    if (byId("uiNav")) byId("uiNav").addEventListener("click", onTab);
    byId("uiHead").addEventListener("click", e => { if (e.target.closest(".v2-me")) toTab("you"); });
    byId("uiBanners").addEventListener("click", onBanner);
    byId("uiPage").addEventListener("click", onAct);
    byId("uiPage").addEventListener("submit", onSay);
    byId("uiPage").addEventListener("focusout", e => {
      const f = e.target.closest && e.target.closest("#uiName");
      if (f) setTimeout(() => { if (naming && f.isConnected && !f.contains(document.activeElement)) saveName(f); }, 0);
    });
    if (window.MooIcons) {
      [["callBtn", "phone-r", 22], ["micBtn", "microphone-r", 22], ["sendBtn", "paper-plane-right", 18]].forEach(([id, n, z]) => {
        const el = byId(id), svg = window.MooIcons.svg(n, z);
        if (el && svg) el.innerHTML = svg;
      });
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute("content", /dark/.test(m.getAttribute("media") || "") ? "#000000" : "#F1F1F5"));
    if (typeof window.addEventListener === "function") window.addEventListener("moo:life", () => {
      if (!ready()) return;
      loadTasks();
      if (view === "home" && tab === "updates") loadDay();
      if (view === "home" && tab === "health") { drawNums(); drawGym(); }
    });
    if (typeof window.addEventListener === "function") window.addEventListener("moo:avatars", () => {
      if (typeof renderList === "function" && typeof S !== "undefined" && S && Array.isArray(S.chats) && S.chats.length) renderList();
      paintHeader2();
      document.querySelectorAll("[data-pic]").forEach(el => { el.innerHTML = picz(el.dataset.pic, Number(el.dataset.z) || 34) || el.innerHTML; });
    });
    byId("uiNote").addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) { byId("uiNote").hidden = true; open(b.dataset.id); } });
    byId("emojiBtn").addEventListener("click", () => { const f = byId("input"); if (phone() && document.activeElement === f) f.blur(); });
    byId("input").insertAdjacentHTML("beforebegin", `<button class="tool v2-plus" id="uiPlus" type="button" aria-label="Add a photo, file, GIF or song" title="Add a photo, file, GIF or song">${PH("plus-r", 24, MI.plus)}</button>`);
    byId("uiPlus").addEventListener("click", plusSheet);
    const sb = byId("sendBtn"), comp = byId("composer"), swap = () => comp.classList.toggle("can-send", !sb.disabled);
    if (window.MutationObserver) new MutationObserver(swap).observe(sb, { attributes: true, attributeFilter: ["disabled"] });
    swap();
    byId("uiHav").addEventListener("click", () => chatSheet());
    byId("uiTT").addEventListener("click", e => { if (!(e.target.closest && e.target.closest("#titleBtn"))) chatSheet(); });
    byId("uiTT").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === byId("uiTT")) { e.preventDefault(); chatSheet(); } });
    const box = byId("messages");
    let low = true;
    box.addEventListener("scroll", () => { low = box.scrollHeight - box.scrollTop - box.clientHeight < 40; }, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(() => { if (low) box.scrollTop = box.scrollHeight; }).observe(box);
    const pin = e => { if (low && e.target !== box) box.scrollTop = box.scrollHeight; };
    box.addEventListener("load", pin, true);
    box.addEventListener("loadedmetadata", pin, true);
    watch(box); deco();
    const mq = matchMedia("(max-width: 859px)");
    if (mq.addEventListener) mq.addEventListener("change", () => { if (ready()) window.route(); });
  }

  function route() {
    setup();
    const r = routeOf(location.hash, phone()), was = view;
    if (location.hash !== shown) fromHome = was === "home";
    shown = location.hash;
    if (r.view === "home") {
      if (was === "chat" || was === "new") leave();
      if (!PARENT[r.tab]) backTo = "";
      view = "home"; tab = r.tab; fromHome = false;
      paint();
      renderList();
      return true;
    }
    view = r.view;
    paint();
    return false;
  }
  function leave() {
    closeSheet(); closeDrawer();
    if (S.sel) endSelect();
    setChatStatus("");
    S.cur = null;
    byId("messages").innerHTML = "";
  }
  function back() {
    if (fromHome) history.back();
    else { history.replaceState(null, "", "#/"); route(); }
  }
  function toTab(name) {
    name = TABS["#/" + name] || (name === "chats" ? "chats" : "");
    if (!name) return;
    const h = name === "chats" ? "#/" : "#/" + name;
    if (view === "home" && tab === name) { byId(name === "chats" ? "chatList" : "uiPage").scrollTop = 0; return; }
    if (PARENT[name]) { if (view !== "home") backTo = ""; else if (!PARENT[tab]) backTo = tab; }
    else backTo = "";
    history.replaceState(null, "", h);
    if (ready() && typeof window.route === "function") window.route(); else route();
  }
  function after(what) {
    if (!phone()) return false;
    if (what === "gone") toast("That chat is gone.");
    back();
    return true;
  }
  function open(cid) { closeSheet(); closeDrawer(); go(cid); }

  function paint() {
    const d = document.documentElement;
    d.classList.toggle("at-chat", view !== "home");
    d.dataset.tab = view === "home" ? tab : "";
    [byId("uiTabs"), byId("uiNav")].forEach(nav => {
      if (nav) nav.querySelectorAll("[data-tab]").forEach(b => {
        if (view === "home" && b.dataset.tab === cur()) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
      });
    });
    tabsChanged();
    if (view === "home" && tab !== "chats") drawPage(true);
    if (!ready()) return;
    const m = view === "chat" && location.hash.match(/^#\/c\/(.+)$/), id = m && decodeURIComponent(m[1]);
    const c = id && !(S.cur && S.cur.meta.id === id) && (S.chats || []).find(x => x.id === id);
    if (c) byId("chatTitle").textContent = c.title;
    paintHeader2(); paintStatus();
  }
  function inboxN() { return Number(byId("inboxLabel").textContent) || 0; }
  function tabState() {
    const t = id => (byId(id) ? byId(id).textContent : "");
    return { tab: view === "home" ? cur() : "", bar: view === "home", chats: t("uiTb-chats"), updates: t("uiTb-updates") };
  }
  function tabsChanged() {
    if (built && typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") window.dispatchEvent(new CustomEvent("moo:tabs", { detail: tabState() }));
  }
  function list(items) {
    setup();
    if (phone() && items.length) byId("chatList").innerHTML = items.map(c => rowHtml(c, { unread: unreadOf(c), time: when(c.updated), live: runLine(c.id) })).join("");
    if (view === "home" && tab === "you") drawPage(false);
    if (view === "home" && tab === "updates") paintUpdates();
    if (Date.now() - tk.at > 120000) {
      loadTasks();
      if (view === "home" && tab === "updates") { loadPulse(); loadDay(); }
      if (view === "home" && tab === "health") {
        drawNums(); drawGym();
        const k = byId("uiKick"); if (k) k.textContent = dateLine(new Date());
      }
    }
    const cur = S.cur && S.cur.meta.id;
    let total = 0, others = 0;
    (S.chats || []).forEach(c => { const n = unreadOf(c); total += n; if (c.id !== cur) others += n; });
    const badge = (id, n) => { byId(id).textContent = n ? (n > 99 ? "99+" : String(n)) : ""; };
    badge("uiTb-chats", total); badge("uiBackN", others); tabsChanged();
    paintBanners(); paintHeader2(); paintStatus();
  }
  function paintBanners() {
    const n = inboxN(), pb = B.call("MooPush", "banner");
    const html = (pb ? `<div class="v2-banner" data-k="${esc(pb.kind)}">${IC.bell}<span>${esc(pb.text)}</span>`
        + (pb.btn ? `<button type="button" class="v2-bb" data-b="push-on">${esc(pb.btn)}</button>` : "")
        + '<button type="button" class="v2-bx" data-b="push-x" aria-label="Hide this">×</button></div>' : "")
      + (netDown ? '<div class="v2-banner warn" role="status">Waiting for network…</div>' : "")
      + (n ? `<button type="button" class="v2-banner" data-b="inbox"><span>Waiting for your OK (${n})</span>${IC.chev}</button>` : "");
    if (html === drawn.banners) return;
    drawn.banners = html; byId("uiBanners").innerHTML = html;
  }
  function onBanner(e) {
    const b = e.target.closest("[data-b]"); if (!b) return;
    if (b.dataset.b === "inbox") openRemembers();
    else if (b.dataset.b === "push-on") B.call("MooPush", "turnOn");
    else if (b.dataset.b === "push-x") B.call("MooPush", "hide");
  }
  function paintHeader2() {
    if (!ready()) return;
    const m = S.cur && S.cur.meta, html = avatarHtml(m || { mode: "talk" });
    if (html !== drawn.hav) { drawn.hav = html; byId("uiHav").innerHTML = html; }
  }
  function status() {
    return presenceOf({ override, meta: ready() && S.cur ? S.cur.meta : null, chatStatus: chatStat, net: netDown,
                        run: run.cid && ready() ? { cid: run.cid, live: run.cur === S.cur, state: run.state, text: run.text } : null });
  }
  function paintStatus() {
    if (!built || !ready()) return;
    const p = status(), key = p.kind + "|" + p.text;
    if (key === drawn.status) return;
    drawn.status = key;
    const el = byId("uiPresence"); el.textContent = p.text; el.className = "v2-presence" + (p.kind ? " " + p.kind : "");
  }

  function replying(cur, on) {
    const was = run.cid;
    if (on) Object.assign(run, { cid: cur.meta.id, cur, state: "", text: "" });
    else if (run.cur === cur) Object.assign(run, { cid: "", cur: null, state: "", text: "" });
    paintStatus(); if (built) paintRunRow(was || run.cid);
  }
  function stream(cid, e) {
    if (!e || cid !== run.cid) return;
    if (e.type === "typing" || e.type === "delta") run.state = "typing";
    else if (e.type === "status") Object.assign(run, { state: "status", text: String(e.text || "") });
    else if (e.type === "final" || e.type === "error") run.state = "";
    else if (e.type === "voice" && e.state === "rendering") run.state = "rec";
    else if (e.type === "voice" && e.state === "failed" && e.part === undefined) run.state = "";
    else return;
    paintStatus(); if (built) paintRunRow(run.cid);
  }
  function chatStatus(t) { chatStat = String(t || ""); paintStatus(); }
  function net(path, code) {
    if (!/^\/api\/state\b/.test(String(path))) return;
    const down = !(code >= 200 && code < 400);
    if (down === netDown) return;
    netDown = down;
    if (built) { paintBanners(); paintStatus(); }
  }
  function notify(meta, moo, note, line) {
    if (document.hidden || !(document.hasFocus() || matchMedia("(pointer: coarse)").matches)) return false;
    chime.play();
    if (S.cur && S.cur.meta.id === meta.id) return true;
    if (view === "home" && tab === "chats" && phone()) return true;
    const n = byId("uiNote"), text = line || (note ? "🎤 Voice message" : cut(String((moo && moo.content) || "New message").replace(/\s+/g, " "), 90));
    n.innerHTML = `<button type="button" class="v2-note-in" data-id="${esc(meta.id)}"><b>${esc(meta.title || "Moo")}</b><span>${esc(text)}</span></button>`;
    n.hidden = false;
    clearTimeout(noteT); noteT = setTimeout(() => { n.hidden = true; }, 4000);
    return true;
  }

  const item = (act, icon, title, sub, extra = "") => `<button type="button" class="v2-item" data-act="${act}">${icon}<span><b>${title}</b><small>${esc(sub)}</small></span>${extra}${IC.chev}</button>`;
  const pill = n => (n ? `<span class="v2-pill">${n > 99 ? "99+" : n}</span>` : "");
  const subHead = (title, back) => `<header class="v2-ph v2-sub"><div><button type="button" class="v2-pback" data-act="back-tab">${PH("caret-left-r", 22, IC.back)}`
    + `<span>${esc(back || "Back")}</span></button><h1>${esc(title)}</h1></div></header>`;
  const pageHead = (kick, title, right) => `<header class="v2-ph"><div><p id="uiKick">${esc(kick)}</p><h1>${esc(title)}</h1></div>${right === undefined ? meBtn() : right}</header>`;
  const xBtn = (act, label) => `<button type="button" class="icon-btn v2-x" data-act="${act}" aria-label="${label}">${PH("x-r", 21, "×")}</button>`;
  const WDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dateLine = d => WDAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  const dayMonth = iso => { const m = /^\d{4}-(\d{2})-(\d{2})/.exec(String(iso || "")); return m ? Number(m[2]) + " " + MONTHS[Number(m[1]) - 1] : ""; };
  const nice = v => { const n = Math.round(Number(v) * 100) / 100; return Math.abs(n) >= 1000 ? String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") : String(n); };
  function statusHtml() {
    const chats = S.chats || [], rem = chats.find(c => c.mode === "reminders");
    const one = (act, label, c, icon) => `<button type="button" class="v2-st${c && unreadOf(c) ? " new" : ""}" data-act="${act}"${c ? ` data-id="${esc(c.id)}"` : ""}>`
      + `<span class="v2-ring">${c ? avatarHtml(c) : `<span class="v2-sti">${icon}</span>`}</span><small>${esc(label)}</small></button>`;
    return one("daily", "Daily update", chats.find(c => c.id === "daily"), IC.daily) + one("learn", "Learning", chats.find(c => c.id === "learn"), IC.lesson)
      + one("today", "Briefing", null, PH("newspaper", 24, IC.today)) + (rem ? one("open", "Reminders", rem) : "");
  }
  function updatesHtml() {
    return pageHead(dateLine(new Date()), "Updates") + '<div class="v2-stack">'
      + `<div class="v2-status" id="uiStatus">${statusHtml()}</div>`
      + '<section class="v2-card v2-today"><h2>What happened today?<span class="v2-pillf" id="uiDayN"></span></h2>'
      + '<form class="v2-say" id="uiSay" autocomplete="off"><input name="text" maxlength="600" placeholder="A line for today’s journal" aria-label="What happened today" enterkeyhint="send">'
      + `<button type="submit" aria-label="Add to today">${PH("paper-plane-right", 18, "+")}</button></form>`
      + '<ul class="v2-dayl" id="uiDay"></ul>'
      + `<div class="v2-row2"><button type="button" class="v2-ghost" data-act="log-more">${PH("plus-b", 14, "+")}Food, water, sleep…</button>`
      + '<button type="button" class="v2-ghost" data-act="journal">All days</button></div></section>'
      + '<section class="v2-card"><h2>To-do<span class="v2-pillf" id="uiTaskN"></span></h2>'
      + '<div class="v2-tasks" id="uiTasks"><p class="v2-wait">Loading…</p></div><div id="uiPulse"></div>'
      + `<button type="button" class="v2-addrow" data-act="add-task"><span class="v2-ck">${PH("plus-b", 14, "+")}</span>Add a task</button></section>`
      + '<p class="v2-sync" id="uiPulseNote"></p>'
      + '<h2 class="v2-sec">Notifications</h2><div id="uiNotes"></div></div>';
  }
  const dayRow = e => { const k = window.MooLife && MooLife.KIND && MooLife.KIND[e.kind];
    return `<li data-k="${esc(e.kind)}"><span class="v2-kb">${k ? PH(k[1], 15) : ""}</span><span>${esc(e.text)}${e.meta ? `<small>${esc(e.meta)}</small>` : ""}</span><time>${esc(e.time)}</time></li>`; };
  function loadDay() {
    return api("/api/journal?n=1").then(d => {
      const box = byId("uiDay"), n = byId("uiDayN"), day = d && d.days && d.days[0], es = day && day.day === d.today ? day.entries : [];
      if (!box) return;
      box.innerHTML = es.length ? es.slice(0, 6).map(dayRow).join("") + (es.length > 6 ? `<li class="v2-more">${es.length - 6} more in your journal</li>` : "")
        : '<li class="v2-wait">Nothing yet today. A line here goes to your journal.</li>';
      if (n) n.textContent = es.length ? String(es.length) : "";
    }).catch(() => {});
  }
  function onSay(e) {
    const f = e.target && e.target.closest && e.target.closest("#uiSay, #uiQuote, #uiName");
    if (!f) return;
    e.preventDefault();
    if (f.id === "uiName") return saveName(f);
    const inp = f.querySelector("input"), t = inp.value.trim();
    if (!t || f.dataset.busy) return;
    f.dataset.busy = "1";
    const quote = f.id === "uiQuote";
    api(quote ? "/api/you/quotes" : "/api/journal", { method: "POST", body: quote ? { text: t } : { kind: "note", text: t } }).then(d => {
      inp.value = "";
      if (quote) { quotes = (d && d.quotes) || []; drawPage(false); } else { loadDay(); toast("Added to today."); }
    }).catch(() => toast("Couldn't save that. Try again.")).then(() => { delete f.dataset.busy; });
  }
  let hflags = [];
  function notesHtml() {
    const chats = (S.chats || []).filter(c => unreadOf(c) > 0 && c.id !== "daily" && c.id !== "learn" && c.mode !== "reminders"), n = inboxN();
    const rows = chats.map(c => `<button type="button" class="v2-item v2-noti" data-act="open" data-id="${esc(c.id)}"><span class="v2-nav2">${avatarHtml(c)}</span>`
        + `<span><b>${esc(c.title || "Moo")}</b><small>${esc(previewOf(c))}</small></span>${pill(unreadOf(c))}${IC.chev}</button>`).join("")
      + (n ? item("remembers", IC.memory, "Waiting for your OK", n === 1 ? "One thing she wants to remember" : n + " things she wants to remember", pill(n)) : "");
    const flags = hflags.map(f => `<p class="v2-flag2" data-l="${esc(f.level)}">${PH("warning", 20)}<span>${esc(f.text)}</span></p>`).join("");
    return ((rows ? `<div class="v2-group">${rows}</div>` : "") + flags) || '<p class="v2-wait v2-caught">You’re all caught up.</p>';
  }
  function paintUpdates() {
    const st = byId("uiStatus"), nb = byId("uiNotes");
    if (st) { const h = statusHtml(); if (h !== st.dataset.h) { st.dataset.h = h; st.innerHTML = h; } }
    if (nb) { const h = notesHtml(); if (h !== drawn.notes) { drawn.notes = h; nb.innerHTML = h; } }
  }
  function drawUpdates() {
    loadTasks(); loadPulse(); loadDay(); paintUpdates();
    api("/api/health").then(h => { hflags = (h && h.row && h.row.flags) || []; paintUpdates(); }).catch(() => {});
  }
  function healthHtml() {
    return pageHead(dateLine(new Date(Date.now() - 6 * 36e5)), "Health")
      + '<div class="v2-stack"><div id="uiGymNow"></div>'
      + `<div class="v2-tiles" id="uiHealthNow">${tilesHtml({}, {}, true)}</div><div id="uiPhone"></div><div id="uiHealthFlags"></div><div id="uiLack"></div>`
      + '<div id="uiNext"></div>'
      + '<div class="v2-group v2-gap">' + item("health", IC.health, "Open the tracker", "Food, sleep, gym and work, a day at a time")
      + item("body", IC.profile, "Body and goals", "Your goal, targets and gym days") + "</div>"
      + '<h2 class="v2-sec">Connected</h2><div class="v2-group">' + connHtml(isIos()) + "</div></div>";
  }
  function connHtml(ios) {
    const row = (act, icon, title, sub) => (act ? item(act, icon, title, sub) : `<div class="v2-item v2-static">${icon}<span><b>${title}</b><small>${esc(sub)}</small></span></div>`);
    return row("", IC.chats, "Chat with Moo", "Food, water, sleep and how you felt, from what you tell her")
      + row("gym", PH("barbell", 22, IC.health), "Gym", "Sessions and sets, from the Gym view")
      + row(ios ? "panel-setup" : "", PH("heart", 22, IC.health), "Apple Health", "Sleep, steps, walking, exercise, heart rate and weight, from the Moo app on your iPhone")
      + row(ios ? "panel-setup" : "", PH("map-pin", 22, IC.profile), "This iPhone", ios ? "Arriving at the gym opens the Gym view" : "The Moo app on your iPhone: the gym when you arrive")
      + row(ios ? "panel-pc" : "", IC.pc, "Your PC", "Your time on it, in your journal")
      + row("", IC.daily, "Pulse", "Your work to-dos, read only");
  }
  const atGym = g => !!(g && g.session && g.session.status !== "done" && g.session.visit);
  function drawGym() {
    api("/api/gym").then(g => {
      const now = byId("uiGymNow"), next = byId("uiNext");
      if (!now || !next) return;
      if (atGym(g)) {
        next.innerHTML = "";
        if (!byId("uiLife")) {
          now.innerHTML = `<h2 class="v2-sec v2-atgym">${PH("barbell", 16)}At the gym</h2><div class="v2-life v2-stack" id="uiLife"></div>`;
          if (!B.call("MooLife", "page", "gym", byId("uiLife"))) now.innerHTML = "";
        }
      } else { now.innerHTML = ""; next.innerHTML = nextHtml(g); }
    }).catch(() => {});
  }
  function pulseRow(p) {
    const due = p.when === "overdue" ? "overdue" : p.when === "today" ? "due today" : p.due ? "due " + dayMonth(p.due) : "";
    return `<button type="button" class="v2-task v2-pulse${p.when === "overdue" ? " late" : ""}" data-act="pulse"><i class="v2-check dashed" aria-hidden="true"></i>`
      + `<span><b>${esc(p.title)}</b><small><i class="v2-tag">Pulse</i>${esc([p.key, p.state, due].filter(Boolean).join(" · "))}</small></span></button>`;
  }
  function loadPulse() {
    api("/api/tasks/pulse").then(d => {
      const box = byId("uiPulse"), note = byId("uiPulseNote"), its = (d && d.items) || [], more = Number(d && d.more) || 0;
      if (!box || !note) return;
      box.innerHTML = its.map(pulseRow).join("");
      note.textContent = its.length ? (its.length + more) + " from your Pulse to-do list" + (more ? " (" + more + " more in Pulse)" : "") + (d.at ? " · checked " + d.at : "") : "";
    }).catch(() => {});
  }
  function nextHtml(g) {
    const turn = ((g && g.cycle) || []).filter(c => c.next)[0];
    const s = g && (g.session || (turn && g.next && g.next.name === turn.name ? g.next : turn) || g.next);
    if (!s) return "";
    const now = !!g.session, done = now && s.status === "done", inside = now && !done && !!s.visit, go = !done && !inside;
    const n = (s.exercises || []).length;
    return `<button type="button" class="v2-card v2-next" data-act="${go ? "gym-in" : "gym"}" data-k="gym"><span><span class="v2-tl">${PH("barbell", 16)}${now ? (done ? "Done today" : inside ? "At the gym" : "Today's session") : "Next up"}</span>`
      + `<b>${esc(s.name)}</b><em>${esc(n ? n + " exercises · " + (Number(s.minutes) || 0) + " min" : s.focus || "")}</em></span><i>${done ? "Done" : inside ? "Continue" : "Get in"}</i></button>`;
  }
  const tk = { at: 0, day: null };
  const repeatOf = r => (r === "daily" ? "Every day" : r === "weekdays" ? "Weekdays" : r.startsWith("days:") ? r.slice(5).split(",").map(x => x[0].toUpperCase() + x.slice(1)).join(", ") : "");
  function taskRow(t) {
    const sub = [t.at, repeatOf(t.repeat), t.from ? "from " + t.from : ""].filter(Boolean).join(" · ");
    return `<div class="v2-task${t.done ? " done" : ""}${t.late ? " late" : ""}" data-tid="${Number(t.id)}">`
      + `<button type="button" class="v2-check" data-task="done" aria-pressed="${t.done}" aria-label="${t.done ? "Not done" : "Done"}: ${esc(t.title)}"></button>`
      + `<span><b>${esc(t.title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span>`
      + `<button type="button" class="v2-tx" data-task="remove" aria-label="Remove ${esc(t.title)}">×</button></div>`;
  }
  function paintTasks() {
    const d = tk.day, box = byId("uiTasks"), n = d && d.open ? (d.open > 99 ? "99+" : String(d.open)) : "", nav = byId("uiNv-updates");
    if (byId("uiTb-updates")) byId("uiTb-updates").textContent = n;
    if (nav) nav.textContent = n;
    tabsChanged();
    if (!box || !d) return;
    box.innerHTML = d.tasks.length ? d.tasks.map(taskRow).join("")
      : '<p class="v2-wait">Nothing yet. Add what you want to get done today.</p>';
    byId("uiTaskN").textContent = d.tasks.length ? d.done + " of " + d.tasks.length : "";
  }
  function loadTasks() {
    tk.at = Date.now();
    return api("/api/tasks").then(d => { tk.day = d; paintTasks(); }).catch(() => {});
  }
  function taskAct(b) {
    const row = b.closest("[data-tid]"), id = row && row.dataset.tid;
    if (!id) return;
    if (b.dataset.task === "done") {
      const on = b.getAttribute("aria-pressed") !== "true";
      row.classList.toggle("done", on); b.setAttribute("aria-pressed", String(on));
      api(`/api/tasks/${id}/done`, { method: "POST", body: { done: on } }).then(d => { tk.day = d; tk.at = Date.now(); paintTasks(); })
        .catch(() => { toast("Couldn't save that. Try again."); loadTasks(); });
    } else if (b.dataset.task === "remove") {
      row.remove();
      api(`/api/tasks/${id}/remove`, { method: "POST" }).then(d => { tk.day = d; tk.at = Date.now(); paintTasks(); toast("Removed."); })
        .catch(() => { toast("Couldn't remove it. Try again."); loadTasks(); });
    }
  }
  function tilesHtml(r, t, wait) {
    const num = v => (v === null || v === undefined || v === "" ? null : Number(v));
    const tile = (label, icon, k, v, goal, unit) => `<div class="v2-tile2" data-k="${k}"><span class="v2-tl">${PH(icon, 16)}${label}</span>`
      + `<strong>${v === null ? "–" : esc(nice(v))}<small> ${unit}</small></strong>`
      + `<span class="v2-bar"><b style="width:${v !== null && goal ? Math.min(100, Math.round(v / goal * 100)) : 0}%"></b></span>`
      + `<em>${wait ? "&nbsp;" : goal ? "of " + esc(nice(goal)) + " " + unit : "no target set"}</em></div>`;
    return tile("Energy", "fire", "ate", num(r.kcal), num(t.kcal), "kcal") + tile("Protein", "egg", "felt", num(r.protein_g), num(t.protein_g), "g")
      + tile("Water", "drop", "water", num(r.water_l), num(t.water_l), "L") + tile("Sleep", "moon", "sleep", num(r.sleep_h), num(t.sleep_h), "h");
  }
  const LACK_K = { protein: "felt", energy: "ate", water: "water", sleep: "sleep" };
  function lackHtml(l) {
    if (!l || !l.text) return "";
    if (!l.ready) return `<p class="v2-card v2-lack soon">${PH("target", 18)}<span>${esc(l.text)}</span></p>`;
    return `<section class="v2-card v2-lack" data-k="${LACK_K[l.key] || "gym"}"><span class="v2-tl">${PH("target", 16)}${l.key ? "What you miss most" : "On track"}</span>`
      + `<p>${esc(l.text)}</p>${l.tip ? `<p class="v2-sub">${esc(l.tip)}</p>` : ""}`
      + (l.also && l.also.length ? `<p class="v2-hint">Also short on most days: ${esc(l.also.join(", ").toLowerCase())}.</p>` : "") + "</section>";
  }
  function paintHealth(h) {
    const box = byId("uiHealthNow"), fl = byId("uiHealthFlags"), lk = byId("uiLack");
    if (!box || !h) return;
    const r = h.row || {};
    box.innerHTML = tilesHtml(r, h.targets || {});
    if (fl) fl.innerHTML = (r.flags || []).map(f => `<p class="v2-flag2" data-l="${esc(f.level)}">${PH("warning", 20)}<span>${esc(f.text)}</span></p>`).join("");
    if (lk) lk.innerHTML = lackHtml(h.lacking);
    const ph = byId("uiPhone");
    if (ph) ph.innerHTML = phoneHtml(r.extra && r.extra.phone);
  }
  function phoneHtml(p) {
    if (!p) return "";
    const s = p.sleep || {}, h = v => { const m = Math.round(Number(v) * 60); return Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0"); };
    const cell = (icon, k, label, v, unit, sub) => (v === undefined || v === null ? "" : `<div class="v2-pc" data-k="${k}"><span class="v2-tl">${PH(icon, 15)}${label}</span>`
      + `<strong>${esc(String(v))}${unit ? `<small> ${unit}</small>` : ""}</strong>${sub ? `<em>${esc(sub)}</em>` : ""}</div>`);
    const stages = [["deep_h", "deep"], ["core_h", "core"], ["rem_h", "REM"]].filter(([k]) => s[k]).map(([k, l]) => h(s[k]) + " " + l).join(" · ");
    const asleep = s.asleep_h || s.inbed_h;
    const cells = cell("moon", "sleep", s.asleep_h ? "Slept" : "In bed", asleep ? h(asleep) : null, "", stages || (s.bed && s.wake ? s.bed + "–" + s.wake : ""))
      + cell("footprints", "gym", "Steps", p.steps === undefined ? null : Number(p.steps).toLocaleString(), "", "")
      + cell("footprints", "water", "Walked", p.distance_km, "km", "")
      + cell("fire", "ate", "Active", p.active_kcal, "kcal", "")
      + cell("timer", "gym", "Exercise", p.exercise_min, "min", "")
      + cell("heart", "felt", "Resting", p.resting_hr, "bpm", p.hrv_ms ? "HRV " + p.hrv_ms + " ms" : "")
      + cell("scales", "sleep", "Weight", p.weight_kg, "kg", "");
    const ws = (p.workouts || []).map(w => `<li>${PH("barbell", 15)}<span>${esc(w.kind)}${w.at ? ` <small>${esc(w.at)}</small>` : ""}</span>`
      + `<time>${esc([w.minutes ? w.minutes + " min" : "", w.km ? w.km + " km" : "", w.kcal ? w.kcal + " kcal" : ""].filter(Boolean).join(" · "))}</time></li>`).join("");
    const from = p.source === "motion" ? "Your iPhone's step counter" : "Apple Health";
    return `<section class="v2-card v2-phone"><h2>From your iPhone<small>${from}${p.synced ? " · " + esc(String(p.synced).slice(11, 16)) : ""}</small></h2>`
      + (cells ? `<div class="v2-pgrid">${cells}</div>` : '<p class="v2-wait">Nothing from your iPhone for today yet.</p>')
      + (ws ? `<ul class="v2-pwk">${ws}</ul>` : "") + "</section>";
  }
  function drawNums() {
    api("/api/health").then(paintHealth).catch(() => { const b = byId("uiHealthNow"); if (b) b.innerHTML = '<small class="v2-muted">Couldn\'t load today\'s numbers.</small>'; });
  }
  function drawHealth() { drawNums(); drawGym(); }
  function addSheet(mode) {
    if (!ready()) return;
    if (!B.call("MooLife", "add", mode || (view === "home" && tab === "updates" ? "task" : "event"))) toast("Adding isn't available right now. Reload Moo to try again.");
  }
  let body = "", quotes = null;
  let naming = false;
  const youName = () => B.call("MooYou", "name") || "Boo";
  function nameHtml() {
    const n = youName();
    return naming
      ? `<form class="v2-say v2-namef" id="uiName" autocomplete="off"><input name="name" maxlength="40" value="${esc(n)}" placeholder="Boo" aria-label="Your name" enterkeyhint="done"><button type="submit" aria-label="Save">${PH("check-b", 16, "✓")}</button></form>`
      : `<h1><button type="button" class="v2-youname" data-act="you-name" aria-label="Your name, ${esc(n)}. Tap to change it">${esc(n)}</button></h1>`;
  }
  function saveName(f) {
    if (f.dataset.busy) return;
    const t = f.querySelector("input").value.trim();
    if (t === youName() || (!t && youName() === "Boo")) { naming = false; drawPage(false); return; }
    f.dataset.busy = "1";
    api("/api/you/name", { method: "PUT", body: { name: t } }).then(d => {
      B.call("MooYou", "set", d && d.name);
      naming = false; drawPage(false);
    }).catch(() => { delete f.dataset.busy; toast("Couldn't save your name. Try again."); });
  }
  function youHtml(d) {
    const q = d.quotes || [];
    return `<header class="v2-you"><button type="button" class="v2-youpic" data-act="avYou" aria-label="Your picture"><span data-pic="boo" data-z="104">${picz("boo", 104) || "B"}</span></button>`
      + `${nameHtml()}<p class="v2-quote${q[0] ? "" : " dim"}">${q[0] ? "“" + esc(q[0].text) + "”" : "Add a quote that drives you"}</p></header>`
      + '<div class="v2-group">' + item("journal", IC.lesson, "Journal", "Your days, newest first")
      + item("log-event", IC.daily, "Log an event", "Something happening now: food, gym, how you feel")
      + item("body", IC.health, "Body and goals", d.body || "Your goal, targets and gym days") + "</div>"
      + '<h2 class="v2-sec">Quotes that drive you</h2><div class="v2-group v2-quotes">'
      + q.map(x => `<div class="v2-item v2-static"><span><b class="v2-qt">${esc(x.text)}</b></span><button type="button" class="v2-tx" data-act="quote-drop" data-id="${Number(x.id)}" aria-label="Remove this quote">×</button></div>`).join("")
      + `<form class="v2-say v2-qadd" id="uiQuote" autocomplete="off"><input name="text" maxlength="300" placeholder="Add a quote" aria-label="Add a quote" enterkeyhint="done"><button type="submit" aria-label="Add">${PH("plus-b", 16, "+")}</button></form></div>`
      + '<div class="v2-group v2-gap">' + item("her-memory", IC.memory, "Memory",
        d.inbox ? d.inbox + " waiting for your OK" : "Topics, people and what Momo knows", pill(d.inbox)) + "</div>"
      + '<h2 class="v2-sec">Every day</h2><div class="v2-group">'
      + item("today", IC.today, "Today's briefing", d.words ? "Today's words: " + d.words : "The news, your world and today's words")
      + item("word", IC.word, "Learn a word", "She picks a new one for your Daily update")
      + (d.daily ? item("daily", IC.daily, "Daily update", previewOf(d.daily) || "Her posts for the day", pill(d.daily.unread)) : "")
      + (d.learn ? item("learn", IC.lesson, "Daily learning", previewOf(d.learn) || "A lesson a day to practise", pill(d.learn.unread)) : "")
      + "</div>"
      + '<div class="v2-group v2-gap">' + item("settings", IC.settings, "Settings", "Look, notifications, connections and devices" + (d.ios ? ", your PC and this iPhone" : "")) + "</div>";
  }
  function memorySheet(start="topics") {
    const tabs={topics:"Topics", people:"People", saved:"Saved", context:"Context"};
    const n=inboxN(), learned=Number(byId("learnedLabel").textContent) || 0;
    const buttons=Object.entries(tabs).map(([id,name])=>
      `<button type="button" role="tab" data-panel="${id}" id="mt-${id}" aria-controls="mp-${id}">${name}</button>`).join("");
    const panel=(id,content)=>`<section role="tabpanel" aria-labelledby="mt-${id}" id="mp-${id}" hidden>${content}</section>`;
    sheet('<section class="memory-hub"><header><div><h3 id="memory-title">Memory</h3><button class="memory-done" type="button">Done</button></div>'
      + '<nav role="tablist" aria-label="Memory">'+buttons+'</nav></header>'
      + panel("topics",'<section class="daily-topics"><h4>Preferred topics</h4>'
        + '<p class="sub">Follow these in your Daily update. Topics are used in news searches, so leave out private details.</p>'
        + '<form class="topic-add" autocomplete="off"><input aria-label="Topic" placeholder="Add a topic" maxlength="80" enterkeyhint="done" disabled>'
        + '<button class="btn" type="submit" disabled>Add</button></form>'
        + '<div class="topic-notice" role="status" aria-live="polite">Getting your topics…</div><ul class="topic-list"></ul>'
        + '<div class="row-actions"><button class="btn ghost" id="topicUndo" hidden>Undo</button><button class="btn ghost" id="topicRefresh" hidden>Reload</button>'
        + '<button class="btn" id="topicSave" disabled>Save</button></div></section>')
      + panel("people",'<h4>People she knows</h4><p class="sub">Your introductions and the people in her saved memories.</p>'
        + '<div class="people-tools"><input type="search" placeholder="Find a person" aria-label="Find a person"><button class="btn" type="button" data-new>Add</button></div>'
        + '<div class="people-edit"></div><p class="people-info" role="status"></p><div class="people-list"></div>')
      + panel("saved",'<h4>Saved memories</h4><div class="v2-group">'
        + item("desk", IC.desk, "Tell her to remember", "Add or correct a memory in chat")
        + item("remembers", IC.memory, "What she remembers", n ? n+" waiting for your OK" : "Plans, traits, calls and files",pill(n))
        + item("knows", IC.knows, "What she knows", "Edit your shared background")
        + item("learned", IC.learned, "What she’s learned", learned ? learned+" notes from her searches" : "Notes from her searches")+"</div>")
      + panel("context",'<h4>What she can draw on</h4><p class="sub">Momo can use these records in chats and calls. Dates show the latest entry on your PC.</p>'
        + '<div class="context-list" role="status"></div><p class="sub">Money totals and work updates come up when you ask. Phone-only data stays on your device.</p>'
        + '<button type="button" class="btn ghost">Refresh</button>')
      + '</section>',body=>{
        const hub=body.querySelector(".memory-hub"), modal=hub.closest(".sheet");
        const buttons=[...hub.querySelectorAll("[role=tab]")], initialized=new Set();
        const pending=[];
        function leave() {
          return !pending.some(check=>check()) || window.confirm("Discard unsaved changes in Memory?");
        }
        hub.canDismiss=leave;
        hub.querySelector(".memory-done").onclick=closeSheet;
        function show(id) {
          for(const b of buttons) {
            const active=b.dataset.panel===id;
            b.setAttribute("aria-selected",String(active));b.tabIndex=active?0:-1;
            hub.querySelector("#"+b.getAttribute("aria-controls")).hidden=!active;
          }
          modal.scrollTop=0;
          if(initialized.has(id))return;
          initialized.add(id);
          if(id==="topics") pending.push(topicEditor(hub.querySelector(".daily-topics")));
          if(id==="people") pending.push(peopleEditor(hub.querySelector("#mp-people"),leave));
          if(id==="context") contextPanel(hub.querySelector("#mp-context"));
        }
        buttons.forEach((button,i)=>{
          button.onclick=()=>show(button.dataset.panel);
          button.onkeydown=e=>{
            const to={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[e.key];
            if(to===undefined)return;
            e.preventDefault();
            const next=buttons[(to+buttons.length)%buttons.length];
            show(next.dataset.panel);next.focus();
          };
        });
        hub.querySelectorAll("[data-act]").forEach(b=>b.onclick=e=>{
          if(!leave())return;
          if(b.dataset.act==="desk")closeSheet();
          onAct(e);
        });
        show(start);
      });
  }

  function contextPanel(root) {
    const list=root.querySelector(".context-list"), btn=root.querySelector("button");
    btn.onclick=async()=>{
      if(btn.disabled)return;
      btn.disabled=true;list.textContent="Checking your PC…";
      try {
        const {sources}=await api("/api/you/context",{method:"POST",body:{}});
        list.innerHTML=sources.map(({name,detail,state})=>`<div><b>${esc(name)}</b><span>${esc(state)}</span><small>${esc(detail)}</small></div>`).join("");
      } catch(_) { list.textContent="Connect to your PC to check what’s available."; }
      finally {btn.disabled=false;}
    };
    btn.onclick();
  }

  function peopleEditor(root,leave) {
    const get=q=>root.querySelector(q);
    const input=get("input"), add=get("[data-new]"), info=get(".people-info"), list=get(".people-list"), edit=get(".people-edit");
    const tools=get(".people-tools");
    const modal=root.closest(".sheet");
    let people=[], busy=false, dirty=false;
    function paint() {
      const query=input.value.trim().toLowerCase();
      let count=0;
      list.innerHTML=people.map((p,i)=>{
        if(query && ![p.name,p.relation,p.words,...(p.cards || []).map(c=>c.summary)].join(" ").toLowerCase().includes(query))return "";
        count++;
        const source=p.relation || "From her memories";
        const actions=(p.cards || []).map((c,n)=>
          `<button type="button" data-card="${Number(c.id)}">Open memory${n?" "+(n+1):""}</button>`).join("");
        return `<details data-person="${i}"><summary><span class="people-letter" aria-hidden="true">${esc(Array.from(p.name)[0].toUpperCase())}</span>
          <span><b>${esc(p.name)}</b><small>${esc(source)}${p.photo?" · Photo on PC":""}</small></span></summary>
          <div class="people-notes">${esc(p.words || p.cards?.[0]?.summary || "")}</div>
          <div class="people-actions"><button type="button" data-edit-person>${p.revision?"Edit":"Add details"}</button>${actions}</div></details>`;
      }).join("");
      info.textContent=count ? "" : query ? "No matching people." : "Introduce someone with Add. You can also share a photo to Kosmos and choose Person.";
    }
    function finish() {
      edit.replaceChildren();tools.hidden=list.hidden=false;dirty=false;
      input.value="";paint();if(root.isConnected && !root.hidden)modal.scrollTop=0;
    }
    async function sync(body, form=null) {
      if(busy)return;
      busy=true;
      input.disabled=add.disabled=true;
      if(form)form.querySelector("fieldset").disabled=true;
      info.textContent=form?"Saving…":"Getting people…";
      try {
        const result=await api("/api/you/people",{method:"POST",body});
        if(!Array.isArray(result.people))throw Error();
        people=result.people;
        finish();
        if(form && body.action!=="list" && root.isConnected && !modal.hidden)toast(body.action==="remove"?"Introduction removed.":"Saved on your PC.");
      } catch(e) {
        info.textContent=e.status===409 ? "That name is in use or the card changed. Reload to check." :
          e.status===400 ? "Check the name, relationship and notes." : "Couldn’t reach your PC. Try again.";
        if(!form || e.status===409){
          const reload=document.createElement("button"); reload.className="btn ghost";reload.textContent="Reload";
          reload.onclick=()=>{if(!dirty || window.confirm("Discard this edit and reload people?"))sync({action:"list"},form);};
          info.append(" ",reload);
        }
      } finally {
        busy=false;
        input.disabled=add.disabled=false;
        if(form)form.querySelector("fieldset").disabled=false;
      }
    }
    function editor(p={}) {
      if(busy)return;
      list.hidden=tools.hidden=true;info.textContent="";
      edit.innerHTML=`<form autocomplete="off"><fieldset>
        <div class="field"><label for="memory-name">Name</label><input id="memory-name" name="person" maxlength="60" required value="${esc(p.name || "")}"></div>
        <div class="field"><label for="memory-relation">How you know them</label><input id="memory-relation" name="relation" maxlength="100" required value="${esc(p.relation || "")}" placeholder="Friend, sister, teammate…"></div>
        <div class="field"><label for="memory-note">What should Momo remember?</label><textarea id="memory-note" name="words" rows="3" maxlength="600">${esc(p.words || "")}</textarea></div>
        <p class="sub">Saved on your PC. ${p.photo?"Editing keeps their photo.":"To add a photo, share it to Kosmos and choose Person."}</p>
        <div class="row-actions">${p.revision?'<button type="button" class="btn ghost danger" data-remove-person>Remove</button>':""}
          <button type="button" class="btn ghost" data-cancel>Cancel</button><button class="btn" type="submit">Save</button></div>
        </fieldset></form>`;
      const form=edit.querySelector("form");
      form.oninput=()=>{dirty=true;};
      get("[data-cancel]").onclick=finish;
      form.onsubmit=e=>{
        e.preventDefault();
        const name=form.elements.person.value.trim(),relation=form.elements.relation.value.trim();
        if(!name || !relation){info.textContent="Add a name and relationship.";return;}
        sync({action:p.revision?"edit":"add",name,relation,words:form.elements.words.value.trim(),revision:p.revision},form);
      };
      if(p.revision)get("[data-remove-person]").onclick=()=>{
        if(window.confirm("Remove your introduction for "+p.name+(p.photo?" and the private photo":"")+"? Other saved memories stay.")) {
          sync({action:"remove",name:p.name,revision:p.revision},form);
        }
      };
      modal.scrollTop=0;
      form.elements[p.name?"relation":"person"].focus();
    }
    input.oninput=paint;
    add.onclick=()=>editor();
    list.onclick=e=>{
      const b=e.target.closest("button");
      if(!b || busy)return;
      if(b.hasAttribute("data-card")){if(leave())openRemembers("cards",Number(b.dataset.card));}
      else editor(people[Number(b.closest("details").dataset.person)]);
    };
    sync({action:"list"});
    return ()=>dirty;
  }

  function topicEditor(root) {
    const get = sel => root.querySelector(sel);
    const input=get("input"), submit=get("form button"), list=get("ul"), info=get("[role=status]");
    const undo=get("#topicUndo"), save=get("#topicSave"), refresh=get("#topicRefresh");
    let state=null, names=[], past=[], edit=-1, busy=false;
    const text = () => input.value.normalize("NFKC").trim().replace(/\s+/g," ");
    const dirty = () => !!state && (JSON.stringify(names)!==JSON.stringify(state.topics) || !!text());
    function controls() {
      input.disabled=busy || !state;
      submit.disabled=input.disabled || !text();
      submit.textContent=edit<0 ? "Add" : "Update";
      save.disabled=busy || !dirty();
      undo.hidden=!past.length && edit<0 && !text();
      undo.disabled=busy;
      refresh.disabled=busy;
      root.querySelectorAll("li button").forEach(b=>b.disabled=busy);
    }
    function paint() {
      list.innerHTML=state.defaults.map(x=>'<li><span>'+esc(x)+'</span><small>Default</small></li>').join("")
        + names.map((x,i)=>'<li><span>'+esc(x)+'</span><button type="button" data-edit="'+i+'" aria-label="Edit '+esc(x)+'">Edit</button>'
          + '<button type="button" data-drop="'+i+'" aria-label="Remove '+esc(x)+'">Remove</button></li>').join("");
      info.textContent=names.length+" of "+state.limit+" personal topics"+(dirty() ? " · Unsaved" : "");
      controls();
    }
    function reset() { edit=-1; input.value=""; input.placeholder="Add a topic"; }
    function stage() {
      const x=text(), key=v=>v.normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim();
      if (!x) return false;
      if(!/[\p{L}\p{N}]/u.test(x) || x.length>state.maxLength || /[<>\[\]\x60{}\\]|:\/\//.test(x)) {
        info.textContent="Enter a short subject without a link or markup."; return false;
      }
      if(state.defaults.some(v=>key(x)===key(v)) || names.some((v,i)=>i!==edit && key(x)===key(v))) {
        info.textContent="That topic is already in your list."; return false;
      }
      if(edit<0 && names.length>=state.limit) { info.textContent="Remove a topic to make room."; return false; }
      past.push(names.slice());
      if(edit<0) names.push(x); else names[edit]=x;
      reset(); paint(); return true;
    }
    input.oninput=controls;
    get("form").onsubmit=e=>{e.preventDefault(); if(!busy && state && stage()) input.focus();};
    list.onclick=e=>{
      const b=e.target.closest("button");
      if(!b || busy) return;
      if(text() && (edit<0 || text()!==names[edit])) {info.textContent="Add or undo the current edit first.";return;}
      if(b.dataset.edit!=null) {
        edit=Number(b.dataset.edit);input.value=names[edit];input.placeholder="Edit topic";input.focus();input.select();controls();
      } else if(b.dataset.drop!=null) {
        past.push(names.slice());names.splice(Number(b.dataset.drop),1);reset();paint();
      }
    };
    undo.onclick=()=>{ if(edit<0 && !text() && past.length) names=past.pop();reset();paint(); };
    async function load() {
      busy=true; controls();
      try {
        const data=await api("/api/you/topics");
        if(!Array.isArray(data.topics) || !Array.isArray(data.defaults)) throw Error();
        state=data;names=data.topics.slice();past=[];reset();refresh.hidden=true;paint();
      } catch (_) {info.textContent="Connect to your PC and try again.";refresh.hidden=false;}
      finally {busy=false;controls();}
    }
    refresh.onclick=()=>{if(!dirty() || window.confirm("Reload the saved topics and discard your changes?")) load();};
    save.onclick=async()=>{
      if(busy || !state || (text() && !stage())) return;
      busy=true;controls();info.textContent="Saving…";
      try {
        const data=await api("/api/you/topics",{method:"PUT",body:{topics:names,revision:state.revision}});
        if(!data || !data.revision) throw Error();
        state=data; names=data.topics.slice(); past=[]; reset(); paint(); refresh.hidden=true;
        info.textContent="Saved for the next Daily update.";
      } catch(e) {
        refresh.hidden=e.status!==409;
        info.textContent=e.status===409 ? "Topics changed on another device. Reload to see them." :
          e.status===400 ? "Check for duplicate topics or unsupported characters." : "Couldn’t save. Reconnect to your PC and try again.";
      } finally {busy=false;controls();}
    };
    load();
    return dirty;
  }
  function dropQuote(id) {
    api(`/api/you/quotes/${encodeURIComponent(id)}/drop`, { method: "POST" }).then(d => { quotes = (d && d.quotes) || []; drawPage(false); })
      .catch(() => toast("Couldn't remove it. Try again."));
  }
  const GOALS = { lose_fat: "Lose fat", build_muscle: "Build muscle", recomp: "Recomp", maintain: "Maintain", fitness: "Fitness" };
  function bodyLine(p) {
    p = p || {};
    return [GOALS[p.goal] || "", (p.locked || []).length ? "your details locked" : ""].filter(Boolean).join(" · ");
  }
  const picz = (who, z) => (window.MooAv ? MooAv.html(MooAv.person(who), z) : "");
  const pic = who => picz(who, 34);
  const picRow = (act, who, title, sub) => `<button type="button" class="v2-item" data-act="${act}"><span class="photo-thumb av-thumb" data-pic="${who}">${pic(who)}</span>`
    + `<span><b>${title}</b><small>${esc(sub)}</small></span>${IC.chev}</button>`;
  function settingsHtml(d) {
    const seg = (name, cur, opts) => `<div class="seg v2-seg" role="group" data-set="${name}">`
      + opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === cur}">${l}</button>`).join("") + "</div>";
    const when = t => { const x = new Date(Number(t)); return isNaN(x) ? "" : x.toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + " · "; };
    return (d.sheet ? "<h3>Settings</h3>" : subHead("Settings", d.back || "You"))
      + (d.ios ? '<h2 class="v2-sec">Your PC and this iPhone</h2><div class="v2-group">'
        + item("panel-pc", IC.pc, "Your PC", "Online or away, Wake and Sleep, today's time and apps")
        + item("panel-setup", IC.settings, "This iPhone", "Pairing, places, permissions, the mic test") + "</div>" : "")
      + '<h2 class="v2-sec">Look</h2><div class="v2-group">'
      + `<div class="v2-item v2-static"><span><b>Appearance</b></span>${seg("theme", d.theme, [["system", "System"], ["light", "Light"], ["dark", "Dark"]])}</div></div>`
      + '<h2 class="v2-sec">Moo</h2><div class="v2-group">'
      + picRow("avMoo", "moo", "Her picture", "On every talk chat · letters, an emoji or a photo")
      + `<button type="button" class="v2-item" data-act="photo"><span class="photo-thumb"${d.photo ? ` style="background-image:url('${esc(cssUrl(d.photo))}')"` : ""}></span>`
      + `<span><b>Her photo on calls</b><small>${d.photo ? "Change photo" : "Add a photo"}</small></span>${IC.chev}</button>`
      + '<div class="v2-item v2-static" data-voice-row><span><b>Voice for everything</b>'
      + '<small>One voice for all her chats and calls, the desk, Daily updates, lessons and Highlights. ElevenLabs receives the text and uses credits. The PC voice is the fallback.</small></span>'
      + seg("voice", (S.voiceProv && S.voiceProv.provider) || "", [["local", "PC voice"], ["elevenlabs", "ElevenLabs"]]) + '</div></div>'
      + (d.sheet ? '<h2 class="v2-sec">You</h2><div class="v2-group">'
      + picRow("avYou", "boo", "Your picture", "Letters, an emoji or a photo") + "</div>" : "")
      + '<h2 class="v2-sec">Notifications</h2><div class="v2-group v2-push" data-push-box>'
      + (d.push || '<div class="push-box"><p class="push-main"><b>Not available right now</b></p></div>') + "</div>"
      + '<h2 class="v2-sec">Reminders</h2><div class="v2-group">'
      + item("rem", IC.daily, "What Moo posts as cards", "Reminders and birthdays, Pulse due dates, Gmail") + "</div>"
      + '<h2 class="v2-sec">Connections</h2><div class="v2-group">'
      + item("spotify", IC.music, "Spotify", "…") + item("gifs", IC.gif, "GIFs", "…") + "</div>"
      + '<h2 class="v2-sec">Privacy</h2><div class="v2-group">'
      + item("out", IC.globe, "What left this PC", "Every request this PC made to the internet") + "</div>"
      + '<div data-dev-slot>' + (d.dev || "") + "</div>"
      + '<h2 class="v2-sec">About</h2><div class="v2-group">'
      + `<div class="v2-item v2-static">${IC.pc}<span><b>Runs on this PC</b><small>Page version ${esc(d.version || "?")}</small></span></div>`
      + (d.lastFall ? `<div class="v2-item v2-static">${IC.pc}<span><b>Last layout problem</b><small>${esc(when(d.lastFall.t) + (d.lastFall.why || "no reason given"))}</small></span></div>` : "")
      + "</div>";
  }
  function settingsData(inSheet) {
    const s = document.querySelector('script[src*="/static/app.js"]'), v = ((s && s.getAttribute("src")) || "").match(/[?&]v=(\d+)/);
    return { theme: store("moo-theme") || "system", photo: S.photo, version: v ? v[1] : "", lastFall: B.lastFall(), sheet: inSheet,
             ios: isIos() && !inSheet, back: TITLE[backTo] || "You",
             push: B.call("MooPush", "html"), dev: B.call("MooDev", "html") };
  }
  let voiceEpoch=0, savingVoice=false;
  function voiceState(box,st,disabled=false) {
    const row=box.querySelector("[data-voice-row]");
    if (!row) return;
    row.querySelectorAll("[data-v]").forEach(x=>{
      x.disabled=disabled || !st || (x.dataset.v==="elevenlabs" && !st.elevenlabs);
      x.setAttribute("aria-pressed",String(!!st && x.dataset.v===st.provider));
    });
    const note=row.querySelector("small");
    if(note) {
      if(!note.dataset.base) note.dataset.base=note.textContent;
      note.textContent=note.dataset.base+(disabled ? " Connecting…" : !st ? " Open Settings again when the PC is online." : !st.elevenlabs ? " ElevenLabs needs setup on the PC." : "");
    }
  }
  function settingsMeta(box) {
    const put = (k, t) => { const el = box.querySelector(`[data-act="${k}"] small`); if (el) el.textContent = t; };
    api("/api/spotify/status").then(st => put("spotify", st.connected ? "Connected" : st.configured ? "Not connected" : "Set up")).catch(() => put("spotify", ""));
    api("/api/gifs/status").then(st => { S.gifsOn = st.connected; put("gifs", st.connected ? "On" : "Set up"); }).catch(() => put("gifs", ""));
    const epoch=++voiceEpoch;
    voiceState(box,S.voiceProv,true);
    api("/api/voice/provider").then(st => {
      if (epoch!==voiceEpoch || savingVoice) return;
      S.voiceProv=st;
      voiceState(box,st);
    }).catch(() => {if(epoch===voiceEpoch) voiceState(box,null);});
  }
  function drawPage(fresh) {
    if (!ready()) return;
    const box = byId("uiPage");
    let html;
    if (tab === "updates") { if (!fresh) return; html = updatesHtml(); }
    else if (tab === "health") { if (!fresh) return; html = healthHtml(); }
    else if (tab === "gym" || tab === "journal") {
      if (!fresh) return;
      html = subHead(tab === "gym" ? "Gym" : "Journal", TITLE[backTo || PARENT[tab]]) + '<div class="v2-life v2-stack" id="uiLife"></div>';
    } else if (tab === "you") {
      if (fresh) naming = false;
      html = youHtml({ inbox: inboxN(), learned: Number(byId("learnedLabel").textContent) || 0, body, quotes: quotes || [], ios: isIos(),
        words: byId("wordsLabel").textContent, daily: (S.chats || []).find(c => c.id === "daily"), learn: (S.chats || []).find(c => c.id === "learn") });
    }
    else if (tab === "settings") { if (!fresh) return; html = settingsHtml(settingsData(false)); }
    else return;
    if (!fresh && html === drawn.page) return;
    drawn.page = html; drawn.notes = null; box.innerHTML = html;
    if (fresh) box.scrollTop = 0;
    if (tab === "settings") { settingsMeta(box); B.call("MooPush", "wire", box); B.call("MooDev", "wire", box); }
    if (tab === "updates") drawUpdates();
    if (tab === "health") drawHealth();
    if ((tab === "gym" || tab === "journal") && !B.call("MooLife", "page", tab, byId("uiLife"))) {
      byId("uiLife").innerHTML = '<div class="v2-card v2-nil"><p>This page didn\'t load. Reload Moo to try again.</p></div>';
    }
    if (tab === "you" && fresh) {
      api("/api/health").then(h => { const l = bodyLine(h && h.profile); if (l !== body) { body = l; drawPage(false); } }).catch(() => {});
      api("/api/you/quotes").then(d => {
        const q = (d && d.quotes) || [];
        if (JSON.stringify(q) !== JSON.stringify(quotes)) { quotes = q; drawPage(false); }
      }).catch(() => {});
    }
  }
  function onAct(e) {
    const s = e.target.closest("[data-set] [data-v]"), a = e.target.closest("[data-act]"), t = e.target.closest("[data-task]");
    if (t) { taskAct(t); return; }
    if (s) {
      const name = s.parentNode.dataset.set, v = s.dataset.v;
      if (name === "voice") {
        if (savingVoice || s.disabled || v===S.voiceProv?.provider) return;
        savingVoice=true;voiceEpoch++;
        const update=()=>document.querySelectorAll("[data-voice-row]").forEach(row=>voiceState(row.parentNode,S.voiceProv,savingVoice));
        update();
        api("/api/voice/provider", { method: "POST", body: { provider: v } }).then(st => {
          S.voiceProv=st;toast("Voice saved for new recordings.");
        }).catch(() => toast("Couldn’t save the voice. Check the PC connection."))
          .finally(()=>{savingVoice=false;update();});
        return;
      }
      store("moo-theme", v); applyTheme();
      s.parentNode.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", String(x === s)));
      return;
    }
    if (!a) return;
    const act = a.dataset.act;
    if (act === "her-memory" || act === "daily-topics") memorySheet();
    else if (act === "today") openToday();
    else if (act === "me" || act === "to-profile") toTab("you");
    else if (act === "settings") toTab("settings");
    else if (act === "journal") toTab("journal");
    else if (act === "back-tab") toTab(backTo || PARENT[tab] || "chats");
    else if (act === "add-task") addSheet("task");
    else if (act === "log-more" || act === "log-event") addSheet("event");
    else if (act === "open" && a.dataset.id) open(a.dataset.id);
    else if (act === "quote-drop") dropQuote(a.dataset.id);
    else if (act === "you-name") {
      naming = true; drawPage(false);
      const i = byId("uiPage").querySelector("#uiName input");
      if (i) { i.focus(); i.select(); }
    }
    else if (act === "panel-pc" || act === "panel-setup") {
      if (window.MooDesk && typeof window.MooDesk.panel === "function") window.MooDesk.panel(act.slice(6));
    }
    else if (act === "gym") toTab("gym");
    else if (act === "gym-in") { toTab("gym"); B.call("MooLife", "checkIn"); }
    else if (act === "pulse") toast("Tick it in Pulse. Moo can read your Pulse list, not change it.");
    else if (act === "word") learnWord();
    else if (act === "daily") open("daily");
    else if (act === "learn") open("learn");
    else if (act === "health") location.href = "/health";
    else if (act === "body") location.href = "/health#profile";
    else if (act === "desk") byId("deskBtn").click();
    else if (act === "remembers") openRemembers();
    else if (act === "knows") openProfile();
    else if (act === "learned") openLearned();
    else if (act === "photo") { closeSheet(); byId("photoFile").click(); }
    else if (act === "avMoo" || act === "avYou") { if (window.MooAv) MooAv.sheet(act === "avMoo" ? "moo" : "you"); }
    else if (act === "spotify") openSpotify();
    else if (act === "gifs") sheet((S.gifsOn ? '<span class="pill-note">On · paste a new key to change it</span>' : "") + gifSetupHtml(), b => wireGifSetup(b, closeSheet));
    else if (act === "out") B.call("MooOut", "open");
    else if (act === "rem") B.call("MooRem", "sources");
  }
  function settingsSheet() {
    sheet(settingsHtml(settingsData(true)) + '<div class="row-actions"><button class="btn ghost" data-close>Close</button></div>', b => {
      b.querySelectorAll("[data-act], [data-set] [data-v]").forEach(x => x.addEventListener("click", onAct));
      settingsMeta(b);
      B.call("MooPush", "wire", b);
      B.call("MooDev", "wire", b);
    });
  }
  function pushed() { if (built) paintBanners(); }

  const pulseHost = () => hostOf(typeof S === "object" && S ? S.pulseSite : "");
  const NOTICE = { model: "Moo abhi reply nahi kar payi. Thodi der mein phir bhejo?", reach: "Moo tak pahunch nahi paye. Connection dekh ke phir bhejo?" };
  const SHAPES = ".thread, .group, .row, .body, .sources, .rec-ind, .ri-label";
  const hm = s => (s && s.length >= 16 ? s.slice(11, 16) : "");
  const hostOf = u => String(u || "").replace(/^[a-z][\w+.-]*:\/\/(www\.)?/i, "").split(/[/?#:]/)[0].toLowerCase();
  const kid = (el, c) => Array.from(el.children || []).find(x => x.classList && x.classList.contains(c)) || null;
  const flag = (el, c, on) => { if (el.classList.contains(c) !== !!on) el.classList.toggle(c, !!on); };
  function runMarks(sides) {
    const n = sides.length;
    return sides.map((s, i) => ({ first: !!s && (i === 0 || sides[i - 1] !== s), last: !!s && (i === n - 1 || sides[i + 1] !== s) }));
  }
  function timeRule(t, jumbo) {
    if (!t || !t.t) return "";
    if (t.kind === "gif" && t.gif) return "over";
    if (jumbo || t.kind === "sticker") return "chip";
    if (t.role !== "user") return "foot";
    const a = t.assets || [], last = a[a.length - 1], words = String(t.content || "").trim();
    return last && (last.kind === "photo" || last.kind === "screenshot") && last.file && (!words || words === "📷") ? "over" : "in";
  }
  function srcLabel(items) {
    const s = (items || []).filter(x => x && !(x.label === "Spotify" && (x.embed || x.uri)));
    if (!s.length) return "";
    const ph = pulseHost();
    if (s.every(x => x.label === "Pulse" || (ph && hostOf(x.url) === ph))) return "📋 Checked Pulse";
    return "🔎 " + s.length + (s.length === 1 ? " source" : " sources");
  }
  const reminderText = s => String(s == null ? "" : s).replace(/^(\s*<p>)?\s*⏰️?\s*/, "$1");
  function noticeOf(code, text) {
    if (code === "model" || code === "broke") return { text: NOTICE.model, failed: true };
    if (code === "reach") return { text: NOTICE.reach, failed: true };
    return { text: String(text || "") || NOTICE.model, failed: false };
  }
  function sideOf(el) {
    const c = el && el.classList;
    if (!c || el.hasAttribute("data-card") || c.contains("call-row") || c.contains("v2-notice")) return "";
    if (c.contains("rec-ind")) return "moo";
    return !c.contains("row") ? "" : c.contains("me") ? "me" : c.contains("moo") ? "moo" : "";
  }
  function decorate() {
    const th = document.querySelector("#messages .thread"); if (!th) return;
    const rows = [];
    Array.from(th.children || []).forEach(x => {
      if (x.classList && x.classList.contains("group") && !x.hasAttribute("data-card")) rows.push(...Array.from(x.children)); else rows.push(x);
    });
    const sides = rows.map(sideOf), marks = runMarks(sides);
    const turns = new Map(ready() && S.cur && Array.isArray(S.cur.turns) ? S.cur.turns.map(t => [t.i, t]) : []);
    rows.forEach((r, k) => {
      if (!sides[k]) return;
      flag(r, "r-first", marks[k].first); flag(r, "r-last", marks[k].last); flag(r, "r-cont", !marks[k].first);
      if (r.classList.contains("rec-ind")) recInd(r);
      else if (r.dataset.i !== undefined) bubble(r, turns.get(Number(r.dataset.i)) || null);
    });
    rows.forEach((r, k) => {
      if (sides[k] !== "me") return;
      const a = r.querySelector(".bt"), b = sides[k + 1] === "me" ? rows[k + 1].querySelector(".bt") : null;
      flag(r, "t-rep", !!(a && b && r.classList.contains("t-in") && a.textContent === b.textContent));
    });
  }
  function bubble(row, t) {
    const me = row.classList.contains("me"), gif = row.classList.contains("gif-row");
    const box = row.querySelector(gif ? ".gif-wrap" : me ? ".bubble" : ".body"); if (!box) return;
    const jumbo = me ? box.classList.contains("jumbo") : !gif && !!box.querySelector(".md.jumbo");
    const rule = t ? timeRule(t, jumbo) : gif ? "over" : jumbo ? "chip" : me ? "in" : "foot";
    flag(row, "t-in", rule === "in"); flag(row, "t-chip", rule === "chip"); flag(row, "t-over", rule === "over");
    if (!me && !gif) {
      flag(box, "v2-b", true); flag(box, "bare", jumbo); flag(box, "media", !!kid(box, "assets")); flag(box, "voice", !!kid(box, "vn-slot"));
      flag(row, "t-foot", !jumbo && !!box.querySelector(".acts .time"));
      under(row, box, t);
      if (t && t.reminder && (row.dataset.part === undefined || row.dataset.part === "0")) header(box);
    }
    if (!gif) {
      const dv = window.MooAv ? MooAv.hasDeva : () => false;
      if (me) flag(box, "dv", dv(box.textContent));
      else box.querySelectorAll(".md").forEach(m => flag(m, "dv", dv(m.textContent)));
    }
    if (t && t.t && rule !== "foot" && !row.querySelector(".bt") && !row.querySelector(".acts .time")) {
      const s = document.createElement("span"); s.className = "bt"; s.textContent = hm(t.t);
      ((me && box.querySelector(".cap")) || box).appendChild(s);
    }
  }
  function under(row, box, t) {
    const move = [kid(box, "sp-box"), kid(box, "sources")].filter(Boolean);
    let u = kid(row, "v2-under");
    if (move.length && !u) { u = document.createElement("div"); u.className = "v2-under"; row.appendChild(u); }
    if (!u) return;
    move.forEach(x => u.appendChild(x));
    const s = kid(u, "sources");
    let f = kid(u, "src-fold");
    if (!s) { if (f) f.remove(); return; }
    if (!f) {
      f = document.createElement("button"); f.type = "button"; f.className = "src-fold"; f.setAttribute("aria-expanded", "false");
      f.addEventListener("click", () => {
        const w = f.parentElement; if (!w) return;
        const open = !w.classList.contains("src-open"); flag(w, "src-open", open); f.setAttribute("aria-expanded", String(open));
      });
    }
    if (f.previousElementSibling !== s) s.after(f);
    const l = srcLabel(t && t.sources) || srcLabel(Array.from(s.querySelectorAll("a")).map(a => ({ url: a.getAttribute("href") })));
    if (f.textContent !== l) f.textContent = l;
    if (f.hidden !== !l) f.hidden = !l;
  }
  function header(box) {
    if (!kid(box, "v2-rh")) { const h = document.createElement("div"); h.className = "v2-rh"; h.textContent = "⏰ Reminder"; box.prepend(h); }
    const m = kid(box, "md"); if (!m) return;
    const x = reminderText(m.innerHTML); if (x !== m.innerHTML) m.innerHTML = x;
  }
  function recInd(r) {
    const l = r.querySelector(".ri-label"), txt = (l ? String(l.textContent || "") : "").replace(/^Moo is\s+/i, "") || "recording…";
    let s = r.querySelector(".ri-v2");
    if (!s) { s = document.createElement("span"); s.className = "ri-v2"; r.appendChild(s); }
    if (s.textContent !== txt) s.textContent = txt;
  }
  function notice(code, text) {
    const th = document.querySelector("#messages .thread"); if (!th) return false;
    const n = noticeOf(code, text), el = document.createElement("div"), s = document.createElement("span");
    el.className = "v2-notice" + (n.failed ? " failed" : ""); el.setAttribute("role", "status");
    s.textContent = n.text; el.appendChild(s); th.appendChild(el);
    deco();
    if (typeof toBottom === "function") toBottom(true);
    return true;
  }
  let mo = null;
  function deco() {
    try { decorate(); } catch (e) { if (B.fail) B.fail("MooUI.decorate", e); }
    if (mo) mo.takeRecords();
  }
  function dvOf(m) {
    try {
      const row = m.closest(".row"), box = row && row.classList.contains("moo") && !row.classList.contains("gif-row")
        && row.dataset.i !== undefined && !m.closest("[data-card]") && row.querySelector(".body");
      if (box && box.contains(m)) flag(m, "dv", window.MooAv ? MooAv.hasDeva(m.textContent) : false);
    } catch (e) { if (B.fail) B.fail("MooUI.decorate", e); }
  }
  function watch(box) {
    if (!window.MutationObserver) return;
    mo = new MutationObserver(recs => {
      if (recs.some(r => r.target === box || (r.target.matches && r.target.matches(SHAPES)))) deco();
      else new Set(recs.map(r => r.target.closest && r.target.closest(".md")).filter(Boolean)).forEach(m => dvOf(m));
    });
    mo.observe(box, { childList: true, subtree: true });
  }

  function check() {
    const vv = window.visualViewport, d = document.documentElement;
    if (vv && (vv.scale || 1) > 1.01) return true;
    const css = getComputedStyle(d);
    if (!["--app-h", "--vv-top"].every(k => isFinite(parseFloat(css.getPropertyValue(k))))) return false;
    const v = B.vvVars(vv, window.innerHeight), app = byId("app"), box = app.getBoundingClientRect();
    const inside = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.height > 0 && r.top >= v.top - 2 && r.bottom <= v.top + v.appH + 2; };
    if (box.height <= 200 || !inside(app)) return false;
    if (view === "home") return inside(byId(phone() && tab === "chats" ? "uiHead" : "uiPage")) && (!phone() || d.classList.contains("kb") || d.classList.contains("ios-app") || inside(byId("uiTabs")));
    return inside(document.querySelector(".top")) && inside(document.querySelector(".composer-wrap"));
  }
  function first() {
    setup();
    const r = routeOf(location.hash, phone());
    view = r.view; tab = r.tab; shown = location.hash;
    paint();
  }
  function firstCheck() {
    let tries = 0;
    const once = () => {
      if (check()) B.ok(check);
      else if (++tries < 20) setTimeout(once, 250);
    };
    setTimeout(once, 0);
  }

  const MI = {
    plus: SVG('<path d="M12 5v14M5 12h14"/>'),
    camera: SVG('<path d="M4 8.5h3l1.5-2h7l1.5 2h3v10H4z"/><circle cx="12" cy="13.2" r="3.3"/>'),
    files: SVG('<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3.5 2.5-2 4.5 3.5"/>'),
    link: SVG('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    smile: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0"/><circle cx="9.3" cy="10" r=".6"/><circle cx="14.7" cy="10" r=".6"/>'),
    reply: SVG('<path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 9a4 4 0 0 1 0 6"/>'),
    lang: SVG('<path d="M4 6h9M8.5 4v2c0 4-2 7-4.5 8.5M6.5 10c1 2 3 3.5 5 4"/><path d="m13 20 3.5-8 3.5 8M14.2 17.5h4.6"/>'),
    pin: SVG('<path d="M9 4h6l-1 5 3 3v2h-4v6l-1 1-1-1v-6H7v-2l3-3z"/>'),
    compact: SVG('<path d="m12 4 8 4.5-8 4.5-8-4.5zM4 12.5l8 4.5 8-4.5M4 16.5 12 21l8-4.5"/>'),
    select: SVG('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    archive: SVG('<rect x="4" y="5" width="16" height="4" rx="1.5"/><path d="M5.5 9v9a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4"/>'),
    trash: SVG('<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7M10.5 10.5v6M13.5 10.5v6"/>'),
  };
  function plusItems(ctx) {
    return [
      { key: "camera", icon: MI.camera, label: "Camera", target: "camBtn" },
      { key: "files", icon: MI.files, label: ctx.desk ? "Photo, file or link for her memory" : "Photos & files", target: "memFile" },
      ctx.url ? { key: "link", icon: MI.link, label: "Add link", target: "attachBtn" } : null,
      { key: "gifs", icon: MI.smile, label: "GIFs & emoji", target: "emojiBtn" },
      { key: "song", icon: IC.music, label: "What's this song?", target: "songBtn" },
    ].filter(Boolean);
  }
  function plusSheet() {
    if (!ready()) return;
    const rows = plusItems({ desk: !!(S.cur && S.cur.meta.mode === "memory"), url: /^https?:\/\/\S+$/.test(byId("input").value.trim()) });
    sheet('<div class="v2-act"><div class="v2-act-list" role="group" aria-label="Add">'
      + rows.map(r => `<button type="button" class="v2-act-row" data-plus="${r.target}">${r.icon}<span>${esc(r.label)}</span></button>`).join("")
      + '</div><button type="button" class="btn ghost v2-act-cancel" data-close>Cancel</button></div>', b => {
      b.querySelector(".v2-act").addEventListener("click", e => {
        const x = e.target.closest("[data-plus]"), t = x && x.dataset.plus;
        if (!x) return;
        closeSheet();
        if (t !== "emojiBtn" || byId("drawer").hidden) byId(t).click();
      });
    });
  }

  const REPLIES = [["mix", "Mix"], ["text", "Text"], ["voice", "Voice"], ["both", "Both"]];
  const REPLY_SAY = { mix: "Mix: some voice notes, some texts in English.", text: "Text replies only.",
                      voice: "Voice notes: you'll hear her. Tap Transcribe to read along.", both: "Text and her voice." };
  function webLine(search, on, auto) {
    if (!search) return "Not set up (config.yaml, search:)";
    if (on) return "On: she searches every question she has no recent notes for";
    return auto ? "Auto: she searches factual questions (AI, news, places…) by herself" : "Off";
  }
  function chatSheetItems(meta, ctx) {
    const on = !!(ctx.search && (meta ? meta.web : ctx.web)), rows = [];
    if (meta) rows.push({ group: 1, key: "rename", type: "row", icon: IC.compose, label: "Rename", go: true });
    rows.push({ group: 2, key: "reply", type: "seg", icon: MI.reply, label: "Replies", opts: REPLIES, value: ctx.reply, sub: REPLY_SAY[ctx.reply] || "" });
    if (meta) rows.push({ group: 2, key: "lang", type: "seg", icon: MI.lang, label: "Voice language", opts: [["hi", "Hinglish"], ["en", "English"]], value: meta.lang === "en" ? "en" : "hi" });
    rows.push({ group: 2, key: "web", type: "switch", icon: IC.globe, label: "Search the web", on, disabled: !ctx.search, sub: webLine(ctx.search, on, ctx.searchAuto) });
    if (!meta) return rows;
    const notes = Number(ctx.notes) || 0;
    rows.push({ group: 3, key: "mem", type: "row", icon: IC.memory, label: "This chat's memory", sub: notes + (notes === 1 ? " note" : " notes"), go: true },
              { group: 3, key: "pin", type: "row", icon: MI.pin, label: "Pin to this chat's memory", sub: ctx.typed ? "what you typed" : "a note" },
              { group: 3, key: "compact", type: "row", icon: MI.compact, label: "Compact now", sub: (ctx.upto || 0) + " of " + (ctx.n || 0) + " summarised" },
              { group: 4, key: "select", type: "row", icon: MI.select, label: "Select messages", sub: "to delete some" },
              { group: 5, key: "archive", type: "row", icon: MI.archive, label: "Archive chat", danger: true });
    if (!["main", "daily", "learn", "memory"].includes(meta.id)) rows.push({ group: 5, key: "delete", type: "row", icon: MI.trash, label: "Delete chat", danger: true });
    return rows;
  }
  function csRow(r) {
    if (r.type === "seg") return `<div class="v2-item v2-static v2-cs-seg">${r.icon}<span><b>${r.label}</b>${r.sub ? `<small data-cs-say>${esc(r.sub)}</small>` : ""}</span>`
      + `<div class="seg v2-seg" role="group" aria-label="${r.label}" data-cs-set="${r.key}">`
      + r.opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${v === r.value}">${l}</button>`).join("") + "</div></div>";
    if (r.type === "switch") return `<button type="button" class="v2-item" data-cs="${r.key}" role="switch" aria-checked="${r.on}"${r.disabled ? " disabled" : ""}>`
      + `${r.icon}<span><b>${r.label}</b><small>${esc(r.sub)}</small></span><i class="v2-switch" aria-hidden="true"></i></button>`;
    return `<button type="button" class="v2-item${r.danger ? " danger" : ""}" data-cs="${r.key}">${r.icon}<span><b>${r.label}</b>`
      + (r.sub ? `<small class="meta">${esc(r.sub)}</small>` : "") + `</span>${r.go ? IC.chev : ""}</button>`;
  }
  function csAvatar(m) { return avatarHtml(m || { mode: S.draft ? S.draft.mode : "talk" }); }
  function chatSheet() {
    if (!ready() || !(S.cur || S.draft)) return;
    if (S.cur && B.call("MooRem", "menu", S.cur.meta)) return;
    const m = S.cur ? S.cur.meta : null, mem = (S.cur && S.cur.memory) || {}, n = S.cur ? S.cur.turns.length : 0;
    const rows = chatSheetItems(m, { search: S.search, searchAuto: S.searchAuto, reply: replyMode(), web: !!(S.draft && S.draft.web),
                                     notes: (mem.notes || []).length, upto: mem.upto || 0, n, typed: !!byId("input").value.trim() });
    const kind = c => (c.id === "daily" ? "Daily update" : c.id === "learn" ? "Daily learning" : c.mode === "memory" ? "Memory desk" : c.mode === "topic" ? (c.topic ? "Topic · " + c.topic : "Topic chat") : "Just talk");
    const sub = m ? kind(m) + " · " + n + (n === 1 ? " message" : " messages") : kind(S.draft);
    const av = m && window.MooAv && MooAv.sheet ? `<button type="button" class="v2-cs-av" data-cs="av" aria-label="Change the picture">${csAvatar(m)}</button>`
      : `<span class="v2-cs-av">${csAvatar(m)}</span>`;
    let html = `<div class="v2-cs"><div class="v2-cs-top">${av}<h3>${esc(m ? m.title : "New chat")}</h3><p class="sub">${esc(sub)}</p></div>`, g = 0;
    rows.forEach(r => { if (r.group !== g) { html += (g ? "</div>" : "") + '<div class="v2-group">'; g = r.group; } html += csRow(r); });
    html += '</div><div class="row-actions"><button type="button" class="btn ghost" data-close>Close</button></div></div>';
    sheet(html, b => { b.querySelector(".v2-cs").addEventListener("click", e => csTap(e, b)); });
  }
  function csTap(e, b) {
    const s = e.target.closest("[data-cs-set] [data-v]");
    if (s) { if (s.getAttribute("aria-pressed") !== "true") csSet(s.closest("[data-cs-set]"), s.dataset.v, b); return; }
    const a = e.target.closest("[data-cs]"), m = S.cur && S.cur.meta;
    if (!a || a.disabled) return;
    const act = a.dataset.cs;
    if (act === "web") csWeb(a);
    else if (act === "av") { if (m && window.MooAv && MooAv.sheet) MooAv.sheet("chat", m.id); }
    else if (!m) return;
    else if (act === "rename") openRename();
    else if (act === "mem") openMemory();
    else if (act === "pin") pinNote();
    else if (act === "compact") compactNow(a);
    else if (act === "select") { closeSheet(); startSelect(); }
    else if (act === "archive") askArchive(m);
    else if (act === "delete") askDelete(m);
  }
  async function csSet(seg, v, b) {
    const name = seg.dataset.csSet;
    try {
      if (name === "reply") {
        if (v === "voice") askToNotify();
        if (S.cur) S.cur.meta = await patchChat({ reply: v });
        else if (S.draft) S.draft.reply = v;
        paintHeader();
        const say = b.querySelector("[data-cs-say]"); if (say) say.textContent = REPLY_SAY[v] || "";
      } else if (name === "lang" && S.cur) S.cur.meta = await patchChat({ lang: v });
      else return;
    } catch (x) { toast((x && x.message) || "Couldn't change that."); return; }
    seg.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.v === v)));
  }
  async function csWeb(a) {
    if (!S.search) { toast("Web search is off. Add a provider and key in config.yaml (see the how-to guide), then restart."); return; }
    try {
      if (S.cur) S.cur.meta = await patchChat({ web: !S.cur.meta.web });
      else if (S.draft) S.draft.web = !S.draft.web;
    } catch (x) { toast((x && x.message) || "Couldn't change that."); return; }
    paintHeader();
    const on = !!(S.cur ? S.cur.meta.web : S.draft && S.draft.web), small = a.querySelector("small");
    a.setAttribute("aria-checked", String(on));
    if (small) small.textContent = webLine(true, on, S.searchAuto);
  }

  window.MooUI = { route, list, notify, after, back, go: open, status, replying, stream, chatStatus, net, check, settingsSheet, pushed,
                   routeOf, previewOf, rowHtml, presenceOf, settingsHtml, taskRow, chatSheet, plusSheet, plusItems, chatSheetItems,
                   updatesHtml, healthHtml, youHtml, connHtml, pulseRow, nextHtml, tilesHtml, lackHtml, addSheet, tab: toTab, tabState,
                   decorate, notice, runMarks, timeRule, srcLabel, reminderText, noticeOf,
                   avatar: c => avatarHtml(c || { mode: "talk" }) };
  first();
  document.addEventListener("DOMContentLoaded", () => {
    byId("profileBtn").onclick = settingsSheet;
    byId("menuBtn").onclick = () => chatSheet();
    byId("titleBtn").onclick = () => chatSheet();
    firstCheck();
    api("/api/pulse/site").then(j => { S.pulseSite = (j && j.site) || ""; }).catch(() => {});
  });
})();
