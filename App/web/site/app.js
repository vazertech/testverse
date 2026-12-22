"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const S = { chats: [], cur: null, draft: null, streaming: false, audio: new Audio(), playing: null, rec: null, filter: "", attach: [] };
const HEART = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 90C20 68 4 50 4 31 4 17 15 6 29 6c9 0 16 5 21 13 5-8 12-13 21-13 14 0 25 11 25 25 0 19-16 37-46 59z"/></svg>';
const ICON = {
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 3.5h2.6l1.5 4-2 1.3a11.5 11.5 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M9 4h6l-1 5 3 3v2h-4v6l-1 1-1-1v-6H7v-2l3-3z"/></svg>',
  smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.2 4.2 0 0 0 7 0"/><circle cx="9.3" cy="10" r=".6"/><circle cx="14.7" cy="10" r=".6"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 9a4 4 0 0 1 0 6M18.8 6.7a7.3 7.3 0 0 1 0 10.6"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7M10.5 10.5v6M13.5 10.5v6"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></svg>',
  brain: '<svg viewBox="0 0 24 24"><path d="M9.5 4.5a3 3 0 0 0-3 3v.2A3 3 0 0 0 5 13a3 3 0 0 0 2 4.8 3 3 0 0 0 5 .7V6.5a2 2 0 0 0-2.5-2zM14.5 4.5a3 3 0 0 1 3 3v.2A3 3 0 0 1 19 13a3 3 0 0 1-2 4.8 3 3 0 0 1-5 .7"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><path d="m12 4 8 4.5-8 4.5-8-4.5zM4 12.5l8 4.5 8-4.5M4 16.5 12 21l8-4.5"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M5 9.5v5h3.5L13 18V6L8.5 9.5zM16.5 9a4 4 0 0 1 0 6"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2h-14zM10 20.5a2.2 2.2 0 0 0 4 0"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M4.5 19.5h4l10-10-4-4-10 10zM13 7l4 4"/></svg>',
  box: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="4" rx="1.5"/><path d="M5.5 9v9a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h9"/></svg>',
  playFill: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',
  pauseFill: '<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
};

async function api(path, opts = {}) {
  const chatRead = S.chatRead || (S.chatRead = new Map());
  const read = !opts.method && /^\/api\/chats\/[^/?]+$/.test(path) ? (chatRead.get(path) || 0) + 1 : 0;
  if (read) chatRead.set(path, read);
  const o = { method: opts.method || "GET", headers: {} };
  if (opts.body !== undefined) { o.headers["Content-Type"] = "application/json"; o.body = JSON.stringify(opts.body); }
  const r = await fetch(path, o).catch(e => { MooBoot.call("MooUI", "net", path, 0); throw e; });
  MooBoot.call("MooUI", "net", path, r.status);
  if (!r.ok) throw Object.assign(new Error((await r.text()) || String(r.status)), { status: r.status });
  const data = await r.json();
  if (read && read !== chatRead.get(path)) throw Object.assign(new Error("Stale chat response"), { stale:true });
  return data;
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function inline(s) {
  return s.replace(/`([^`\n]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/(^|[^_\w])_([^_\n]+)_(?!\w)/g, "$1<em>$2</em>");
}
function md(src) {
  const out = []; let para = [], list = null, quote = [], code = null;
  const fp = () => { if (para.length) { out.push("<p>" + para.map(l => inline(esc(l))).join("<br>") + "</p>"); para = []; } };
  const fl = () => { if (list) { out.push(`<${list.t}>` + list.items.map(i => "<li>" + inline(esc(i)) + "</li>").join("") + `</${list.t}>`); list = null; } };
  const fq = () => { if (quote.length) { out.push("<blockquote>" + quote.map(l => inline(esc(l))).join("<br>") + "</blockquote>"); quote = []; } };
  for (const raw of String(src || "").replace(/\r/g, "").split("\n")) {
    if (code !== null) { if (/^\s*```/.test(raw)) { out.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>"); code = null; } else code.push(raw); continue; }
    if (/^\s*```/.test(raw)) { fp(); fl(); fq(); code = []; continue; }
    const l = raw.trimEnd(); let m;
    if (!l.trim()) { fp(); fl(); fq(); continue; }
    if ((m = l.match(/^\s*>\s?(.*)$/))) { fp(); fl(); quote.push(m[1]); continue; }
    fq();
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) { fp(); fl(); out.push("<hr>"); continue; }
    if ((m = l.match(/^\s*#{1,6}\s+(.*)$/))) { fp(); fl(); out.push("<h4>" + inline(esc(m[1])) + "</h4>"); continue; }
    if ((m = l.match(/^\s*[-*•]\s+(.*)$/))) { fp(); if (!list || list.t !== "ul") { fl(); list = { t: "ul", items: [] }; } list.items.push(m[1]); continue; }
    if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { fp(); if (!list || list.t !== "ol") { fl(); list = { t: "ol", items: [] }; } list.items.push(m[1]); continue; }
    if (list && /^\s{2,}\S/.test(raw)) { list.items[list.items.length - 1] += " " + l.trim(); continue; }
    fl(); para.push(l);
  }
  if (code !== null) out.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>");
  fp(); fl(); fq();
  return out.join("");
}
const pad = n => String(n).padStart(2, "0");
function nowStr() { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; }
function hhmm(t) { return t && t.length >= 16 ? t.slice(11, 16) : ""; }
function when(t) {
  if (!t) return "";
  const d = new Date(t.replace(" ", "T")), n = new Date();
  const days = Math.round((new Date(n.toDateString()) - new Date(d.toDateString())) / 864e5);
  if (days <= 0) return hhmm(t);
  if (days === 1) return "Yesterday";
  if (days < 7) return d.toLocaleDateString(undefined, { weekday: "short" });
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
S.youName = (() => { try { return localStorage.getItem("moo-you-name") || "Boo"; } catch (e) { return "Boo"; } })();
function setYouName(n) {
  const v = String(n || "").trim() || "Boo";
  if (v === S.youName) return;
  S.youName = v;
  try { localStorage.setItem("moo-you-name", v); } catch (e) { /* this page only */ }
}
window.MooYou = { name: () => S.youName, set: setYouName };
function greeting() { const h = new Date().getHours(); return h < 5 ? "Still up, Boo?" : h < 12 ? "Good morning, Boo" : h < 17 ? "Hi Boo" : h < 22 ? "Good evening, Boo" : "Late night, Boo?"; }
let toastT;
function toast(text) { const t = $("#toast"); t.textContent = text; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600); }
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
function visible() {
  return document.hidden ? new Promise(res => { const f = () => { if (!document.hidden) { document.removeEventListener("visibilitychange", f); res(); } }; document.addEventListener("visibilitychange", f); }) : Promise.resolve();
}
function watchStream(reader) {
  const w = { cut: false, last: Date.now() }, slept = { v: false };
  const drop = () => { w.cut = true; reader.cancel().catch(() => {}); };
  const onVis = () => {
    if (document.hidden) { slept.v = true; return; }
    if (!slept.v) return;
    slept.v = false; const woke = Date.now();
    if (woke - w.last > 1500) setTimeout(() => { if (!w.cut && !w.stopped && w.last < woke) drop(); }, 6000);
  };
  document.addEventListener("visibilitychange", onVis);
  const t = setInterval(() => { if (!document.hidden && Date.now() - w.last > 30000) drop(); }, 5000);
  w.tick = () => { w.last = Date.now(); };
  w.stop = () => { w.stopped = true; clearInterval(t); document.removeEventListener("visibilitychange", onVis); };
  return w;
}
async function readOn(url, turn, count, pump, status) {
  for (let k = 0; k < 30; k++) {
    await visible();
    if (status) status("Reconnecting… she kept going while you were away");
    try {
      const r = await fetch(`${url}?since=${count()}&turn=${encodeURIComponent(turn)}`, { cache: "no-store" });
      if (r.status === 404) return "gone";
      if (!r.ok) throw new Error("HTTP " + r.status);
      if (status) status("");
      await pump(r);
      return true;
    } catch (e) { await new Promise(res => setTimeout(res, Math.min(1000 * (k + 1), 5000))); }
  }
  return false;
}
const narrow = () => window.matchMedia("(max-width: 859px)").matches;
const fine = () => window.matchMedia("(pointer: fine)").matches;

function openSide() { $("#side").classList.add("open"); $("#scrim").hidden = false; }
function closeSide() { $("#side").classList.remove("open"); $("#scrim").hidden = true; }
$("#sideOpen").onclick = openSide; $("#sideClose").onclick = closeSide; $("#scrim").onclick = closeSide;
$("#newBtn").onclick = () => { closeSide(); location.hash = "#/new"; };
$("#todayBtn").onclick = () => { closeSide(); openToday(); };
$("#knowsBtn").onclick = () => { closeSide(); openProfile(); };
$("#deskBtn").onclick = async () => {
  closeSide();
  try { const m = await api("/api/memory-chat", { method: "POST" }); await loadChats(); location.hash = "#/c/" + encodeURIComponent(m.id); }
  catch (e) { toast("Couldn't open it: " + e.message); }
};
$("#remBtn").onclick = () => { closeSide(); openRemembers(); };
$("#learnedBtn").onclick = () => { closeSide(); openLearned(); };
$("#wordBtn").onclick = () => { closeSide(); learnWord(); };
$("#callBtn").onclick = () => openCall();
$("#profileBtn").onclick = () => { closeSide(); openProfile(); };
$("#search").oninput = e => { S.filter = e.target.value; renderList(); };

async function loadChats() {
  const st = await api("/api/state" + hint());
  S.photo = st.photo || ""; S.chats = st.chats; S.model = st.model; S.search = !!st.search; S.searchProvider = st.search_provider || ""; S.searchAuto = !!st.search_auto; $("#learnedLabel").textContent = st.learned ? String(st.learned) : "";
  st.chats.forEach(c => { if (!S.known[c.id] && !(S.cur && S.cur.meta.id === c.id)) S.known[c.id] = known(c); });
  $("#modelLabel").textContent = st.model || "";
  paintInbox(st.memory);
  renderList();
}
function paintInbox(m) { const n = (m && m.inbox) || 0; const l = $("#inboxLabel"); l.textContent = n ? String(n) : ""; l.title = n ? n + " things she noticed wait for your OK" : ""; }
S.known = {};
const known = c => ({ count: c.count || 0, calls: c.calls || 0, dur: c.last_dur ?? null, rev: c.rev || 0 });
const shows = cur => ({ count: cur.turns.reduce((m, t) => Math.max(m, t.i + 1), 0), calls: cur.meta.calls || 0,
                        dur: cur.meta.last_dur ?? null, rev: cur.meta.rev || 0 });
const differs = (a, b) => a.count !== b.count || a.calls !== b.calls || a.dur !== b.dur || a.rev !== b.rev;
const watching = () => !document.hidden && (document.hasFocus() || matchMedia("(pointer: coarse)").matches);
function looking() { return S.cur && watching() ? S.cur.meta.id : ""; }
function hint() { const id = looking(), dev = MooBoot.call("MooBoot", "dev"); return "?vis=" + (watching() ? 1 : 0) + (id ? "&chat=" + encodeURIComponent(id) : "") + (dev ? "&dev=" + encodeURIComponent(dev) : ""); }
function unreadOf(c) { return looking() === c.id ? 0 : (c.unread || 0); }
const voiceOf = t => [t.audio || "", ...(t.parts || []).map(p => (p && p.audio) || "")].join(",");
function diffTurns(have, fresh) {
  const sig = t => t.role + "|" + (t.kind === "gif" ? "gif" : t.content || "");
  const old = new Map(have.filter(t => t.i >= 0).map(t => [t.i, t]));
  let top = -1; old.forEach((t, i) => { if (i > top) top = i; });
  const add = [], change = [];
  for (const t of fresh) {
    if (t.i > top) { add.push(t); continue; }
    const o = old.get(t.i);
    if (!o || sig(o) !== sig(t)) return { reset: true, add: [], change: [] };
    if (voiceOf(o) !== voiceOf(t)) change.push(t);
  }
  if (top >= 0 && (!fresh.length || fresh[fresh.length - 1].i < top)) return { reset: true, add: [], change: [] };
  return { reset: false, add, change };
}
async function refreshOpen(id) {
  let fresh; try { fresh = await api("/api/chats/" + encodeURIComponent(id)); } catch (e) { return false; }
  if (!S.cur || S.cur.meta.id !== id || S.streaming) return true;
  const d = diffTurns(S.cur.turns, fresh.turns), had = S.cur.meta.calls || 0, calls = fresh.meta.calls || 0;
  S.known[id] = known(fresh.meta);
  if (calls > had && (fresh.calls || []).slice(had - calls).some(c => c.who === "her" && c.status === "missed"))
    notify(fresh.meta, { content: "📞 Missed voice call" }, false, "📞 Missed call from Moo");
  if (calls !== had || d.reset || !S.cur.turns.some(t => t.i >= 0)) { S.cur = fresh; renderMessages(); return true; }
  const first = fresh.turns.length ? fresh.turns[0].i : Infinity, th = thread();
  const old = new Map(S.cur.turns.filter(t => t.i >= 0).map(t => [t.i, t]));
  const drawn = t => old.has(t.i) ? Object.assign(old.get(t.i), t) : t;
  fresh.turns = S.cur.turns.filter(t => t.i >= 0 && t.i < first).concat(fresh.turns.map(drawn));
  S.cur = fresh;
  const hers = (el, t) => { if (t.role !== "user") $$(".vn", el).forEach(v => v.classList.add("unread")); return el; };
  for (const c of d.change) {
    const t = drawn(c), el = th.querySelector(`:scope > [data-i="${t.i}"]`);
    if (el && !(S.playing && el.contains(S.playing))) el.replaceWith(hers(msgEl(t), t));
  }
  for (const t of d.add) { const el = hers(msgEl(t), t); el.classList.add("pop"); th.appendChild(el); }
  if (d.add.length) toBottom(true);
  return true;
}
async function markSeen() {
  const cur = S.cur; if (!cur || !watching() || S.streaming) return;
  const id = cur.meta.id, c = S.chats.find(x => x.id === id), { count, calls, rev } = shows(cur);
  if (c && (c.seen || 0) >= count && (c.seen_calls || 0) >= calls) return;
  try {
    const r = await api(`/api/chats/${encodeURIComponent(id)}/seen`, { method: "POST", body: { count, calls, rev } });
    if (c) Object.assign(c, { seen: r.seen, seen_calls: r.seen_calls, unread: r.unread });
  } catch (e) { /* the next poll marks it */ }
}
function afterReply(cid, cur) {
  const here = S.cur && S.cur.meta.id === cid, k = S.known[cid], s = shows(cur);
  if (!here) S.known[cid] = k ? Object.assign({}, k, { count: Math.max(k.count, s.count) }) : s;
  return (here ? refreshOpen(cid) : Promise.resolve()).then(() => loadChats()).then(markSeen).catch(() => {});
}
let polling = false;
async function poll() {
  if (S.streaming || polling) return;
  polling = true;
  try { await pollOnce(); } finally { polling = false; }
}
async function pollOnce() {
  let st;
  try { st = await api("/api/state" + hint()); } catch (e) { return; }
  if (S.streaming) return;
  S.chats = st.chats;
  for (const c of st.chats) {
    const open = S.cur && S.cur.meta.id === c.id;
    const was = open ? shows(S.cur) : S.known[c.id], now = known(c);
    S.known[c.id] = now;
    if (!was) continue;
    const more = now.count > was.count, call = now.calls > was.calls;
    if (open && differs(was, now) && !(await refreshOpen(c.id))) { S.known[c.id] = was; continue; }
    if (more && c.last_role !== "user") {
      const daily = c.id === "daily", rem = /^⏰/.test(c.preview || "");
      notify(c, { content: c.preview }, false, daily ? "Your daily update is here ☀️" : rem ? "⏰ " + (c.preview || "").slice(2, 90) : null);
    }
    if (call && !open && /Missed/.test(c.preview || "")) notify(c, { content: c.preview }, false, "📞 Missed call from Moo");
  }
  await markSeen();
  renderList();
}
setInterval(poll, 15000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) poll(); });
window.addEventListener("focus", () => { markSeen().then(renderList); });
function pinFirst(list) { return list.filter(c => c.mode === "reminders").concat(list.filter(c => c.mode !== "reminders")); }
function newest(list = S.chats) { return list.find(c => c.mode !== "reminders") || null; }
function renderList() {
  const ul = $("#chatList"), f = S.filter.toLowerCase();
  const items = pinFirst(S.chats.filter(c => !f || (c.title + " " + (c.preview || "") + " " + (c.topic || "")).toLowerCase().includes(f)));
  if (!items.length) ul.innerHTML = `<li class="empty-list">${f ? "No chat matches." : "No chats yet."}</li>`;
  else ul.innerHTML = items.map(c => `
    <li class="chat-li${S.cur && S.cur.meta.id === c.id ? " active" : ""}${unreadOf(c) ? " unread" : ""}${c.mode === "reminders" ? " pinned" : ""}" data-id="${esc(c.id)}" tabindex="0" role="button" title="${esc(c.preview || c.title)}">
      <span class="dot ${c.mode === "topic" ? "topic" : c.mode === "memory" ? "memory" : c.mode === "reminders" ? "rem" : "talk"}"></span><span class="t">${esc(c.title)}</span><span class="w">${c.mode === "reminders" ? ICON.pin + esc(c.open ? c.open + " open" : when(c.updated)) : esc(when(c.updated))}</span>
    </li>`).join("");
  MooBoot.call("MooRem", "sync", S.cur);
  MooBoot.call("MooPush", "badge", S.chats.reduce((n, c) => n + unreadOf(c), 0));
  MooBoot.call("MooUI", "list", items);
}
$("#chatList").addEventListener("click", e => { const li = e.target.closest(".chat-li"); if (li) { closeSide(); go(li.dataset.id); } });
$("#chatList").addEventListener("keydown", e => { const li = e.target.closest(".chat-li"); if (li && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); closeSide(); go(li.dataset.id); } });

async function loadWordsLabel() {
  try { const t = await api("/api/today"); if (t.word_list && t.word_list.length) $("#wordsLabel").textContent = t.word_list.slice(0, 2).join(", "); }
  catch (e) { /* the label stays empty */ }
}

function go(id) { location.hash = id ? "#/c/" + encodeURIComponent(id) : ""; }
async function route() {
  if (MooBoot.call("MooUI", "route")) return;
  const m = location.hash.match(/^#\/c\/(.+)$/);
  if (m) await openChat(decodeURIComponent(m[1]));
  else if (location.hash === "#/new" || !newest()) openDraft();
  else { const c = newest(); history.replaceState(null, "", "#/c/" + encodeURIComponent(c.id)); await openChat(c.id); }
  renderList();
}
window.addEventListener("hashchange", route);

function paintHeader() {
  const m = S.cur && S.cur.meta;
  $("#chatTitle").textContent = m ? m.title : "New chat";
  $("#titleBtn").disabled = !m;
  const tag = $("#modeTag");
  tag.hidden = !(m && (m.mode === "topic" || m.mode === "memory")); tag.textContent = m && m.mode === "memory" ? "Memory" : "Topic";
  const desk = !!(m && m.mode === "memory");
  $("#attachBtn").title = $("#attachBtn").ariaLabel = desk ? "Add a photo, file or link to her memory" : "Send a photo, file or link";
  $("#memBtn").hidden = !m; $("#menuBtn").hidden = !m;
  const rm = replyMode();
  $$("#modeSeg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === rm)));
  const web = S.search && (m ? m.web : S.draft && S.draft.web);
  const wc = $("#webChip"); wc.classList.toggle("on", !!web); wc.classList.toggle("unset", !S.search);
  $("span", wc).textContent = !S.search ? "Web" : web ? "Web on" : S.searchAuto ? "Web auto" : "Web off";
  wc.title = !S.search ? "Web search isn't set up yet (config.yaml, search:)" : web
    ? "On: she searches every question she has no recent notes for" : S.searchAuto
    ? "Auto: she searches factual questions (AI, news, places…) by herself; tap to search every question" : "Let her search the web in this chat";
  const mode = m ? m.mode : S.draft && S.draft.mode;
  $("#input").placeholder = mode === "topic" ? "Ask anything about " + ((m ? m.topic : S.draft.topic) || "it") + "…" : mode === "memory" ? "Tell her about someone or something, or ask what she remembers…" : (m ? "Reply to Moo…" : "Moo se kuch bhi kaho…");
  $("#main").classList.toggle("draft", !m);
  const rem = !!(m && m.mode === "reminders");
  $("#main").classList.toggle("rem", rem); $("#callBtn").hidden = rem; if (rem) $("#memBtn").hidden = true;
  MooBoot.call("MooRem", "foot", m);
}
$("#webChip").onclick = async () => {
  if (!S.search) { toast("Web search is off. Add a provider and key in config.yaml (see the how-to guide), then restart."); return; }
  if (S.cur) { S.cur.meta = await patchChat({ web: !S.cur.meta.web }); }
  else if (S.draft) S.draft.web = !S.draft.web;
  paintHeader();
};
function replyMode() {
  const m = S.cur && S.cur.meta;
  if (m) return m.reply || (m.voice ? "both" : "text");
  return (S.draft && S.draft.reply) || "mix";
}
$$("#modeSeg button").forEach(b => b.onclick = async () => {
  let m = b.dataset.m;
  if (matchMedia("(max-width: 560px)").matches && b.getAttribute("aria-pressed") === "true")
    m = { mix: "text", text: "voice", voice: "both", both: "mix" }[m] || "mix";
  if (m === "voice") askToNotify();
  if (S.cur) S.cur.meta = await patchChat({ reply: m });
  else if (S.draft) S.draft.reply = m;
  paintHeader();
  toast(m === "mix" ? "Mix: some voice notes, some texts in English." : m === "voice" ? "Voice notes: you'll hear her. Tap Transcribe to read along." : m === "text" ? "Text replies only." : "Text and her voice.");
});

function openDraft() {
  S.cur = null;
  S.draft = S.draft || { mode: "talk", topic: "", reply: "mix", web: false };
  const d = S.draft, box = $("#messages");
  box.innerHTML = `<div class="hello">
      <svg class="big" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 90C20 68 4 50 4 31 4 17 15 6 29 6c9 0 16 5 21 13 5-8 12-13 21-13 14 0 25 11 25 25 0 19-16 37-46 59z"/></svg>
      <h1>${esc(greeting())}</h1>
      <div class="seg" role="group" aria-label="Kind of chat">
        <button data-mode="talk" aria-pressed="${d.mode === "talk"}">${ICON.heart}Just talk</button>
        <button data-mode="topic" aria-pressed="${d.mode === "topic"}">${ICON.spark}Topic chat</button>
      </div>
      <input class="topic-in" id="topicIn" maxlength="80" placeholder="What's it about? e.g. Glen trip, YourToken launch, gym plan" value="${esc(d.topic)}"${d.mode === "topic" ? "" : " hidden"}>
      <p class="sub">${d.mode === "topic" ? "Research or one subject. What you work out stays in this chat's memory." : "Everyday talk. She knows your world; what you say stays in this chat."}</p>
      <div class="chips">${(d.mode === "topic" ? ["Where do we start?", "Explain it simply", "Let's make a plan"] : ["Hi Moo 💕", "Aaj ka din kaisa tha?", "Ek kahani sunao"]).map(c => `<button class="chip">${esc(c)}</button>`).join("")}</div>
    </div>`;
  $$(".seg button", box).forEach(b => b.onclick = () => {
    d.mode = b.dataset.mode; d.reply = d.mode === "talk" ? "both" : "text"; d.web = d.mode === "topic"; openDraft();
    if (d.mode === "topic") $("#topicIn").focus(); else $("#input").focus();
  });
  const ti = $("#topicIn", box); ti.oninput = () => { d.topic = ti.value; paintHeader(); };
  $$(".hello .chip", box).forEach(b => b.onclick = () => send(b.textContent));
  paintHeader(); renderList();
}

async function openChat(id) {
  const nav = S.chatNavigation = (S.chatNavigation || 0) + 1;
  closeDrawer();
  if (S.sel && !(S.cur && S.cur.meta.id === id)) endSelect();
  if (S.cur && S.cur.meta.id === id) { paintHeader(); return; }
  const lv = S.live;
  if (lv && lv.cid === id) {
    reopening = ""; S.draft = null; S.cur = lv.cur;
    setChatStatus(lv.rec() ? "recording…" : "");
    paintHeader(); renderMessages();
    return;
  }
  try {
    const copy = await api("/api/chats/" + encodeURIComponent(id));
    if (nav !== S.chatNavigation || hashChat() !== id || S.streaming && S.live?.cid === id) return;
    S.cur = copy;
  }
  catch (e) {
    if (nav !== S.chatNavigation || hashChat() !== id || e.stale) return;
    if (e.status !== 404) { reopen(id); return; }
    if (MooBoot.call("MooUI", "after", "gone")) return; toast("That chat is gone."); location.hash = "#/new"; return;
  }
  reopening = "";
  S.draft = null;
  setChatStatus("");
  paintHeader();
  renderMessages();
  S.known[id] = known(S.cur.meta);
  markSeen().then(renderList);
  if (S.cur.replying && !S.streaming) awaitReply(id, S.cur.replying.turn);
}
let reopening = "", reopenT = 0;
function hashChat() { const m = location.hash.match(/^#\/c\/(.+)$/); try { return m ? decodeURIComponent(m[1]) : ""; } catch (e) { return ""; } }
function reopen(id) {
  if (reopening !== id) toast("Waiting for network…");
  reopening = id;
  clearTimeout(reopenT);
  reopenT = setTimeout(() => visible().then(() => {
    if (reopening !== id) return;
    if (hashChat() === id && !(S.cur && S.cur.meta.id === id)) openChat(id); else reopening = "";
  }), 3000);
}
async function awaitReply(id, turn) {
  setChatStatus("typing…");
  const dots = msgEl({ i: -2, role: "assistant", content: "", t: nowStr(), kind: "text" });
  thread().appendChild(dots); toBottom(true);
  for (let k = 0; k < 120; k++) {
    await visible();
    await new Promise(res => setTimeout(res, 2000));
    if (!S.cur || S.cur.meta.id !== id || S.streaming) { dots.remove(); return; }
    let c; try { c = await api("/api/chats/" + encodeURIComponent(id)); } catch (e) { continue; }
    if (!c.replying || c.replying.turn !== turn) {
      dots.remove();
      if (S.cur && S.cur.meta.id === id && !S.streaming) { S.cur = c; setChatStatus(""); paintHeader(); renderMessages(); }
      return;
    }
  }
  dots.remove(); setChatStatus("");
}
function thread() { let t = $("#messages .thread"); if (!t) { $("#messages").innerHTML = ""; t = document.createElement("div"); t.className = "thread"; $("#messages").appendChild(t); } return t; }
function nearBottom() { const m = $("#messages"); return m.scrollHeight - m.scrollTop - m.clientHeight < 160; }
function toBottom(force) { const m = $("#messages"); if (force || nearBottom()) m.scrollTop = m.scrollHeight; }
function renderMessages() {
  $("#messages").innerHTML = "";
  const th = thread();
  const calls = [...(S.cur.calls || [])].sort((a,b) => String(a.t).localeCompare(String(b.t)));
  S.cur.turns.sort((a,b) => (a.i < 0 ? Infinity : a.i) - (b.i < 0 ? Infinity : b.i));
  if (!S.cur.turns.length && !calls.length) {
    if (S.cur.meta.mode === "reminders" && MooBoot.call("MooRem", "hello", th)) return;
    const desk = S.cur.meta.mode === "memory";
    th.innerHTML = `<div class="hello"><h1 style="font-size:28px">${esc(S.cur.meta.mode === "topic" ? (S.cur.meta.topic || S.cur.meta.title) : desk ? "Tell me, Boo" : greeting())}</h1><p class="sub">${desk ? "Tell her about the people, dates and things in your lives, change what she knows, or ask what she remembers. It's saved as you say it. Use 📎 for photos, files and links." : "Say something to start."}</p></div>`;
    return;
  }
  let ci = 0;
  const lv = S.live && S.live.cur === S.cur ? S.live : null;
  S.cur.turns.forEach(t => {
    while (ci < calls.length && calls[ci].t <= t.t) th.appendChild(callEl(calls[ci++]));
    if (lv && t === lv.moo) { const el = lv.el(); if (el) th.appendChild(el); return; }
    th.appendChild(msgEl(t));
  });
  while (ci < calls.length) th.appendChild(callEl(calls[ci++]));
  if (lv && lv.rec()) th.appendChild(lv.rec());
  if (S.sel) paintSel();
  renderChips();
  requestAnimationFrame(() => toBottom(true));
}
function partIsVoice(t, k) {
  const p = (t.parts || [])[k] || {};
  return t.kind === "voice" || (t.kind === "mix" && p.kind === "voice");
}
function partsEl(t) {
  const g = document.createElement("div");
  g.className = "group"; g.dataset.i = t.i;
  const n = t.parts.length, voiceKind = t.kind === "voice", mixed = t.kind === "mix";
  t.parts.forEach((p, k) => {
    const el = document.createElement("div"), last = k === n - 1, pv = partIsVoice(t, k);
    el.className = "row moo part" + (k ? " cont" : ""); el.dataset.i = t.i; el.dataset.part = k;
    const show = `<button class="act showtext" aria-label="Transcribe what she said">${ICON.text}<span>Transcribe</span></button>`;
    const acts = !last ? (mixed && pv ? `<div class="acts">${show}</div>` : "")
      : voiceKind || (mixed && pv)
      ? `<div class="acts">${show}<button class="act copy" aria-label="Copy">${ICON.copy}</button><span class="time">${esc(hhmm(t.t))}</span><span class="vs" hidden></span></div>`
      : mixed
      ? `<div class="acts"><button class="act copy" aria-label="Copy">${ICON.copy}</button><span class="time">${esc(hhmm(t.t))}</span><span class="vs" hidden></span></div>`
      : `<div class="acts"><button class="act listen" aria-label="Listen to her voice">${ICON.play}<span>Listen</span></button>
         <button class="act copy" aria-label="Copy">${ICON.copy}</button><span class="time">${esc(hhmm(t.t))}</span><span class="vs" hidden></span></div>`;
    el.innerHTML = `<div class="av">${k ? "" : HEART}</div><div class="body">${pv ? '<div class="vn-slot"></div>' : ""}<div class="md${pv ? " folded" : ""}"></div>${pv || mixed ? "" : '<div class="pv"></div>'}${acts}</div>`;
    $(".md", el).innerHTML = md(p.text || "");
    if (!pv && isJumbo(p.text)) $(".md", el).classList.add("jumbo");
    g.appendChild(el);
    paintPart(g, t, k);
    if (mixed && pv) {
      const b = $(".showtext", el);
      if (b) b.onclick = () => { const f = $(".md", el).classList.toggle("folded"); $("span", b).textContent = f ? "Transcribe" : "Hide transcript"; };
    }
  });
  const lastRow = g.lastElementChild;
  if (t.sources && t.sources.length) showSources(lastRow, t.sources);
  if (t.assets && t.assets.length) $(".md", lastRow).after(assetsEl(t.assets));
  const lr = $(".listen", lastRow); if (lr) lr.onclick = () => startSeq(t, 0);
  const st = $(".showtext", lastRow);
  if (st && !mixed) st.onclick = () => {
    const f = !$$(".md", g)[0].classList.contains("folded");
    $$(".md", g).forEach(m => m.classList.toggle("folded", f));
    $(".showtext span", lastRow).textContent = f ? "Transcribe" : "Hide transcript";
    const src = $(".sources", g); if (src) src.classList.toggle("folded", f);
  };
  $(".copy", lastRow).onclick = async () => {
    try { await navigator.clipboard.writeText(t.content); const b = $(".copy", lastRow); b.innerHTML = ICON.check; setTimeout(() => { b.innerHTML = ICON.copy; }, 1400); }
    catch (e) { toast("The browser blocked copying."); }
  };
  MooBoot.call("MooHold", "badge", g, t);
  return g;
}
function partRow(t, k) { return $(`#messages .row[data-i="${t.i}"][data-part="${k}"]`); }
function partBtn(t, k) { const r = partRow(t, k); return r && ($(".vn-play", r) || $(".pill-play", r)); }
function paintPart(g, t, k) {
  const row = $(`.row[data-part="${k}"]`, g); if (!row) return;
  const p = t.parts[k] || {};
  if (partIsVoice(t, k)) {
    const waiting = t.rendering && !p.audio && !p.failed;
    voiceNote(row, { audio: p.audio, peaks: p.peaks, dur: p.dur, content: waiting ? "" : (p.text || "x") },
              waiting ? "recording" : undefined);
    const b = $(".vn-play", row);
    if (b) b.onclick = () => { b.closest(".vn")?.classList.remove("unread"); startSeq(t, k); };
    return;
  }
  const pv = $(".pv", row); if (!pv) return;
  if (p.audio) {
    pv.innerHTML = `<button class="pill-play" data-dur="${p.dur || 0}" aria-label="Play this part">${ICON.playFill}<span>${clock(p.dur)}</span></button>`;
    $(".pill-play", pv).onclick = () => startSeq(t, k);
  } else pv.innerHTML = t.rendering && !p.failed ? '<span class="pill-rec"><span class="bars"><i></i><i></i><i></i></span></span>' : "";
}
function repaintPart(t, k) { const r = partRow(t, k); if (r) paintPart(r.closest(".group"), t, k); }
function startSeq(t, k) {
  S.seq = { t, k, wait: false };
  const p = t.parts[k];
  if (p && p.audio) { playUrl(p.audio, partBtn(t, k), true); return; }
  if (t.rendering && !(p && p.failed)) { S.seq.wait = true; return; }
  requestPart(t, k).then(ok => { if (ok && S.seq && S.seq.t === t && S.seq.k === k) playUrl(t.parts[k].audio, partBtn(t, k), true); });
}
async function requestPart(t, k) {
  const b = partBtn(t, k); if (b) b.classList.add("busy");
  try {
    const r = await api(`/api/chats/${encodeURIComponent(S.cur.meta.id)}/speak`, { method: "POST", body: { index: t.i, part: k } });
    Object.assign(t.parts[k], { audio: r.url, peaks: r.peaks, dur: r.dur }); repaintPart(t, k); return true;
  } catch (e) { toast("Her voice didn't render this time."); return false; }
}
const PART_GAP_MS = 1000;
S.audio.addEventListener("ended", () => {
  const q = S.seq; if (!q) return;
  let n = q.k + 1;
  while (q.t.kind === "mix" && n < q.t.parts.length && !partIsVoice(q.t, n)) n++;
  if (n >= q.t.parts.length) { S.seq = null; return; }
  q.k = n;
  setTimeout(() => {
    if (S.seq !== q || q.k !== n) return;
    const p = q.t.parts[n];
    if (p.audio) playUrl(p.audio, partBtn(q.t, n), true);
    else if (q.t.rendering && !p.failed) q.wait = true;
    else requestPart(q.t, n).then(ok => { if (ok && S.seq === q && q.k === n) playUrl(q.t.parts[n].audio, partBtn(q.t, n), true); });
  }, PART_GAP_MS * (0.85 + 0.3 * Math.random()));
});
function callLen(s) { s = Math.round(s || 0); return s < 60 ? s + " sec" : Math.round(s / 60) + " min"; }
function callEl(c) {
  const el = document.createElement("div"), mine = c.who === "him", ok = c.status === "answered";
  el.className = "row call-row " + (mine ? "me" : "moo");
  el.dataset.t = c.t;
  const label = ok ? "Voice call" : mine ? (c.status === "busy" ? "Moo was busy" : "Call not answered")
    : c.status === "declined" ? "Declined call" : "Missed voice call";
  const sub = [(mine ? "↗ " : "↙ ") + (c.via === "phone" ? "Linphone" : "Moo app"), ok ? callLen(c.secs) : "", hhmm(c.t)].filter(Boolean).join(" · ");
  el.innerHTML = `${mine ? "" : `<div class="av">${HEART}</div>`}<button class="call-card${ok ? "" : " missed"}" title="Call Moo">
    <span class="cc-ico">${ICON.phone}</span><span class="cc-txt"><b>${esc(label)}</b><small>${esc(sub)}</small></span></button>`;
  if (c.why && !mine) $(".call-card", el).title = "She called " + c.why;
  $(".call-card", el).onclick = () => openCall();
  return el;
}
function isJumbo(s) {
  const x = String(s || "").trim();
  if (!x || x.length > 24) return false;
  return /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\u200d|\ufe0f|\u20e3|\s)+$/u.test(x) && (x.match(/\p{Extended_Pictographic}/gu) || []).length <= 3;
}
function gifEl(t) {
  const g = t.gif || {}, el = document.createElement("div");
  el.className = "row gif-row " + (t.role === "user" ? "me" : "moo");
  el.dataset.i = t.i;
  const w = Math.min(240, g.w || 200), h = Math.round(w * ((g.h || 200) / (g.w || 200)));
  el.innerHTML = `<div class="av">${HEART}</div><div class="gif-wrap" style="width:${w}px;height:${h}px" title="${esc(g.title || "GIF")}">
    ${g.mp4 ? `<video src="${esc(g.mp4)}" poster="${esc(g.still || "")}" autoplay loop muted playsinline draggable="false"></video>` : `<img src="${esc(g.gif)}" alt="${esc(g.title || "GIF")}" draggable="false">`}
    <span class="gif-tag">GIF</span></div>`;
  const v = $("video", el);
  if (v) $(".gif-wrap", el).onclick = () => { v.paused ? v.play().catch(() => {}) : v.pause(); };
  MooBoot.call("MooHold", "badge", el, t);
  return el;
}
function oldStickerEl(t) {
  const el = document.createElement("div");
  el.className = "row " + (t.role === "user" ? "me" : "moo");
  el.dataset.i = t.i;
  el.innerHTML = t.role === "user" ? '<div class="bubble jumbo"></div>' : `<div class="av">${HEART}</div><div class="body"><div class="md jumbo"></div></div>`;
  $(".bubble, .md", el).textContent = t.content || "🙂";
  return el;
}
function msgEl(t) {
  const rc = t.card && MooBoot.call("MooRem", "cardEl", t); if (rc) return rc;
  if (t.kind === "gif" && t.gif) return gifEl(t);
  if (t.kind === "sticker") return oldStickerEl(t);
  if (t.role !== "user" && t.parts && t.parts.length > 1) return partsEl(t);
  const el = document.createElement("div");
  el.className = "row " + (t.role === "user" ? "me" : "moo");
  el.dataset.i = t.i;
  if (t.role === "user") {
    el.innerHTML = '<div class="bubble"></div>';
    const b = $(".bubble", el);
    el.title = hhmm(t.t);
    if (t.assets && t.assets.length) {
      b.classList.add("media");
      b.appendChild(assetsEl(t.assets));
      if (t.content && t.content.trim() !== "📷") { const c = document.createElement("div"); c.className = "cap"; c.textContent = t.content; b.appendChild(c); }
    } else {
      b.textContent = t.content;
      if (isJumbo(t.content)) b.classList.add("jumbo");
    }
    if (MooBoot.ui === "v2") { const bt = document.createElement("span"); bt.className = "bt"; bt.textContent = hhmm(t.t); ($(".cap", b) || b).appendChild(bt); }
  } else if (t.kind === "voice") {
    el.innerHTML = `<div class="av">${HEART}</div><div class="body"><div class="vn-slot"></div><div class="md folded"></div>
      <div class="acts"><button class="act showtext" aria-label="Transcribe what she said">${ICON.text}<span>Transcribe</span></button>
      <button class="act copy" aria-label="Copy">${ICON.copy}</button><span class="time">${esc(hhmm(t.t))}</span><span class="vs" hidden></span></div></div>`;
    $(".md", el).innerHTML = t.content ? md(t.content) : "";
    if (t.sources && t.sources.length) showSources(el, t.sources);
    $(".acts", el).hidden = !t.content;
    voiceNote(el, t, t.rendering && !t.audio ? "recording" : undefined);
    $(".showtext", el).onclick = () => {
      const f = $(".md", el).classList.toggle("folded");
      $(".showtext span", el).textContent = f ? "Transcribe" : "Hide transcript";
      const src = $(".sources", el); if (src) src.classList.toggle("folded", f);
    };
    const src = $(".sources", el); if (src) src.classList.add("folded");
  } else {
    el.innerHTML = `<div class="av">${HEART}</div><div class="body"><div class="md"></div>
      <div class="acts"><button class="act listen" aria-label="Listen to her voice">${ICON.play}<span>Listen</span></button>
      <button class="act copy" aria-label="Copy">${ICON.copy}</button><span class="time">${esc(hhmm(t.t))}</span><span class="vs" hidden></span></div></div>`;
    $(".md", el).innerHTML = t.content ? md(t.content) : '<span class="typing"><i></i><i></i><i></i></span>';
    if (isJumbo(t.content)) $(".md", el).classList.add("jumbo");
    if (t.sources && t.sources.length) showSources(el, t.sources);
    $(".acts", el).hidden = !t.content;
    $(".listen", el).onclick = () => playTurn(el);
    if (t.mixed) $(".listen", el).remove();
  }
  if (t.role !== "user" && t.assets && t.assets.length) $(".md", el).after(assetsEl(t.assets));
  if (t.role !== "user") {
    herActs(el, t);
    $(".copy", el).onclick = async () => {
      const tt = turnOf(el); if (!tt) return;
      try { await navigator.clipboard.writeText(tt.content); const b = $(".copy", el); b.innerHTML = ICON.check; setTimeout(() => { b.innerHTML = ICON.copy; }, 1400); }
      catch (e) { toast("The browser blocked copying."); }
    };
  }
  return el;
}
function clock(s) { s = Math.max(0, Math.round(s || 0)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; }
function voiceNote(el, t, state) {
  const slot = $(".vn-slot", el); if (!slot) return;
  if (state === "recording" || (!t.audio && !t.content)) {
    slot.innerHTML = `<div class="vn recording"><span class="mic-dot"></span><span class="vn-label">${esc(state === "searching" ? "Searching the web…" : "Moo is recording a voice note…")}</span><span class="bars"><i></i><i></i><i></i></span></div>`;
    return;
  }
  if (!t.audio) {
    slot.innerHTML = `<div class="vn"><button class="vn-play" aria-label="Record her voice for this">${ICON.playFill}</button><span class="vn-dur">tap to hear her</span></div>`;
    $(".vn-play", slot).onclick = () => playTurn(el);
    return;
  }
  const peaks = (t.peaks && t.peaks.length ? t.peaks : Array.from({ length: 44 }, (_, i) => 0.35 + 0.3 * Math.abs(Math.sin(i * 1.7))));
  slot.innerHTML = `<div class="vn" data-dur="${t.dur || 0}"><button class="vn-play" aria-label="Play her voice note">${ICON.playFill}</button>
    <div class="vn-wave">${peaks.map(p => `<i style="height:${Math.round(18 + 82 * Math.min(1, Math.max(0, p)))}%"></i>`).join("")}</div>
    <span class="vn-dur">${clock(t.dur)}</span></div>`;
  const btn = $(".vn-play", slot);
  btn.onclick = () => { btn.closest(".vn")?.classList.remove("unread"); playUrl(t.audio, btn); };
  $(".vn-wave", slot).onclick = e => {
    const r = e.currentTarget.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    if (S.playing === btn && S.audio.duration) S.audio.currentTime = f * S.audio.duration;
    else { playUrl(t.audio, btn); S.audio.addEventListener("loadedmetadata", () => { S.audio.currentTime = f * S.audio.duration; }, { once: true }); }
  };
}
function recordingIndicator(th, away) {
  const el = document.createElement("div");
  el.className = "rec-ind";
  el.innerHTML = '<span class="mic-dot"></span><span class="ri-label">Moo is recording…</span>';
  th.appendChild(el);
  if (!away) setChatStatus("recording…");
  return el;
}
function replyEst() { let v = 0; try { v = Number(localStorage.getItem("moo.replyEst")); } catch (e) { /* private mode */ } return v > 0 ? v : 8000; }
function learnReply(ms) {
  if (!(ms > 300 && ms < 120000)) return;
  try { localStorage.setItem("moo.replyEst", String(Math.round(replyEst() * 0.7 + ms * 0.3))); } catch (e) { /* private mode */ }
}
function setChatStatus(t) { const s = $("#chatStatus"); if (!s) return; s.hidden = !t; $("span", s).textContent = t; MooBoot.call("MooUI", "chatStatus", t); }
const chime = {
  ctx: null,
  prime() { try { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); this.ctx.resume(); } catch (e) { this.ctx = null; } },
  play() {
    const c = this.ctx; if (!c) return;
    [[880, 0], [1318.5, 0.13]].forEach(([f, at]) => {
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.4);
    });
  },
};
let unseen = 0;
function notify(meta, moo, note, line) {
  if (MooBoot.call("MooPush", "quiet", meta.id)) return;
  if (MooBoot.call("MooUI", "notify", meta, moo, note, line)) return;
  chime.play();
  const away = document.hidden || !document.hasFocus();
  const what = line || (note ? "sent you a voice note" + (moo.dur ? " (" + clock(moo.dur) + ")" : "") : "replied");
  if (away) {
    unseen += 1; document.title = `(${unseen}) Moo ${note ? "🎙" : "💬"}`;
    if ("Notification" in window && Notification.permission === "granted" && !(MooBoot.ios && MooBoot.standalone)) {
      try {
        const n = new Notification(line ? "Moo · " + line : "Moo " + what, { body: note ? meta.title : (moo.content || "").slice(0, 120), tag: "moo-" + meta.id });
        n.onclick = () => { window.focus(); location.hash = "#/c/" + encodeURIComponent(meta.id); n.close(); };
      } catch (e) { /* notifications blocked */ }
    }
  } else if (!S.cur || S.cur.meta.id !== meta.id) toast(line || "Moo " + what + " in " + meta.title);
}
function seen() { if (unseen) { unseen = 0; document.title = "Moo"; } }
window.addEventListener("focus", seen);
document.addEventListener("visibilitychange", () => { if (!document.hidden) seen(); });
function askToNotify() {
  if (!MooBoot.ios && "Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {});
}
function goneBeacon() { const dev = MooBoot.call("MooBoot", "dev"); if (dev && navigator.sendBeacon) navigator.sendBeacon("/api/presence", JSON.stringify({ dev, vis: 0 })); }
document.addEventListener("visibilitychange", () => { if (document.hidden) goneBeacon(); });
window.addEventListener("pagehide", goneBeacon);
S.audio.addEventListener("timeupdate", () => {
  const b = S.playing; if (!b || !b.classList.contains("vn-play")) return;
  const vn = b.closest(".vn"), bars = $$(".vn-wave i", vn), p = S.audio.duration ? S.audio.currentTime / S.audio.duration : 0;
  bars.forEach((x, i) => x.classList.toggle("on", (i + 0.5) / bars.length <= p));
  $(".vn-dur", vn).textContent = clock(S.audio.currentTime);
});
function spotifyEl(s) {
  const d = document.createElement("div");
  d.className = "sp-card";
  const name = s.name || String(s.title || "").replace(/^Spotify:\s*/, "").replace(/^«(.*)» by .*$/, "$1");
  const sub = s.sub || (String(s.title || "").match(/» by (.*)$/) || [, s.kind === "playlist" ? "Playlist" : ""])[1];
  d.innerHTML = `<button class="sp-main" title="Play on Spotify">
      <span class="sp-art">${s.image ? `<img src="${esc(s.image)}" alt="" loading="lazy" draggable="false">` : ""}</span>
      <span class="sp-txt"><b>${esc(name)}</b><small>${esc(sub || "Spotify")}</small></span>
      <span class="sp-go" aria-hidden="true">${ICON.playFill}</span></button>
    <div class="sp-row"><span class="sp-brand">Spotify</span>${s.embed ? '<button class="sp-link sp-prev">Preview here</button>' : ""}<a class="sp-link" href="${esc(s.url)}" target="_blank" rel="noopener">Open ↗</a></div>`;
  $(".sp-main", d).onclick = () => playOnSpotify(s.uri);
  const art = $(".sp-art img", d);
  if (art) art.addEventListener("error", () => art.remove());
  const pv = $(".sp-prev", d);
  if (pv) pv.onclick = () => {
    const f = $("iframe", d);
    if (f) { f.remove(); pv.textContent = "Preview here"; return; }
    const i = document.createElement("iframe");
    i.src = s.embed + "?utm_source=moo"; i.height = s.kind && s.kind !== "track" ? 152 : 80; i.loading = "lazy";
    i.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    d.appendChild(i); pv.textContent = "Hide preview";
  };
  return d;
}
async function playOnSpotify(uri) {
  try {
    const r = await api("/api/spotify/play", { method: "POST", body: { uri } });
    if (r.open) launchSpotify(r.open); else toast(r.text || "Playing.");
  } catch (e) { toast("Spotify didn't answer."); }
}
function launchSpotify(uri) {
  toast("Opening Spotify… it starts in a few seconds");
  setTimeout(() => { location.href = uri; }, 300);
}
function showSources(el, items) {
  const songs = items.filter(s => s.label === "Spotify" && (s.embed || s.uri));
  items = items.filter(s => !(s.label === "Spotify" && (s.embed || s.uri)));
  if (songs.length && !$(".sp-box", el)) {
    const sb = document.createElement("div"); sb.className = "sp-box";
    songs.forEach(s => sb.appendChild(spotifyEl(s)));
    $(".md", el).after(sb);
  }
  if (!items.length) return;
  let box = $(".sources", el);
  if (!box) { box = document.createElement("div"); box.className = "sources"; $(".md", el).after(box); }
  box.innerHTML = items.map((s, i) => {
    let host = s.label || ""; if (!host) try { host = new URL(s.url).hostname.replace(/^www\./, ""); } catch (e) { host = s.url; }
    return `<a class="src" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.title)}"><b>${i + 1}</b>${esc(host)}</a>`;
  }).join("");
}
function turnOf(el) { const i = Number(el.dataset.i); return S.cur && S.cur.turns.find(t => t.i === i); }
function voiceState(el, html) { const v = $(".vs", el); if (!v) return; v.hidden = !html; v.innerHTML = html || ""; }

S.audio.addEventListener("ended", () => setPlaying(null));
S.audio.addEventListener("pause", () => setPlaying(null));
function setPlaying(btn) {
  const old = S.playing;
  if (old && old !== btn) {
    old.classList.remove("playing");
    if (old.classList.contains("pill-play")) {
      old.innerHTML = ICON.playFill + "<span>" + clock(Number(old.dataset.dur)) + "</span>";
    } else if (old.classList.contains("vn-play")) {
      old.innerHTML = ICON.playFill;
      const vn = old.closest(".vn"); if (vn) { $$(".vn-wave i", vn).forEach(x => x.classList.remove("on")); $(".vn-dur", vn).textContent = clock(Number(vn.dataset.dur)); }
    } else old.innerHTML = ICON.play + "<span>Listen</span>";
  }
  S.playing = btn;
  if (btn) {
    btn.classList.add("playing");
    btn.closest(".vn")?.classList.remove("unread");
    btn.innerHTML = btn.classList.contains("pill-play") ? ICON.pauseFill + "<span>" + clock(Number(btn.dataset.dur)) + "</span>"
      : btn.classList.contains("vn-play") ? ICON.pauseFill : ICON.stop + "<span>Stop</span>";
  }
}
function playUrl(url, btn, keepSeq) {
  if (!keepSeq) S.seq = null;
  if (S.playing === btn && btn && !S.audio.paused) { S.audio.pause(); return; }
  S.audio.src = url; S.audio.play().then(() => setPlaying(btn)).catch(() => toast("Press Listen to hear her."));
}
async function playTurn(el) {
  const t = turnOf(el);
  if (!t || !t.content) return;
  const btn = () => $(".vn-play", el) || $(".listen", el);
  if (t.audio) return playUrl(t.audio, btn());
  if (S.streaming) { toast("One moment, she's still talking."); return; }
  if (t.kind === "voice") voiceNote(el, t, "recording");
  else voiceState(el, '<span class="bars"><i></i><i></i><i></i></span> Recording her voice…');
  try {
    const r = await api(`/api/chats/${encodeURIComponent(S.cur.meta.id)}/speak`, { method: "POST", body: { index: t.i } });
    Object.assign(t, { audio: r.url, peaks: r.peaks, dur: r.dur });
    if (t.kind === "voice") voiceNote(el, t); else voiceState(el, "");
    playUrl(r.url, btn());
  } catch (e) { if (t.kind === "voice") voiceNote(el, Object.assign({}, t, { audio: null })); voiceState(el, "Her voice didn't render this time."); }
}

function startSelect(first) {
  if (!S.cur || S.streaming) return;
  S.sel = new Set(first !== undefined ? [first] : []);
  document.body.classList.add("selecting"); $("#selBar").hidden = false; paintSel();
}
function endSelect() {
  S.sel = null; document.body.classList.remove("selecting"); $("#selBar").hidden = true;
  $$("#messages .row.sel").forEach(r => r.classList.remove("sel"));
}
function paintSel() {
  if (!S.sel) return;
  $$("#messages .row").forEach(r => r.classList.toggle("sel", S.sel.has(Number(r.dataset.i))));
  $("#selCount").textContent = S.sel.size + " selected";
  $("#selDel").disabled = !S.sel.size;
  const one = S.sel.size === 1 && S.cur ? S.cur.turns.find(t => t.i === [...S.sel][0]) : null;
  const hers = one && one.role !== "user" && !one.card;
  $("#selCopy").hidden = !one;
  $("#selSay").hidden = !hers;
  const f = $("#selFeel");
  f.hidden = !(hers && one.feel);
  if (hers && one.feel) {
    f.textContent = (FEEL[one.feel] || "·") + " " + one.feel;
    f.title = `How she felt here: ${one.feel}${one.feel_kind ? " (" + one.feel_kind + " talk)" : ""}${one.tone === "fits" ? " · you said it fitted" : one.tone === "off" ? " · you said not the moment" : ""}. Tap to tell her.`;
  }
}
function heldOne() {
  if (!S.sel || S.sel.size !== 1 || !S.cur) return null;
  const i = [...S.sel][0], t = S.cur.turns.find(x => x.i === i), el = $(`#messages .row[data-i="${i}"]`);
  return t && el ? { t, el } : null;
}
function toggleSel(row) { const i = Number(row.dataset.i); if (Number.isNaN(i)) return; S.sel.has(i) ? S.sel.delete(i) : S.sel.add(i); paintSel(); }
function msgRow(el) { const r = el && el.closest ? el.closest("#messages .row") : null; return r && Number(r.dataset.i) >= 0 ? r : null; }
function longPress(box, rowAt, onHold, ms = 450) {
  let timer = null, sx = 0, sy = 0, held = false, swallow = 0;
  const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
  const lift = () => { cancel(); if (held) swallow = Date.now() + 400; };
  document.addEventListener("pointerdown", () => { swallow = 0; }, true);
  box.addEventListener("pointerdown", e => {
    held = false;
    const row = e.button > 0 ? null : rowAt(e.target); if (!row) return;
    sx = e.clientX; sy = e.clientY;
    timer = setTimeout(() => { timer = null; held = true; onHold(row); }, ms);
  });
  box.addEventListener("pointermove", e => { if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) cancel(); });
  box.addEventListener("scroll", cancel, { passive: true });
  box.addEventListener("pointerup", lift);
  box.addEventListener("pointercancel", lift);
  box.addEventListener("touchend", e => { if (held) { if (e.cancelable) e.preventDefault(); lift(); } }, { passive: false });
  document.addEventListener("click", e => { if (swallow && Date.now() < swallow) { swallow = 0; e.preventDefault(); e.stopPropagation(); } }, true);
  return { held: () => held };
}
(() => {
  if (document.documentElement.classList.contains("v2")) return;
  const box = $("#messages");
  const press = longPress(box, el => (S.sel ? null : msgRow(el)), row => { startSelect(Number(row.dataset.i)); if (navigator.vibrate) navigator.vibrate(20); });
  box.addEventListener("contextmenu", e => {
    const row = msgRow(e.target); if (!row) return;
    if (press.held()) { e.preventDefault(); return; }
    if (window.getSelection && String(window.getSelection())) return;
    e.preventDefault();
    if (S.sel) toggleSel(row); else startSelect(Number(row.dataset.i));
  });
  box.addEventListener("click", e => {
    if (!S.sel || !e.target.closest || !e.target.closest("#messages .row")) return;
    e.preventDefault(); e.stopPropagation();
    const row = msgRow(e.target); if (row) toggleSel(row);
  }, true);
})();
$("#selCancel").onclick = endSelect;
$("#selSay").onclick = () => { const h = heldOne(); if (!h) return; endSelect(); openSayFix(h.el, h.t); };
$("#selFeel").onclick = () => { const h = heldOne(); if (!h) return; endSelect(); openTone(h.el, h.t); };
$("#selCopy").onclick = async () => {
  const h = heldOne(); if (!h) return;
  try { await navigator.clipboard.writeText(h.t.content || ""); toast("Copied."); } catch (e) { toast("The browser blocked copying."); }
  endSelect();
};
$("#selAll").onclick = () => { if (!S.sel || !S.cur) return; const all = S.cur.turns.map(t => t.i); if (S.sel.size === all.length) S.sel.clear(); else all.forEach(i => S.sel.add(i)); paintSel(); };
$("#selDel").onclick = () => {
  if (!S.sel || !S.sel.size || !S.cur) return;
  const idx = [...S.sel].sort((a, b) => a - b), n = idx.length, cid = S.cur.meta.id;
  sheet(`<h3>Delete ${n} message${n === 1 ? "" : "s"}?</h3>
    <p class="sub">They leave this chat, and she no longer sees or recalls them. They're kept in this chat's deleted.jsonl on this PC, not erased. Anything she already saved from them stays in What she remembers.</p>
    <div class="row-actions"><button class="btn ghost" data-close>Cancel</button><button class="btn danger" id="doDelMsgs">Delete</button></div>`, b => {
    $("#doDelMsgs", b).onclick = async () => {
      try { await api(`/api/chats/${encodeURIComponent(cid)}/delete-messages`, { method: "POST", body: { indices: idx } }); }
      catch (e) { toast(e.message); return; }
      closeSheet(); endSelect();
      S.cur = null; await openChat(cid); loadChats().catch(() => {});
      toast(`Deleted ${n} message${n === 1 ? "" : "s"}.`);
    };
  });
};
document.addEventListener("keydown", e => { if (e.key === "Escape" && S.sel && $("#sheet").hidden) endSelect(); });

const FEEL = { loving: "🥰", playful: "😜", caring: "🤗", excited: "🤩", pouty: "😤", tired: "😴", thoughtful: "🤔", low: "😔" };
function herActs(el, t) { MooBoot.call("MooHold", "badge", el, t); }
function paintFeel(el, t) {
  if (S.sel) paintSel();
  const b = $(".feel", el); if (!b) return;
  b.hidden = !t.feel;
  if (!t.feel) return;
  b.textContent = (FEEL[t.feel] || "·") + " " + t.feel;
  b.title = `Her mood here: ${t.feel}${t.feel_kind ? " (" + t.feel_kind + " talk)" : ""}. Tap to tell her if it fitted.`;
  b.classList.toggle("off", t.tone === "off"); b.classList.toggle("fits", t.tone === "fits");
}
function openTone(el, t) {
  sheet(`<h3>${FEEL[t.feel] || ""} She was ${esc(t.feel)} here</h3><p class="sub">${esc(t.feel_kind || "casual")} talk. Your answer teaches her which moods fit which kind of talk.</p>
    <div class="row-actions"><button class="btn ghost" id="toneOff">🙁 Not the moment</button><button class="btn" id="toneOk">😊 It fitted</button></div>`, body => {
    const go = async fits => {
      try {
        await api(`/api/chats/${encodeURIComponent(S.cur.meta.id)}/tone`, { method: "POST", body: { index: t.i, fits } });
        t.tone = fits ? "fits" : "off"; paintFeel(el, t); closeSheet();
        toast(fits ? "Noted: that mood fits this kind of talk." : "Noted: less of that mood in talk like this.");
      } catch (e) { toast(e.message); }
    };
    $("#toneOk", body).onclick = () => go(true); $("#toneOff", body).onclick = () => go(false);
  });
}
function sayWords(text) {
  const seen = new Set();
  return (text.match(/[A-Za-z\u0900-\u097F']{2,}/g) || []).filter(w => { const k = w.toLowerCase(); if (seen.has(k) || k === "boo" || k === "moo") return false; seen.add(k); return true; });
}
function openSayFix(el, t) {
  const cid = S.cur.meta.id, words = sayWords(t.content || "");
  sheet(`<h3>Which word did she say wrong?</h3>
    <p class="sub">Tap it. Not sure? She can listen back to this message and point out the likely ones.</p>
    <div class="say-words">${words.map(w => `<button class="chip-w" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>
    <div class="row-actions"><span class="logline grow" id="sayLog"></span><button class="btn ghost" id="sayFind"${t.audio || (t.parts || []).some(p => p.audio) ? "" : ' disabled title="Play her voice for this message first"'}>Find it for me</button></div>
    <div id="sayForm" hidden>
      <p class="sub"><b id="sayWord"></b> should sound like:</p>
      <div class="mem-find"><input id="sayLike" placeholder="e.g. fyoo-char, or in Hindi letters: फ़्यूचर" maxlength="60"><button class="btn ghost sm" id="sayTry">▶ Try</button></div>
      <p class="lt-src" id="sayNote"></p>
      <div class="row-actions"><button class="btn ghost" data-close>Cancel</button><button class="btn" id="saySave">Save</button></div>
    </div>`, body => {
    let word = "", heard = "";
    const pickW = (w, h) => {
      word = w; heard = h || "";
      $$(".chip-w", body).forEach(b => b.classList.toggle("on", b.dataset.w === w));
      $("#sayForm", body).hidden = false; $("#sayWord", body).textContent = w;
      $("#sayNote", body).textContent = h ? `Listening back, she heard “${h}”.` : "";
      $("#sayLike", body).focus();
    };
    $$(".chip-w", body).forEach(b => b.onclick = () => pickW(b.dataset.w, b.dataset.h));
    $("#sayFind", body).onclick = async () => {
      const f = $("#sayFind", body); f.disabled = true; $("#sayLog", body).textContent = "Listening to her voice…";
      try {
        const r = await api(`/api/chats/${encodeURIComponent(cid)}/heard`, { method: "POST", body: { index: t.i } });
        const sus = r.words || [];
        $$(".chip-w", body).forEach(b => { const s = sus.find(x => x.word.toLowerCase() === b.dataset.w.toLowerCase()); b.classList.toggle("sus", !!s); if (s) b.dataset.h = s.heard || ""; });
        $("#sayLog", body).textContent = sus.length ? "Likely: " + sus.map(x => x.word).join(", ") : "It all sounded as written to her. Pick the word yourself.";
      } catch (e) { $("#sayLog", body).textContent = "Couldn't listen back (" + e.message + ")"; }
      f.disabled = false;
    };
    const like = () => $("#sayLike", body).value.trim();
    $("#sayTry", body).onclick = async () => {
      if (!word) return;
      $("#sayNote", body).textContent = "Saying it…";
      try { const r = await api("/api/say/test", { method: "POST", body: { text: word, like: like() } }); $("#sayNote", body).textContent = "She reads: " + r.spoken; playUrl(r.url, null); }
      catch (e) { $("#sayNote", body).textContent = e.message; }
    };
    $("#saySave", body).onclick = async () => {
      if (!word || !like()) { toast("Write how it should sound."); return; }
      const sv = $("#saySave", body); sv.disabled = true;
      try {
        const r = await api("/api/say", { method: "POST", body: { word, like: like(), heard } });
        $("#sayNote", body).textContent = `Saved: “${r.word}” → ${r.spoken}. Saying this message again…`;
        const v = await api(`/api/chats/${encodeURIComponent(cid)}/revoice`, { method: "POST", body: { index: t.i } });
        if (v.parts) {
          v.parts.forEach(p => Object.assign(t.parts[p.part], { audio: p.url, peaks: p.peaks, dur: p.dur }));
          t.parts.forEach((_, k) => repaintPart(t, k));
          closeSheet(); startSeq(t, 0);
        } else {
          Object.assign(t, { audio: v.url, peaks: v.peaks, dur: v.dur });
          if (t.kind === "voice") voiceNote(el, t);
          closeSheet(); playUrl(v.url, $(".vn-play", el) || $(".listen", el));
        }
        toast(`She'll say “${r.word}” that way from now on.`);
      } catch (e) { toast(e.message); sv.disabled = false; }
    };
  });
}

function renderChips() {
  $$("#messages .thread > .chips").forEach(c => c.remove());
}

async function send(text, extra, opts = {}) {
  text = (text || "").trim();
  closeDrawer();
  if (!text && S.attach.length) text = "📷";
  if (!text) return;
  if (S.streaming) { toast("She's still replying."); return; }
  if (!S.cur) {
    if (reopening && hashChat() === reopening) { toast("Waiting for network…"); return; }
    const d = S.draft || { mode: "talk", topic: "", reply: "mix", web: false };
    if (d.mode === "topic" && !d.topic.trim()) { $("#topicIn")?.focus(); toast("Give the topic a few words first."); return; }
    try {
      const meta = await api("/api/chats", { method: "POST", body: { mode: d.mode, topic: d.topic.trim() } });
      if (meta.reply !== d.reply || !!meta.web !== !!d.web) Object.assign(meta, await api(`/api/chats/${encodeURIComponent(meta.id)}`, { method: "PATCH", body: { reply: d.reply, web: !!d.web } }));
      S.cur = { meta, turns: [], memory: { summary: "", notes: [], upto: 0 } }; S.draft = null;
      history.replaceState(null, "", "#/c/" + encodeURIComponent(meta.id));
      paintHeader(); $("#messages").innerHTML = "";
    } catch (e) { toast("Couldn't start the chat."); return; }
  }
  const chatRead = S.chatRead || (S.chatRead = new Map());
  const readPath = "/api/chats/" + encodeURIComponent(S.cur.meta.id);
  chatRead.set(readPath, (chatRead.get(readPath) || 0) + 1);
  S.streaming = true;
  askToNotify();
  setInput("");
  const cid = S.cur.meta.id, cur = S.cur;
  MooBoot.call("MooUI", "replying", cur, true);
  $$("#messages .thread > .chips, #messages .hello").forEach(c => c.remove());
  const sentAssets = S.attach.splice(0); paintAttach();
  const me = { i: -1, role: "user", content: text, t: nowStr(), assets: sentAssets, ...(opts.gif ? { kind: "gif", gif: opts.gif } : {}) };
  const vmode = replyMode() === "voice", mixm = replyMode() === "mix";
  const moo = { i: -2, role: "assistant", content: "", t: nowStr(), kind: vmode ? "voice" : "text" };
  cur.turns.push(me, moo);
  const th = thread(), meEl = msgEl(me);
  let mooEl = null, rec = null;
  th.appendChild(meEl);
  if (vmode) chime.prime();
  toBottom(true);
  S.live = { cid, cur, moo, el: () => mooEl, rec: () => rec };
  const sentAt = Date.now(), held = [];
  let typingAt = 0, holding = true, freeT = 0, settle = null;
  const startTyping = () => {
    if (typingAt) return;
    typingAt = Date.now(); clearTimeout(holdT);
    const here = S.cur === cur ? thread() : th;
    if (vmode) rec = recordingIndicator(here, S.cur !== cur);
    else { mooEl = msgEl(moo); here.appendChild(mooEl); }
    if (S.cur === cur) toBottom(true);
    MooBoot.call("MooUI", "stream", cid, { type: "typing" });
  };
  const flush = () => {
    clearTimeout(freeT); freeT = 0; holding = false;
    while (held.length) handle(held.shift());
    if (settle) { settle(); settle = null; }
  };
  const holdT = setTimeout(() => { startTyping(); if (!freeT) flush(); }, Math.min(15000, Math.max(1200, replyEst() / 2)));
  const take = e => {
    if (e.type === "final") learnReply(Date.now() - sentAt);
    if (e.type === "user" || !holding) return handle(e);
    held.push(e);
    if (e.type === "error") { startTyping(); flush(); }
    else if (e.type === "final" && !freeT) {
      startTyping();
      const left = Math.min(2400, Math.max(900, 600 + 20 * String(e.text || "").length)) - (Date.now() - typingAt);
      if (left > 0) freeT = setTimeout(flush, left); else flush();
    }
  };
  const settled = async () => {
    clearTimeout(holdT);
    if (freeT) await new Promise(res => { settle = res; });
    else if (holding) { if (held.length) startTyping(); flush(); }
  };
  let popped = false, stamped = false;
  const popIn = note => {
    rec?.remove(); rec = null; setChatStatus("");
    const el = msgEl(moo);
    if (note) $(".vn", el)?.classList.add("unread");
    if (popped) {
      if (mooEl && mooEl.isConnected) mooEl.replaceWith(el);
      mooEl = el; return;
    }
    popped = true; if (!stamped) moo.t = nowStr(); mooEl = el;
    if (S.cur === cur) { mooEl.classList.add("pop"); thread().appendChild(mooEl); toBottom(true); }
    notify(cur.meta, moo, note);
  };
  let pending = null, paintT = null;
  const paint = txt => { pending = txt; if (!paintT) paintT = setTimeout(() => { paintT = null; if (pending !== null) { $(".md", mooEl).innerHTML = md(pending); pending = null; toBottom(); } }, 40); };
  const failed = (code, text) => {
    if (MooBoot.ui !== "v2") return false;
    if (moo.i >= 0) return true;
    if (S.cur === cur && !MooBoot.call("MooUI", "notice", code, text)) return false;
    pending = null; clearTimeout(paintT); paintT = null;
    if (mooEl) { mooEl.remove(); mooEl = null; }
    rec?.remove(); rec = null; moo.content = "";
    return true;
  };
  const handle = e => {
    MooBoot.call("MooUI", "stream", cid, e);
    if (e.type === "final" && e.t) { Object.assign(moo, { t: e.t, said: e.said }); stamped = true; }
    if (e.type === "gif") {
      const gt = { i: e.index, role: "assistant", kind: "gif", gif: e.gif, content: e.text || "[GIF]", t: e.t || nowStr() };
      cur.turns.push(gt);
      if (S.cur === cur) { const el = msgEl(gt); el.classList.add("pop"); thread().appendChild(el); toBottom(true); }
      return;
    }
    if (e.type === "spotify_open") {
      if (S.cur === cur && !document.hidden) launchSpotify(e.uri);
      return;
    }
    if (e.type === "user") { me.i = e.index; meEl.dataset.i = e.index; }
    else if (mixm) {
      if (e.type === "status") { if (!moo.content && mooEl) $(".md", mooEl).innerHTML = `<span class="typing"><i></i><i></i><i></i></span> <span class="status">${esc(e.text)}</span>`; }
      else if (e.type === "final") {
        Object.assign(moo, { content: e.text, i: e.index, sources: e.sources || [], assets: e.assets || [], feel: e.feel,
                             feel_kind: e.feel_kind, kind: e.kind || "text", mixed: e.mixed });
        if (e.parts && e.parts.length > 1) moo.parts = e.parts.map(p => ({ text: p.text, kind: p.kind }));
        moo.rendering = moo.parts ? moo.parts.some(p => p.kind === "voice") : moo.kind === "voice";
        const g = msgEl(moo);
        if (mooEl && mooEl.isConnected) mooEl.replaceWith(g); else if (S.cur === cur) thread().appendChild(g);
        mooEl = g; popped = true; toBottom(true);
        notify(cur.meta, moo, false);
      }
      else if (e.type === "audio" && e.part !== undefined && moo.parts) {
        Object.assign(moo.parts[e.part], { audio: e.url, peaks: e.peaks, dur: e.dur });
        repaintPart(moo, e.part);
        const r = partRow(moo, e.part); if (r) $(".vn", r)?.classList.add("unread");
        if (S.seq && S.seq.t === moo && S.seq.k === e.part && S.seq.wait) { S.seq.wait = false; playUrl(e.url, partBtn(moo, e.part), true); }
      }
      else if (e.type === "audio") {
        Object.assign(moo, { audio: e.url, peaks: e.peaks, dur: e.dur }); moo.rendering = false;
        const g = msgEl(moo); $(".vn", g)?.classList.add("unread");
        if (mooEl && mooEl.isConnected) mooEl.replaceWith(g); mooEl = g;
      }
      else if (e.type === "voice" && e.state === "failed") {
        if (e.part !== undefined && moo.parts && moo.parts[e.part]) { moo.parts[e.part].failed = true; repaintPart(moo, e.part); }
        else if (!moo.parts && mooEl) { moo.rendering = false; const g = msgEl(moo); mooEl.replaceWith(g); mooEl = g; }
      }
      else if (e.type === "error" && mooEl) { if (!failed(e.code || "model", e.text)) { moo.content = e.text; $(".md", mooEl).innerHTML = `<p>${esc(e.text)}</p>`; } }
    }
    else if (vmode) {
      if (e.type === "delta") moo.content = e.text;
      else if (e.type === "status" && rec) $(".ri-label", rec).textContent = /search|dekh|soch|check|dhoond|minute|sec|think|pehchaan/i.test(e.text) ? e.text : "Moo is recording…";
      else if (e.type === "final") {
        Object.assign(moo, { content: e.text, i: e.index, sources: e.sources || [], assets: e.assets || [], feel: e.feel, feel_kind: e.feel_kind });
        if (e.parts && e.parts.length > 1) { moo.parts = e.parts.map(p => ({ text: p.text })); moo.rendering = true; }
        if (rec) $(".ri-label", rec).textContent = "Moo is recording…";
      }
      else if (e.type === "audio" && e.part !== undefined && moo.parts) {
        Object.assign(moo.parts[e.part], { audio: e.url, peaks: e.peaks, dur: e.dur });
        if (!mooEl) popIn(true); else repaintPart(moo, e.part);
        if (S.seq && S.seq.t === moo && S.seq.k === e.part && S.seq.wait) { S.seq.wait = false; playUrl(e.url, partBtn(moo, e.part), true); }
      }
      else if (e.type === "audio") { Object.assign(moo, { audio: e.url, peaks: e.peaks, dur: e.dur }); popIn(true); }
      else if (e.type === "voice" && e.state === "failed" && e.part !== undefined && moo.parts && moo.parts[e.part]) {
        moo.parts[e.part].failed = true;
        if (!mooEl) popIn(true); else repaintPart(moo, e.part);
      }
      else if (e.type === "voice" && e.state === "failed") {
        moo.kind = "text"; popIn(false);
        voiceState(mooEl, "Couldn't record this one, so here's what she said.");
      }
      else if (e.type === "error") { if (!failed(e.code || "model", e.text)) { moo.kind = "text"; moo.content = e.text; popIn(false); } }
    }
    else if (e.type === "delta") { moo.content = e.text; paint(e.text); }
    else if (e.type === "status") { if (!moo.content) $(".md", mooEl).innerHTML = `<span class="typing"><i></i><i></i><i></i></span> <span class="status">${esc(e.text)}</span>`; }
    else if (e.type === "final" && e.parts && e.parts.length > 1) {
      Object.assign(moo, { content: e.text, i: e.index, sources: e.sources || [], assets: e.assets || [], feel: e.feel,
                           feel_kind: e.feel_kind, parts: e.parts.map(p => ({ text: p.text })), rendering: replyMode() === "both" });
      pending = null; clearTimeout(paintT); paintT = null;
      const g = msgEl(moo); mooEl.replaceWith(g); mooEl = g;
      toBottom();
    }
    else if (e.type === "audio" && e.part !== undefined && moo.parts) {
      Object.assign(moo.parts[e.part], { audio: e.url, peaks: e.peaks, dur: e.dur });
      repaintPart(moo, e.part);
      if (moo.parts.every(p => p.audio)) voiceState(mooEl, "");
      if (S.cur === cur && e.part === 0) startSeq(moo, 0);
      else if (S.seq && S.seq.t === moo && S.seq.k === e.part && S.seq.wait) { S.seq.wait = false; playUrl(e.url, partBtn(moo, e.part), true); }
      toBottom();
    }
    else if (e.type === "final") {
      moo.content = e.text; moo.i = e.index; mooEl.dataset.i = e.index; pending = null;
      $(".md", mooEl).innerHTML = md(e.text); $(".acts", mooEl).hidden = false; voiceState(mooEl, "");
      if (e.sources && e.sources.length) { moo.sources = e.sources; showSources(mooEl, e.sources); }
      if (e.assets && e.assets.length) { moo.assets = e.assets; $(".md", mooEl).after(assetsEl(e.assets)); }
      Object.assign(moo, { feel: e.feel, feel_kind: e.feel_kind }); herActs(mooEl, moo);
      toBottom();
    }
    else if (e.type === "voice" && e.state === "rendering") voiceState(mooEl, '<span class="bars"><i></i><i></i><i></i></span> Recording her voice…');
    else if (e.type === "voice" && e.state === "failed") {
      if (e.part !== undefined && moo.parts && moo.parts[e.part]) { moo.parts[e.part].failed = true; repaintPart(moo, e.part); }
      voiceState(mooEl, "Her voice didn't render. Press Listen to try again.");
    }
    else if (e.type === "audio") {
      Object.assign(moo, { audio: e.url, peaks: e.peaks, dur: e.dur }); voiceState(mooEl, "");
      if (S.cur === cur) playUrl(e.url, $(".listen", mooEl));
      toBottom();
    }
    else if (e.type === "error") { if (!failed(e.code || "model", e.text)) $(".md", mooEl).innerHTML = `<p>${esc(e.text)}</p>`; }
  };
  const turn = "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  let seen = 0, finished = false;
  const pump = async r => {
    const reader = r.body.getReader(), dec = new TextDecoder(), w = watchStream(reader);
    let buf = "";
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) { if (w.cut) throw new Error("the stream went quiet"); break; }
        w.tick();
        buf += dec.decode(value, { stream: true });
        let k;
        while ((k = buf.indexOf("\n\n")) >= 0) {
          const chunk = buf.slice(0, k); buf = buf.slice(k + 2);
          if (chunk.startsWith("data: ")) { seen++; try { take(JSON.parse(chunk.slice(6))); } catch (err) { /* a broken line */ } }
        }
      }
    } finally { w.stop(); }
  };
  try {
    const r = await fetch(`/api/chats/${encodeURIComponent(cid)}/send`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, extra: extra || "", assets: sentAssets.map(a => a.id), turn, gif: opts.gif || null }) });
    if (!r.ok) throw new Error(await r.text());
    await pump(r); finished = true;
  } catch (err) { /* a break: read on below */ }
  if (!finished) finished = await readOn(`/api/chats/${encodeURIComponent(cid)}/live`, turn, () => seen, pump, st => { if (S.cur === cur) setChatStatus(st); });
  if (finished === "gone") { clearTimeout(holdT); clearTimeout(freeT); held.length = 0; holding = false; }
  else await settled();
  if (S.live && S.live.cur === cur) S.live = null;
  if (S.cur === cur) setChatStatus("");
  if (finished === "gone") {
    MooBoot.call("MooUI", "replying", cur, false);
    S.streaming = false;
    if (S.cur === cur) { S.cur = null; await openChat(cid).catch(() => {}); }
    loadChats().catch(() => {});
    return;
  }
  if (!finished && !failed("reach", "")) {
    if (mooEl) $(".md", mooEl).innerHTML = "<p>Couldn't reach her just now. Is the app still running?</p>";
    else { moo.kind = "text"; moo.content = "Couldn't reach her just now. Is the app still running?"; popIn(false); }
  }
  if (rec) {
    if (moo.content && !mooEl) { moo.kind = "text"; popIn(false); } else { rec.remove(); setChatStatus(""); }
  }
  cur.turns = cur.turns.filter(t => t.i >= 0 || t.content);
  if (moo.parts && moo.rendering) {
    moo.rendering = false;
    moo.parts.forEach((p, k) => { if (!p.audio) repaintPart(moo, k); });
    if (mooEl) voiceState(mooEl, "");
  }
  if (!moo.parts && moo.rendering) {
    moo.rendering = false;
    if (mooEl && mooEl.isConnected && !moo.audio) { const g = msgEl(moo); mooEl.replaceWith(g); mooEl = g; }
  }
  MooBoot.call("MooUI", "replying", cur, false);
  S.streaming = false;
  if (S.cur === cur) renderChips();
  afterReply(cid, cur);
  setTimeout(() => loadChats().then(() => {
    const m = S.chats.find(c => c.id === cid);
    if (m && S.cur && S.cur.meta.id === cid && m.title !== S.cur.meta.title) { S.cur.meta.title = m.title; paintHeader(); }
  }).catch(() => {}), 7000);
}

const input = $("#input");
function setInput(v) { input.value = v; grow(); }
function grow() {
  input.style.height = "auto";
  if (input.value && input.offsetWidth) input.style.height = Math.min(input.scrollHeight, 200) + "px";
  $("#sendBtn").disabled = !input.value.trim() && !S.attach.length;
}
input.addEventListener("input", grow);
window.addEventListener("resize", grow);
input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(input.value); } });
$("#sendBtn").onclick = () => send(input.value);
async function pinNote() {
  if (!S.cur) { toast("Start the chat first, then pin things to its memory."); return; }
  const v = input.value.trim();
  if (!v) { openMemory(); setTimeout(() => $("#newNote")?.focus(), 60); return; }
  try {
    S.cur.memory = await api(`/api/chats/${encodeURIComponent(S.cur.meta.id)}/notes`, { method: "POST", body: { note: v } });
    setInput(""); closeSheet(); toast("Pinned. She'll remember this in this chat.");
  } catch (e) { toast("Couldn't pin that."); }
}
$("#memBtn").onclick = () => openMemory();
const EMOJI = "😀😁😂🤣😊😇🙂😉😍🥰😘😗😙😚😋😛😜🤪😝🤗🤭🤫🤔🤨😐😑😶🙄😏😒😬😌😔😪🤤😴😷🥺😢😭😤😠😡🤯😳🥵🥶😱😨😰😅😆🥳😎🤓🧐😕😟🙁😮😯😲😦😧🥱🤒🤕❤️🧡💛💚💙💜🤍🖤💔💕💞💓💗💖💘💝💋🌹🌸🌙⭐️✨🔥🎉🎂☕️🍕🍫🍿🎶👍👎👏🙌🙏👋🤝🤞✌️👌🤌💪🫶🙈🙉🙊💯✅";
const drawer = $("#drawer");
function closeDrawer() {
  if (drawer.hidden) return;
  drawer.hidden = true; drawer.innerHTML = "";
  $("#emojiBtn").setAttribute("aria-pressed", "false");
}
async function openPicker(tab = S.pickTab || "gifs", q = "") {
  S.pickTab = tab;
  if (S.gifsOn === undefined) { try { S.gifsOn = (await api("/api/gifs/status")).connected; } catch (e) { S.gifsOn = false; } }
  const em = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(EMOJI)].map(s => s.segment);
  const gifs = tab === "gifs";
  drawer.hidden = false; $("#emojiBtn").setAttribute("aria-pressed", "true");
  drawer.innerHTML = `<div class="dr-head">
      <div class="dr-tabs" role="tablist"><button role="tab" data-tab="gifs" aria-selected="${gifs}">GIFs</button><button role="tab" data-tab="emoji" aria-selected="${!gifs}">Emoji</button></div>
      ${gifs && S.gifsOn ? `<input class="dr-find" id="gifQ" type="search" placeholder="Search GIPHY" value="${esc(q)}" autocomplete="off" enterkeyhint="search">` : '<span class="grow"></span>'}
      <button class="dr-x" aria-label="Close">×</button></div>
    <div class="dr-body">${gifs ? (S.gifsOn ? '<div class="gif-grid" id="gifGrid"><p class="sub">Loading…</p></div>' : gifSetupHtml())
      : `<div class="em-grid">${em.map(x => `<button data-em="${esc(x)}">${x}</button>`).join("")}</div>`}</div>
    ${gifs && S.gifsOn ? '<div class="dr-foot">Powered by GIPHY</div>' : ""}`;
  $$("[data-tab]", drawer).forEach(b => b.onclick = () => { if (b.dataset.tab !== tab) openPicker(b.dataset.tab); });
  $(".dr-x", drawer).onclick = closeDrawer;
  $$("[data-em]", drawer).forEach(b => b.onclick = () => {
    const p = input.selectionStart ?? input.value.length;
    setInput(input.value.slice(0, p) + b.dataset.em + input.value.slice(input.selectionEnd ?? p));
  });
  if (!gifs) return;
  if (!S.gifsOn) { wireGifSetup(drawer, () => openPicker("gifs")); return; }
  const grid = $("#gifGrid", drawer), qi = $("#gifQ", drawer);
  let t = null, gen = 0;
  const load = async () => {
    const my = ++gen;
    try {
      const r = await api("/api/gifs/search?q=" + encodeURIComponent(qi.value.trim()));
      if (my !== gen || drawer.hidden) return;
      grid.innerHTML = r.gifs.length ? r.gifs.map((g, i) => `<button data-g="${i}" title="${esc(g.title)}">${g.mp4
        ? `<video src="${esc(g.mp4)}" poster="${esc(g.still)}" autoplay loop muted playsinline></video>` : `<img src="${esc(g.gif)}" alt="">`}</button>`).join("")
        : '<p class="sub">No GIFs for that.</p>';
      $$("[data-g]", grid).forEach(b => b.onclick = () => { const g = r.gifs[Number(b.dataset.g)]; closeDrawer(); send("GIF", "", { gif: g }); });
    } catch (e) { grid.innerHTML = `<p class="sub">${esc(String(e.message || "GIPHY didn't answer."))}</p>`; }
  };
  qi.oninput = () => { clearTimeout(t); t = setTimeout(load, 350); };
  load();
}
document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
function gifSetupHtml() {
  return `<h3 class="gif-h">GIFs</h3><p class="sub">Moo sends a reaction GIF now and then, and you can send her GIFs from here. It needs a free GIPHY key:
    open <a href="https://developers.giphy.com/dashboard/" target="_blank" rel="noopener">developers.giphy.com</a>, sign in, <b>Create an App</b> → <b>API</b>,
    and paste its API key here. Only the search words (like "happy dance") go to GIPHY.</p>
    <div class="field"><label for="gifKey">GIPHY API key</label><input id="gifKey" autocomplete="off" spellcheck="false" placeholder="Paste the key"></div>
    <div class="row-actions"><button class="btn" id="gifSave">Save</button></div>`;
}
function wireGifSetup(body, after) {
  $("#gifSave", body).onclick = async () => {
    const k = $("#gifKey", body).value.trim(); if (!k) return;
    try { await api("/api/gifs/key", { method: "POST", body: { key: k } }); S.gifsOn = true; toast("GIFs are on."); after(); }
    catch (e) { toast(String(e.message || "That key didn't work.").slice(0, 140)); }
  };
}
$("#emojiBtn").onclick = () => drawer.hidden ? openPicker() : closeDrawer();

S.attach = [];
function assetsEl(list) {
  const box = document.createElement("div"); box.className = "assets";
  box.innerHTML = list.map(a => {
    const name = esc(a.title || a.caption || a.kind);
    if ((a.kind === "photo" || a.kind === "screenshot") && a.file) return `<button class="as-img" type="button" data-src="${esc(a.file)}" title="${esc(a.caption || a.title || "")}"><img src="${esc(a.file)}" alt="${name}" loading="lazy" draggable="false"></button>`;
    if ((a.kind === "voice_note" || a.kind === "song") && a.file) return `<div class="as-file"><audio controls preload="none" src="${esc(a.file)}"></audio><span>${name}</span></div>`;
    if (a.kind === "video" && a.file) return `<video class="as-vid" controls preload="metadata" src="${esc(a.file)}"></video>`;
    const href = a.url || a.file;
    return `<a class="as-file" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${a.kind === "url" ? ICON.globe : ICON.box}<span>${name}</span></a>`;
  }).join("");
  $$(".as-img", box).forEach(b => b.onclick = () => viewImage(b.dataset.src, b.title));
  return box;
}
function viewImage(src, caption) {
  const v = document.createElement("div");
  v.className = "viewer"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", "Photo");
  v.innerHTML = `<img src="${esc(src)}" alt=""><button class="v-x" aria-label="Close">×</button>${caption ? `<div class="v-cap">${esc(caption)}</div>` : ""}`;
  const close = () => { v.remove(); document.removeEventListener("keydown", key); };
  const key = e => { if (e.key === "Escape") close(); };
  v.onclick = close; document.addEventListener("keydown", key);
  document.body.appendChild(v);
}
function paintAttach() {
  const st = $("#attachStrip"); st.hidden = !S.attach.length;
  st.innerHTML = S.attach.map((a, i) => (a.kind === "photo" || a.kind === "screenshot") && a.file
    ? `<span class="att thumb" title="${esc(a.title || "")}"><img src="${esc(a.file)}" alt=""><button data-i="${i}" aria-label="Remove">×</button></span>`
    : `<span class="att">${esc(a.title || a.url || a.kind)}<button data-i="${i}" aria-label="Remove">×</button></span>`).join("");
  $$(".att.thumb img", st).forEach(im => im.onclick = () => viewImage(im.src));
  $$("button", st).forEach(b => b.onclick = () => { S.attach.splice(Number(b.dataset.i), 1); paintAttach(); });
  $("#sendBtn").disabled = !input.value.trim() && !S.attach.length;
}
async function uploadAsset(file, extra = {}) {
  const q = new URLSearchParams(Object.assign({ title: file.name }, extra));
  const r = await fetch("/api/assets?" + q, { method: "POST", headers: { "Content-Type": file.type || "application/octet-stream", "X-Filename": encodeURIComponent(file.name) }, body: file });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
$("#attachBtn").onclick = () => {
  const v = input.value.trim();
  if (/^https?:\/\/\S+$/.test(v)) {
    fetch("/api/assets?" + new URLSearchParams({ url: v }), { method: "POST" }).then(r => r.json()).then(a => { S.attach.push(a); setInput(""); paintAttach(); toast("Link added. Say what it is and send."); }).catch(() => toast("Couldn't add that link."));
    return;
  }
  $("#memFile").click();
};
$("#memFile").onchange = async e => {
  for (const f of [...e.target.files]) {
    try { S.attach.push(await uploadAsset(f)); paintAttach(); }
    catch (err) { toast(f.name + ": " + String(err.message).slice(0, 120)); }
  }
  e.target.value = "";
  if (S.attach.length) { toast(S.cur && S.cur.meta.mode === "memory" ? "Added. Tell her what it is (who, when), then send." : "Added. Say something about it, or just send."); if (fine()) input.focus(); }
};
$("#camBtn").onclick = () => $("#camFile").click();
$("#camFile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { S.attach.push(await uploadAsset(f)); paintAttach(); toast("Photo added. Say something about it, or just send."); if (fine()) input.focus(); }
  catch (err) { toast("Couldn't add that photo: " + String(err.message).slice(0, 100)); }
};

const MEMTABS = [["inbox", "Inbox"], ["plans", "Plans"], ["research", "Research"], ["cards", "People & things"], ["traits", "Who she is"], ["voice", "Voice & mood"], ["calls", "Calls"], ["files", "Files"]];
const TRAITCAT = { identity: "Who she is", looks: "How she looks", limit: "Her limits", for_boo: "For Boo", loves: "Loves", likes: "Likes", feels_about: "How she feels about people",
  lore: "Your world", promise: "Promises", intends: "What she wants with you", does: "What she does", doesnt: "What she doesn't do",
  intimacy: "Intimacy", work_ethic: "Work", fight: "Fights and making up" };
function prettyDate(d, yearly) {
  if (!d) return "";
  if (d.startsWith("0000-")) { const x = new Date("2000" + d.slice(4) + "T00:00"); return x.toLocaleDateString(undefined, { day: "numeric", month: "short" }) + (yearly ? " · yearly" : ""); }
  if (/^\d{4}$/.test(d)) return d;
  if (/^\d{4}-\d{2}$/.test(d)) return new Date(d + "-01T00:00").toLocaleDateString(undefined, { month: "short", year: "numeric" });
  const x = new Date(d + "T00:00"); return isNaN(x) ? d : x.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) + (yearly ? " · yearly" : "");
}
function memoryOrigin() {
  const origin = document.querySelector("#sheetBody > .memory-hub [role=tabpanel]:not([hidden])");
  return () => !origin || (origin.isConnected && !origin.hidden && !$("#sheet").hidden);
}
async function openRemembers(tab = "inbox", arg = null) {
  const current = memoryOrigin();
  let ov = {};
  try { ov = await api("/api/mem"); } catch (e) { toast("Her memory isn't reachable: " + e.message); return; }
  if (!current()) return;
  paintInbox(ov);
  if (tab === "inbox" && !ov.inbox) tab = "cards";
  const tabs = MEMTABS.map(([k, l]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${l}${k === "inbox" && ov.inbox ? ` <b>${ov.inbox}</b>` : ""}</button>`).join("");
  const pf = ov.prefill || {};
  const fill = !pf.finished && pf.total ? `<span class="pill-note">Reading your old chats and docs: ${pf.done} of ${pf.total}, while you're away</span>` : "";
  sheet(`<h3>What she remembers</h3>
    <p class="sub">${ov.people} people, ${ov.cards} cards, ${ov.details} details, ${ov.traits} traits (${ov.limits} limits), ${ov.assets} files, ${ov.calls} call notes. Everything lives in one file on this PC.</p>
    ${fill}<div class="seg mem-tabs" role="tablist">${tabs}</div><div class="mem-body" id="memBody"><p class="empty-note">Loading…</p></div>
    <div class="row-actions"><span class="hint grow" title="SQLite, no user or password">DataGrip: ${esc(ov.file || "")}</span><button class="btn ghost" data-close>Close</button></div>`, body => {
    $$(".mem-tabs button", body).forEach(b => b.onclick = () => openRemembers(b.dataset.tab));
    memTab(tab, $("#memBody", body), arg, ov);
  });
}
async function memTab(tab, box, arg, ov) {
  const row = (main, sub, acts = "") => `<li><div><span class="lt-text">${main}</span>${sub ? `<span class="lt-src">${sub}</span>` : ""}</div>${acts}</li>`;
  if (tab === "inbox") {
    const d = await api("/api/mem/inbox");
    const where = { quick: "New card", detail: "About", traits: "Trait", date: "Date" };
    box.innerHTML = d.items.length ? `<p class="sub">She noticed these by herself (after calls and quiet chats). OK what's right; what you reject she won't suggest again.</p>
      <div class="row-actions"><button class="btn ghost" id="rejAll">Reject all</button><button class="btn" id="okAll">OK all</button></div>
      <ul class="mem-list">${d.items.map(it => row(esc(it.text), esc(`${where[it.tbl]}${it.tbl === "detail" ? " " + it.kind : " · " + it.kind} · ${it.source}${it.created ? " · " + when(it.created) : ""}`),
        `<span class="mem-acts"><button class="btn ghost sm" data-ok="0" data-tbl="${it.tbl}" data-id="${it.id}">✕</button><button class="btn sm" data-ok="1" data-tbl="${it.tbl}" data-id="${it.id}">OK</button></span>`)).join("")}</ul>`
      : `<p class="empty-note">Nothing waiting. After a call or a chat she keeps what's new here for your OK.</p>`;
    const go = async (items, ok) => { await api("/api/mem/review", { method: "POST", body: { items, ok } }); openRemembers("inbox"); };
    $$("[data-ok]", box).forEach(b => b.onclick = () => go([{ tbl: b.dataset.tbl, id: Number(b.dataset.id) }], b.dataset.ok === "1"));
    const all = d.items.map(it => ({ tbl: it.tbl, id: it.id }));
    if ($("#okAll", box)) { $("#okAll", box).onclick = () => go(all, true); $("#rejAll", box).onclick = () => { if (confirm("Reject all " + all.length + "?")) go(all, false); }; }
  } else if (tab === "research") {
    const d = await api("/api/mem/research");
    box.innerHTML = `<p class="sub">Things you two keep coming back to. She keeps notes every time one comes up (chats, calls, Topic chats) and rewrites its document as it grows.</p>
      <div class="mem-find"><input id="rq" placeholder="Start a topic: e.g. YourToken growth, exam prep, Rosehill trip" maxlength="80"><button class="btn sm" id="radd">Add</button></div>
      <ul class="mem-list">${d.topics.length ? d.topics.map(t => `<li class="mem-card" data-id="${t.id}" tabindex="0"><div><span class="lt-text"><b>${esc(t.name)}</b> ${esc(t.summary || "")}</span>
        <span class="lt-src">${esc([t.notes + " notes", t.last_note ? "last " + prettyDate(t.last_note) : "", t.status === "proposed" ? "she suggests it: OK it in the Inbox" : ""].filter(Boolean).join(" · "))}</span></div></li>`).join("")
        : `<li class="empty-note">No research topics yet. Add one here, tell her in “Tell her to remember”, or start a Topic chat.</li>`}</ul>`;
    const add = async () => { const v = $("#rq", box).value.trim(); if (!v) return; await api("/api/mem/research", { method: "POST", body: { name: v } }); memTab("research", box, null, ov); };
    $("#radd", box).onclick = add; $("#rq", box).onkeydown = e => { if (e.key === "Enter") add(); };
    $$(".mem-card", box).forEach(li => li.onclick = () => memTab("cards", box, Number(li.dataset.id), ov));
  } else if (tab === "cards" && arg) {
    const d = await api("/api/mem/cards/" + arg), c = d.card;
    box.innerHTML = `<button class="btn ghost sm" id="back">← All</button>
      <h4 class="mem-h">${esc(c.name)} <span class="tag">${esc(c.type)}</span>${c.life === "hers" ? ' <span class="tag">her life</span>' : ""}</h4>
      <p class="lt-src">How much it matters to her: <select id="impSel">${[1, 2, 3, 4, 5].map(v => `<option value="${v}"${v === c.importance ? " selected" : ""}>${v}${v === 5 ? " (always in her mind)" : ""}</option>`).join("")}</select></p>
      <p>${esc(c.summary || "")}</p>${c.meaning ? `<p class="lt-src"><b>What it means to her:</b> ${esc(c.meaning)}</p>` : ""}${c.doc ? `<div class="md mem-doc">${md(c.doc)}</div>` : ""}<p class="lt-src">${esc([prettyDate(c.date, c.yearly), c.aliases && "also: " + c.aliases, c.keywords && "words: " + c.keywords, "importance " + c.importance, c.source].filter(Boolean).join(" · "))}</p>
      ${d.details.length ? `<ul class="mem-list">${d.details.map(x => row(esc(x.text), esc([prettyDate(x.date), x.kind, x.status === "proposed" ? "waiting for your OK" : "", x.source].filter(Boolean).join(" · ")),
        `<button class="icon-btn lt-del" data-tbl="detail" data-id="${x.id}" title="Forget this"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`)).join("")}</ul>` : ""}
      ${d.links.length ? `<p class="lt-src">Linked: ${d.links.map(l => `<a href="#" data-card="${l.id}">${esc(l.relation.replace(/_/g, " ") + " " + l.name)}</a>`).join(" · ")}</p>` : ""}
      ${d.traits.length ? `<ul class="mem-list">${d.traits.map(t => row(esc(t.text), esc(TRAITCAT[t.category] || t.category))).join("")}</ul>` : ""}
      <div id="cardAssets"></div>
      <div class="row-actions"><label class="btn ghost" for="cardFile">Add a photo or file</label><input type="file" id="cardFile" multiple hidden><button class="btn ghost danger" id="forgetCard">Forget ${esc(c.name)}</button></div>`;
    if (d.assets.length) $("#cardAssets", box).appendChild(assetsEl(d.assets));
    $("#back", box).onclick = () => memTab("cards", box, null, ov);
    $("#impSel", box).onchange = async e => { await api("/api/mem/importance", { method: "POST", body: { tbl: "quick", id: c.id, value: Number(e.target.value) } }); toast("Saved."); };
    $$("[data-card]", box).forEach(a => a.onclick = e => { e.preventDefault(); memTab("cards", box, Number(a.dataset.card), ov); });
    $$(".lt-del", box).forEach(b => b.onclick = async () => { await api("/api/mem/forget", { method: "POST", body: { tbl: b.dataset.tbl, id: Number(b.dataset.id) } }); memTab("cards", box, arg, ov); });
    $("#forgetCard", box).onclick = async () => { if (!confirm("Forget " + c.name + "? (Hidden, not deleted: it stays in the database.)")) return; await api("/api/mem/forget", { method: "POST", body: { tbl: "quick", id: c.id } }); memTab("cards", box, null, ov); };
    $("#cardFile", box).onchange = async e => { for (const f of [...e.target.files]) { try { await uploadAsset(f, { card: c.name }); } catch (err) { toast(err.message); } } memTab("cards", box, arg, ov); };
  } else if (tab === "cards") {
    const types = (ov.types || []).map(t => `<option value="${esc(t.type)}">${esc(t.type)} (${t.n})</option>`).join("");
    box.innerHTML = `<div class="mem-find"><input id="cq" type="search" placeholder="Find a person, event, place…" autocomplete="off"><select id="ct"><option value="">All</option>${types}<option value="public">Holidays</option></select></div><ul class="mem-list" id="clist"></ul>`;
    const load = async () => {
      const t = $("#ct", box).value, q = new URLSearchParams({ q: $("#cq", box).value });
      if (t === "public") q.set("life", "public"); else if (t) q.set("type", t);
      const d = await api("/api/mem/cards?" + q);
      $("#clist", box).innerHTML = d.cards.length ? d.cards.map(c => `<li class="mem-card" data-id="${c.id}" tabindex="0"><div><span class="lt-text"><b>${esc(c.name)}</b> ${esc(c.summary || "")}</span>
        <span class="lt-src">${esc([c.type, prettyDate(c.date, c.yearly), c.n ? c.n + " details" : "", c.life === "hers" ? "her life" : ""].filter(Boolean).join(" · "))}</span></div></li>`).join("")
        : `<li class="empty-note">Nothing yet. Tell her in “Tell her to remember”.</li>`;
      $$(".mem-card", box).forEach(li => li.onclick = () => memTab("cards", box, Number(li.dataset.id), ov));
    };
    let tm; $("#cq", box).oninput = () => { clearTimeout(tm); tm = setTimeout(load, 200); }; $("#ct", box).onchange = load; load();
  } else if (tab === "traits") {
    const d = await api("/api/mem/traits"), by = {};
    d.traits.forEach(t => (by[t.category] = by[t.category] || []).push(t));
    const order = Object.keys(TRAITCAT).filter(k => by[k]).concat(Object.keys(by).filter(k => !TRAITCAT[k]));
    box.innerHTML = order.length ? order.map(k => `<details class="learn-topic"${k === "limit" || k === "identity" ? " open" : ""}><summary><span class="lt-name">${esc(TRAITCAT[k] || k)}</span><span class="meta">${by[k].length}</span></summary>
      <ul>${by[k].map(t => row(esc(t.text) + (t.meaning ? ` <span class="lt-src">${esc(t.meaning)}</span>` : "") + (t.about_name ? ` <span class="lt-src">about ${esc(t.about_name)}</span>` : ""), esc([t.locked ? "🔒 only you change it" : "", t.pinned ? "always in her mind" : "", "strength " + t.strength, t.source].filter(Boolean).join(" · ")),
        t.locked ? "" : `<button class="icon-btn lt-del" data-id="${t.id}" title="Forget this"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`)).join("")}</ul></details>`).join("")
      : `<p class="empty-note">Nothing yet. Her traits fill in from your old chats and docs (the one-time read), and you can add more in “Tell her to remember”.</p>`;
    $$(".lt-del", box).forEach(b => b.onclick = async () => { await api("/api/mem/forget", { method: "POST", body: { tbl: "traits", id: Number(b.dataset.id) } }); memTab("traits", box, null, ov); });
  } else if (tab === "voice") {
    const [m, s] = await Promise.all([api("/api/mood"), api("/api/say")]);
    const n = m.now || {}, names = Object.keys(m.mix);
    box.innerHTML = `<h4 class="mem-h">How she feels now</h4>
      <p>${n.mood ? `${FEEL[n.mood] || ""} <b>${esc(n.mood)}</b>${n.level ? " (" + ["", "a little", "clearly", "very"][n.level] + ")" : ""}${n.under ? `, a little ${esc(n.under)} underneath` : ""}${n.why ? ` · ${esc(n.why)}` : ""}${n.kind ? ` · ${esc(n.kind)} talk` : ""}` : "Not set yet: it starts with your next message."}</p>
      <h4 class="mem-h">Her mood mix</h4><p class="sub">How much of her each mood is (1-5), and what she's like in it. From here the time of day, how long you were away, the kind of talk and how you react move her.</p>
      <ul class="mem-list">${names.map(k => { const x = m.mix[k]; return `<li><div class="grow"><span class="lt-text">${FEEL[k] || ""} <b>${esc(k)}</b></span><textarea class="mood-text" data-id="${x.id}" rows="2">${esc(x.text)}</textarea></div>
        <select class="mood-w" data-id="${x.id}" title="How much of her this mood is">${[1, 2, 3, 4, 5].map(v => `<option${v === x.weight ? " selected" : ""}>${v}</option>`).join("")}</select></li>`; }).join("")}</ul>
      <h4 class="mem-h">What you asked her</h4><p class="sub">How she talks, from what you told her ("mere baare mein mat bolo", "Boo kam bolo"). Each stands until you remove it; tell her more in any chat.</p>
      <ul class="mem-list">${(m.requests || []).length ? m.requests.map((r, i) => row(esc(r.rule), esc([r.said ? "you said: " + r.said : "", r.t].filter(Boolean).join(" · ")),
        `<span class="mem-acts"><button class="btn ghost sm" data-ask="${i}" title="Remove">✕</button></span>`)).join("") : `<li class="empty-note">Nothing yet.</li>`}</ul>
      <h4 class="mem-h">How she says words</h4><p class="sub">Your corrections. Use 🗣 under any of her messages, tell her in a chat or call ("future ko fyoo-char bolo"), or add one here.</p>
      <div class="mem-find"><input id="swd" placeholder="Word, as she writes it" maxlength="40"><input id="slk" placeholder="Sounds like: fyoo-char / फ़्यूचर" maxlength="60"><button class="btn sm" id="sadd">Add</button></div>
      <ul class="mem-list">${s.fixes.length ? s.fixes.map(f => row(`<b>${esc(f.word)}</b> → ${esc(f.spoken)}${f.typed ? ` <span class="lt-src">(${esc(f.typed)})</span>` : ""}`, esc([f.heard ? "she said: " + f.heard : "", f.source, f.uses ? "used " + f.uses + "×" : ""].filter(Boolean).join(" · ")),
        `<span class="mem-acts"><button class="btn ghost sm" data-play="${esc(f.word)}" title="Hear it">▶</button><button class="btn ghost sm" data-del="${f.id}" title="Remove">✕</button></span>`)).join("") : `<li class="empty-note">No corrections yet.</li>`}</ul>`;
    $$(".mood-w", box).forEach(sel => sel.onchange = async () => { await api("/api/mood/mix", { method: "POST", body: { id: Number(sel.dataset.id), weight: Number(sel.value) } }); toast("Saved."); });
    $$(".mood-text", box).forEach(ta => ta.onchange = async () => { await api("/api/mood/mix", { method: "POST", body: { id: Number(ta.dataset.id), text: ta.value } }); toast("Saved."); });
    $$("[data-del]", box).forEach(b => b.onclick = async () => { await api("/api/say/" + b.dataset.del, { method: "DELETE" }); memTab("voice", box, null, ov); });
    $$("[data-ask]", box).forEach(b => b.onclick = async () => { await api("/api/mood/requests/" + b.dataset.ask, { method: "DELETE" }); memTab("voice", box, null, ov); });
    $$("[data-play]", box).forEach(b => b.onclick = async () => { b.disabled = true; try { const r = await api("/api/say/test", { method: "POST", body: { text: b.dataset.play } }); playUrl(r.url, null); } catch (e) { toast(e.message); } b.disabled = false; });
    $("#sadd", box).onclick = async () => { const w = $("#swd", box).value.trim(), l = $("#slk", box).value.trim(); if (!w || !l) { toast("A word and how it sounds."); return; } try { await api("/api/say", { method: "POST", body: { word: w, like: l } }); memTab("voice", box, null, ov); } catch (e) { toast(e.message); } };
  } else if (tab === "plans") {
    const d = await api("/api/events");
    const who = { him: "you asked", her: "her idea", preset: "preset" };
    const stepTxt = st => st.map(x => { const [k, v] = Object.entries(x)[0]; return k === "music" ? (v === "pause" ? "stop music" : "music: " + (v.query || "")) : k === "call" ? "call: " + v : k === "remind" ? "reminder: " + v : "message: " + v; }).join(" → ");
    const nextTxt = p => p.status === "paused" ? "paused" : p.next_at ? "next " + new Date(p.next_at).toLocaleString(undefined, { weekday: "short", hour: "numeric", minute: "2-digit", day: "numeric", month: "short" }) : "";
    const plans = d.plans.map(p => row(`<b>${esc(p.title)}</b> <span class="lt-src">${esc(p.when)}</span>`,
      esc([nextTxt(p), who[p.source] || p.source, p.reason ? "why: " + p.reason : "", stepTxt(p.steps)].filter(Boolean).join(" · ")),
      `<span class="mem-acts"><button class="btn ghost sm" data-ev="${p.id}" data-act="now" title="Try it once now">▶</button><button class="btn ghost sm" data-ev="${p.id}" data-act="${p.status === "paused" ? "resume" : "pause"}">${p.status === "paused" ? "Resume" : "Pause"}</button><button class="btn ghost sm danger" data-ev="${p.id}" data-act="cancel">✕</button></span>`)).join("");
    const presets = d.presets.map(pr => `<button class="btn ghost sm" data-preset="${pr.key}" ${pr.added ? "disabled" : ""} title="${esc(pr.when)}">${pr.added ? "✓ " : "+ "}${esc(pr.title)}</button>`).join(" ");
    const own = d.own;
    const logRows = d.log.map(g => row(esc(`${g.title || ""} · ${g.what}`), esc([when(g.t), g.result].filter(Boolean).join(" · ").slice(0, 220)) + (g.ok ? "" : " ⚠")));
    box.innerHTML = `<p class="sub">Reminders, messages, music and calls at a time: ask her in a chat or on a call ("roz subah 9 baje good morning bhejna", "har 45 min break ka yaad dilana", "kal 7 baje call karna"), or add a preset. ${own.on ? `She also plans a few on her own (at most ${own.per_day} a day, ${own.left_today} left today; none from ${own.quiet[0]} to ${own.quiet[1]}${own.calls ? "" : "; she never calls on her own"}).` : "Her own plans are off."}</p>
      ${plans ? `<ul class="mem-list">${plans}</ul>` : `<p class="empty-note">Nothing planned yet.</p>`}
      <h4 style="margin:14px 0 6px">Presets</h4><div class="row-actions" style="flex-wrap:wrap;justify-content:flex-start">${presets}</div>
      <h4 style="margin:14px 0 6px">What happened</h4>${logRows.length ? `<ul class="mem-list">${logRows.join("")}</ul>` : `<p class="empty-note">Nothing yet.</p>`}`;
    $$("[data-ev]", box).forEach(b => b.onclick = async () => {
      try { await api(`/api/events/${b.dataset.ev}/${b.dataset.act}`, { method: "POST" }); toast(b.dataset.act === "now" ? "Trying it now…" : "Done."); }
      catch (e) { toast(e.message); }
      setTimeout(() => memTab("plans", box, null, ov), b.dataset.act === "now" ? 4000 : 0);
    });
    $$("[data-preset]", box).forEach(b => b.onclick = async () => {
      try { const r = await api(`/api/events/preset/${b.dataset.preset}`, { method: "POST" }); toast(r.line); } catch (e) { toast(e.message); }
      memTab("plans", box, null, ov);
    });
  } else if (tab === "calls") {
    const d = await api("/api/mem/calls");
    box.innerHTML = d.calls.length ? `<ul class="mem-list">${d.calls.map(c => row(`<b>${esc(c.topic)}</b> ${esc(c.note)}`, esc([when(c.started), c.minutes ? c.minutes + " min" : ""].filter(Boolean).join(" · ")))).join("")}</ul>`
      : `<p class="empty-note">No call notes yet. After a call she keeps a short note, only when something new came up.</p>`;
  } else if (tab === "files") {
    const d = await api("/api/mem/assets");
    box.innerHTML = `<div class="row-actions"><label class="btn ghost" for="memFile2">Add photos or files</label><input type="file" id="memFile2" multiple hidden></div>`;
    if (d.assets.length) box.appendChild(assetsEl(d.assets)); else box.insertAdjacentHTML("beforeend", `<p class="empty-note">No files yet. Add them here or with 📎 in “Tell her to remember” (then say who or what they are).</p>`);
    $("#memFile2", box).onchange = async e => { for (const f of [...e.target.files]) { try { await uploadAsset(f); } catch (err) { toast(err.message); } } memTab("files", box, null, ov); };
  }
}

$("#micBtn").onclick = () => (S.rec ? stopRec(true) : startRec());
async function startRec() {
  if (S.streaming) { toast("She's still replying."); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } }); }
  catch (e) { toast("The browser didn't allow the mic."); return; }
  S.audio.pause();
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const src = ctx.createMediaStreamSource(stream);
  const proc = ctx.createScriptProcessor(4096, 1, 1);
  const chunks = [];
  proc.onaudioprocess = e => chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
  src.connect(proc); proc.connect(ctx.destination);
  const t0 = Date.now();
  S.rec = { stream, ctx, src, proc, chunks, timer: setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $("#recTime").textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`; }, 250) };
  $("#composer").classList.add("recording"); $("#rec").hidden = false; input.hidden = true; $("#recTime").textContent = "0:00";
}
async function stopRec(doSend) {
  const r = S.rec; if (!r) return; S.rec = null;
  clearInterval(r.timer); r.proc.disconnect(); r.src.disconnect(); r.stream.getTracks().forEach(t => t.stop());
  const rate = r.ctx.sampleRate; await r.ctx.close();
  $("#composer").classList.remove("recording"); $("#rec").hidden = true; input.hidden = false;
  if (!doSend) return;
  const n = r.chunks.reduce((a, c) => a + c.length, 0);
  if (n < rate * 0.4) { toast("That was too short."); return; }
  const pcm = new Float32Array(n); let o = 0; for (const c of r.chunks) { pcm.set(c, o); o += c.length; }
  const wav = toWav(resample(pcm, rate, 16000), 16000);
  const ph = input.placeholder; input.placeholder = "Listening to you…";
  try {
    const res = await fetch("/api/transcribe?chat=" + encodeURIComponent((S.cur && S.cur.meta.id) || ""), { method: "POST", headers: { "Content-Type": "audio/wav" }, body: wav });
    const { text } = await res.json();
    if (text && text.trim()) send(text); else toast("I didn't catch that. Try again?");
  } catch (e) { toast("Couldn't hear that one."); }
  input.placeholder = ph;
}
function resample(x, from, to) {
  if (from === to) return x;
  const ratio = from / to, n = Math.floor(x.length / ratio), y = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * ratio), b = Math.min(x.length, Math.floor((i + 1) * ratio));
    let s = 0; for (let j = a; j < b; j++) s += x[j]; y[i] = s / Math.max(1, b - a);
  }
  return y;
}
function toWav(x, rate) {
  const buf = new ArrayBuffer(44 + x.length * 2), v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + x.length * 2, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) { const s = Math.max(-1, Math.min(1, x[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
  return new Blob([buf], { type: "audio/wav" });
}

function sheet(html, onOpen) {
  $("#sheetBody").innerHTML = html;
  $("#sheet").hidden = false; $("#sheetBack").hidden = false;
  $$("[data-close]", $("#sheet")).forEach(b => b.onclick = closeSheet);
  if (onOpen) onOpen($("#sheetBody"));
  const f = $("#sheet input, #sheet textarea"); if (f && fine()) f.focus({ preventScroll: true });
}
function closeSheet(event) {
  const hub = $("#sheetBody > .memory-hub");
  if (hub && event && hub.canDismiss && !hub.canDismiss()) return;
  if (hub) hub.remove();
  $("#sheet").hidden = true; $("#sheetBack").hidden = true; if (S.poll) { clearInterval(S.poll); S.poll = null; } }
$("#sheetBack").onclick = closeSheet;
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("#sheet").hidden) closeSheet(e); else closeSide(); } });

function askDelete(m) {
  sheet(`<h3>Delete this chat?</h3>
    <p class="sub">It leaves your chat list and she no longer sees or recalls it. It's moved to data\\chats_v2\\_deleted on this PC, not erased. What she already saved from it stays in What she remembers.</p>
    <div class="row-actions"><button class="btn ghost" data-close>Keep it</button><button class="btn danger" id="doDelete">Delete</button></div>`, b2 => {
    $("#doDelete", b2).onclick = async () => {
      try { await api(`/api/chats/${encodeURIComponent(m.id)}/delete`, { method: "POST" }); }
      catch (e) { toast(e.message); return; }
      closeSheet(); S.cur = null; await loadChats();
      if (!MooBoot.call("MooUI", "after", "deleted")) location.hash = newest() ? "#/c/" + newest().id : "#/new";
      toast("Deleted.");
    };
  });
}
function askArchive(m) {
  sheet(`<h3>Archive this chat?</h3>
    <p class="sub">It leaves your chat list and she stops recalling it. Nothing is deleted: it stays on this PC in data\\chats_v2\\_archived.</p>
    <div class="row-actions"><button class="btn ghost" data-close>Keep it</button><button class="btn danger" id="doArchive">Archive</button></div>`, b2 => {
    $("#doArchive", b2).onclick = async () => {
      await api(`/api/chats/${encodeURIComponent(m.id)}/archive`, { method: "POST" });
      closeSheet(); S.cur = null; await loadChats();
      if (!MooBoot.call("MooUI", "after", "archived")) location.hash = newest() ? "#/c/" + newest().id : "#/new";
      toast("Archived.");
    };
  });
}
function openMenu() {
  if (!S.cur) return;
  if (MooBoot.call("MooRem", "menu", S.cur.meta)) return;
  const m = S.cur.meta, mem = S.cur.memory || {}, n = S.cur.turns.length;
  sheet(`<h3>${esc(m.title)}</h3><p class="sub">${m.mode === "topic" ? "Topic chat" + (m.topic ? " · " + esc(m.topic) : "") : "Just talk"} · ${n} messages</p>
    <div class="menu">
      <button id="mPin">${ICON.pin}Pin to this chat's memory<span class="meta">${input.value.trim() ? "what you typed" : "a note"}</span></button>
      <button id="mMem">${ICON.brain}This chat's memory<span class="meta">${(mem.notes || []).length} notes</span></button>
      <button id="mCompact">${ICON.layers}Compact now<span class="meta">${mem.upto || 0} of ${n} summarised</span></button>
      <button id="mVoice">${ICON.speaker}Replies<span class="meta">${({ mix: "Mix", text: "Text", voice: "Voice notes", both: "Text + voice" })[replyMode()]}</span></button>
      <button id="mLang">${ICON.globe}Voice language<span class="meta">${m.lang === "en" ? "English" : "Hinglish"}</span></button>
      <button id="mSpotify">${ICON.speaker}Spotify<span class="meta" id="mSpotifyMeta">…</span></button>
      <button id="mGifs">${ICON.smile}GIFs<span class="meta" id="mGifsMeta">…</span></button>
      <button id="mRename">${ICON.edit}Rename</button>
      <button id="mSelect">${ICON.check}Select messages<span class="meta">to delete some</span></button>
      <button id="mArchive" class="danger">${ICON.box}Archive chat</button>
      ${["main", "daily", "learn", "memory"].includes(m.id) ? "" : `<button id="mDelete" class="danger">${ICON.trash}Delete chat</button>`}
    </div>`, body => {
    $("#mPin", body).onclick = pinNote;
    $("#mMem", body).onclick = openMemory;
    $("#mCompact", body).onclick = () => compactNow($("#mCompact", body));
    $("#mVoice", body).onclick = async () => {
      const next = { mix: "text", text: "voice", voice: "both", both: "mix" }[replyMode()];
      S.cur.meta = await patchChat({ reply: next }); paintHeader(); openMenu();
    };
    $("#mLang", body).onclick = async () => { S.cur.meta = await patchChat({ lang: m.lang === "en" ? "hi" : "en" }); openMenu(); };
    $("#mRename", body).onclick = openRename;
    $("#mSpotify", body).onclick = openSpotify;
    $("#mGifs", body).onclick = () => sheet(gifSetupHtml().replace("<h3>GIFs</h3>", `<h3>GIFs</h3>${S.gifsOn ? '<span class="pill-note">On · paste a new key to change it</span>' : ""}`),
                                            b2 => wireGifSetup(b2, closeSheet));
    api("/api/gifs/status").then(st => { S.gifsOn = st.connected; const el = $("#mGifsMeta", body); if (el) el.textContent = st.connected ? "On" : "Set up"; }).catch(() => {});
    api("/api/spotify/status").then(st => { const el = $("#mSpotifyMeta", body); if (el) el.textContent = st.connected ? "Connected" : st.configured ? "Not connected" : "Set up"; }).catch(() => {});
    $("#mSelect", body).onclick = () => { closeSheet(); startSelect(); };
    if ($("#mDelete", body)) $("#mDelete", body).onclick = () => askDelete(m);
    $("#mArchive", body).onclick = () => askArchive(m);
  });
}
async function openSpotify() {
  let st; try { st = await api("/api/spotify/status"); } catch (e) { toast("Couldn't reach Moo."); return; }
  if (st.connected) {
    sheet(`<h3>Spotify</h3><p class="sub">Connected. ${esc(st.now || "")}</p>
      <p class="sub">Ask her in a chat or on a call: "Arijit ka koi gaana lagao", "kuch romantic chalao", "agla gaana", "awaaz kam karo", "kaunsa gaana chal raha hai". It plays on the device where your Spotify is open.</p>
      <div class="row-actions"><button class="btn ghost" data-close>Done</button><button class="btn ghost danger" id="spOff">Disconnect</button></div>`, b => {
      $("#spOff", b).onclick = async () => { await api("/api/spotify/disconnect", { method: "POST" }); closeSheet(); toast("Spotify disconnected."); };
    });
    return;
  }
  const uris = (st.redirects || []).map(u => `<code>${esc(u)}</code>`).join("<br>");
  sheet(`<h3>Connect Spotify</h3>
    <p class="sub">Once, about two minutes (Spotify Premium lets her control playback):</p>
    <ol class="sub" style="padding-left:18px;margin:6px 0 12px">
      <li>On a computer, open <b>developer.spotify.com/dashboard</b>, log in with your Spotify, and tap <b>Create app</b>.</li>
      <li>Name it Moo. Under <b>Redirect URIs</b>, add each of these:<br>${uris}</li>
      <li>Tick <b>Web API</b>, save, open the app's <b>Settings</b> and copy the <b>Client ID</b> (not the secret).</li>
    </ol>
    <input id="spId" placeholder="Paste the Client ID" value="" autocomplete="off" spellcheck="false">
    <div class="row-actions"><button class="btn ghost" data-close>Later</button><button class="btn" id="spGo">${st.configured ? "Connect" : "Save and connect"}</button></div>`, b => {
    $("#spGo", b).onclick = async () => {
      const v = $("#spId", b).value.trim();
      if (v) { try { await api("/api/spotify/setup", { method: "POST", body: { client_id: v } }); } catch (e) { toast(e.message); return; } }
      else if (!st.configured) { toast("Paste the Client ID first."); return; }
      location.href = "/api/spotify/login";
    };
  });
}
$("#menuBtn").onclick = openMenu;
$("#titleBtn").onclick = () => openRename();

async function patchChat(body) {
  const was = S.cur.meta, meta = await api(`/api/chats/${encodeURIComponent(was.id)}`, { method: "PATCH", body });
  loadChats().catch(() => {});
  return Object.assign(meta, { count: was.count, calls: was.calls, last_dur: was.last_dur, rev: was.rev });
}
function openRename() {
  if (!S.cur) return;
  const m = S.cur.meta;
  sheet(`<h3>Rename chat</h3>
    <div class="field"><label for="rn">Name</label><input id="rn" maxlength="60" value="${esc(m.title)}"></div>
    ${m.mode === "topic" ? `<div class="field"><label for="rt">Topic</label><input id="rt" maxlength="80" value="${esc(m.topic || "")}"><span class="hint">She keeps this chat on this topic.</span></div>` : ""}
    <div class="row-actions"><button class="btn ghost" data-close>Cancel</button><button class="btn" id="rnSave">Save</button></div>`, body => {
    const save = async () => {
      const b = { title: $("#rn", body).value.trim() || m.title };
      if ($("#rt", body)) b.topic = $("#rt", body).value.trim();
      S.cur.meta = await patchChat(b); paintHeader(); closeSheet();
    };
    $("#rnSave", body).onclick = save;
    $("#rn", body).onkeydown = e => { if (e.key === "Enter") save(); };
  });
}

async function compactNow(btn) {
  if (btn) { btn.disabled = true; const meta = $(".meta", btn); if (meta) meta.textContent = "summarising…"; else btn.textContent = "Summarising…"; }
  try {
    S.cur.memory = await api(`/api/chats/${encodeURIComponent(S.cur.meta.id)}/compact`, { method: "POST" });
    toast(S.cur.memory.summary ? "Compacted. Older messages now live in the summary." : "Nothing to compact yet.");
    openMemory();
  } catch (e) { toast("Compacting didn't work this time."); if (btn) btn.disabled = false; }
}
function openMemory() {
  if (!S.cur) { toast("Start the chat first."); return; }
  const mem = S.cur.memory || { summary: "", notes: [], upto: 0 }, n = S.cur.turns.length;
  const notes = [...(mem.notes || [])];
  const list = () => notes.map((x, i) => `<li><span>${esc(x)}</span><button data-del="${i}" aria-label="Remove">×</button></li>`).join("");
  sheet(`<h3>This chat's memory</h3>
    <p class="sub">What Moo keeps from this chat only. Your shared world ("What she knows") comes along to every chat.</p>
    <span class="pill-note">${mem.upto || 0} of ${n} messages summarised${mem.compacted ? " · compacted " + esc(when(mem.compacted)) : ""}</span>
    <div class="field"><label for="sum">Summary</label><textarea id="sum" rows="8" placeholder="Empty for now. When the chat gets long she folds the older messages in here, or press Compact now.">${esc(mem.summary || "")}</textarea></div>
    <div class="field"><label for="newNote">Things to remember</label><ul class="notes" id="notes">${list()}</ul>
      <input id="newNote" placeholder="Add something for her to remember here, then Enter"></div>
    <div class="row-actions"><button class="btn ghost" id="compactBtn">Compact now</button><button class="btn" id="saveMem">Save</button></div>`, body => {
    const redraw = () => { $("#notes", body).innerHTML = list(); };
    $("#notes", body).onclick = e => { const b = e.target.closest("[data-del]"); if (b) { notes.splice(Number(b.dataset.del), 1); redraw(); } };
    $("#newNote", body).onkeydown = e => { if (e.key === "Enter" && e.target.value.trim()) { notes.push(e.target.value.trim()); e.target.value = ""; redraw(); } };
    $("#compactBtn", body).onclick = () => compactNow($("#compactBtn", body));
    $("#saveMem", body).onclick = async () => {
      const extra = $("#newNote", body).value.trim(); if (extra) notes.push(extra);
      S.cur.memory = await api(`/api/chats/${encodeURIComponent(S.cur.meta.id)}/memory`, { method: "PUT", body: { summary: $("#sum", body).value, notes } });
      closeSheet(); toast("Saved. It applies from your next message.");
    };
  });
}

async function openToday(day) {
  let t;
  try { t = await api("/api/today" + (day ? "?day=" + encodeURIComponent(day) : "")); } catch (e) { toast("Couldn't load today."); return; }
  const card = (title, x) => x ? `<div class="day-card"><h4>${title}</h4>${x.audio ? `<audio controls preload="none" src="${esc(x.audio)}"></audio>` : ""}<div class="md">${md(x.md)}</div></div>` : "";
  sheet(`<h3>Today</h3>
    ${t.days.length ? `<div class="field"><label for="dsel">Day</label><select id="dsel">${t.days.map(d => `<option${d === t.day ? " selected" : ""}>${esc(d)}</option>`).join("")}</select></div>` : `<p class="sub">Nothing yet.</p>`}
    ${card("Briefing", t.briefing)}${card("Words of the day", t.words)}
    <div class="row-actions"><span class="logline" id="mkLog"></span><button class="btn ghost" id="mkBtn"${t.making ? " disabled" : ""}>Make today's briefing</button><button class="btn ghost" id="postBtn"${t.making ? " disabled" : ""} title="Make it if needed (text, 2-3 min) and post it in the Daily update chat">Post today's update</button><button class="btn" data-close>Done</button></div>`, body => {
    const sel = $("#dsel", body); if (sel) sel.onchange = () => openToday(sel.value);
    const poll = () => { S.poll = setInterval(async () => {
      const s = await api("/api/today/status"); $("#mkLog", body).textContent = s.err || (s.log || []).slice(-1).join("");
      if (!s.on) { clearInterval(S.poll); S.poll = null; toast(s.err ? "The briefing failed." : "Today's briefing is ready."); openToday(); }
    }, 3000); };
    $("#mkBtn", body).onclick = async () => { await api("/api/today/make", { method: "POST" }); $("#mkBtn", body).disabled = true; $("#mkLog", body).textContent = "Working: research, writing, then recording (about 10 minutes)…"; poll(); };
    $("#postBtn", body).onclick = async () => {
      await api("/api/daily/now", { method: "POST" }); $("#postBtn", body).disabled = true; $("#mkBtn", body).disabled = true;
      $("#mkLog", body).textContent = "Working on today's update (about 3 minutes); it arrives in the Daily update chat…"; poll();
    };
    if (t.making) poll();
  });
}

async function learnWord() {
  chime.prime();
  let r;
  try { r = await api("/api/words/new", { method: "POST" }); } catch (e) { toast("Couldn't ask her: " + e.message); return; }
  if (!r.started) { toast("She's busy making something. Try again in a minute."); return; }
  const cid = r.chat, here = () => S.cur && S.cur.meta.id === cid;
  if (!here()) { location.hash = "#/c/" + encodeURIComponent(cid); await new Promise(ok => setTimeout(ok, 400)); }
  let ind = null, label = "Moo is picking a word…", posted = false;
  const show = () => {
    if (!here()) return;
    if (!ind || !ind.isConnected) { ind = document.createElement("div"); ind.className = "rec-ind"; ind.innerHTML = '<span class="mic-dot"></span><span class="ri-label"></span>'; thread().appendChild(ind); }
    $(".ri-label", ind).textContent = label; setChatStatus(posted ? "recording…" : "picking a word…"); toBottom(true);
  };
  const reload = async () => {
    try { const c = await api("/api/chats/" + encodeURIComponent(cid)); S.known[cid] = known(c.meta); if (here()) { S.cur = c; renderMessages(); } return c; }
    catch (e) { return null; }
  };
  show();
  const t = setInterval(async () => {
    let st; try { st = await api("/api/today/status"); } catch (e) { return; }
    if (!posted && (st.log || []).some(l => l.startsWith("new word:"))) {
      posted = true; label = "Moo is recording the word…"; await reload();
      const last = here() && S.cur.turns[S.cur.turns.length - 1];
      if (last) { const el = $$("#messages .row.moo"); if (el.length) el[el.length - 1].classList.add("pop"); }
    }
    if (st.on) { show(); return; }
    clearInterval(t); ind?.remove(); if (here()) setChatStatus("");
    if (st.err) { toast("The word didn't work: " + st.err); await reload(); return; }
    const c = await reload();
    const last = c && c.turns[c.turns.length - 1];
    if (last) notify(c.meta, last, !!last.audio, "New word: " + ((last.content.match(/New word: ([^*]+)\*\*/) || [])[1] || "ready"));
  }, 3000);
}
async function openLearned(open = null) {
  const current = memoryOrigin();
  let d = { topics: [] };
  try { d = await api("/api/knowledge"); } catch (e) { /* show empty */ }
  if (!current()) return;
  paintLearnedCount(d.topics);
  const day = t => { const x = new Date(t.replace(" ", "T")); return isNaN(x) ? t.slice(0, 10) : x.toLocaleDateString(undefined, { day: "numeric", month: "short" }); };
  const body = d.topics.length ? d.topics.map(t => `
    <details class="learn-topic"${t.topic === open ? " open" : ""} data-topic="${esc(t.topic)}">
      <summary><span class="lt-name">${esc(t.topic)}</span><span class="meta">${t.n} ${t.n === 1 ? "note" : "notes"} · ${day(t.updated)}</span></summary>
      <ul>${t.items.map(it => `<li class="${it.kind === "his view" ? "his" : ""}">
        <div><span class="lt-text">${it.kind === "his view" ? "<b>Your take</b> " : ""}${esc(it.text)}</span>
        <span class="lt-src">${esc([it.source, day(it.t)].filter(Boolean).join(" · "))}</span></div>
        <button class="icon-btn lt-del" data-id="${esc(it.id)}" aria-label="Forget this" title="Forget this"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></li>`).join("")}</ul>
      <button class="lt-forget" data-forget="${esc(t.topic)}">Forget everything about ${esc(t.topic)}</button>
    </details>`).join("") : `<p class="empty-note">Nothing yet. Ask her something factual (AI, news, a place, a gadget) and she will look it up, answer, and keep the important part here.</p>`;
  sheet(`<h3>What she's learned</h3>
    <p class="sub">Short notes she kept from her web searches, sorted by topic. Every chat can use them, so she answers from memory next time and only searches again when she has nothing recent. Stored on this PC.</p>
    <div class="learned">${body}</div>
    <div class="row-actions"><span class="hint grow">${S.search ? "Search: " + esc(S.searchProvider || "on") : "Web search is off in config.yaml"}</span><button class="btn ghost" data-close>Close</button></div>`, el => {
    $$(".lt-del", el).forEach(b => b.onclick = async () => {
      const topic = b.closest("details").dataset.topic;
      await api("/api/knowledge?id=" + encodeURIComponent(b.dataset.id), { method: "DELETE" });
      openLearned(topic);
    });
    $$(".lt-forget", el).forEach(b => b.onclick = async () => {
      if (!confirm(`Forget all ${b.dataset.forget} notes?`)) return;
      await api("/api/knowledge?topic=" + encodeURIComponent(b.dataset.forget), { method: "DELETE" });
      openLearned(); toast("Forgotten.");
    });
  });
}
function paintLearnedCount(topics) {
  const n = (topics || []).reduce((a, t) => a + t.n, 0);
  $("#learnedLabel").textContent = n ? String(n) : "";
}
async function openProfile() {
  const current = memoryOrigin();
  let mem;
  try { mem = await api("/api/memory"); }
  catch (e) { if (current()) toast("Connect to your PC to edit your shared background."); return; }
  if (!current() || typeof mem?.text !== "string") return;
  const theme = store("moo-theme") || "system";
  sheet(`<h3>What she knows</h3>
    <p class="sub">Your shared world (memory.md). It comes along to every chat, and edits apply from the next message.</p>
    <div class="field"><textarea id="memText" rows="14" spellcheck="false">${esc(mem.text)}</textarea></div>
    <div class="field prof-more"><label for="theme">Appearance</label><select id="theme">
      ${["system", "light", "dark"].map(x => `<option value="${x}"${x === theme ? " selected" : ""}>${x[0].toUpperCase() + x.slice(1)}</option>`).join("")}</select>
      <span class="hint model-hint">Chat model: ${esc(S.model || "")}. Everything runs on this PC.</span></div>
    <div class="field prof-more"><label>Her photo on calls</label><div class="photo-row"><span class="photo-thumb" style="${S.photo ? `background-image:url('${S.photo}')` : ""}"></span><button class="btn ghost" id="photoPick" type="button">${S.photo ? "Change photo" : "Add a photo"}</button></div></div>
    <div class="field prof-more"><label>Her picture</label><div class="photo-row">${MooBoot.call("MooAv", "html", MooBoot.call("MooAv", "person", "moo"), 44) || ""}<button class="btn ghost" id="avHer" type="button">Change</button></div></div>
    <div class="field prof-more"><label>Your picture</label><div class="photo-row">${MooBoot.call("MooAv", "html", MooBoot.call("MooAv", "person", "boo"), 44) || ""}<button class="btn ghost" id="avYou" type="button">Change</button></div></div>
    <div class="menu prof-more"><button id="outBtn" type="button">${ICON.globe}What left this PC<span class="meta">every request</span></button><button id="pushBtn" type="button">${ICON.bell}Notifications<span class="meta">${esc(MooBoot.call("MooPush", "summary") || "")}</span></button></div>
    <div class="row-actions"><button class="btn ghost" data-close>Close</button><button class="btn" id="memSave">Save</button></div>`, body => {
    $("#theme", body).onchange = e => { store("moo-theme", e.target.value); applyTheme(); };
    $("#outBtn", body).onclick = () => MooBoot.call("MooOut", "open");
    $("#pushBtn", body).onclick = () => MooBoot.call("MooPush", "open");
    $("#photoPick", body).onclick = () => { closeSheet(); $("#photoFile").click(); };
    $("#avHer", body).onclick = () => MooBoot.call("MooAv", "sheet", "moo");
    $("#avYou", body).onclick = () => MooBoot.call("MooAv", "sheet", "you");
    $("#memSave", body).onclick = async () => { await api("/api/memory", { method: "PUT", body: { text: $("#memText", body).value } }); closeSheet(); toast("Saved."); };
  });
}
function applyTheme() {
  const t = store("moo-theme") || "system";
  if (t === "system") document.documentElement.removeAttribute("data-theme"); else document.documentElement.dataset.theme = t;
}

const CALL = { id: null, stream: null, rec: null, gen: 0, queue: [], audio: null, done: true, t0: 0, timer: null, ring: null, abort: null, tap: false };
function callState(k, t) { $("#callInd").dataset.k = k; $("#callState").textContent = t; }
function paintCC() {
  const on = store("moo-call-cc") === "1";
  $("#call").classList.toggle("caps-on", on); $("#callCC").setAttribute("aria-pressed", String(on));
}
$("#callCC").onclick = () => { store("moo-call-cc", store("moo-call-cc") === "1" ? "0" : "1"); paintCC(); };
function callCaps(who, text) {
  const c = $("#callCaps"); if (!text) { c.innerHTML = ""; return; }
  c.innerHTML = `<span class="who">${who}</span> ${esc(text)}`;
}
function paintPhoto(url) {
  const bg = $("#callBg"); bg.classList.toggle("has", !!url);
  bg.style.backgroundImage = url ? `url("${url}")` : "";
  if (!url) MooBoot.call("MooAv", "call", bg.querySelector(".call-avatar"));
}
function ringStart() {
  chime.prime(); const c = chime.ctx; if (!c) return;
  CALL.ringT0 = Date.now();
  const beep = () => [[440, 0], [480, 0]].forEach(([f]) => {
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.05);
    g.gain.setValueAtTime(0.035, t + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.0);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1.05);
  });
  beep(); CALL.ring = setInterval(beep, 3000);
}
function ringStop() { clearInterval(CALL.ring); CALL.ring = null; }
async function openCall() {
  if (CALL.id) { $("#call").hidden = false; return; }
  unlockPlayer();
  if (S.streaming) { toast("She's still replying in the chat."); return; }
  try { CALL.stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { toast(location.protocol === "https:" || location.hostname === "127.0.0.1" || location.hostname === "localhost" ? "The browser didn't allow the mic." : "Calls need the mic, which browsers only allow over https (use the Tailscale link)."); return; }
  S.audio.pause();
  watchMic(CALL.stream);
  micGraph();
  let r; try { r = await api("/api/call", { method: "POST", body: { chat: S.cur ? S.cur.meta.id : "" } }); }
  catch (e) {
    paintPhoto(S.photo); $("#call").hidden = false; document.body.classList.add("in-call");
    callState("ring", "Calling…"); ringStart(); setTimeout(busyEnd, 2500); return;
  }
  CALL.id = r.id; paintPhoto(r.photo || S.photo);
  CALL.drive = store("moo-call-drive") === "1"; paintDrive();
  $("#call").hidden = false; document.body.classList.add("in-call");
  callState("ring", "Calling…"); callCaps(); paintCC(); $("#callTime").textContent = ""; $("#ptt").disabled = true;
  ringStart();
  callTurn(null);
}
function startTimer() {
  if (CALL.timer) return; CALL.t0 = Date.now();
  CALL.timer = setInterval(() => { const s = Math.floor((Date.now() - CALL.t0) / 1000); $("#callTime").textContent = `${Math.floor(s / 60)}:${pad(s % 60)}`; }, 500);
}
const PLAYER = new Audio(); PLAYER.preload = "auto";
let SILENCE = null;
function unlockPlayer() {
  chime.prime();
  if (CALL.unlocked || PLAYER.src && !PLAYER.paused) return;
  SILENCE = SILENCE || URL.createObjectURL(toWav(new Float32Array(1600), 16000));
  PLAYER.src = SILENCE; PLAYER.muted = false;
  PLAYER.play().then(() => { CALL.unlocked = true; }).catch(() => {});
}
function stopHer() {
  CALL.gen++; CALL.queue = []; CALL.blocked = false;
  PLAYER.onended = PLAYER.onerror = null; CALL.stopping = true; CALL.audio = null; PLAYER.pause(); CALL.stopping = false;
  if (CALL.abort) { CALL.abort.abort(); CALL.abort = null; }
}
function playNext() {
  if (CALL.audio || CALL.blocked) return;
  const url = CALL.queue.shift();
  if (!url) {
    if (CALL.rec) return;
    if (CALL.done) {
      $("#ptt").classList.remove("her");
      if (CALL.busy) { busyEnd(); return; }
      CALL.quietUntil = Date.now() + 500;
      idleState();
    }
    else callState("think", "Moo is thinking…");
    return;
  }
  CALL.audio = PLAYER;
  PLAYER.onended = () => { CALL.audio = null; playNext(); };
  PLAYER.onerror = () => { console.warn("call audio failed", url, PLAYER.error); CALL.audio = null; playNext(); };
  PLAYER.src = url;
  $("#ptt").classList.add("her"); callState("talk", "Moo is talking…");
  PLAYER.play().catch(err => {
    console.warn("call audio blocked", err);
    CALL.audio = null; CALL.blocked = true; CALL.queue.unshift(url);
    callState("warn", "Tap the mic to hear her");
  });
}
async function callTurn(wav, song) {
  const gen = ++CALL.gen, ac = new AbortController(); CALL.abort = ac; CALL.done = false;
  if (wav) callState("hear", song ? "Hearing the song…" : "Hearing you…"); else callState("ring", "Calling…");
  $("#ptt").disabled = false;
  const turn = "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), callId = CALL.id;
  let seen = 0, res, broke = null;
  try {
    res = await fetch(`/api/call/${callId}/turn?turn=${turn}` + (wav ? (song ? "&song=1" : "") : "&hello=1"), { method: "POST", signal: ac.signal,
      headers: wav ? { "Content-Type": "audio/wav" } : {}, body: wav || undefined });
    if (!res.ok) throw Object.assign(new Error(res.status === 404 ? "The call has ended." : await res.text()), { status: res.status });
  } catch (e) { broke = e; }
  const failed = e => { if (gen === CALL.gen) { ringStop(); CALL.done = true; if (e && e.name === "AbortError") idleState(); else if (!wav) busyEnd(); else callState("warn", "Something broke. Try again?"); } };
  if (broke && (broke.name === "AbortError" || broke.status)) { failed(broke); return; }
  const pump = async r => {
    const reader = r.body.getReader(), dec = new TextDecoder(), w = watchStream(reader); let buf = "";
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) { if (w.cut) throw new Error("the stream went quiet"); break; }
        w.tick();
        buf += dec.decode(value, { stream: true });
        let k; while ((k = buf.indexOf("\n\n")) >= 0) {
          const line = buf.slice(0, k).trim(); buf = buf.slice(k + 2);
          if (!line.startsWith("data:")) continue;
          seen++;
          if (gen !== CALL.gen) continue;
          onCallEvent(JSON.parse(line.slice(5)));
        }
      }
    } finally { w.stop(); }
  };
  const onCallEvent = e => {
        if (e.type === "heard") {
          if (!e.text) { callState("warn", e.why === "quiet" ? "Your mic sent silence. Check it isn't muted" : "Didn't catch that. Hold and talk again"); return; }
          callCaps("You", e.text); callState("think", "Moo is thinking…");
        } else if (e.type === "pulse") { callState("think", /pulse|list|items|work|changed|search|doc/.test((e.labels || []).join(" ")) ? "Checking Pulse…" : "Checking…"); }
        else if (e.type === "say") { CALL.said = e.i ? CALL.said + " " + e.text : e.text; callCaps("Moo", CALL.said); }
        else if (e.type === "reply") { if (e.text) callCaps("Moo", e.text); }
        else if (e.type === "audio") {
          const wait = CALL.ring ? Math.max(0, 5200 - (Date.now() - CALL.ringT0)) : 0, url = e.url;
          setTimeout(() => { if (gen !== CALL.gen) return; ringStop(); startTimer(); CALL.queue.push(url); playNext(); }, wait);
        }
        else if (e.type === "error") { ringStop(); callState("warn", e.text || "Something broke."); }
        else if (e.type === "busy") { CALL.busy = true; }
        else if (e.type === "done") { CALL.done = true; if (!CALL.audio && !CALL.queue.length && !CALL.blocked && !CALL.ring) { ringStop(); if (CALL.busy) busyEnd(); else if (e.empty) callState("warn", CALL.drive ? "Didn't catch that. Say it again" : "Didn't catch that. Hold and talk again"); else idleState(); } }
  };
  let ok = false;
  if (!broke) {
    try { await pump(res); ok = true; }
    catch (e) { if (e.name === "AbortError" || ac.signal.aborted) ok = true; }
  }
  if (!ok && gen === CALL.gen && CALL.id === callId) {
    let before = null;
    const got = await readOn(`/api/call/${callId}/live`, turn, () => seen, pump, st => {
      if (gen !== CALL.gen) return;
      if (st) { if (!before) before = [$("#callInd").dataset.k, $("#callState").textContent]; callState("think", "Reconnecting…"); }
      else if (before) { if ($("#callState").textContent === "Reconnecting…") callState(...before); before = null; }
    });
    if (got !== true) { failed(broke); return; }
  }
  if (gen === CALL.gen) { CALL.done = true; CALL.abort = null; if (!CALL.audio && !CALL.queue.length && !CALL.rec) { $("#ptt").classList.remove("her"); } }
}
function micGraph() {
  if (CALL.mic || !CALL.stream) return CALL.mic;
  chime.prime(); const ctx = chime.ctx; if (!ctx) return null;
  const src = ctx.createMediaStreamSource(CALL.stream), proc = ctx.createScriptProcessor(4096, 1, 1);
  const an = ctx.createAnalyser(); an.fftSize = 512;
  const mute = ctx.createGain(); mute.gain.value = 0;
  proc.onaudioprocess = e => {
    const x = e.inputBuffer.getChannelData(0);
    if (CALL.rec) CALL.rec.chunks.push(new Float32Array(x));
    if (CALL.drive) driveTick(x, ctx.sampleRate);
  };
  src.connect(proc); src.connect(an); proc.connect(mute); mute.connect(ctx.destination);
  CALL.mic = { ctx, src, proc, an, mute };
  ctx.onstatechange = () => { if (CALL.id && ctx.state !== "running" && ctx.state !== "closed") ctx.resume().catch(() => {}); };
  return CALL.mic;
}
function wakeMic() { const m = CALL.mic; if (m && m.ctx.state !== "running") m.ctx.resume().catch(() => {}); }
function recStart(auto) {
  if (!CALL.id || CALL.rec) return;
  if (!auto) { stopHer(); ringStop(); }
  const mic = micGraph(); if (!mic) { callState("warn", "The mic isn't ready. End and call again"); return; }
  wakeMic();
  CALL.rec = { chunks: [], t0: Date.now(), rate: mic.ctx.sampleRate };
  $("#ptt").classList.add("on"); $("#ptt").classList.remove("her"); callState("listen", "Listening…");
  const an = mic.an;
  const buf = new Float32Array(an.fftSize), ind = $("#callInd");
  const tick = () => {
    if (CALL.rec !== rec) { ind.style.removeProperty("--lvl"); return; }
    an.getFloatTimeDomainData(buf); let e = 0; for (const x of buf) e += x * x;
    const r = Math.sqrt(e / buf.length); rec.loud = Math.max(rec.loud || 0, r);
    ind.style.setProperty("--lvl", Math.min(1, r * 9).toFixed(2));
    if (Date.now() - rec.t0 > 1500 && (rec.loud || 0) < 0.002) $("#callState").textContent = "No sound from your mic…";
    requestAnimationFrame(tick);
  };
  const rec = CALL.rec; requestAnimationFrame(tick);
  $("#pttHint").textContent = auto ? "Drive mode: pause and she answers" : "Release to send · or tap again";
}
async function recStop(send) {
  const r = CALL.rec; if (!r) return; CALL.rec = null; CALL.tap = false;
  const rate = r.rate;
  $("#ptt").classList.remove("on"); $("#pttHint").textContent = CALL.drive ? "Drive mode: just talk, she listens" : "Hold to talk · or tap, talk, tap";
  const n = r.chunks.reduce((a, c) => a + c.length, 0), held = (Date.now() - r.t0) / 1000;
  if (send && n < rate * 0.5) {
    if (held >= 0.8) { wakeMic(); callState("warn", "The mic sent no sound. Try once more"); }
    else callState("warn", "Too short. Hold and talk");
    return;
  }
  if (!send) { idleState(); return; }
  let loud = 0;
  for (const c of r.chunks) { let e = 0; for (let i = 0; i < c.length; i += 4) e += c[i] * c[i]; loud = Math.max(loud, Math.sqrt(e / (c.length / 4))); }
  if (loud < 0.002) { wakeMic(); callState("warn", "Your mic sent silence. Check it isn't muted"); return; }
  const pcm = new Float32Array(n); let o = 0; for (const c of r.chunks) { pcm.set(c, o); o += c.length; }
  callTurn(toWav(resample(pcm, rate, 16000), 16000));
}
let pttDown = 0;
function pttPress(e) {
  if (e.cancelable) e.preventDefault();
  unlockPlayer(); wakeMic();
  if (CALL.blocked) { CALL.blocked = false; playNext(); return; }
  if (CALL.rec) { pttDown = 0; recStop(true); return; }
  pttDown = Date.now(); recStart();
}
function pttRelease(e) {
  wakeMic();
  if (!pttDown) return;
  if (e && e.cancelable) e.preventDefault();
  const held = Date.now() - pttDown; pttDown = 0;
  if (!CALL.rec) return;
  if (held < 350) { CALL.tap = true; $("#pttHint").textContent = "Tap to send"; return; }
  recStop(true);
}
const ptt = $("#ptt");
ptt.addEventListener("touchstart", pttPress, { passive: false });
ptt.addEventListener("touchend", pttRelease, { passive: false });
ptt.addEventListener("touchcancel", pttRelease, { passive: false });
ptt.addEventListener("pointerdown", e => { if (e.pointerType === "touch") return; try { ptt.setPointerCapture(e.pointerId); } catch (x) { /* ok */ } pttPress(e); });
ptt.addEventListener("pointerup", e => { if (e.pointerType !== "touch") pttRelease(e); });
ptt.addEventListener("pointercancel", e => { if (e.pointerType !== "touch") pttRelease(e); });
document.addEventListener("touchend", e => {
  if (!pttDown || $("#call").hidden) return;
  const other = e.target.closest && e.target.closest("button");
  if (other && other !== ptt) { pttRelease(null); return; }
  pttRelease(e);
}, { passive: false });
document.addEventListener("pointerup", e => { if (pttDown && e.pointerType !== "touch" && !$("#call").hidden) pttRelease(e); });
ptt.addEventListener("contextmenu", e => e.preventDefault());
$("#call").addEventListener("click", wakeMic);
document.addEventListener("keydown", e => { if (!CALL.id || $("#call").hidden || e.code !== "Space" || e.repeat) return; pttPress(e); });
document.addEventListener("keyup", e => { if (!CALL.id || $("#call").hidden || e.code !== "Space") return; pttRelease(e); });
function endCall(quiet) {
  setTimeout(() => poll(), 1500);
  const id = CALL.id, secs = CALL.t0 ? Math.floor((Date.now() - CALL.t0) / 1000) : 0;
  $("#call").hidden = true; document.body.classList.remove("in-call"); pttDown = 0;
  const safe = f => { try { f(); } catch (e) { console.warn("end call:", e); } };
  safe(() => $("#ptt").classList.remove("on", "her"));
  safe(stopHer); safe(ringStop);
  CALL.rec = null;
  safe(() => { if (CALL.mic) { const m = CALL.mic; CALL.mic = null; [m.src, m.proc, m.an, m.mute].forEach(n => safe(() => n.disconnect())); } });
  safe(() => { if (CALL.stream) CALL.stream.getTracks().forEach(t => t.stop()); });
  if (id) fetch(`/api/call/${id}`, { method: "DELETE", keepalive: true }).catch(() => {});
  clearInterval(CALL.timer);
  Object.assign(CALL, { id: null, stream: null, mic: null, timer: null, t0: 0, tap: false, blocked: false, busy: false, audio: null, queue: [] });
  if (!quiet) toast(secs ? `Call ended · ${Math.floor(secs / 60)}:${pad(secs % 60)}. Nothing from it was saved.` : "Call ended.");
}
const endBtn = $("#callEnd");
endBtn.onclick = () => { if (CALL.id || !$("#call").hidden) endCall(); };
endBtn.addEventListener("touchend", e => { if (e.cancelable) e.preventDefault(); if (CALL.id || !$("#call").hidden) endCall(); }, { passive: false });
window.addEventListener("pagehide", e => { if (CALL.id && !e.persisted) navigator.sendBeacon(`/api/call/${CALL.id}/end`); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden || !CALL.id) return;
  chime.prime(); wakeMic();
  const micOk = CALL.stream && CALL.stream.getAudioTracks().some(t => t.readyState === "live" && !t.muted);
  if (!micOk) rewire("back from the background");
  if (CALL.audio === PLAYER && PLAYER.paused && PLAYER.src && !PLAYER.ended)
    PLAYER.play().catch(() => { CALL.audio = null; CALL.blocked = true; CALL.queue.unshift(PLAYER.src); callState("warn", "Tap the mic to hear her"); });
  else if (!CALL.audio && CALL.queue.length) { CALL.blocked = false; playNext(); }
});
$("#callPhoto").onclick = () => $("#photoFile").click();
$("#photoFile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  if (f.size > 15 * 1024 * 1024) { toast("That photo is over 15 MB."); return; }
  try {
    const r = await fetch("/api/photo", { method: "POST", headers: { "Content-Type": f.type }, body: f });
    if (!r.ok) throw new Error(await r.text());
    S.photo = (await r.json()).photo; paintPhoto(S.photo); toast("Photo updated.");
  } catch (err) { toast("Couldn't save that photo."); }
};

const MIC_OPTS = { audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } };
let reMicT = null;
function watchMic(stream) {
  stream.getAudioTracks().forEach(t => { t.onended = () => rewire("the mic stopped"); });
}
function rewire(why) {
  if (!CALL.id) return;
  clearTimeout(reMicT);
  reMicT = setTimeout(async () => {
    if (!CALL.id) return;
    console.info("call: audio route changed (" + why + "), taking the mic again");
    try {
      const st = await navigator.mediaDevices.getUserMedia(MIC_OPTS);
      const old = CALL.stream; CALL.stream = st; watchMic(st);
      if (CALL.mic) { const m = CALL.mic; CALL.mic = null; [m.src, m.proc, m.an, m.mute].forEach(n => { try { n.disconnect(); } catch (e) { /* gone */ } }); }
      if (old) old.getTracks().forEach(t => { if (!st.getTracks().includes(t)) t.stop(); });
      micGraph(); wakeMic();
      if (CALL.rec) { CALL.rec = null; $("#ptt").classList.remove("on"); pttDown = 0; idleState(); }
      toast("Audio switched. Carry on.");
    } catch (e) { callState("warn", "Tap the mic once to get the mic back"); }
    if (CALL.audio === PLAYER && PLAYER.paused && PLAYER.src) PLAYER.play().catch(() => { CALL.blocked = true; });
  }, 700);
}
if (navigator.mediaDevices && navigator.mediaDevices.addEventListener)
  navigator.mediaDevices.addEventListener("devicechange", () => rewire("device change"));
PLAYER.addEventListener("pause", () => {
  if (CALL.id && CALL.audio === PLAYER && !PLAYER.ended && PLAYER.src && !CALL.stopping)
    setTimeout(() => { if (CALL.audio === PLAYER && PLAYER.paused) PLAYER.play().catch(() => { CALL.audio = null; CALL.blocked = true; CALL.queue.unshift(PLAYER.src); callState("warn", "Tap the mic to hear her"); }); }, 300);
});
async function pickOutput() {
  if (!PLAYER.setSinkId) { toast("On iPhone, pick speaker or earphones in Control Center (the AirPlay icon)."); return; }
  let outs = [];
  try { outs = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === "audiooutput"); } catch (e) { /* none */ }
  if (!outs.length) { toast("No other speakers found."); return; }
  const i = (outs.findIndex(d => d.deviceId === (PLAYER.sinkId || "default")) + 1) % outs.length;
  try { await PLAYER.setSinkId(outs[i].deviceId); toast("Now playing on: " + (outs[i].label || "speaker " + (i + 1))); }
  catch (e) { toast("Couldn't switch the speaker."); }
}
$("#callOut").onclick = pickOutput;

function idleState() {
  if (CALL.drive) callState("listen", "I'm listening… just talk");
  else callState("idle", "Your turn");
}
function busyEnd() {
  if (CALL.busyShown) return; CALL.busyShown = true;
  ringStop(); callState("warn", "Busy");
  chime.prime(); const c = chime.ctx;
  if (c) for (let i = 0; i < 3; i++) [480, 620].forEach(f => {
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 1.0;
    o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.03, t + 0.03);
    g.gain.setValueAtTime(0.03, t + 0.48); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.52);
  });
  setTimeout(() => { CALL.busyShown = false; endCall(true); toast("Moo is busy right now. Try again in a bit."); }, 3400);
}
const D = { floor: 0.004, pre: [], speech: 0, silent: 0, lvlT: 0 };
function driveReady() {
  return CALL.id && CALL.drive && CALL.done && !CALL.audio && !CALL.queue.length && !CALL.ring && !CALL.blocked &&
    !CALL.songing && !CALL.busy && Date.now() > (CALL.quietUntil || 0);
}
function driveTick(x, rate) {
  let e = 0; for (let i = 0; i < x.length; i += 2) e += x[i] * x[i];
  const r = Math.sqrt(e / (x.length / 2)), dur = x.length / rate, thr = Math.max(0.012, D.floor * 3);
  const rec = CALL.rec;
  if (rec && rec.vad) {
    if (r > thr * 0.7) D.silent = 0; else D.silent += dur;
    if (r > thr) rec.voiced = (rec.voiced || 0) + dur;
    const held = (Date.now() - rec.t0) / 1000;
    if ((D.silent >= 1.2 && (rec.voiced || 0) >= 0.4) || held > 30) recStop(true);
    else if (D.silent >= 2.5 && (rec.voiced || 0) < 0.4) { recStop(false); }
    return;
  }
  if (rec || !driveReady()) { D.pre = []; D.speech = 0; return; }
  D.pre.push(new Float32Array(x)); if (D.pre.length > 4) D.pre.shift();
  if (r > thr) D.speech += dur; else { D.speech = 0; D.floor = D.floor * 0.95 + r * 0.05; }
  const now = Date.now();
  if (now - D.lvlT > 120) { D.lvlT = now; $("#callInd").style.setProperty("--lvl", Math.min(1, r * 9).toFixed(2)); }
  if (D.speech >= 0.15) {
    recStart(true);
    if (CALL.rec) { CALL.rec.vad = true; CALL.rec.chunks = D.pre.slice(); }
    D.pre = []; D.speech = 0; D.silent = 0;
  }
}
function paintDrive() {
  $("#callDrive").setAttribute("aria-pressed", String(!!CALL.drive));
  $("#call").classList.toggle("drive", !!CALL.drive);
  $("#pttHint").textContent = CALL.drive ? "Drive mode: just talk, she listens" : "Hold to talk · or tap, talk, tap";
}
$("#callDrive").onclick = () => {
  CALL.drive = !CALL.drive; store("moo-call-drive", CALL.drive ? "1" : "0");
  unlockPlayer(); wakeMic(); micGraph(); paintDrive();
  if (!CALL.rec && CALL.done && !CALL.audio && !CALL.ring) idleState();
  toast(CALL.drive ? "Drive mode on: just talk, no buttons." : "Drive mode off: hold the button to talk.");
};

const SONG_SECS = 12;
async function listenToSong(onTick) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume().catch(() => {});
  let stream = CALL.stream;
  const own = !stream;
  if (own) stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
  const src = ctx.createMediaStreamSource(stream), proc = ctx.createScriptProcessor(4096, 1, 1), mute = ctx.createGain();
  mute.gain.value = 0; const chunks = [];
  proc.onaudioprocess = e => chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
  src.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
  for (let s = SONG_SECS; s > 0; s--) { onTick(s); await new Promise(ok => setTimeout(ok, 1000)); }
  src.disconnect(); proc.disconnect(); const rate = ctx.sampleRate; await ctx.close();
  if (own) stream.getTracks().forEach(t => t.stop());
  const n = chunks.reduce((a, c) => a + c.length, 0), pcm = new Float32Array(n); let o = 0;
  for (const c of chunks) { pcm.set(c, o); o += c.length; }
  return toWav(resample(pcm, rate, 16000), 16000);
}
$("#songBtn").onclick = async () => {
  if (S.streaming || S.songing) return;
  chime.prime(); S.songing = true;
  const ph = input.placeholder, btn = $("#songBtn"); btn.classList.add("on");
  try {
    const wav = await listenToSong(s => { input.placeholder = `Listening to the song… ${s}`; });
    input.placeholder = "Working out the song…";
    const r = await fetch("/api/song", { method: "POST", headers: { "Content-Type": "audio/wav" }, body: wav });
    if (!r.ok) throw new Error(await r.text());
    const g = await r.json();
    const heard = g.lyrics ? `“${g.lyrics.length > 90 ? g.lyrics.slice(0, 90) + "…" : g.lyrics}”` : "(only music)";
    input.placeholder = ph;
    send(`🎵 Kaunsa gaana hai ye? ${heard}`, g.extra);
  } catch (e) { toast("Couldn't listen to the song."); input.placeholder = ph; }
  btn.classList.remove("on"); S.songing = false;
};
$("#callSong").onclick = async () => {
  if (!CALL.id || CALL.rec || CALL.songing) return;
  unlockPlayer(); stopHer(); CALL.songing = true;
  try {
    const wav = await listenToSong(s => callState("listen", `Listening to the song… ${s}`));
    callState("hear", "Hearing the song…");
    CALL.songWav = wav;
    callTurn(wav, true);
  } catch (e) { callState("warn", "Couldn't listen to the song"); }
  CALL.songing = false;
};

(async function start() {
  applyTheme();
  try { await loadChats(); } catch (e) { toast("Can't reach the app. Is it running?"); }
  await route();
  grow();
  loadWordsLabel();
  api("/api/you/name").then(d => setYouName(d && d.name)).catch(() => {});
})();
