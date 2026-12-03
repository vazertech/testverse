"use strict";
(function () {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const two = n => String(n).padStart(2, "0");
  const SRC = { moo: ["⏰", "Reminder"], pulse: ["💼", "Pulse"], birthday: ["🎂", "Birthday"], gmail: ["✉️", "Gmail"] };
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9"/></svg>';
  const ymd = s => String(s || "").slice(0, 10), hm = s => String(s || "").slice(11, 16);
  const isDay = d => /^\d{4}-\d\d-\d\d$/.test(d);
  const utc = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
  const days = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
  const dayName = d => { const x = new Date(utc(d)); return DAYS[x.getUTCDay()] + " " + x.getUTCDate() + " " + MONTHS[x.getUTCMonth()]; };
  const webUrl = u => (/^https?:\/\//i.test(String(u || "")) ? String(u) : "");
  function stamp(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()) + " " + two(d.getHours()) + ":" + two(d.getMinutes());
  }
  function whenOf(c, t, now) {
    if (c.src === "gmail" && isDay(ymd(c.due))) {
      const n = days(ymd(c.due), ymd(now));
      return (n === 0 ? "" : n === 1 ? "yesterday " : dayName(ymd(c.due)) + " ") + hm(c.due);
    }
    if (c.src !== "pulse" && c.src !== "birthday") return hm(t.t);
    const d = ymd(c.due);
    if (!isDay(d)) return "";
    const n = days(ymd(now), d);
    if (c.src === "birthday") return n === 0 ? "today" : n === 1 ? "tomorrow" : dayName(d);
    return n < 0 ? "overdue" : n === 0 ? "due today" : n === 1 ? "due tomorrow" : "due " + dayName(d);
  }
  function untilOf(u, now) {
    const d = ymd(u), n = isDay(d) ? days(ymd(now), d) : 0;
    return (n === 0 ? "" : n === 1 ? "tomorrow " : dayName(d) + " ") + hm(u);
  }
  function cardHtml(t, o) {
    o = o || {};
    const c = (t && t.card) || {}, now = o.now || stamp(), st = c.state || "open";
    const src = SRC[c.src] || SRC.moo, w = whenOf(c, t, now);
    const name = c.chat && o.title ? o.title(c.chat) : "";
    const from = name ? `<a class="rem-from" href="#/c/${encodeURIComponent(c.chat)}">in ${esc(name)} ›</a>` : "";
    const done = st === "done", early = st === "earlier", url = webUrl(c.url);
    const check = early ? '<span class="rem-check" aria-hidden="true"></span>'
      : `<button type="button" class="rem-check" data-rem="${done ? "open" : "done"}" aria-pressed="${done}" aria-label="Mark done">${TICK}</button>`;
    let foot = "";
    if (done) foot = `<span class="rem-note">Done${c.done_at ? " " + esc(hm(c.done_at)) : ""} · </span><button type="button" class="rem-link" data-rem="open">Undo</button>`;
    else if (st === "snoozed") foot = `<span class="rem-note">Snoozed until ${esc(untilOf(c.until, now))} · </span><button type="button" class="rem-link" data-rem="open">Undo</button>`;
    else if (!early) foot = '<button type="button" class="rem-pill" data-rem="menu" aria-haspopup="true" aria-expanded="false">Snooze ▾</button>';
    if (url && !early) foot += `<a class="rem-pill" href="${esc(url)}" target="_blank" rel="noopener">Open ↗</a>`;
    if (c.stopped) foot += '<span class="rem-note rem-stopped">Won\'t repeat</span>';
    return `<div class="rem-card src-${esc(c.src || "moo")} is-${esc(st)}">`
      + `<div class="rem-head"><span class="rem-src">${src[0]} ${src[1]}${w ? " · " + esc(w) : ""}</span>${from}</div>`
      + `<div class="rem-body">${check}<div class="rem-text"><div class="rem-title">${esc(c.title || String(t && t.content || "").replace(/^⏰\s*/, ""))}</div>`
      + (c.line ? `<div class="rem-line">${esc(c.line)}</div>` : "") + "</div></div>"
      + (foot ? `<div class="rem-foot">${foot}</div>` : "") + "</div>";
  }
  function snoozeOptions(now) {
    now = now || stamp();
    const h = +now.slice(11, 13), m = +now.slice(14, 16), out = [["10m", "In 10 minutes"], ["1h", "In 1 hour"]];
    if (h * 60 + m < 18 * 60 + 30) out.push(["evening", "This evening, 7 pm"]);
    out.push(["morning", h < 4 ? "This morning, 9 am" : "Tomorrow, 9 am"]);
    return out;
  }

  const CID = "reminders";
  const CHAT = {
    reminders: { hello: "Moo's reminders and birthdays show up here. To set one, tell her in any chat.",
                 bar: "To set a reminder, tell Moo in any chat <i>(kal 10 baje yaad dila dena…)</i>",
                 soon: "The next 48 hours: her plans with a reminder, and what you snoozed." },
    pulse: { hello: "Your Pulse due dates show up here on work days: today, overdue, moved and new.",
             bar: "Your Pulse due dates, on work days", soon: "The next 48 hours: the Pulse cards you snoozed." },
    gmail: { hello: "Mail that needs you shows up here: important, unread, from a person. Company and automated mail stays out. Moo only reads.",
             bar: "Important mail from people · Moo only reads; read it in Gmail and the card closes",
             soon: "The next 48 hours: the mail cards you snoozed." },
  };
  const sig = c => (c ? [c.state, c.done_at, c.until, c.stopped].join("|") : "");
  const titleOf = cid => { const c = (S.chats || []).find(x => x.id === cid); return c ? c.title : ""; };
  const isRem = m => !!(m && (m.id === CID || m.mode === "reminders"));
  const curId = () => (S.cur && isRem(S.cur.meta) ? S.cur.meta.id : CID);
  const words = cid => CHAT[cid] || CHAT[CID];
  function why(x) {
    try { const j = JSON.parse(x.message); return j.detail || x.message; } catch (e) { return (x && x.message) || "Couldn't reach Moo."; }
  }
  function cardEl(t) {
    const el = document.createElement("div");
    el.className = "row moo rem-row";
    el.dataset.i = t.i; el.dataset.card = "reminder"; el.dataset.sig = sig(t.card);
    el.innerHTML = cardHtml(t, { title: titleOf });
    el.addEventListener("click", e => tap(e, el));
    return el;
  }
  const turnOf = el => { const i = Number(el.dataset.i); return S.cur && isRem(S.cur.meta) ? S.cur.turns.find(x => x.i === i && x.card) : null; };
  function tap(e, el) {
    const a = e.target.closest("[data-rem]");
    if (!a || S.sel) return;
    const t = turnOf(el); if (!t) return;
    const what = a.dataset.rem;
    if (what === "menu") { opts(a, el, t); return; }
    if (what === "stop") { send("/api/reminders/stop", t, {}); return; }
    send("/api/reminders/act", t, what === "snooze" ? { act: "snooze", opt: a.dataset.opt } : { act: what });
  }
  function opts(a, el, t) {
    const card = el.querySelector(".rem-card"), had = card.querySelector(".rem-opts");
    if (had) { had.remove(); a.setAttribute("aria-expanded", "false"); return; }
    const c = t.card || {}, box = document.createElement("div");
    box.className = "rem-opts"; box.setAttribute("role", "menu");
    box.innerHTML = snoozeOptions().map(([v, l]) => `<button type="button" role="menuitem" data-rem="snooze" data-opt="${v}">${l}</button>`).join("")
      + (c.src === "moo" && c.repeat && !c.stopped ? '<button type="button" role="menuitem" class="danger" data-rem="stop">Stop repeating</button>' : "");
    card.appendChild(box); a.setAttribute("aria-expanded", "true");
  }
  async function send(path, t, body) {
    const cid = S.cur && S.cur.meta.id;
    let r;
    try { r = await api(path, { method: "POST", body: Object.assign({ chat: cid, index: t.i, t: t.t, content: t.content }, body) }); }
    catch (x) {
      if (/"stale"/.test(String(x && x.message))) { toast("That card moved. Here it is again."); if (cid) refreshOpen(cid); }
      else toast(why(x));
      return;
    }
    if (!r || !r.turn || !S.cur || S.cur.meta.id !== cid) return;
    t.card = r.turn.card;
    const el = document.querySelector(`#messages .thread > [data-i="${t.i}"]`);
    if (el && el.dataset.card === "reminder") el.replaceWith(cardEl(t));
    if (typeof r.open === "number") counted(r.open, cid);
  }
  function counted(n, cid) {
    if (S.cur && isRem(S.cur.meta) && S.cur.meta.id === cid) S.cur.meta.open = n;
    const c = (S.chats || []).find(x => x.id === cid); if (c) c.open = n;
    renderList();
  }
  function sync(cur) {
    if (!cur || !isRem(cur.meta)) return;
    const th = document.querySelector("#messages .thread"); if (!th) return;
    for (const t of cur.turns) {
      if (!t.card) continue;
      const el = th.querySelector(`:scope > [data-i="${t.i}"]`);
      if (el && el.dataset.card === "reminder" && el.dataset.sig !== sig(t.card)) el.replaceWith(cardEl(t));
    }
  }
  function hello(th) {
    const m = (S.cur && S.cur.meta) || {};
    th.innerHTML = `<div class="hello"><h1 style="font-size:28px">${esc(m.title || "Reminders")}</h1><p class="sub">${esc(words(curId()).hello)}</p></div>`;
    return true;
  }
  function foot(m) {
    const wrap = document.querySelector(".composer-wrap"); if (!wrap) return;
    let f = wrap.querySelector(".rem-bar");
    if (!isRem(m)) { if (f) f.remove(); return; }
    if (f && f.dataset.chat === m.id) return;
    if (f) f.remove();
    f = document.createElement("div"); f.className = "rem-bar"; f.dataset.chat = m.id;
    f.innerHTML = `<p>${words(m.id).bar}</p><button type="button" class="rem-pill">Coming up</button>`;
    f.querySelector("button").addEventListener("click", soon);
    wrap.prepend(f);
  }
  async function soon() {
    const cid = curId();
    let d; try { d = await api("/api/reminders?chat=" + encodeURIComponent(cid)); } catch (x) { toast(why(x)); return; }
    const today = stamp().slice(0, 10);
    const at = s => { const n = isDay(ymd(s)) ? days(today, ymd(s)) : 0; return (n === 0 ? "Today " : n === 1 ? "Tomorrow " : dayName(ymd(s)) + " ") + hm(s); };
    const rows = (d.upcoming || []).map(u => `<li><b>${esc(u.title || "Reminder")}</b> <span class="lt-src">${esc(at(u.at))}${u.kind === "snooze" ? " · snoozed" : u.when ? " · " + esc(u.when) : ""}</span></li>`).join("");
    sheet(`<h3>Coming up</h3><p class="sub">${esc(words(cid).soon)}</p>
      ${rows ? `<ul class="mem-list rem-soon">${rows}</ul>` : '<p class="empty-note">Nothing in the next 48 hours.</p>'}
      <div class="row-actions">${cid === CID ? '<button type="button" class="btn ghost" id="remPlans">All plans ›</button>' : ""}<button type="button" class="btn ghost" data-close>Close</button></div>`,
      b => { const p = b.querySelector("#remPlans"); if (p) p.addEventListener("click", () => openRemembers("plans")); });
  }
  async function doneAll() {
    const cid = curId();
    let r; try { r = await api("/api/reminders/done-all", { method: "POST", body: { chat: cid } }); } catch (x) { toast(why(x)); return; }
    closeSheet();
    toast(r.done ? r.done + (r.done === 1 ? " card done." : " cards done.") : "Nothing open.");
    if (S.cur && isRem(S.cur.meta)) await refreshOpen(S.cur.meta.id);
    counted(0, cid);
  }
  async function sources() {
    let d; try { d = await api("/api/reminders"); } catch (x) { toast(why(x)); return; }
    const s = d.sources || {};
    const sw = (k, label, sub) => `<button type="button" class="rem-sw" data-src="${k}" role="switch" aria-checked="${!!s[k]}"><span><b>${label}</b><small>${sub}</small></span><i aria-hidden="true"></i></button>`;
    const gm = s.gmail_connected ? sw("gmail", "Gmail", "Important mail from people, in the Gmail chat; Moo only reads")
      : '<div class="rem-sw" aria-disabled="true"><span><b>Gmail</b><small>Not connected · run tools\\gmail_login.py on the PC</small></span></div>';
    sheet(`<h3>Sources</h3><p class="sub">What Moo posts as cards. Her own reminders always show up in Reminders.</p>
      <div class="rem-sws">${sw("pulse", "Pulse", "Your due dates in the Pulse chat: today, overdue, moved and new")}${sw("birthdays", "Birthdays", "People in your life, in Reminders; your own days stay in Moo 💕")}
      ${gm}</div>
      <div class="row-actions"><button type="button" class="btn ghost" data-close>Done</button></div>`, b => {
      b.querySelectorAll("[data-src]").forEach(x => x.addEventListener("click", async () => {
        const on = x.getAttribute("aria-checked") !== "true";
        try { const r = await api("/api/reminders/sources", { method: "POST", body: { [x.dataset.src]: on } }); x.setAttribute("aria-checked", String(!!(r.sources || {})[x.dataset.src])); }
        catch (e) { toast(why(e)); }
      }));
    });
  }
  function menu(m) {
    if (!isRem(m)) return false;
    const n = Number(m.open) || 0, count = (S.cur && S.cur.turns.length) || 0;
    const items = [["soon", ICON.layers, "Coming up", "the next 48 hours"], ["all", ICON.check, "Mark all done", n + " open"],
                   ["src", ICON.globe, "Sources", "Pulse, birthdays, Gmail"], ["select", ICON.box, "Select messages", "to delete some"]];
    const sub = (n ? n + " open" : "All done") + " · " + count + (count === 1 ? " card" : " cards");
    let html;
    if (MooBoot.ui === "v2") {
      const pic = MooBoot.call("MooUI", "avatar", m) || "";
      const av = window.MooAv && MooAv.sheet ? `<button type="button" class="v2-cs-av" data-rm="av" aria-label="Change the picture">${pic}</button>` : `<span class="v2-cs-av">${pic}</span>`;
      html = `<div class="v2-cs"><div class="v2-cs-top">${av}<h3>${esc(m.title || "Reminders")}</h3><p class="sub">${esc(sub)}</p></div><div class="v2-group">`
        + items.map(([k, ic, l, s]) => `<button type="button" class="v2-item" data-rm="${k}">${ic}<span><b>${l}</b><small class="meta">${esc(s)}</small></span></button>`).join("")
        + '</div><div class="row-actions"><button type="button" class="btn ghost" data-close>Close</button></div></div>';
    } else {
      html = `<h3>${esc(m.title || "Reminders")}</h3><p class="sub">${esc(sub)}</p><div class="menu">`
        + items.map(([k, ic, l, s]) => `<button type="button" data-rm="${k}">${ic}${l}<span class="meta">${esc(s)}</span></button>`).join("") + "</div>";
    }
    sheet(html, b => {
      b.querySelectorAll("[data-rm]").forEach(x => x.addEventListener("click", () => {
        const k = x.dataset.rm;
        if (k === "soon") soon();
        else if (k === "all") doneAll();
        else if (k === "src") sources();
        else if (k === "select") { closeSheet(); startSelect(); }
        else if (k === "av" && window.MooAv && MooAv.sheet) MooAv.sheet("chat", m.id);
      }));
    });
    return true;
  }

  window.MooRem = { cardHtml, snoozeOptions, stamp, cardEl, sync, hello, foot, menu, soon, sources };
})();
