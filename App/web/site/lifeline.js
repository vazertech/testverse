"use strict";
(function () {
  const KEY = "moo-relay-key", OUT = "moo-lifeline-out", KEEP = 50, DAY = 864e5, EVERY = 20000, MAX = 4000;
  const WORK = "moo-lifeline-work", TAB = "moo-lifeline-tab", WORK_EVERY = 300000, WORK_FRONT = 60000;
  const WAKE_FRESH = 180000, WAKE_FAST = 4000, WAKE_WATCH = 120000, PICKUP = 45000, WAKE_NOTE = 600000;
  const WHY = { no_keyboard: "its keyboard to her PC isn't on", no_root: "it has no root for the keyboard",
                timeout: "the key press didn't finish" };
  const DONE = /\b(done|closed|complete\w*|shipped|merged|resolved|cancel\w*)\b/i;
  const ACTIVE = /\b(in[_ ]progress|doing|in[_ ]review|review|started|wip|blocked)\b/i;
  const C = window.MooRelayCrypto;
  const $ = id => document.getElementById(id);
  const el = { state: $("state"), open: $("open"), list: $("list"), note: $("note"), form: $("compose"), text: $("text"),
               wake: $("wake") };
  let out = load(OUT, []), timer = 0, busy = false, again = false, lastNote = "";
  let wakeUntil = 0, fastT = 0, wakeMsg = "", tapMsg = "", wakeBusy = false;
  if (!Array.isArray(out)) out = [];
  const w = { tabs: $("tabs"), chat: $("tabChat"), work: $("tabWork"), count: $("workCount"), box: $("work"),
              when: $("workWhen"), refresh: $("workRefresh"), list: $("workList"), open: $("workOpen") };
  const hasWork = Object.keys(w).every(k => w[k]);
  let work = goodWork(load(WORK, null)), workMsg = "", workAsked = 0, workBusy = false, tab = load(TAB, "chat");

  function load(k, d) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? d : v; } catch (e) { return d; }
  }
  function save() {
    try { localStorage.setItem(OUT, JSON.stringify(out)); } catch (e) { /* this page only */ }
  }
  function key() {
    const k = load(KEY, null), j = k && k.jwk;
    return j && typeof k.kid === "string" && j.kty === "EC" && j.crv === "P-256" && !("d" in j) ? k : null;
  }
  function when(ms) {
    const d = new Date(ms), now = new Date();
    if (!ms || isNaN(d)) return "";
    const hm = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return d.toDateString() === now.toDateString() ? hm : d.toLocaleDateString([], { day: "numeric", month: "short" }) + " " + hm;
  }
  function lastSeen(ms, now) {
    const d = new Date(Number(ms) || NaN), n = new Date(now === undefined ? Date.now() : now);
    if (!Number(ms) || isNaN(d) || isNaN(n)) return "offline";
    const hm = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const gap = Math.round((day(n) - day(d)) / 864e5);
    const on = gap <= 0 ? "today" : gap === 1 ? "yesterday"
      : d.toLocaleDateString([], d.getFullYear() === n.getFullYear() ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" });
    return "last seen " + on + " at " + hm;
  }
  function goodItem(i) {
    if (!i || typeof i !== "object" || typeof i.title !== "string" || !i.title) return null;
    const o = { title: i.title.slice(0, 200), project: String(i.project || "").slice(0, 80), state: String(i.state || "").slice(0, 30),
                due: /^\d{4}-\d{2}-\d{2}$/.test(i.due || "") ? i.due : "" };
    if (i.req === true) o.req = true;
    return o;
  }
  function goodMention(m) {
    const o = goodItem(m);
    if (!o) return null;
    delete o.req;
    o.by = typeof m.by === "string" ? m.by.slice(0, 60) : "";
    o.at = typeof m.at === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?Z$/.test(m.at) ? m.at : "";
    o.text = typeof m.text === "string" ? m.text.slice(0, 160) : "";
    return o;
  }
  function goodWork(j) {
    if (!j || typeof j !== "object" || !Array.isArray(j.items)) return null;
    return { items: j.items.map(goodItem).filter(Boolean).slice(0, 200),
             mentions: (Array.isArray(j.mentions) ? j.mentions : []).map(goodMention).filter(Boolean).slice(0, 40),
             at: Number(j.at) || 0, open: /^https:\/\/\S+$/.test(j.open || "") ? j.open : "" };
  }
  function ymd(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayOf(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function dayText(s, now) {
    const d = dayOf(s), t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const gap = Math.round((d - t) / DAY);
    if (gap === 0) return "today";
    if (gap === 1) return "tomorrow";
    if (gap === -1) return "yesterday";
    const o = { day: "numeric", month: "short" };
    if (gap > 1 && gap < 7) o.weekday = "short";
    if (d.getFullYear() !== t.getFullYear()) o.year = "numeric";
    return d.toLocaleDateString([], o);
  }
  function groups(items, nowMs, mentions) {
    const now = new Date(nowMs === undefined ? Date.now() : nowMs), today = ymd(now);
    const week = ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7));
    const g = [["Mentioned you", false, []], ["Overdue", true, []], ["Due today", true, []], ["Requests", false, []],
               ["This week", false, []], ["In progress", false, []], ["Also open", false, []]];
    const line = (...xs) => xs.filter(Boolean).join(" · ");
    const ment = (mentions || []).filter(m => !DONE.test(m.state)).sort((a, b) => (b.at || "").localeCompare(a.at || ""));
    for (const m of ment) {
      const t = Date.parse(m.at);
      g[0][2].push([m.title, line(m.by, m.by && !isNaN(t) ? when(t) : "", m.project), m.text]);
    }
    const sorted = items.slice().sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999") || a.title.localeCompare(b.title));
    for (const i of sorted) {
      if (DONE.test(i.state)) continue;
      const st = i.state.replace(/_/g, " "), d = i.due;
      if (i.req) g[3][2].push([i.title, line(d ? "due " + dayText(d, now) : "", i.project)]);
      else if (d && d < today) g[1][2].push([i.title, line("since " + dayText(d, now), st, i.project)]);
      else if (d === today) g[2][2].push([i.title, line(st, i.project)]);
      else if (d && d <= week) g[4][2].push([i.title, line(dayText(d, now), st, i.project)]);
      else if (ACTIVE.test(i.state)) g[5][2].push([i.title, line(d ? "due " + dayText(d, now) : "", st, i.project)]);
      else g[6][2].push([i.title, line(d ? "due " + dayText(d, now) : "", st, i.project)]);
    }
    return g.filter(x => x[2].length);
  }
  function show(t) {
    if (!hasWork) return;
    tab = t === "work" && work ? "work" : "chat";
    try { localStorage.setItem(TAB, JSON.stringify(tab)); } catch (e) { /* this page only */ }
    w.chat.setAttribute("aria-pressed", String(tab === "chat"));
    w.work.setAttribute("aria-pressed", String(tab === "work"));
    el.list.hidden = el.form.hidden = tab === "work";
    w.box.hidden = tab !== "work";
    if (tab === "work" && Date.now() - workAsked >= WORK_FRONT) askWork(false);
  }
  function renderWork() {
    if (!hasWork) return;
    w.tabs.hidden = !work;
    if (!work) { if (tab === "work") show("chat"); return; }
    const gs = groups(work.items, undefined, work.mentions), n = gs.filter(x => x[1]).reduce((a, x) => a + x[2].length, 0);
    w.count.textContent = n ? String(n) : "";
    w.count.hidden = !n;
    w.when.textContent = workMsg || (work.at ? "From Pulse · " + when(work.at) : "");
    w.list.textContent = "";
    if (!gs.length) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = work.at ? "Nothing open on Pulse." : "Pulse's list comes here.";
      w.list.appendChild(p);
    }
    for (const [label, late, rows] of gs) {
      const h = document.createElement("div");
      h.className = late ? "group late" : "group";
      h.textContent = label;
      w.list.appendChild(h);
      for (const [title, line, quote] of rows) {
        const it = document.createElement("div"), a = document.createElement("div"), b = document.createElement("div");
        it.className = "item";
        a.className = "title";
        a.textContent = title;
        b.className = "sub";
        b.textContent = line;
        it.append(a, b);
        if (quote) {
          const q = document.createElement("div");
          q.className = "quote";
          q.textContent = quote;
          it.append(q);
        }
        w.list.appendChild(it);
      }
    }
    w.open.hidden = !work.open;
    if (work.open) w.open.href = work.open;
    w.refresh.disabled = workBusy;
  }
  async function askWork(fresh) {
    if (!hasWork || workBusy) return;
    workBusy = true;
    workAsked = Date.now();
    renderWork();
    const kept = () => (work && work.at ? "; this is from " + when(work.at) : "");
    try {
      const r = await fetch("/relay/pulse" + (fresh ? "?fresh=1" : ""), { cache: "no-store", credentials: "same-origin" });
      if (r.status === 401) workMsg = "";
      else if (!r.ok) workMsg = "Can't reach the relay" + kept();
      else {
        const j = await r.json();
        if (!j || j.enabled !== true) {
          work = null;
          workMsg = "";
          try { localStorage.removeItem(WORK); } catch (e) { /* none */ }
        } else {
          const got = goodWork(j);
          if (got && (got.at || !work) && got.at >= (work ? work.at : 0)) work = got;
          if (work && got && got.open && !work.open) work.open = got.open;
          if (work && work.at) try { localStorage.setItem(WORK, JSON.stringify(work)); } catch (e) { /* this page only */ }
          workMsg = j.error === "refused" ? "Pulse refused the relay's token: give it a new one (relay_setup.py pulse on the PC)"
            : j.error === "busy" ? "Pulse is busy" + kept()
            : j.error ? "Pulse didn't answer" + kept() : "";
        }
      }
    } catch (e) {
      workMsg = "No network" + kept();
    } finally {
      workBusy = false;
    }
    renderWork();
  }

  function note(t) {
    lastNote = t || "";
    el.note.textContent = lastNote;
    el.note.hidden = !lastNote;
  }
  function render() {
    el.list.textContent = "";
    if (!out.length) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = "Write to her here. Your messages wait for her, sealed: only her PC can open them, and she answers when it's back on.";
      el.list.appendChild(p);
      return;
    }
    for (const m of out) {
      const b = document.createElement("div"), meta = document.createElement("div"), s = document.createElement("span");
      b.className = "msg";
      b.textContent = m.text;
      meta.className = "meta";
      meta.textContent = when(m.t) + " ";
      s.className = m.state === "unsent" || m.state === "refused" ? "unsent" : "tick";
      s.textContent = { unsent: "not sent yet", refused: "not taken", waiting: "✓", taken: "✓✓" }[m.state] || "";
      s.title = { unsent: "on this phone: sent when there's a network", refused: "the relay refused it",
                  waiting: "waiting at the relay", taken: "her PC has it" }[m.state] || "";
      meta.appendChild(s);
      el.list.append(b, meta);
    }
    el.list.scrollTop = el.list.scrollHeight;
  }

  function wakeView(wk, on, seen) {
    const v = { line: "", note: "", button: false };
    if (on) return v;
    const good = wk && typeof wk === "object" && Number.isFinite(wk.age) && Number.isFinite(wk.at);
    const sent = good ? String(wk.sent || "") : "";
    if (!good || wk.age >= WAKE_FRESH) {
      v.button = true;
      if (good && wk.done && sent === "wake" && wk.age < WAKE_NOTE && !(Number(seen) > wk.at))
        v.note = "The desk phone pressed a key, but her PC didn't come online. If it's shut down (not asleep), a key can't start it.";
      return v;
    }
    if (!wk.done) {
      if (wk.age < PICKUP) v.line = "waking her PC: asking the desk phone…";
      else {
        v.line = "waiting for the desk phone…";
        v.note = "The desk phone hasn't picked up the wake yet. It looks every 15 s while her PC is off; off its cable or out of battery, it can't.";
      }
      return v;
    }
    if (sent === "wake") { v.line = "key pressed: her PC is waking…"; return v; }
    if (sent === "awake") { v.note = "The desk phone says her PC is already awake: it should be online in a moment."; return v; }
    v.button = true;
    v.note = "The desk phone couldn't wake her PC: " + (sent.indexOf("usb_") === 0 ? "it isn't connected to her PC by USB ("
      + sent.slice(4) + ")" : WHY[sent] || "it said " + sent) + ".";
    return v;
  }
  function wakeButton(show) { if (el.wake) el.wake.hidden = !show; }
  async function wake() {
    if (!el.wake || wakeBusy) return;
    wakeBusy = el.wake.disabled = true;
    try {
      const r = await fetch("/relay/wake", { method: "POST", cache: "no-store", credentials: "same-origin",
                                             headers: { "content-type": "application/json" }, body: "{}" });
      if (r.ok) {
        wakeUntil = Date.now() + WAKE_WATCH;
        wakeButton(false);
        el.state.textContent = "waking her PC: asking the desk phone…";
        if (lastNote && (lastNote === tapMsg || lastNote === wakeMsg)) note("");
        wakeMsg = "";
      } else {
        note(tapMsg = r.status === 401 ? "Open Moo once while her PC is on: then this phone can wake it."
          : r.status === 404 ? "The relay can't wake her PC yet: it needs the new relay (relay_setup.py deploy on the PC)."
          : "The relay didn't take the wake. Try again in a moment.");
      }
    } catch (e) {
      note(tapMsg = "No network: the wake didn't go. Try again when there is one.");
    } finally {
      wakeBusy = el.wake.disabled = false;
    }
    fast();
  }
  function fast() {
    clearTimeout(fastT);
    if (Date.now() < wakeUntil && document.visibilityState !== "hidden")
      fastT = setTimeout(async () => { await round(); fast(); }, WAKE_FAST);
  }
  async function status() {
    try {
      const r = await fetch("/relay/status", { cache: "no-store", credentials: "same-origin" });
      if (r.status === 401) {
        el.state.textContent = "can't reach her from this phone yet";
        el.open.hidden = true;
        wakeButton(false);
        return note("Open Moo once while her PC is on: then this phone can leave messages for her.");
      }
      if (!r.ok) { el.state.textContent = "can't reach the relay"; el.open.hidden = true; wakeButton(false); return; }
      const j = await r.json(), v = wakeView(j.wake, j.on, j.last_seen);
      if (j.on) {
        el.state.textContent = "online";
        el.open.hidden = false;
        wakeUntil = 0;
      } else {
        el.state.textContent = v.line || lastSeen(j.last_seen);
        el.open.hidden = true;
      }
      wakeButton(v.button);
      if (lastNote.startsWith("Open Moo once")) note("");
      if (v.note) note(wakeMsg = v.note);
      else if (wakeMsg && lastNote === wakeMsg) { note(""); wakeMsg = ""; }
    } catch (e) {
      el.state.textContent = "waiting for network…";
      el.open.hidden = true;
      wakeButton(false);
    }
  }
  async function post(m, k) {
    const box = await C.seal(k, m.id, { cid: "", text: m.text, t: m.t });
    const r = await fetch("/relay/send", { method: "POST", credentials: "same-origin",
                                           headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: m.id, box }) });
    if (r.ok) { m.state = "waiting"; return true; }
    if (r.status === 400) { m.state = "refused"; return true; }
    if (r.status === 429) note("Her mailbox is full (300 messages). These wait on this phone until her PC takes the others.");
    if (r.status === 401) note("Open Moo once while her PC is on: then this phone can leave messages for her.");
    return false;
  }
  async function flush() {
    const k = key();
    if (!k) return;
    for (const m of out.filter(x => x.state === "unsent")) {
      try { if (!(await post(m, k))) break; } catch (e) { break; }
      if (lastNote.startsWith("Her mailbox")) note("");
    }
    save();
  }
  async function ticks() {
    if (!out.some(m => m.state === "waiting")) return;
    try {
      const r = await fetch("/relay/sent", { cache: "no-store", credentials: "same-origin" });
      if (!r.ok) return;
      const j = await r.json(), waiting = new Set(Array.isArray(j.waiting) ? j.waiting : []);
      for (const m of out) if (m.state === "waiting" && !waiting.has(m.id)) { m.state = "taken"; m.done = Date.now(); }
    } catch (e) { /* the next round */ }
  }
  function prune() {
    const now = Date.now();
    out = out.filter(m => m.state !== "taken" || now - (m.done || 0) < DAY).slice(-KEEP);
  }
  async function round() {
    if (busy) { again = true; return; }
    busy = true;
    try { await status(); await flush(); await ticks(); prune(); save(); render(); } finally { busy = false; }
    if (again) { again = false; round(); }
    if (Date.now() - workAsked >= WORK_EVERY) askWork(false);
  }
  function front() {
    clearInterval(timer);
    if (document.visibilityState === "hidden") return;
    if (Date.now() - workAsked >= WORK_FRONT) askWork(false);
    round();
    timer = setInterval(round, EVERY);
    fast();
  }

  el.form.addEventListener("submit", e => {
    e.preventDefault();
    const text = el.text.value.trim().slice(0, MAX);
    if (!text) return;
    if (!key()) return note("Open Moo once while her PC is on: this phone keeps her key then, and you can write to her here.");
    out.push({ id: C.newId(), text, t: Date.now(), state: "unsent" });
    el.text.value = "";
    el.text.style.height = "";
    save();
    render();
    round();
  });
  el.text.addEventListener("input", () => { el.text.style.height = "auto"; el.text.style.height = el.text.scrollHeight + "px"; });
  el.open.addEventListener("click", () => location.assign("/"));
  if (el.wake) el.wake.addEventListener("click", wake);
  if (hasWork) {
    w.chat.addEventListener("click", () => show("chat"));
    w.work.addEventListener("click", () => show("work"));
    w.refresh.addEventListener("click", () => askWork(true));
  }
  document.addEventListener("visibilitychange", front);
  window.addEventListener("online", round);
  render();
  renderWork();
  show(tab);
  if (!key()) note("Open Moo once while her PC is on: this phone keeps her key then, and you can write to her here.");
  front();
  window.MooLifeline = { round, lastSeen, askWork, groups, show, wake, wakeView, get out() { return out; },
                         get work() { return work; }, get busy() { return busy || workBusy || wakeBusy; } };
})();
