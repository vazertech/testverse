"use strict";
(function () {
  const $ = id => document.getElementById(id);
  const MAX = 400000;
  const KIND = {
    remember: { hint: "What happened, a scenario, your past together, how it felt. Write it the way you'd tell her.",
                note: "How it felt", ph: "She felt safe, it was the day she knew", text: "Hamari pehli date…" },
    chats: { hint: "Paste old chats, or add a saved chat file. She keeps what they tell her about you two; dates wait for your OK in Memory.",
             note: "Who is who", ph: "I'm 'S', she is 'M'", text: "Paste the chats here…" },
  };
  const STATUS = { queued: "waiting", working: "reading", done: "done", failed: "stopped", cancelled: "cancelled", undone: "undone" };
  let timer = null;

  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  const theme = store("moo-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;

  function say(text, how) {
    const m = $("msg");
    m.textContent = text;
    m.classList.toggle("bad", how === "bad");
    m.classList.toggle("good", how === "good");
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  const kind = () => (document.querySelector('input[name="kind"]:checked') || {}).value || "remember";

  function setKind() {
    const k = KIND[kind()];
    $("kindHint").textContent = k.hint;
    $("noteLbl").firstChild.textContent = k.note + " ";
    $("note").placeholder = k.ph;
    $("text").placeholder = k.text;
  }

  function count() {
    const n = $("text").value.length, c = $("count");
    c.textContent = n.toLocaleString() + " characters" + (n > MAX ? " (up to " + MAX.toLocaleString() + " at once)" : "");
    c.classList.toggle("bad", n > MAX);
  }

  function made(m) {
    const bits = [];
    if (m.cards) bits.push(m.cards + (m.cards === 1 ? " memory" : " memories"));
    if (m.details) bits.push(m.details + (m.details === 1 ? " detail" : " details"));
    if (m.traits) bits.push(m.traits + (m.traits === 1 ? " feeling or fact" : " feelings and facts"));
    return bits.join(", ");
  }

  function job(j) {
    const li = el("li"), top = el("div", "job-top"), main = el("div", "job-main");
    main.appendChild(el("div", "job-title", j.title || "(untitled)"));
    const meta = el("div", "job-meta");
    let st = STATUS[j.status] || j.status;
    if (j.status === "working" || (j.status === "queued" && j.done_parts)) st = "reading " + j.done_parts + "/" + j.parts;
    meta.appendChild(el("span", "badge " + j.status, st));
    const what = [j.kind === "chats" ? "old chats" : "memories & feelings", j.added];
    if (j.when_) what.push("when: " + j.when_);
    if (j.parts > 1 && j.status !== "working") what.push(j.parts + " parts");
    meta.appendChild(document.createTextNode(what.join(" · ")));
    main.appendChild(meta);
    const m = made(j.made || {});
    if (m || j.status === "done") main.appendChild(el("div", "job-meta", (j.status === "undone" ? "Forgotten. " : "") +
      (m ? "Kept " + m : "Nothing new to keep") + (j.skipped ? " · " + j.skipped + " bit(s) she couldn't read" : "")));
    if (j.status === "queued" || j.status === "working") {
      const bar = el("div", "bar"), fill = el("i");
      fill.style.width = Math.max(3, Math.round(100 * j.done_parts / Math.max(1, j.parts))) + "%";
      bar.appendChild(fill);
      main.appendChild(bar);
    }
    if (j.error && j.status !== "done") main.appendChild(el("div", "err", (j.status === "failed" ? "Stopped: " : "Will try again: ") + j.error));
    if (j.changes && j.changes.length) {
      const d = el("details"), ul = el("ul");
      d.appendChild(el("summary", "", "What changed (" + j.n_changes + ")"));
      j.changes.forEach(c => ul.appendChild(el("li", "", c)));
      if (j.n_changes > j.changes.length) ul.appendChild(el("li", "", "…and " + (j.n_changes - j.changes.length) + " more"));
      d.appendChild(ul);
      main.appendChild(d);
    }
    top.appendChild(main);
    if (j.status !== "cancelled" && j.status !== "undone") {
      const b = el("button", "undo", j.status === "queued" && !j.done_parts ? "Cancel" : "Undo");
      b.type = "button";
      b.addEventListener("click", () => undo(j, b));
      top.appendChild(b);
    }
    li.appendChild(top);
    return li;
  }

  function show(d) {
    const ul = $("jobs");
    ul.textContent = "";
    if (!d.jobs || !d.jobs.length) ul.appendChild(el("li", "empty", "Nothing yet."));
    else d.jobs.forEach(j => ul.appendChild(job(j)));
    const s = $("state");
    if (!d.waiting) s.textContent = "";
    else if (d.busy) s.textContent = d.waiting + " waiting · she'll read when " + (d.busy === "you are chatting" ? "you've been quiet a minute or two" : d.busy === "a call is on" ? "the call ends" : "she's free");
    else s.textContent = d.waiting + " waiting · reading now";
    clearTimeout(timer);
    timer = setTimeout(load, d.waiting ? 4000 : 30000);
  }

  function api(path, body) {
    const o = { credentials: "same-origin", cache: "no-store" };
    if (body !== undefined) { o.method = "POST"; o.headers = { "Content-Type": "application/json" }; o.body = JSON.stringify(body); }
    return fetch(path, o).then(r => r.json().catch(() => ({})).then(j => ({ r, j })));
  }

  function load() {
    api("/api/feed")
      .then(({ r, j }) => {
        if (r.status === 401) { location.replace("/login"); return; }
        if (r.ok) show(j); else { clearTimeout(timer); timer = setTimeout(load, 30000); }
      })
      .catch(() => { $("state").textContent = "Moo can't be reached right now"; clearTimeout(timer); timer = setTimeout(load, 30000); });
  }

  function undo(j, b) {
    const ask = j.status === "queued" && !j.done_parts ? "Cancel this feed? She hasn't read it yet."
      : "Undo this feed? She forgets what it added (kept as forgotten in Memory, not deleted). Limits you locked stay.";
    if (!confirm(ask)) return;
    b.disabled = true;
    api("/api/feed/" + j.id + "/undo", {})
      .then(({ r, j: d }) => {
        if (!r.ok) { b.disabled = false; say(d.detail || "That didn't work. Try again.", "bad"); return; }
        say(d.status === "cancelled" ? "Cancelled." : "Undone: she forgot " + d.forgotten + " thing(s)" + (d.kept ? ", " + d.kept + " locked limit(s) stay" : "") + ".", "good");
        load();
      })
      .catch(() => { b.disabled = false; say("Moo can't be reached right now. Try again in a moment.", "bad"); });
  }

  function start() {
    const form = $("feed"), text = $("text"), go = $("go");
    document.querySelectorAll('input[name="kind"]').forEach(r => r.addEventListener("change", setKind));
    text.addEventListener("input", count);
    $("file").addEventListener("change", e => {
      const f = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!f) return;
      if (f.size > MAX * 4) { say("That file is too big: up to " + MAX.toLocaleString() + " characters at once. Split it.", "bad"); return; }
      const rd = new FileReader();
      rd.onload = () => {
        const s = String(rd.result || "");
        if (text.value.length + s.length > MAX) { say("That would be more than " + MAX.toLocaleString() + " characters. Split it.", "bad"); return; }
        text.value = text.value ? text.value.replace(/\s*$/, "") + "\n\n" + s : s;
        count();
        say("Added " + f.name + ".");
      };
      rd.onerror = () => say("Couldn't read that file.", "bad");
      rd.readAsText(f);
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const t = text.value.trim();
      if (!t) { say("Write or paste something first.", "bad"); text.focus(); return; }
      if (t.length > MAX) { say("Up to " + MAX.toLocaleString() + " characters at once. Split it.", "bad"); return; }
      go.disabled = true;
      say("Saving…");
      api("/api/feed", { kind: kind(), text: t, when: $("when").value, note: $("note").value })
        .then(({ r, j }) => {
          go.disabled = false;
          if (r.status === 401) { location.replace("/login"); return; }
          if (!r.ok) { say(j.detail || "That didn't work. Try again.", "bad"); return; }
          text.value = ""; $("when").value = ""; $("note").value = "";
          count();
          say("Saved. She'll read it on her own" + (j.waiting > 1 ? " after the " + (j.waiting - 1) + " before it" : "") + ".", "good");
          load();
        })
        .catch(() => { go.disabled = false; say("Moo can't be reached right now. Try again in a moment.", "bad"); });
    });
    setKind();
    count();
    load();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
