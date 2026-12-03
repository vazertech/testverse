"use strict";
(() => {
  const post = o => { try { window.webkit.messageHandlers.shell.postMessage(o); } catch (_) {} };
  const say = o => post({ slack: o });
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const unent = s => String(s == null ? "" : s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const colorOk = c => /^#[0-9A-Fa-f]{6}$/.test(String(c || "")) ? c : "#76767B";
  const picOk = s => /^slackimg:\/\/img\/\?u=/.test(String(s || "")) ? s : "";
  const tsOk = s => /^[0-9]{6,12}\.[0-9]{1,8}$/.test(String(s || ""));

  const I = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    reply: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8L5 12l5 4M5 12h9a5 5 0 0 1 5 5v1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    hide: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7a13 13 0 0 1-3 4.2M6.3 6.3C4 7.8 2.6 10 2 12c1 2.5 5 7 10 7a9.6 9.6 0 0 0 4.4-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  const EMO = {
    "+1": "👍", thumbsup: "👍", "-1": "👎", thumbsdown: "👎", heart: "❤️", joy: "😂", open_mouth: "😮", cry: "😢", pray: "🙏",
    smile: "😄", smiley: "😃", grinning: "😀", laughing: "😆", satisfied: "😆", sweat_smile: "😅", rolling_on_the_floor_laughing: "🤣",
    rofl: "🤣", slightly_smiling_face: "🙂", upside_down_face: "🙃", wink: "😉", blush: "😊", innocent: "😇", heart_eyes: "😍",
    smiling_face_with_3_hearts: "🥰", kissing_heart: "😘", yum: "😋", stuck_out_tongue: "😛", stuck_out_tongue_winking_eye: "😜",
    zany_face: "🤪", money_mouth_face: "🤑", hugging_face: "🤗", thinking_face: "🤔", neutral_face: "😐", expressionless: "😑",
    unamused: "😒", face_with_rolling_eyes: "🙄", roll_eyes: "🙄", grimacing: "😬", relieved: "😌", pensive: "😔", sleepy: "😪",
    sleeping: "😴", sunglasses: "😎", nerd_face: "🤓", "star-struck": "🤩", partying_face: "🥳", smirk: "😏", confused: "😕",
    worried: "😟", slightly_frowning_face: "🙁", white_frowning_face: "☹️", disappointed: "😞", astonished: "😲", flushed: "😳",
    pleading_face: "🥺", melting_face: "🫠", saluting_face: "🫡", sweat: "😓", cold_sweat: "😰", scream: "😱", sob: "😭",
    rage: "😡", angry: "😠", triumph: "😤", skull: "💀", see_no_evil: "🙈", joy_cat: "😹", clap: "👏", raised_hands: "🙌",
    wave: "👋", ok_hand: "👌", muscle: "💪", point_up: "☝️", point_right: "👉", point_left: "👈", point_down: "👇",
    raised_hand: "✋", hand: "✋", handshake: "🤝", crossed_fingers: "🤞", v: "✌️", call_me_hand: "🤙", writing_hand: "✍️",
    heart_hands: "🫶", facepalm: "🤦", face_palm: "🤦", shrug: "🤷", eyes: "👀", fire: "🔥", tada: "🎉", rocket: "🚀",
    white_check_mark: "✅", heavy_check_mark: "✔️", ballot_box_with_check: "☑️", x: "❌", warning: "⚠️", star: "⭐",
    sparkles: "✨", "100": "💯", bulb: "💡", memo: "📝", calendar: "📅", hourglass: "⌛", hourglass_flowing_sand: "⏳",
    coffee: "☕", zap: "⚡", boom: "💥", moneybag: "💰", chart_with_upwards_trend: "📈", bug: "🐛", lock: "🔒", link: "🔗",
    pushpin: "📌", question: "❓", exclamation: "❗", heavy_plus_sign: "➕", green_heart: "💚", blue_heart: "💙",
    purple_heart: "💜", yellow_heart: "💛", broken_heart: "💔", sunny: "☀️", cake: "🍰", gift: "🎁", trophy: "🏆",
    medal: "🏅", dart: "🎯", speech_balloon: "💬", bell: "🔔", mag: "🔍", gear: "⚙️", package: "📦", computer: "💻",
    iphone: "📱", email: "📧", phone: "☎️", ok: "🆗", new: "🆕", repeat: "🔁", arrow_right: "➡️", arrow_up: "⬆️",
    "man-facepalming": "🤦‍♂️", "woman-facepalming": "🤦‍♀️", "man-shrugging": "🤷‍♂️", "woman-shrugging": "🤷‍♀️"
  };
  const TONE = { "skin-tone-2": "🏻", "skin-tone-3": "🏼", "skin-tone-4": "🏽", "skin-tone-5": "🏾", "skin-tone-6": "🏿" };
  const emo = name => {
    const [base, tone] = String(name).split("::");
    const e = EMO[base];
    return e ? e + (tone && TONE[tone] ? TONE[tone] : "") : null;
  };
  const QUICK = ["+1", "heart", "joy", "open_mouth", "cry", "pray"];

  const pad = n => String(n).padStart(2, "0");
  const hm = ms => { const d = new Date(ms); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  const dayKey = ms => new Date(ms).toDateString();
  const daysAgo = ms => Math.round((new Date(new Date().toDateString()) - new Date(new Date(ms).toDateString())) / 864e5);
  function when(ms) {
    if (!ms) return "";
    const n = daysAgo(ms), d = new Date(ms);
    if (n <= 0) return hm(ms);
    if (n === 1) return "Yesterday";
    if (n < 7) return d.toLocaleDateString(undefined, { weekday: "short" });
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  function dayLabel(ms) {
    const n = daysAgo(ms), d = new Date(ms);
    if (n <= 0) return "Today";
    if (n === 1) return "Yesterday";
    if (n < 7) return d.toLocaleDateString(undefined, { weekday: "long" });
    return d.toLocaleDateString(undefined, { day: "numeric", month: "long", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
  }

  const initials = s => {
    const w = String(s || "").replace(/^#/, "").split(/[\s,]+/).filter(Boolean).slice(0, 2);
    return (w.map(x => Array.from(x)[0] || "").join("") || "S").toUpperCase();
  };
  function av(pic, color, text, cls) {
    const p = picOk(pic), t = text || "S";
    return p
      ? `<span class="mav photo sk-av ${cls || ""}" aria-hidden="true" style="--sk:${colorOk(color)}" data-fb="${esc(t)}"><img src="${esc(p)}" alt="" draggable="false" loading="lazy"></span>`
      : `<span class="mav sk-av ${cls || ""}${Array.from(t).length > 1 ? " two" : ""}" aria-hidden="true" style="--sk:${colorOk(color)}">${esc(t)}</span>`;
  }
  document.addEventListener("error", e => {
    const im = e.target;
    if (!im || im.tagName !== "IMG") return;
    const a = im.closest(".sk-av");
    if (a) { a.classList.remove("photo"); a.textContent = a.dataset.fb || "S"; }
  }, true);

  function people() { return (T && T.people) || (V && V.people) || {}; }
  function inline(s) {
    let h = esc(s);
    h = h.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    h = h.replace(/(^|[\s(“"'])\*([^*\n]+?)\*(?=$|[\s).,!?:;”"'])/g, "$1<b>$2</b>");
    h = h.replace(/(^|[\s(“"'])_([^_\n]+?)_(?=$|[\s).,!?:;”"'])/g, "$1<i>$2</i>");
    h = h.replace(/(^|[\s(“"'])~([^~\n]+?)~(?=$|[\s).,!?:;”"'])/g, "$1<s>$2</s>");
    h = h.replace(/:([a-z0-9_+\-]+(?:::skin-tone-[2-6])?):/g, (all, n) => emo(n) || all);
    return h;
  }
  function token(t) {
    const bar = t.indexOf("|"), a = bar < 0 ? t : t.slice(0, bar), label = bar < 0 ? "" : unent(t.slice(bar + 1));
    const me = (V && V.me) || (T && T.me) || "";
    if (a[0] === "@") {
      const id = a.slice(1), p = people()[id];
      return `<span class="sk-at${id === me ? " me" : ""}">@${esc(p ? p.n : label || "someone")}</span>`;
    }
    if (a[0] === "#") return `<span class="sk-at">#${esc(label || "channel")}</span>`;
    if (a[0] === "!") {
      const k = a.slice(1).split("^")[0];
      if (["here", "channel", "everyone"].includes(k)) return `<span class="sk-at me">@${k}</span>`;
      return esc(label || "");
    }
    const url = unent(a);
    if (/^(https?:\/\/|mailto:)/i.test(url)) {
      const shown = label || url.replace(/^mailto:/i, "");
      return `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(shown.length > 70 ? shown.slice(0, 67) + "…" : shown)}</a>`;
    }
    return esc(label || url);
  }
  function fmt(raw) {
    const parts = String(raw || "").split("```");
    let out = "";
    parts.forEach((seg, i) => {
      if (i % 2) {
        const plain = unent(seg.replace(/<([^<>]+)>/g, (all, t) => { const b = t.indexOf("|"); return b < 0 ? t : t.slice(b + 1); }));
        out += `<pre>${esc(plain.replace(/^\n+|\n+$/g, ""))}</pre>`;
        return;
      }
      let h = "", last = 0;
      seg.replace(/<([^<>]+)>/g, (all, t, at) => {
        h += inline(unent(seg.slice(last, at))) + token(t);
        last = at + all.length;
        return all;
      });
      h += inline(unent(seg.slice(last)));
      const lines = h.split("\n");
      h = lines.map((l, k) => {
        const q = /^&gt;\s?/.test(l);
        return (q ? `<span class="sk-q">${l.replace(/^&gt;\s?/, "")}</span>` : l) + (!q && k < lines.length - 1 ? "<br>" : "");
      }).join("");
      out += h;
    });
    return out.replace(/^(<br>)+|(<br>)+$/g, "");
  }
  const jumbo = raw => {
    const t = String(raw || "").trim();
    if (!t || t.length > 40) return false;
    const names = t.match(/^(?::[a-z0-9_+\-]+(?:::skin-tone-[2-6])?:\s*){1,3}$/);
    return !!names && (t.match(/:[a-z0-9_+\-]+(?:::skin-tone-[2-6])?:/g) || []).every(x => emo(x.slice(1, -1)));
  };

  const L = { on: false, rows: [], live: false };
  let watched = null, obs = null;
  const rowEls = new Map();
  function rowHtml(r) {
    const n = Number(r.unread) || 0, name = String(r.name || "");
    const pre = (r.who ? r.who + ": " : "") + String(r.preview || "");
    return `<li class="chat-li v2-row sk-row${n ? " unread" : ""}" data-id="sk-${esc(r.id)}" data-sk="${esc(r.id)}" tabindex="0" role="button" aria-label="${esc(name)}, Slack${n ? ", " + n + " unread" : ""}">`
      + `<span class="sk-avw">${av(r.pic, r.color, r.initials || initials(name))}<span class="sk-mark" aria-hidden="true">S</span></span>`
      + `<span class="v2-mid"><span class="v2-l1"><span class="t">${esc(name)}</span><span class="w">${esc(when(Number(r.time) || 0))}</span></span>`
      + `<span class="v2-l2"><span class="p">${esc(pre)}</span>${n ? `<span class="v2-pill">${n > 99 ? "99+" : n}</span>` : ""}</span></span></li>`;
  }
  function mooTime(id) {
    try {
      const c = (typeof S === "object" && S && S.chats || []).find(x => x.id === id);
      return c && c.updated ? new Date(String(c.updated).replace(" ", "T")).getTime() || 0 : 0;
    } catch (_) { return 0; }
  }
  function place() {
    const ul = document.getElementById("chatList");
    if (!ul) return;
    let f = "";
    try { f = (typeof S === "object" && S && S.filter ? String(S.filter) : "").toLowerCase(); } catch (_) {}
    const want = L.on ? L.rows.filter(r => !f || (String(r.name) + " " + String(r.preview || "")).toLowerCase().includes(f))
      .sort((a, b) => (Number(b.time) || 0) - (Number(a.time) || 0)) : [];
    const sk = want.map(r => {
      const html = rowHtml(r);
      let li = rowEls.get(String(r.id));
      if (!li || li._h !== html) {
        const box = document.createElement("ul");
        box.innerHTML = html;
        li = box.firstElementChild;
        li._h = html;
        rowEls.set(String(r.id), li);
      }
      li._t = Number(r.time) || 0;
      return li;
    });
    if (rowEls.size > L.rows.length + 40) {
      const ids = new Set(L.rows.map(r => String(r.id)));
      rowEls.forEach((v, k) => { if (!ids.has(k)) rowEls.delete(k); });
    }
    const moo = Array.from(ul.querySelectorAll(":scope > li.v2-row:not(.sk-row), :scope > li.chat-li:not(.sk-row)"));
    const pinned = moo.filter(li => li.classList.contains("pinned")), rest = moo.filter(li => !li.classList.contains("pinned"));
    const order = pinned.slice();
    let i = 0, j = 0;
    while (i < rest.length || j < sk.length) {
      if (j < sk.length && (i >= rest.length || sk[j]._t > mooTime(rest[i].dataset.id))) order.push(sk[j++]);
      else order.push(rest[i++]);
    }
    const now = Array.from(ul.querySelectorAll(":scope > li.v2-row, :scope > li.chat-li"));
    const same = now.length === order.length && now.every((li, k) => li === order[k]);
    if (!same) {
      const keep = new Set(sk);
      ul.querySelectorAll(":scope > li.sk-row").forEach(li => { if (!keep.has(li)) li.remove(); });
      order.forEach(li => ul.appendChild(li));
    }
    ul.classList.toggle("sk-has", sk.length > 0);
    document.documentElement.classList.toggle("sk-on", L.on && L.rows.length > 0);
  }
  function watch() {
    const ul = document.getElementById("chatList");
    if (!ul || ul === watched) return;
    watched = ul;
    if (obs) obs.disconnect();
    obs = new MutationObserver(() => { place(); obs.takeRecords(); });
    obs.observe(ul, { childList: true });
    ul.addEventListener("click", e => {
      const li = e.target.closest("li.sk-row");
      if (!li) return;
      e.stopPropagation(); e.preventDefault();
      openChat(li.dataset.sk);
    }, true);
    ul.addEventListener("keydown", e => {
      const li = e.target.closest("li.sk-row");
      if (!li || (e.key !== "Enter" && e.key !== " ")) return;
      e.stopPropagation(); e.preventDefault();
      openChat(li.dataset.sk);
    }, true);
    place(); obs.takeRecords();
  }

  let V = null, T = null, view = null, depth = 0, askedOlder = false, leaving = false;
  const pending = new Map();
  const rowOf = id => L.rows.find(r => String(r.id) === String(id));

  function paneHtml(kind) {
    return `<header class="sk-top"><button type="button" class="sk-back" aria-label="Back">${I.back}</button>`
      + `<button type="button" class="sk-who"><span class="sk-hav"></span><span class="sk-ht"><b></b><small></small></span></button></header>`
      + `<div class="sk-prob" role="status" hidden></div><div class="sk-msgs" role="log" aria-live="polite"></div>`
      + `<form class="sk-comp" autocomplete="off">${kind === "thread" ? '<label class="sk-also"><input type="checkbox"><span></span></label>' : ""}`
      + `<div class="sk-box"><textarea rows="1" enterkeyhint="enter" placeholder="Message"></textarea>`
      + `<button type="submit" class="sk-send" aria-label="Send" disabled>${I.send}</button></div></form>`;
  }
  function build() {
    if (view && view.isConnected) return view;
    view = document.createElement("div");
    view.id = "skView";
    view.className = "sk-view";
    view.innerHTML = `<section class="sk-pane sk-chat" role="dialog" aria-modal="true">${paneHtml("chat")}</section>`
      + `<section class="sk-pane sk-thread" role="dialog" aria-modal="true" hidden>${paneHtml("thread")}</section>`;
    document.body.appendChild(view);
    view.addEventListener("click", onTap);
    view.querySelectorAll(".sk-comp").forEach(f => {
      const ta = f.querySelector("textarea"), btn = f.querySelector(".sk-send");
      ta.addEventListener("input", () => { grow(ta); btn.disabled = !ta.value.trim(); });
      f.addEventListener("submit", e => { e.preventDefault(); send(f); });
    });
    view.querySelectorAll(".sk-msgs").forEach(m => m.addEventListener("scroll", () => {
      if (m.closest(".sk-chat") && V && m.scrollTop < 240 && V.more && !V.loading && !askedOlder) {
        askedOlder = true;
        say({ act: "older", id: V.id });
      }
    }, { passive: true }));
    hold(view);
    fit();
    return view;
  }
  const pane = which => view && view.querySelector(which === "thread" ? ".sk-thread" : ".sk-chat");
  function grow(ta) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 132) + "px"; }

  function head(which, o) {
    const p = pane(which);
    if (!p) return;
    p.querySelector(".sk-hav").innerHTML = o.av + '<span class="sk-mark" aria-hidden="true">S</span>';
    p.querySelector(".sk-ht b").textContent = o.title;
    p.querySelector(".sk-ht small").textContent = o.sub;
    p.querySelector("textarea").placeholder = o.ph;
  }

  function openChat(id) {
    const r = rowOf(id);
    if (!r) return;
    build();
    const was = !!V;
    V = { id: String(r.id), kind: r.kind, name: r.name, sub: "Slack", me: "", color: r.color, initials: r.initials, people: {},
          msgs: [], more: true, loading: true, pic: r.pic };
    T = null;
    askedOlder = false;
    pane("thread").hidden = true;
    const c = pane("chat");
    c.querySelector("textarea").value = "";
    c.querySelector(".sk-send").disabled = true;
    c.querySelector(".sk-prob").hidden = true;
    c.dataset.kind = V.kind;
    head("chat", { av: av(V.pic, V.color, V.initials || initials(V.name)), title: V.name, sub: "Slack", ph: "Message " + (V.kind === "im" ? V.name.split(" ")[0] : V.name) });
    drawChat(true);
    if (!was) {
      view.classList.remove("out");
      requestAnimationFrame(() => view.classList.add("in"));
      document.documentElement.classList.add("sk-open");
      post({ story: true });
      if (depth < 1) { depth = 1; try { history.pushState({ sk: 1 }, ""); } catch (_) {} }
    }
    say({ act: "open", id: V.id });
  }
  function openThread(ts) {
    if (!V || !tsOk(ts)) return;
    const parent = V.msgs.find(m => m.ts === ts);
    T = { id: V.id, ts, chan: V.name, me: V.me, kind: V.kind, people: V.people, replies: [], loading: true, parent };
    const t = pane("thread");
    t.hidden = false;
    t.classList.remove("in");
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("in")));
    t.querySelector("textarea").value = "";
    t.querySelector(".sk-send").disabled = true;
    t.querySelector(".sk-prob").hidden = true;
    t.querySelector(".sk-also input").checked = false;
    t.querySelector(".sk-also span").textContent = V.kind === "im" ? "Also send to the chat" : "Also send to " + V.name;
    head("thread", { av: av(V.pic, V.color, V.initials || initials(V.name)), title: "Thread", sub: V.name, ph: "Reply" });
    drawThread(true);
    if (depth < 2) { depth = 2; try { history.pushState({ sk: 2 }, ""); } catch (_) {} }
    say({ act: "thread", id: V.id, ts });
  }
  function closeThread() {
    if (!T) return;
    T = null;
    say({ act: "unthread" });
    const t = pane("thread");
    if (t) { t.classList.remove("in"); setTimeout(() => { if (!T) t.hidden = true; }, 260); }
  }
  function closeChat() {
    if (!V) return;
    T = null; V = null;
    say({ act: "close" });
    post({ story: false });
    document.documentElement.classList.remove("sk-open");
    if (document.activeElement && view.contains(document.activeElement)) document.activeElement.blur();
    view.classList.remove("in");
    view.classList.add("out");
    setTimeout(() => { if (!V && view) { view.classList.remove("out"); pane("thread").hidden = true; } }, 280);
    sheetClose();
  }
  function back() {
    if (leaving) return;
    const d = (history.state && history.state.sk) || 0;
    if (d > 0) { leaving = true; history.back(); return; }
    if (T) closeThread(); else closeChat();
  }
  function closeAll() {
    if (leaving || !V) return;
    const d = (history.state && history.state.sk) || 0;
    if (d > 0) { leaving = true; history.go(-d); } else closeChat();
  }
  addEventListener("popstate", e => {
    const d = (e.state && e.state.sk) || 0;
    leaving = false;
    depth = d;
    if (d < 2 && T) closeThread();
    if (d < 1 && V) closeChat();
  });
  addEventListener("hashchange", () => { if (V) { depth = 0; leaving = false; closeChat(); } });

  const who = m => m.u || "b:" + (m.bn || "");
  function nameOf(m, ppl) { const p = ppl[m.u]; return p ? p.n : m.bn || "Someone"; }
  function filesHtml(m) {
    return (m.files || []).map(f => {
      const src = picOk(f.src);
      if (f.img && src) {
        const ar = f.w && f.h ? ` style="aspect-ratio:${Number(f.w)}/${Number(f.h)}"` : "";
        return `<button type="button" class="sk-img" data-src="${esc(src)}" aria-label="Picture"><img src="${esc(src)}" alt=""${ar} loading="lazy" draggable="false"></button>`;
      }
      const link = /^https:\/\//.test(String(f.link || "")) ? f.link : "";
      const inner = `${I.file}<span>${esc(f.name || "File")}</span>`;
      return link ? `<a class="sk-file" href="${esc(link)}" target="_blank" rel="noopener">${inner}</a>` : `<span class="sk-file">${inner}</span>`;
    }).join("");
  }
  function msgHtml(m, o) {
    const p = o.ppl[m.u] || {}, color = colorOk(p.c), big = !(m.files || []).length && jumbo(m.text);
    let h = `<div class="sk-m ${o.mine ? "mine" : "theirs"}${o.first ? " first" : ""}${o.last ? " last" : ""}" data-ts="${esc(m.ts)}">`;
    if (o.group && !o.mine) h += o.last ? `<span class="sk-mav">${av(p.a, p.c, initials(nameOf(m, o.ppl)))}</span>` : '<span class="sk-mav"></span>';
    h += '<div class="sk-col">';
    h += `<div class="sk-b${big ? " big" : ""}${(m.files || []).some(f => f.img && picOk(f.src)) ? " pic" : ""}">`;
    if (o.group && !o.mine && o.first) h += `<b class="sk-n" style="color:${color}">${esc(nameOf(m, o.ppl))}</b>`;
    h += filesHtml(m);
    if (m.text) h += `<div class="sk-tx">${big ? fmt(m.text).replace(/\s+/g, "") : fmt(m.text)}</div>`;
    h += `<span class="sk-tm">${m.ed ? "edited · " : ""}${hm(Number(m.ts) * 1000)}</span></div>`;
    if ((m.rx || []).length) {
      h += '<div class="sk-rx">' + m.rx.map(r => `<button type="button" class="${r.m ? "mine" : ""}" data-rx="${esc(r.n)}" aria-label="${esc(r.n)}, ${Number(r.c) || 0}">`
        + `${emo(r.n) ? emo(r.n) : ":" + esc(r.n) + ":"}<small>${Number(r.c) || 0}</small></button>`).join("") + "</div>";
    }
    if (!o.inThread && Number(m.rc) > 0) {
      const names = (m.ru || []).map(u => (o.ppl[u] || {}).n).filter(Boolean).slice(0, 3);
      const pics = (m.ru || []).slice(0, 3).map(u => { const q = o.ppl[u] || {}; return av(q.a, q.c, initials(q.n || "?"), "xs"); }).join("");
      h += `<button type="button" class="sk-rc" data-th="${esc(m.ts)}"><span class="sk-rcp">${pics}</span>`
        + `<b>${Number(m.rc)} ${Number(m.rc) === 1 ? "reply" : "replies"}</b>${names.length ? `<span>${esc(names.join(", "))}</span>` : ""}</button>`;
    }
    return h + "</div></div>";
  }
  function listHtml(list, ctx) {
    const group = ctx.kind !== "im";
    let h = "", prevDay = ctx.day || "";
    list.forEach((m, i) => {
      const at = Number(m.ts) * 1000, day = dayKey(at);
      if (day !== prevDay) { h += `<div class="sk-day"><span>${esc(dayLabel(at))}</span></div>`; prevDay = day; }
      const prev = list[i - 1], next = list[i + 1];
      const first = !prev || who(prev) !== who(m) || at - Number(prev.ts) * 1000 > 300000 || dayKey(Number(prev.ts) * 1000) !== day;
      const last = !next || who(next) !== who(m) || Number(next.ts) * 1000 - at > 300000 || dayKey(Number(next.ts) * 1000) !== day;
      h += msgHtml(m, { mine: !!ctx.me && m.u === ctx.me, group, first, last, ppl: ctx.ppl, inThread: ctx.inThread });
    });
    return h;
  }
  function pendHtml(id, thread) {
    let h = "";
    pending.forEach((p, tag) => {
      if (p.id !== id || (p.thread || "") !== (thread || "")) return;
      h += `<div class="sk-m mine first last ${p.fail ? "fail" : "pend"}" data-tag="${esc(tag)}"><div class="sk-col"><div class="sk-b">`
        + `<div class="sk-tx">${esc(p.text).replace(/\n/g, "<br>")}</div>`
        + `<span class="sk-tm">${p.fail ? "Not sent · tap to try again" : "Sending…"}</span></div></div></div>`;
    });
    return h;
  }
  function paint(box, html, first) {
    const near = box.scrollHeight - box.scrollTop - box.clientHeight < 90;
    const fromBottom = box.scrollHeight - box.scrollTop;
    const top = box.firstElementChild && box.querySelector(".sk-m[data-ts]");
    const topTs = top ? top.dataset.ts : "";
    box.innerHTML = html;
    const nt = box.querySelector(".sk-m[data-ts]");
    if (first || near) box.scrollTop = box.scrollHeight;
    else if (topTs && nt && nt.dataset.ts !== topTs && Number(nt.dataset.ts) < Number(topTs)) box.scrollTop = box.scrollHeight - fromBottom;
  }
  function drawChat(first) {
    const c = pane("chat");
    if (!c || !V) return;
    const box = c.querySelector(".sk-msgs");
    let h = "";
    if (V.loading && V.more && V.msgs.length) h += '<div class="sk-more">Loading earlier messages…</div>';
    if (!V.msgs.length) h += `<div class="sk-empty">${V.loading ? "Loading messages…" : "No messages yet"}</div>`;
    h += listHtml(V.msgs, { me: V.me, kind: V.kind, ppl: V.people, inThread: false }) + pendHtml(V.id, "");
    paint(box, h, first);
  }
  function drawThread(first) {
    const t = pane("thread");
    if (!t || !T) return;
    const box = t.querySelector(".sk-msgs");
    let h = "";
    if (T.parent) {
      h += '<div class="sk-parent">' + listHtml([T.parent], { me: T.me || (V && V.me), kind: "channel", ppl: T.people, inThread: true }) + "</div>";
      const n = T.replies.length;
      h += `<div class="sk-tsep"><span>${T.loading && !n ? "Loading replies…" : n ? n + (n === 1 ? " reply" : " replies") : "No replies yet"}</span></div>`;
    } else if (T.loading) {
      h += '<div class="sk-empty">Loading…</div>';
    }
    h += listHtml(T.replies, { me: T.me || (V && V.me), kind: T.kind === "im" ? "im" : "channel", ppl: T.people, inThread: true,
                               day: T.parent ? dayKey(Number(T.parent.ts) * 1000) : "" })
      + pendHtml(T.id, T.ts);
    paint(box, h, first);
  }

  function tag() { return "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function send(form) {
    const inThread = !!form.closest(".sk-thread"), ta = form.querySelector("textarea");
    const text = ta.value.trim();
    if (!text || !V || (inThread && !T)) return;
    const t = tag(), p = { id: V.id, text, thread: inThread ? T.ts : "", broadcast: inThread && form.querySelector(".sk-also input").checked, fail: false };
    pending.set(t, p);
    ta.value = "";
    grow(ta);
    form.querySelector(".sk-send").disabled = true;
    if (inThread) drawThread(false); else drawChat(false);
    const box = pane(inThread ? "thread" : "chat").querySelector(".sk-msgs");
    box.scrollTop = box.scrollHeight;
    out(t, p);
  }
  function out(t, p) {
    const o = { act: "send", id: p.id, text: p.text, tag: t };
    if (p.thread) { o.thread = p.thread; o.broadcast = !!p.broadcast; }
    say(o);
  }
  function redrawFor(p) {
    if (p.thread) { if (T && T.ts === p.thread) drawThread(false); }
    else if (V && V.id === p.id) drawChat(false);
  }

  function onTap(e) {
    const t = e.target;
    if (t.closest(".sk-back")) { back(); return; }
    if (t.closest(".sk-who") && t.closest(".sk-chat")) { chatSheet(); return; }
    const rx = t.closest(".sk-rx button[data-rx]");
    if (rx) {
      const m = rx.closest(".sk-m[data-ts]");
      if (m && V) { say({ act: "react", id: V.id, ts: m.dataset.ts, name: rx.dataset.rx }); post({ vibrate: 8 }); }
      return;
    }
    const rc = t.closest(".sk-rc[data-th]");
    if (rc) { openThread(rc.dataset.th); return; }
    const img = t.closest(".sk-img[data-src]");
    if (img) { viewer(img.dataset.src); return; }
    const f = t.closest(".sk-m.fail[data-tag]");
    if (f) {
      const p = pending.get(f.dataset.tag);
      if (p) { p.fail = false; redrawFor(p); out(f.dataset.tag, p); }
    }
  }
  function viewer(src) {
    if (!picOk(src)) return;
    const v = document.createElement("div");
    v.className = "sk-viewer";
    v.innerHTML = `<img src="${esc(src)}" alt="">`;
    v.addEventListener("click", () => v.remove());
    document.body.appendChild(v);
  }

  function hold(root) {
    let timer = 0, x0 = 0, y0 = 0, el = null;
    const stop = () => { clearTimeout(timer); timer = 0; if (el) el.classList.remove("pressing"); el = null; };
    root.addEventListener("touchstart", e => {
      const b = e.target.closest(".sk-b");
      const m = b && b.closest(".sk-m[data-ts]");
      if (!m || e.touches.length !== 1 || e.target.closest("a, button")) return;
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; el = b;
      b.classList.add("pressing");
      timer = setTimeout(() => {
        const ts = m.dataset.ts, inThread = !!m.closest(".sk-thread");
        stop();
        post({ vibrate: 10 });
        msgSheet(ts, inThread, m.querySelector(".sk-tx"));
      }, 430);
    }, { passive: true });
    root.addEventListener("touchmove", e => {
      if (!timer) return;
      const t = e.touches[0];
      if (Math.abs(t.clientX - x0) > 9 || Math.abs(t.clientY - y0) > 9) stop();
    }, { passive: true });
    root.addEventListener("touchend", stop, { passive: true });
    root.addEventListener("touchcancel", stop, { passive: true });
    root.addEventListener("contextmenu", e => { if (e.target.closest(".sk-b")) e.preventDefault(); });
  }
  let sheetEl = null;
  function sheetClose() { if (sheetEl) { sheetEl.remove(); sheetEl = null; } }
  function sheet(html, onPick) {
    sheetClose();
    sheetEl = document.createElement("div");
    sheetEl.className = "sk-sheet";
    sheetEl.innerHTML = `<div class="sk-shade"></div><div class="sk-card" role="menu">${html}</div>`;
    sheetEl.addEventListener("click", e => {
      const b = e.target.closest("[data-pick]");
      if (b) { const v = b.dataset.pick; sheetClose(); onPick(v); return; }
      if (e.target.closest(".sk-shade")) sheetClose();
    });
    document.body.appendChild(sheetEl);
    requestAnimationFrame(() => sheetEl && sheetEl.classList.add("in"));
  }
  function msgSheet(ts, inThread, tx) {
    if (!V) return;
    const text = tx ? tx.innerText : "";
    const strip = '<div class="sk-quick">' + QUICK.map(n => `<button type="button" data-pick="rx:${n}" aria-label="${n}">${emo(n)}</button>`).join("") + "</div>";
    const rows = (inThread ? "" : `<button type="button" class="sk-opt" data-pick="thread">${I.reply}<span>Reply in thread</span></button>`)
      + (text ? `<button type="button" class="sk-opt" data-pick="copy">${I.copy}<span>Copy</span></button>` : "");
    sheet(strip + rows, v => {
      if (!V) return;
      if (v.startsWith("rx:")) say({ act: "react", id: V.id, ts, name: v.slice(3) });
      else if (v === "thread") openThread(ts);
      else if (v === "copy") copy(text);
    });
  }
  function chatSheet() {
    if (!V) return;
    sheet(`<div class="sk-sh">${esc(V.name)}<small>${esc(V.sub || "Slack")}</small></div>`
      + `<button type="button" class="sk-opt warn" data-pick="hide">${I.hide}<span>Hide from Chats</span></button>`
      + '<p class="sk-note">Setup › Slack shows hidden chats again.</p>', v => {
      if (v === "hide" && V) say({ act: "hide", id: V.id });
    });
  }
  function copy(text) {
    const done = () => post({ vibrate: 8 });
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, () => old()); return; }
    old();
    function old() {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (_) {}
      ta.remove();
    }
  }

  function fit() {
    const vv = window.visualViewport;
    if (!view || !vv) return;
    const kb = window.innerHeight - vv.height > 120;
    const boxes = Array.from(view.querySelectorAll(".sk-msgs"));
    const near = boxes.map(b => b.scrollHeight - b.scrollTop - b.clientHeight < 90);
    view.style.height = vv.height + "px";
    view.style.transform = `translateY(${vv.offsetTop}px)`;
    view.classList.toggle("kb", kb);
    boxes.forEach((b, k) => { if (near[k]) b.scrollTop = b.scrollHeight; });
  }
  if (window.visualViewport) {
    visualViewport.addEventListener("resize", fit);
    visualViewport.addEventListener("scroll", fit);
  }

  window.MooSlack = {
    list(p) {
      L.on = !!(p && p.on);
      L.rows = (p && Array.isArray(p.rows) ? p.rows : []).filter(r => r && r.id);
      L.live = !!(p && p.live);
      watch();
      place();
      if (obs) obs.takeRecords();
      if (V && !rowOf(V.id)) closeAll();
    },
    chat(p) {
      if (!V || !p || String(p.id) !== V.id) return;
      const first = !V.me;
      Object.assign(V, { kind: p.kind, name: p.name, sub: p.sub || "Slack", me: p.me || "", color: p.color, initials: p.initials,
                         people: p.people || {}, msgs: Array.isArray(p.msgs) ? p.msgs.filter(m => m && tsOk(m.ts)) : [],
                         more: !!p.more, loading: !!p.loading, pic: p.pic });
      askedOlder = false;
      pane("chat").dataset.kind = V.kind;
      head("chat", { av: av(V.pic, V.color, V.initials || initials(V.name)), title: V.name, sub: V.sub,
                     ph: "Message " + (V.kind === "im" ? String(V.name).split(" ")[0] : V.name) });
      drawChat(first);
      if (T && !T.parent) { T.parent = V.msgs.find(m => m.ts === T.ts); if (T.parent) drawThread(false); }
    },
    thread(o) {
      if (!T || !o || String(o.id) !== T.id || o.ts !== T.ts) return;
      const first = T.loading && !T.replies.length;
      Object.assign(T, { chan: o.chan, me: o.me || T.me, kind: o.kind, people: o.people || {},
                         replies: Array.isArray(o.replies) ? o.replies.filter(m => m && tsOk(m.ts)) : [],
                         loading: !!o.loading, parent: o.parent && tsOk(o.parent.ts) ? o.parent : T.parent });
      drawThread(first);
    },
    sent(o) {
      const p = o && pending.get(o.tag);
      if (!p) return;
      if (o.ok) pending.delete(o.tag); else { p.fail = true; p.why = o.why || ""; }
      redrawFor(p);
    },
    problem(o) {
      if (!V || !o || String(o.id) !== V.id) return;
      const p = pane(o.thread && T ? "thread" : "chat"), b = p && p.querySelector(".sk-prob");
      if (!b) return;
      b.textContent = String(o.text || "Slack didn't answer");
      b.hidden = false;
      clearTimeout(b._t);
      b._t = setTimeout(() => { b.hidden = true; }, 6000);
      if (o.thread && T) { T.loading = false; drawThread(false); } else if (V.loading) { V.loading = false; drawChat(false); }
    },
    close() { closeAll(); }
  };

  function start() { watch(); say({ act: "ready" }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
