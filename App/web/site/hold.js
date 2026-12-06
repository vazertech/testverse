"use strict";
(function () {
  const B = window.MooBoot;
  if (!B || B.ui !== "v2") return;

  const REACTS = ["👍", "👎", "❤️", "😂", "😮", "🙏"];
  const RATING = { "👍": 1, "👎": -1 };
  const WHY = [["wrong_words", "Wrong words"], ["too_long", "Too long"], ["not_her", "Not like her"], ["bot_like", "Sounded scripted"],
               ["too_romantic", "Too romantic"], ["wrong_fact", "Got a fact wrong"], ["said_a_word_wrong", "Said a word wrong"]];
  const FIX_MAX = 2000;
  const byId = id => document.getElementById(id);
  const ready = () => typeof S !== "undefined";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const SVG = p => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
  const IC = {
    copy: SVG('<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>'),
    text: SVG('<path d="M5 7h14M5 12h14M5 17h9"/>'),
    cursor: SVG('<path d="M9 4.5h6M9 19.5h6M12 4.5v15"/>'),
    speaker: SVG('<path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 9a4 4 0 0 1 0 6"/>'),
    stop: SVG('<rect x="7" y="7" width="10" height="10" rx="2"/>'),
    play: SVG('<path d="M8 5.5v13l10-6.5z"/>'),
    pause: SVG('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),
    mood: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0"/><circle cx="9.3" cy="10" r=".6"/><circle cx="14.7" cy="10" r=".6"/>'),
    fix: SVG('<path d="M4.5 19.5h4l10-10-4-4-10 10zM13 7l4 4"/>'),
    say: SVG('<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/><path d="M9 9.5h6M9 12h4"/>'),
    music: SVG('<path d="M9 18.5V6l10-2.5v12"/><circle cx="6.5" cy="18.5" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    open: SVG('<path d="M13.5 4.5h6v6M19.5 4.5 11 13M10 5.5H6A1.5 1.5 0 0 0 4.5 7v11A1.5 1.5 0 0 0 6 19.5h11a1.5 1.5 0 0 0 1.5-1.5v-4"/>'),
    select: SVG('<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.8-5"/>'),
    trash: SVG('<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7M10.5 10.5v6M13.5 10.5v6"/>'),
  };

  function placeMenu(rect, vp, sz) {
    const gap = sz.gap == null ? 8 : sz.gap, pad = sz.pad == null ? 8 : sz.pad, vl = vp.left || 0;
    const top0 = vp.top + pad, bot0 = vp.top + vp.height - pad, left0 = vl + pad, right0 = vl + vp.width - pad;
    const bh = sz.bar ? sz.bar.h : 0, ch = sz.card.h, br = sz.bar ? bh + gap : 0;
    const above = rect.top - top0, below = bot0 - rect.bottom;
    let barUp = above >= br, barTop = barUp ? rect.top - br : rect.bottom + gap, cardTop, cardUp = false;
    if (below >= gap + ch + (barUp ? 0 : br)) cardTop = rect.bottom + gap + (barUp ? 0 : br);
    else if (above >= gap + ch + (barUp ? br : 0)) { cardUp = true; cardTop = rect.top - (barUp ? br : 0) - gap - ch; }
    else if (sz.first === "card" && Math.max(above, below) >= gap + ch) {
      cardUp = below < gap + ch; barUp = !cardUp;
      cardTop = cardUp ? rect.top - gap - ch : rect.bottom + gap;
      barTop = cardUp ? rect.bottom + gap : rect.top - br;
    }
    else {
      cardUp = above >= below;
      const g = Math.max(top0, Math.min(cardUp ? rect.top - gap - br - ch : rect.bottom + gap, bot0 - br - ch));
      barTop = g; cardTop = g + br;
    }
    const vClamp = (y, h) => Math.max(top0, Math.min(y, bot0 - h));
    const hClamp = w => Math.max(left0, Math.min(sz.side === "right" ? rect.right - w : rect.left, right0 - w));
    return { bar: sz.bar ? { top: Math.round(vClamp(barTop, bh)), left: Math.round(hClamp(sz.bar.w)) } : null,
             card: { top: Math.round(vClamp(cardTop, ch)), left: Math.round(hClamp(sz.card.w)) }, barUp, cardUp };
  }

  function holdItems(t, part, ctx) {
    ctx = ctx || {};
    if (!t || !(Number(t.i) >= 0)) return null;
    const it = (id, label, icon, more) => Object.assign({ id, label, icon }, more);
    const select = it("select", "Select", "select"), del = it("delete", "Delete", "trash", { danger: true });
    if (t.card) return { react: false, current: null, items: [it("copy", "Copy", "copy"), select, del] };
    if (t.role === "user") {
      const words = t.kind !== "gif" && String(t.content || "").trim() && String(t.content).trim() !== "📷";
      return { react: false, current: null, items: (words ? [it("copy", "Copy", "copy"), it("seltext", "Select text", "cursor")] : []).concat([select, del]) };
    }
    const p = part >= 0 && t.parts ? t.parts[part] || {} : null;
    const fb = (t.fb || {})[String(part)] || {};
    const out = { react: t.kind !== "sticker", current: fb.react || null, items: [] };
    if (t.kind === "gif" || t.kind === "sticker") { out.items = [select, del]; return out; }
    const voice = p ? t.kind === "voice" || (t.kind === "mix" && p.kind === "voice") : t.kind === "voice";
    const audio = p ? !!p.audio : !!t.audio;
    const mood = t.feel ? [it("mood", (ctx.feel || "·") + " " + t.feel + " · did it fit?", "mood")] : [];
    const say = audio ? [it("sayfix", "Said a word wrong", "say", { live: true })] : [];
    const fix = it("fix", "Fix wording", "fix");
    if (ctx.spotify) {
      out.items = [it("spotify_play", "Play on Spotify", "music", { live: true }), it("spotify_open", "Open in Spotify", "open"),
                   it("copy", "Copy", "copy"), select, del];
    } else if (voice) {
      out.items = [it("play", ctx.playing ? "Pause" : "Play", ctx.playing ? "pause" : "play", { live: true }),
                   it("showtext", ctx.folded === false ? "Hide transcript" : "Transcribe", "text"), it("copy", "Copy text", "copy")]
        .concat(say, mood, [fix, select, del]);
    } else {
      const listen = t.mixed ? [] : [it("listen", ctx.playing ? "Stop" : "Listen", ctx.playing ? "stop" : "speaker", { live: true })];
      out.items = [it("copy", "Copy", "copy"), it("seltext", "Select text", "cursor")].concat(listen, mood, [fix], say, [select, del]);
    }
    return out;
  }

  function fbAfter(fb, part, body) {
    const all = Object.assign({}, fb || {}), k = String(part);
    const e = Object.assign({ react: null, rating: null, reasons: [], fix: "" }, all[k] || {});
    if ("react" in body) { e.react = body.react || null; e.rating = e.react ? (RATING[e.react] || 0) : null; }
    if ("reasons" in body) e.reasons = (body.reasons || []).slice();
    if ("fix" in body) e.fix = body.fix || "";
    if (e.react || e.reasons.length || e.fix) all[k] = e; else delete all[k];
    return Object.keys(all).length ? all : null;
  }

  const partOf = row => (row.dataset.part !== undefined ? Number(row.dataset.part) : -1);
  const bubbleOf = row => row.querySelector(".bubble") || row.querySelector(".gif-wrap") || row.querySelector(".body") || row;
  const anchorOf = row => row.querySelector(".vn-slot") || row.querySelector(".md") || row.querySelector(".gif-wrap");
  function rowNow(i, part) {
    const rows = document.querySelectorAll('#messages .row[data-i="' + Number(i) + '"]');
    for (const r of rows) if (partOf(r) === part) return r;
    return null;
  }
  const songOf = t => (t.sources || []).find(s => s.label === "Spotify" && (s.embed || s.uri)) || null;
  const textOf = (t, part) => (part >= 0 && t.parts && t.parts[part] ? t.parts[part].text || "" : t.content || "");
  const audioOf = (t, part) => (part >= 0 && t.parts ? !!(t.parts[part] || {}).audio : !!t.audio);

  function badge(el, t, pop) {
    if (!el || !t || t.role === "user" || !el.classList) return;
    const rows = el.classList.contains("group") ? Array.from(el.children).filter(c => c.classList && c.classList.contains("row")) : [el];
    for (const row of rows) {
      const e = (t.fb || {})[row.dataset.part !== undefined ? row.dataset.part : "-1"], a = anchorOf(row);
      let b = row.querySelector(".fb-badge");
      if (!e || !e.react || !a) {
        if (b) b.remove();
        row.classList.remove("fb-on");
        continue;
      }
      if (!b) {
        b = document.createElement("button");
        b.type = "button"; b.className = "fb-badge";
      }
      if (b.previousElementSibling !== a) a.after(b);
      if (b.textContent !== e.react) {
        b.textContent = e.react; b.setAttribute("aria-label", "Your reaction " + e.react + ". Tap for more");
        if (pop) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
      }
      row.classList.add("fb-on");
    }
  }
  function repaint(t, cid, pop) {
    if (!ready() || !S.cur || S.cur.meta.id !== cid) return;
    const r = rowNow(t.i, -1) || rowNow(t.i, 0);
    if (!r) return;
    badge(r.closest(".group") || r, t, pop);
    if (typeof toBottom === "function") toBottom();
  }

  let menu = null;
  function viewport() {
    const vv = window.visualViewport, v = B.vvVars(vv, window.innerHeight);
    return { top: v.top, left: 0, height: v.appH, width: Math.round((vv && vv.width) || window.innerWidth) };
  }
  function place(m) {
    const r = m.src.getBoundingClientRect(), rr = m.row.getBoundingClientRect();
    m.lift.style.top = Math.round(rr.top) + "px"; m.lift.style.left = Math.round(rr.left) + "px"; m.lift.style.width = Math.round(rr.width) + "px";
    const rect = m.at ? { top: m.at.y, bottom: m.at.y, left: m.at.x, right: m.at.x } : r;
    const pos = placeMenu(rect, viewport(), { bar: m.bar ? { w: m.bar.offsetWidth, h: m.bar.offsetHeight } : null,
                                              card: { w: m.card.offsetWidth, h: m.card.offsetHeight },
                                              side: m.at || m.t.role !== "user" ? "left" : "right", first: m.why ? "card" : "" });
    if (m.bar) { m.bar.style.top = pos.bar.top + "px"; m.bar.style.left = pos.bar.left + "px"; }
    m.card.style.top = pos.card.top + "px"; m.card.style.left = pos.card.left + "px";
  }
  const barHtml = cur => REACTS.map(r => `<button type="button" class="hold-r${r === cur ? " on" : ""}" data-react="${r}" aria-pressed="${r === cur}" aria-label="${r}">${r}</button>`).join("");
  function itemsHtml(list) {
    return list.items.map(x => `<button type="button" class="hold-item${x.danger ? " danger" : ""}" role="menuitem" data-act="${x.id}"${x.live ? " data-live" : ""}>`
      + `<span>${esc(x.label)}</span>${IC[x.icon] || ""}</button>`).join("");
  }
  function open(row, at) {
    if (menu || !ready() || !S.cur || S.sel || !row) return false;
    const t = turnOf(row), part = partOf(row);
    if (!t || !(t.i >= 0)) return false;
    const playing = !!(S.playing && row.contains(S.playing) && !S.audio.paused), md = row.querySelector(".md");
    const list = holdItems(t, part, { playing, folded: md ? md.classList.contains("folded") : undefined,
                                      spotify: !!(songOf(t) && row.querySelector(".sp-card")), feel: (typeof FEEL !== "undefined" && FEEL[t.feel]) || "" });
    if (!list) return false;
    unpress();
    const src = bubbleOf(row), el = document.createElement("div");
    el.className = "hold"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Message actions"); el.tabIndex = -1;
    const back = document.createElement("div");
    back.className = "hold-back";
    const lift = row.cloneNode(true);
    lift.classList.add("hold-lift"); lift.classList.remove("pop", "sel"); lift.setAttribute("aria-hidden", "true");
    lift.querySelectorAll("iframe").forEach(f => { const s = document.createElement("div"); s.style.height = f.offsetHeight + "px"; f.replaceWith(s); });
    el.append(back, lift);
    let bar = null;
    if (list.react) {
      bar = document.createElement("div");
      bar.className = "hold-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "React");
      bar.innerHTML = barHtml(list.current);
      el.appendChild(bar);
    }
    const card = document.createElement("div");
    card.className = "hold-card"; card.setAttribute("role", "menu");
    card.innerHTML = itemsHtml(list);
    el.appendChild(card);
    el.addEventListener("click", onMenu);
    document.body.appendChild(el);
    src.classList.add("hold-src");
    menu = { el, row, src, lift, t, part, at, cid: S.cur.meta.id, bar, card, why: false, reasons: new Set() };
    place(menu);
    if (window.matchMedia("(pointer: fine)").matches) el.focus({ preventScroll: true });
    return true;
  }
  function close(pop) {
    const m = menu;
    if (!m) return;
    menu = null;
    m.src.classList.remove("hold-src");
    if (!pop) { m.el.remove(); return; }
    m.el.classList.add("closing");
    setTimeout(() => m.el.remove(), 180);
  }
  function onMenu(e) {
    const m = menu;
    if (!m || !e.target.closest) return;
    const r = e.target.closest("[data-react]"), a = e.target.closest("[data-act]"), w = e.target.closest("[data-why]");
    if (r) react(r.dataset.react);
    else if (a) act(a.dataset.act);
    else if (w) {
      const on = !m.reasons.has(w.dataset.why);
      if (on) m.reasons.add(w.dataset.why); else m.reasons.delete(w.dataset.why);
      w.setAttribute("aria-pressed", String(on));
    }
    else if (e.target.closest("[data-why-save]")) saveWhy();
    else if (e.target.closest("[data-why-cancel]") || e.target.closest(".hold-back") || e.target === m.el) close(false);
  }

  async function rate(m, body) {
    const t = m.t, cid = m.cid, was = t.fb || null;
    t.fb = fbAfter(was, m.part, body);
    repaint(t, cid, true);
    try {
      const r = await api(`/api/chats/${encodeURIComponent(cid)}/rate`, { method: "POST",
        body: Object.assign({ index: t.i, part: m.part, t: t.t || "", text: t.content || "" }, body) });
      t.fb = r.fb && Object.keys(r.fb).length ? r.fb : null;
      repaint(t, cid, false);
      return true;
    } catch (e) {
      t.fb = was;
      repaint(t, cid, false);
      if (/stale/.test(String(e && e.message))) {
        toast("That message moved, try again");
        if (ready() && S.cur && S.cur.meta.id === cid) refreshOpen(cid);
      } else toast("Couldn't save that. Try again?");
      return false;
    }
  }
  function react(r) {
    const m = menu;
    if (!m) return;
    const now = ((m.t.fb || {})[String(m.part)] || {}).react || null, next = r === now ? null : r;
    rate(m, { react: next });
    if (next === "👎") {
      if (m.bar) m.bar.innerHTML = barHtml(next);
      openWhy(m);
      return;
    }
    close(true);
  }
  const herWords = m => String(m.t.said || textOf(m.t, m.part) || "");
  function openWhy(m) {
    const e = (m.t.fb || {})[String(m.part)] || {};
    m.why = true; m.reasons = new Set(e.reasons || []);
    m.card.classList.add("why");
    m.card.innerHTML = '<p class="hold-q">What was off?</p><div class="hold-chips">'
      + WHY.map(([k, l]) => `<button type="button" class="hold-chip" data-why="${k}" aria-pressed="${m.reasons.has(k)}">${l}</button>`).join("") + "</div>"
      + '<label class="hold-fl" for="holdFix">Fix wording</label>'
      + `<textarea class="hold-fix" id="holdFix" rows="3" maxlength="${FIX_MAX}" enterkeyhint="done">${esc((e.fix || herWords(m)).slice(0, FIX_MAX))}</textarea>`
      + '<div class="hold-acts"><button type="button" class="btn ghost" data-why-cancel>Cancel</button><button type="button" class="btn" data-why-save>Save</button></div>';
    place(m);
  }
  async function saveWhy() {
    const m = menu;
    if (!m) return;
    const f = byId("holdFix"), v = String((f && f.value) || "").trim(), reasons = WHY.map(w => w[0]).filter(k => m.reasons.has(k));
    const say = reasons.includes("said_a_word_wrong") && audioOf(m.t, m.part);
    close(true);
    const ok = await rate(m, { reasons, fix: v && v !== herWords(m).trim() ? v.slice(0, FIX_MAX) : "" });
    if (!ok) return;
    toast("Noted.");
    if (say && ready() && S.cur && S.cur.meta.id === m.cid) openSayFix(rowNow(m.t.i, m.part) || m.row, m.t);
  }

  function act(id) {
    const m = menu;
    if (!m) return;
    if (id === "fix") { openWhy(m); return; }
    close(false);
    const t = m.t, row = rowNow(t.i, m.part) || m.row, part = m.part;
    if (id === "copy") copy(textOf(t, part));
    else if (id === "seltext") selectText(textOf(t, part));
    else if (id === "listen") {
      if (S.playing && row.contains(S.playing) && !S.audio.paused) { S.seq = null; S.audio.pause(); }
      else if (part >= 0) startSeq(t, part);
      else { const b = row.querySelector(".listen"); if (b) b.click(); }
    }
    else if (id === "play") { const b = row.querySelector(".vn-play"); if (b) b.click(); }
    else if (id === "showtext") {
      const g = row.closest(".group"), b = row.querySelector(".showtext") || (g && g.lastElementChild && g.lastElementChild.querySelector(".showtext"));
      if (b) b.click();
    }
    else if (id === "mood") openTone(row, t);
    else if (id === "sayfix") {
      const had = ((t.fb || {})[String(part)] || {}).reasons || [];
      if (!had.includes("said_a_word_wrong")) rate(m, { reasons: had.concat("said_a_word_wrong") });
      openSayFix(row, t);
    }
    else if (id === "spotify_play") { const s = songOf(t); if (s && s.uri) playOnSpotify(s.uri); }
    else if (id === "spotify_open") { const s = songOf(t); if (s && s.url) window.open(s.url, "_blank", "noopener"); }
    else if (S.streaming) toast("She's still replying.");     // Select and Delete wait for her reply, as select mode does
    else if (id === "select") startSelect(t.i);
    else if (id === "delete") remove(t, m.cid);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text || ""); toast("Copied."); } catch (e) { toast("The browser blocked copying."); }
  }
  function selectText(text) {
    sheet(`<h3>Select text</h3><textarea class="hold-sel" readonly rows="9" aria-label="The message's words">${esc(text)}</textarea>
      <div class="row-actions"><button class="btn" data-close>Done</button></div>`);
  }
  function remove(t, cid) {
    sheet(`<h3>Delete this message?</h3>
      <p class="sub">It leaves this chat, and she no longer sees or recalls it. It's kept in this chat's deleted.jsonl on this PC, not erased. Anything she already saved from it stays in What she remembers.</p>
      <div class="row-actions"><button class="btn ghost" data-close>Cancel</button><button class="btn danger" data-hold-del>Delete</button></div>`, b => {
      b.querySelector("[data-hold-del]").addEventListener("click", async () => {
        try { await api(`/api/chats/${encodeURIComponent(cid)}/delete-messages`, { method: "POST", body: { indices: [t.i] } }); }
        catch (e) { toast(e.message); return; }
        closeSheet();
        if (S.cur && S.cur.meta.id === cid) { S.cur = null; await openChat(cid); }
        loadChats().catch(() => {});
        toast("Deleted 1 message.");
      });
    });
  }

  let pressT = 0, pressed = null;
  function unpress() {
    clearTimeout(pressT); pressT = 0;
    if (!pressed) return;
    const b = pressed;
    pressed = null;
    b.style.transition = "none"; b.classList.remove("hold-press"); void b.offsetWidth; b.style.transition = "";
  }
  let held = () => false;
  function wire() {
    const box = byId("messages");
    if (!box || typeof longPress !== "function") return;
    let kind = "", sx = 0, sy = 0;
    box.addEventListener("pointerdown", e => { kind = e.pointerType || ""; sx = e.clientX; sy = e.clientY; }, true);
    const press = longPress(box, el => {
      if (kind === "mouse" || S.sel || menu) return null;
      const row = msgRow(el);
      if (row) { clearTimeout(pressT); pressT = setTimeout(() => { pressT = 0; pressed = bubbleOf(row); pressed.classList.add("hold-press"); }, 120); }
      return row;
    }, row => { open(row, null); });
    held = press.held;
    box.addEventListener("pointermove", e => { if ((pressT || pressed) && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) unpress(); });
    ["pointerup", "pointercancel"].forEach(k => box.addEventListener(k, unpress));
    box.addEventListener("scroll", unpress, { passive: true });
    box.addEventListener("contextmenu", e => {
      const row = msgRow(e.target);
      if (!row) return;
      if (menu || press.held()) { e.preventDefault(); return; }
      if (window.getSelection && String(window.getSelection())) return;
      e.preventDefault();
      if (S.sel) toggleSel(row); else open(row, kind === "mouse" || kind === "pen" ? { x: e.clientX, y: e.clientY } : null);
    });
    box.addEventListener("click", e => {
      if (!S.sel || !e.target.closest || !e.target.closest("#messages .row")) return;
      e.preventDefault(); e.stopPropagation();
      const row = msgRow(e.target);
      if (row) toggleSel(row);
    }, true);
    box.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest(".fb-badge"), row = b && msgRow(b);
      if (row) { e.preventDefault(); open(row, null); }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && menu) close(false); });
    window.addEventListener("hashchange", () => close(false));
    let frame = 0;
    const again = () => { if (menu && !frame) frame = requestAnimationFrame(() => { frame = 0; if (menu) place(menu); }); };
    if (window.visualViewport) { visualViewport.addEventListener("resize", again); visualViewport.addEventListener("scroll", again); }
    window.addEventListener("resize", again);
  }

  window.MooHold = { badge, open, close, isOpen: () => !!menu, held: () => held(), react, act, saveWhy, wire,
                     placeMenu, holdItems, fbAfter, REACTS, WHY };
  document.addEventListener("DOMContentLoaded", wire);
})();
