"use strict";
(() => {
  const post = o => { try { window.webkit.messageHandlers.shell.postMessage(o); } catch (_) {} };
  const say = o => post({ slack: o });
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const unent = s => String(s == null ? "" : s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const colorOk = c => /^#[0-9A-Fa-f]{6}$/.test(String(c || "")) ? c : "#76767B";
  const picOk = s => /^slackimg:\/\/img\/\?u=/.test(String(s || "")) ? s : "";
  const tsOk = s => /^[0-9]{6,12}\.[0-9]{1,8}$/.test(String(s || ""));
  const uidOk = s => /^[UW][A-Z0-9]{2,20}$/.test(String(s || ""));
  const chOk = s => /^[CGD][A-Z0-9]{2,20}$/.test(String(s || ""));

  const ic = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + d + "</g></svg>";
  const I = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    reply: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 8L5 12l5 4M5 12h9a5 5 0 0 1 5 5v1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    hide: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7a13 13 0 0 1-3 4.2M6.3 6.3C4 7.8 2.6 10 2 12c1 2.5 5 7 10 7a9.6 9.6 0 0 0 4.4-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plus: ic('<path d="M12 5v14M5 12h14"/>'),
    smile: ic('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.8h.01M15 9.8h.01" stroke-width="2.1"/>'),
    x: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
    share: ic('<path d="M12 3v12M7.5 7.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
    save: ic('<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 20h14"/>'),
    down: ic('<path d="M6 9.5l6 6 6-6"/>'),
    link: ic('<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>'),
    edit: ic('<path d="M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4"/>'),
    trash: ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>'),
    unread: ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/>'),
    person: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    chat: ic('<path d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.2-3.6A8 8 0 0 1 4 12z"/>'),
    slack: ic('<path d="M9.5 3L7.5 21M16.5 3l-2 18M4 8.5h16M3 15.5h16"/>'),
    mail: ic('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>'),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    photo: ic('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
    camera: ic('<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>'),
    play: ic('<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/>'),
    cal: ic('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    headset: ic('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="2"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="2"/>'),
    video: ic('<rect x="3" y="6.5" width="12.5" height="11" rx="3"/><path d="M15.5 10.5l5-3v9l-5-3z"/>'),
    doc: ic('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5M9 13h6M9 17h4"/>'),
    canvas: ic('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 9h8M8 13h8M8 17h5"/>')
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
  const PICK = (() => {
    const seen = new Set(), out = [];
    Object.keys(EMO).forEach(k => { if (!seen.has(EMO[k])) { seen.add(EMO[k]); out.push(k); } });
    return out;
  })();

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
  const dateLong = ms => new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  function fmtSize(b) {
    b = Number(b) || 0;
    if (b < 1024) return b + " B";
    if (b < 1048576) return Math.round(b / 1024) + " KB";
    return (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + " MB";
  }
  function localTime(off) {
    if (typeof off !== "number" || !isFinite(off)) return "";
    const d = new Date(Date.now() + off * 1000);
    let s = pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes());
    const diff = Math.round((off + new Date().getTimezoneOffset() * 60) / 60);
    if (diff) {
      const a = Math.abs(diff), h = Math.floor(a / 60), m = a % 60;
      s += " · " + (h ? h + "h" : "") + (m ? (h ? " " : "") + m + "m" : "") + (diff > 0 ? " ahead" : " behind");
    }
    return s;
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
  function findPerson(u) {
    return (T && T.people && T.people[u]) || (V && V.people && V.people[u])
      || (IN && IN.data && IN.data.people && IN.data.people[u]) || ROSTER.find(x => x.id === u) || {};
  }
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
      const id = a.slice(1), p = people()[id] || findPerson(id);
      return `<span class="sk-at${id === me ? " me" : ""}"${uidOk(id) ? ` data-u="${esc(id)}"` : ""}>@${esc(p.n || label || "someone")}</span>`;
    }
    if (a[0] === "#") { const id = a.slice(1); return `<span class="sk-at"${chOk(id) ? ` data-ch="${esc(id)}"` : ""}>#${esc(label || "channel")}</span>`; }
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
      const toks = [];
      const held = seg.replace(/[]/g, "").replace(/<([^<>]+)>/g, (all, t) => { toks.push(token(t)); return "" + (toks.length - 1) + ""; });
      let h = inline(unent(held)).replace(/(\d+)/g, (all, k) => toks[Number(k)] || "");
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
  function editable(raw, ments) {
    return unent(String(raw || "").replace(/<([^<>]+)>/g, (all, t) => {
      const bar = t.indexOf("|"), a = bar < 0 ? t : t.slice(0, bar), label = bar < 0 ? "" : t.slice(bar + 1);
      if (a[0] === "@") {
        const id = a.slice(1), p = findPerson(id), n = p.n || label || id;
        if (uidOk(id)) ments.set(n, id);
        return "@" + n;
      }
      if (a[0] === "#") return "#" + (label || "channel");
      if (a[0] === "!") return label || "@" + a.slice(1).split("^")[0];
      return a;
    }));
  }
  function slackish(text, ments) {
    let t = String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    ments.slice().sort((a, b) => b.n.length - a.n.length).forEach(m => {
      const n = "@" + m.n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      t = t.split(n).join("<@" + m.u + ">");
    });
    return t;
  }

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
  const G = { row: null };
  let gmEl = null;
  function gmHtml(p) {
    const n = Number(p.unread) || 0, pre = String(p.preview || "");
    return `<li class="chat-li v2-row gm-row${n ? " unread" : ""}" data-id="gmail" tabindex="0" role="button" aria-label="Gmail${n ? ", " + n + " unread" : ""}">`
      + `<span class="mav" aria-hidden="true"></span>`
      + `<span class="v2-mid"><span class="v2-l1"><span class="t">Gmail</span><span class="w">${esc(when(Number(p.time) || 0))}</span></span>`
      + `<span class="v2-l2"><span class="p">${esc(pre)}</span>${n ? `<span class="v2-pill">${n > 99 ? "99+" : n}</span>` : ""}</span></span></li>`;
  }
  function gmRow(f) {
    const p = G.row;
    if (!p || !p.on) return null;
    if (f && !("gmail " + String(p.preview || "")).toLowerCase().includes(f)) return null;
    const html = gmHtml(p);
    if (!gmEl || gmEl._h !== html) {
      const box = document.createElement("ul");
      box.innerHTML = html;
      gmEl = box.firstElementChild;
      gmEl._h = html;
    }
    gmEl._t = Number(p.time) || 0;
    return gmEl;
  }
  const C = { row: null };
  let chEl = null;
  function chHtml(p) {
    const n = Number(p.unread) || 0, name = String(p.name || "Chief of Staff"), pic = String(p.pic || "");
    const face = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(pic) ? `<img src="${pic}" alt="">` : esc(name.slice(0, 1).toUpperCase());
    return `<li class="chat-li v2-row ch-row${n ? " unread" : ""}" data-id="staff" tabindex="0" role="button" aria-label="${esc(name)}${n ? ", " + n + " unread" : ""}">`
      + `<span class="mav" aria-hidden="true">${face}</span>`
      + `<span class="v2-mid"><span class="v2-l1"><span class="t">${esc(name)}</span><span class="w">${esc(when(Number(p.time) || 0))}</span></span>`
      + `<span class="v2-l2"><span class="p">${esc(p.preview)}</span>${n ? `<span class="v2-pill">${n > 99 ? "99+" : n}</span>` : ""}</span></span></li>`;
  }
  function chRow(f) {
    const p = C.row;
    if (!p || !p.on) return null;
    if (f && !(String(p.name) + " chief of staff " + String(p.preview || "")).toLowerCase().includes(f)) return null;
    const html = chHtml(p);
    if (!chEl || chEl._h !== html) {
      const box = document.createElement("ul");
      box.innerHTML = html;
      chEl = box.firstElementChild;
      chEl._h = html;
    }
    chEl._t = Number(p.time) || 0;
    return chEl;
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
    const slackN = sk.length;
    ul.querySelectorAll(':scope > li[data-id="gmail"]:not(.gm-row)').forEach(li => li.remove());
    const gm = gmRow(f);
    const ch = chRow(f);
    if (gm) sk.push(gm);
    if (ch) sk.push(ch);
    if (gm || ch) sk.sort((a, b) => b._t - a._t);
    const moo = Array.from(ul.querySelectorAll(":scope > li.v2-row:not(.sk-row):not(.gm-row):not(.ch-row), :scope > li.chat-li:not(.sk-row):not(.gm-row):not(.ch-row)"));
    if (typeof window.iosPinMark === "function") window.iosPinMark(moo.concat(sk));
    const rank = typeof window.iosPinRank === "function" ? window.iosPinRank : () => 0;
    const isPin = li => li.classList.contains("pinned");
    const pinned = moo.concat(sk).filter(isPin).sort((a, b) => rank(a) - rank(b));
    const rest = moo.filter(li => !isPin(li)).map(li => {
      const t = mooTime(li.dataset.id);
      li._t = t > 0 ? t : 0;

      return li;
    });
    const order = pinned.concat(rest.concat(sk.filter(li => !isPin(li))).sort((a, b) => b._t - a._t));
    const now = Array.from(ul.querySelectorAll(":scope > li.v2-row, :scope > li.chat-li"));
    const same = now.length === order.length && now.every((li, k) => li === order[k]);
    if (!same) {
      const keep = new Set(sk);
      ul.querySelectorAll(":scope > li.sk-row, :scope > li.gm-row, :scope > li.ch-row").forEach(li => { if (!keep.has(li)) li.remove(); });
      order.forEach(li => ul.appendChild(li));
    }
    ul.classList.toggle("sk-has", slackN > 0);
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

  let V = null, T = null, view = null, askedOlder = false, leaving = false, goAfter = null;
  let PR = null, IN = null;
  let ROSTER = [];
  const stack = [];
  const pending = new Map();
  const rowOf = id => L.rows.find(r => String(r.id) === String(id));

  function compHtml(kind) {
    return '<form class="sk-comp" autocomplete="off">'
      + (kind === "thread" ? '<label class="sk-also"><input type="checkbox"><span></span></label>' : "")
      + '<div class="sk-sug" role="listbox" hidden></div>'
      + `<div class="sk-editbar" hidden>${I.edit}<span><b>Edit message</b><small></small></span><button type="button" class="sk-editx" aria-label="Stop editing">${I.x}</button></div>`
      + '<div class="sk-tray" hidden></div>'
      + `<div class="sk-line"><button type="button" class="sk-plus" aria-label="Add photos or files">${I.plus}</button>`
      + '<div class="sk-box"><textarea rows="1" enterkeyhint="enter" placeholder="Message"></textarea>'
      + `<button type="button" class="sk-emo" aria-label="Emoji">${I.smile}</button>`
      + `<button type="submit" class="sk-send" aria-label="Send" disabled>${I.send}</button></div></div>`
      + '<div class="sk-emos" hidden></div>'
      + '<input type="file" class="sk-fin" data-k="lib" accept="image/*,video/*" multiple tabindex="-1" aria-hidden="true">'
      + '<input type="file" class="sk-fin" data-k="cam" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true">'
      + '<input type="file" class="sk-fin" data-k="any" multiple tabindex="-1" aria-hidden="true">'
      + "</form>";
  }
  function paneHtml(kind) {
    return `<header class="sk-top"><button type="button" class="sk-back" aria-label="Back">${I.back}</button>`
      + `<button type="button" class="sk-who"><span class="sk-hav"></span><span class="sk-ht"><b></b><small></small></span></button></header>`
      + '<div class="sk-prob" role="status" hidden></div>'
      + '<div class="sk-mwrap"><div class="ios-wall" aria-hidden="true"><i></i></div><div class="sk-msgs" role="log" aria-live="polite"></div>'
      + `<button type="button" class="sk-down" aria-label="Latest messages" hidden>${I.down}<small></small></button></div>`
      + compHtml(kind);
  }
  function sideHtml(title) {
    return `<header class="sk-top sk-top2"><button type="button" class="sk-back" aria-label="Back">${I.back}</button>`
      + `<b class="sk-t2">${esc(title)}</b><span class="sk-tsp"></span></header><div class="sk-scroll"></div>`;
  }
  function build() {
    if (view && view.isConnected) return view;
    view = document.createElement("div");
    view.id = "skView";
    view.className = "sk-view";
    view.innerHTML = `<section class="sk-pane sk-chat" role="dialog" aria-modal="true">${paneHtml("chat")}</section>`
      + `<section class="sk-pane sk-thread" role="dialog" aria-modal="true" hidden>${paneHtml("thread")}</section>`
      + `<section class="sk-pane sk-side sk-info" role="dialog" aria-modal="true" hidden>${sideHtml("Details")}</section>`
      + `<section class="sk-pane sk-side sk-prof" role="dialog" aria-modal="true" hidden>${sideHtml("Profile")}</section>`
      + '<input class="sk-proxy" tabindex="-1" aria-hidden="true">';
    document.body.appendChild(view);
    view.addEventListener("click", onTap);
    view.querySelectorAll(".sk-comp").forEach(wireComp);
    view.querySelectorAll(".sk-msgs").forEach(m => m.addEventListener("scroll", () => onScroll(m), { passive: true }));
    gestures(view);
    fit();
    return view;
  }
  const pane = which => view && view.querySelector({ chat: ".sk-chat", thread: ".sk-thread", info: ".sk-info", prof: ".sk-prof" }[which] || ".sk-chat");
  function grow(ta) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 132) + "px"; }

  function head(which, o) {
    const p = pane(which);
    if (!p) return;
    p.querySelector(".sk-hav").innerHTML = o.av + '<span class="sk-mark" aria-hidden="true">S</span>';
    p.querySelector(".sk-ht b").textContent = o.title;
    p.querySelector(".sk-ht small").textContent = o.sub;
    p.querySelector("textarea").placeholder = o.ph;
  }

  function pushLayer(name, el) {
    stack.push(name);
    if (el) el.style.zIndex = String(stack.length + 1);
    try { history.pushState({ sk: stack.length }, ""); } catch (_) {}
  }
  function shut(name) {
    if (name === "chat") closeChat();
    else if (name === "thread") closeThread();
    else if (name === "info" || name === "prof") closeSide(name);
    else if (name === "viewer") closeViewer();
  }
  const histDepth = () => (history.state && history.state.sk) || 0;
  function back() {
    if (leaving || !stack.length) return;
    if (histDepth() === stack.length) { leaving = true; history.back(); return; }
    shut(stack.pop());
  }
  function closeAll() {
    if (leaving || !stack.length) return;
    const d = histDepth();
    if (d > 0) { leaving = true; history.go(-d); } else while (stack.length) shut(stack.pop());
  }
  function toChat() {
    const n = stack.length - 1;
    if (n <= 0 || leaving) return;
    if (histDepth() === stack.length) { leaving = true; history.go(-n); } else while (stack.length > 1) shut(stack.pop());
  }
  function go(id) {
    if (!rowOf(id)) return;
    if (V && V.id === String(id)) { toChat(); return; }
    if (stack.length > 1) {
      if (histDepth() === stack.length && !leaving) { goAfter = String(id); leaving = true; history.go(-(stack.length - 1)); return; }
      while (stack.length > 1) shut(stack.pop());
    }
    openChat(id);
  }
  addEventListener("popstate", e => {
    const d = (e.state && e.state.sk) || 0;
    leaving = false;
    while (stack.length > d) shut(stack.pop());
    if (goAfter) { const id = goAfter; goAfter = null; if (stack.length <= 1) openChat(id); }
  });
  addEventListener("hashchange", () => {
    if (!stack.length) return;
    leaving = false; goAfter = null;
    while (stack.length) shut(stack.pop());
  });

  function openChat(id) {
    const r = rowOf(id);
    if (!r) return;
    build();
    const was = !!V;
    V = { id: String(r.id), kind: r.kind, name: r.name, sub: "Slack", me: "", color: r.color, initials: r.initials, people: {},
          msgs: [], more: true, loading: true, pic: r.pic, user: "" };
    T = null;
    askedOlder = false;
    const t = pane("thread");
    t.classList.remove("in");
    t.hidden = true;
    const c = pane("chat");
    resetComp(c.querySelector(".sk-comp"));
    c.querySelector(".sk-prob").hidden = true;
    const box = c.querySelector(".sk-msgs");
    box._seen = 0; box._new = 0;
    c.dataset.kind = V.kind;
    head("chat", { av: av(V.pic, V.color, V.initials || initials(V.name)), title: V.name, sub: "Slack", ph: "Message " + (V.kind === "im" ? V.name.split(" ")[0] : V.name) });
    drawChat(true);
    if (!was) {
      view.classList.remove("out");
      requestAnimationFrame(() => view.classList.add("in"));
      document.documentElement.classList.add("sk-open");
      post({ story: true });
      setTimeout(fit, 360);
      pushLayer("chat", c);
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
    resetComp(t.querySelector(".sk-comp"));
    t.querySelector(".sk-prob").hidden = true;
    t.querySelector(".sk-also input").checked = false;
    t.querySelector(".sk-also span").textContent = V.kind === "im" ? "Also send to the chat" : "Also send to " + V.name;
    const box = t.querySelector(".sk-msgs");
    box._seen = 0; box._new = 0;
    head("thread", { av: av(V.pic, V.color, V.initials || initials(V.name)), title: "Thread", sub: V.name, ph: "Reply" });
    drawThread(true);
    if (!stack.includes("thread")) pushLayer("thread", t);
    say({ act: "thread", id: V.id, ts });
  }
  function closeThread() {
    if (!T) return;
    T = null;
    say({ act: "unthread" });
    const t = pane("thread");
    if (t) {
      const f = t.querySelector(".sk-comp");
      hideSug(f); emojiPanel(f, false);
      if (t.contains(document.activeElement)) document.activeElement.blur();
      t.classList.remove("in");
      setTimeout(() => { if (!T) t.hidden = true; }, 260);
    }
  }
  function closeChat() {
    if (!V) return;
    T = null; V = null;
    say({ act: "close" });
    post({ story: false });
    document.documentElement.classList.remove("sk-open");
    if (document.activeElement && view.contains(document.activeElement)) document.activeElement.blur();
    closeSide("info"); closeSide("prof"); closeViewer();
    view.classList.remove("in");
    view.classList.add("out");
    setTimeout(() => { if (!V && view) { view.classList.remove("out"); pane("thread").hidden = true; } }, 280);
    view.querySelectorAll(".sk-comp").forEach(f => { hideSug(f); emojiPanel(f, false); });
    sheetClose();
  }
  function aboutChat() {
    if (!V) return;
    if (V.kind === "im" && uidOk(V.user)) openProfile(V.user); else openInfo(V.id);
  }

  function openSide(name, title) {
    build();
    const p = pane(name);
    p.querySelector(".sk-t2").textContent = title;
    p.hidden = false;
    p.classList.remove("in");
    requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add("in")));
    if (!stack.includes(name)) pushLayer(name, p);
    const s = p.querySelector(".sk-scroll");
    s.scrollTop = 0;
    return s;
  }
  function closeSide(name) {
    const p = pane(name);
    if (!p || p.hidden) return;
    if (name === "prof") PR = null; else IN = null;
    p.classList.remove("in");
    setTimeout(() => { if (name === "prof" ? !PR : !IN) p.hidden = true; }, 280);
  }
  function openProfile(u) {
    if (!uidOk(u) || !V) return;
    const q = findPerson(u);
    PR = { u, data: { u, name: q.f || q.n || "", pic: q.a, color: q.c, me: u === V.me } };
    openSide("prof", "Profile").innerHTML = profHtml(Object.assign({ loading: true }, PR.data));
    say({ act: "profile", u });
  }
  function openInfo(id) {
    if (!V || String(id) !== V.id) return;
    IN = { id: V.id, data: { id: V.id, name: V.name, kind: V.kind, color: V.color, initials: V.initials } };
    openSide("info", V.kind === "mpim" ? "Group" : "Details").innerHTML = infoHtml(Object.assign({ loading: true }, IN.data));
    say({ act: "info", id: V.id });
  }
  const field = (label, value) => `<div class="sk-f"><small>${esc(label)}</small><span>${esc(value)}</span></div>`;
  const fieldLink = (label, value, href) => `<a class="sk-f" href="${esc(href)}"><small>${esc(label)}</small><span class="ln">${esc(value)}</span></a>`;
  const hideBtn = (id, label) => `<button type="button" class="sk-opt warn" data-do="hide" data-id="${esc(id)}">${I.hide}<span>${label}</span></button>`
    + '<p class="sk-note">Setup › Slack shows hidden chats again.</p>';
  function profHtml(o) {
    const name = String(o.name || "Someone"), big = av(o.pic, o.color, initials(name), "big");
    let h = '<div class="sk-hero">'
      + (picOk(o.pic) ? `<button type="button" class="sk-bigav" data-do="pic" aria-label="${esc(name)}'s picture">${big}</button>` : `<span class="sk-bigav">${big}</span>`)
      + `<h2>${esc(name)}</h2>`;
    const sub = [o.display && o.display !== name ? "@" + o.display : "", o.pronouns || ""].filter(Boolean).join(" · ");
    if (sub) h += `<p class="sk-sub">${esc(sub)}</p>`;
    if (o.title) h += `<p class="sk-role">${esc(o.title)}</p>`;
    if (o.status || o.emoji) h += `<p class="sk-status">${o.emoji ? inline(String(o.emoji)) + " " : ""}${esc(o.status || "")}</p>`;
    if (o.gone) h += '<p class="sk-sub">No longer in this Slack</p>';
    else if (o.bot) h += '<p class="sk-sub">App</p>';
    h += "</div>";
    if (o.loading) return h + '<p class="sk-wait">Loading…</p>';
    if (o.fail) return h + `<p class="sk-wait">${esc(o.fail)}</p>`;
    const email = /^[^\s<>"'@]+@[^\s<>"'@]+$/.test(String(o.email || "")) ? String(o.email) : "";
    const tel = String(o.phone || "").replace(/[^0-9+]/g, "");
    const acts = [];
    if (!o.me && !o.gone) acts.push(`<button type="button" data-do="dm">${I.chat}<span>Message</span></button>`);
    acts.push(`<button type="button" data-do="slack">${I.slack}<span>Slack</span></button>`);
    if (email) acts.push(`<a href="mailto:${esc(email)}">${I.mail}<span>Email</span></a>`);
    if (tel.length > 3) acts.push(`<a href="tel:${esc(tel)}">${I.phone}<span>Call</span></a>`);
    h += `<div class="sk-acts">${acts.join("")}</div>`;
    const rows = [], lt = localTime(o.off);
    if (lt) rows.push(field("Local time", lt + (o.tz ? " · " + o.tz : "")));
    if (email) rows.push(fieldLink("Email", email, "mailto:" + email));
    if (tel.length > 3) rows.push(fieldLink("Phone", String(o.phone), "tel:" + tel));
    if (rows.length) h += `<div class="sk-fields">${rows.join("")}</div>`;
    if (o.dm && V && o.dm === V.id) h += hideBtn(o.dm, "Hide this chat from Chats");
    return h;
  }
  function infoHtml(o) {
    const name = String(o.name || ""), n = Number(o.count) || 0;
    let h = `<div class="sk-hero"><span class="sk-bigav">${av("", o.color, o.initials || initials(name), "big")}</span><h2>${esc(name)}</h2>`
      + `<p class="sk-sub">${o.kind === "mpim" ? "Group" : "Channel"}${n ? " · " + n + (n === 1 ? " member" : " members") : ""}</p></div>`;
    if (o.loading) return h + '<p class="sk-wait">Loading…</p>';
    h += `<div class="sk-acts"><button type="button" data-do="slack">${I.slack}<span>Open in Slack</span></button></div>`;
    const rows = [];
    if (o.topic) rows.push(`<div class="sk-f"><small>Topic</small><span class="sk-tx">${fmt(o.topic)}</span></div>`);
    if (o.purpose) rows.push(`<div class="sk-f"><small>About</small><span class="sk-tx">${fmt(o.purpose)}</span></div>`);
    if (Number(o.created) > 0) rows.push(field("Started", dateLong(Number(o.created))));
    if (rows.length) h += `<div class="sk-fields">${rows.join("")}</div>`;
    if (o.fail) h += `<p class="sk-wait">${esc(o.fail)}</p>`;
    const mem = Array.isArray(o.members) ? o.members.filter(uidOk) : [];
    if (mem.length) {
      const ppl = o.people || {}, me = V && V.me;
      const nm = u => String((ppl[u] || {}).f || (ppl[u] || {}).n || "");
      mem.sort((a, b) => (a === me ? -1 : b === me ? 1 : nm(a).localeCompare(nm(b))));
      const total = Math.max(n, mem.length);
      h += `<div class="sk-gh">${total} ${total === 1 ? "member" : "members"}</div><div class="sk-mems">`
        + mem.slice(0, 600).map(u => {
          const q = ppl[u] || {}, full = q.f || q.n || "Someone";
          return `<button type="button" class="sk-mem" data-u="${esc(u)}">${av(q.a, q.c, initials(full))}<span><b>${esc(full)}</b>`
            + (u === me ? "<small>You</small>" : q.n && q.n !== full ? `<small>@${esc(q.n)}</small>` : "") + "</span></button>";
        }).join("") + "</div>";
      if (o.more) h += '<p class="sk-note">More members in Slack.</p>';
    }
    return h + hideBtn(o.id, "Hide from Chats");
  }
  function sideAct(what, el) {
    if (what === "pic") {
      const d = PR && PR.data;
      if (d && picOk(d.pic)) openViewer([{ src: d.pic, full: d.pic, cap: d.name || "" }], 0);
      return;
    }
    if (what === "dm" && PR) {
      const d = PR.data || {};
      if (d.dm && V && d.dm === V.id) toChat(); else say({ act: "dm", u: PR.u });
      return;
    }
    if (what === "slack") {
      if (el.closest(".sk-prof") && PR) say({ act: "slackapp", u: PR.u });
      else if (IN) say({ act: "slackapp", id: IN.id });
      return;
    }
    if (what === "hide") {
      const id = el.dataset.id;
      if (id && rowOf(id)) { say({ act: "hide", id }); post({ vibrate: 10 }); }
    }
  }

  const who = m => m.note ? "n:" + m.ts : m.u || "b:" + (m.bn || "");
  function nameOf(m, ppl) { const p = ppl[m.u]; return p ? p.n : m.bn || "Someone"; }

  const urlOk = s => /^https:\/\/[^\s"'<>]+$/i.test(String(s || ""));
  const hasBody = m => !!(m && (m.note || String(m.text || "").trim() || (m.files || []).length || (m.cards || []).length));
  function howLong(s) {
    s = Math.max(0, Math.round(Number(s) || 0));
    if (s < 60) return "under a minute";
    const all = Math.round(s / 60), h = Math.floor(all / 60), r = all % 60;
    return h ? h + " h" + (r ? " " + r + " min" : "") : all + " min";
  }
  function whoLine(ids, ppl) {
    const named = ids.map(u => String((ppl[u] || {}).n || "")).filter(Boolean);
    const show = named.slice(0, named.length > 3 ? 2 : 3), rest = ids.length - show.length;
    if (!show.length) return rest > 0 ? rest + (rest === 1 ? " person" : " people") : "";
    if (rest > 0) return show.join(", ") + " and " + rest + " more";
    return show.length > 1 ? show.slice(0, -1).join(", ") + " and " + show[show.length - 1] : show[0];
  }
  function btnsHtml(list) {
    const bs = (Array.isArray(list) ? list : []).filter(b => b && urlOk(b.url)).slice(0, 8);
    if (!bs.length) return "";
    return '<div class="sk-cd-bs">' + bs.map(b => {
      const label = String(b.label || "Open").slice(0, 60);
      return `<a class="sk-cd-b${b.main ? " sk-cd-go" : ""}" href="${esc(b.url)}" target="_blank" rel="noopener">`
        + `${b.main && /join/i.test(label) ? I.video : ""}<span>${inline(label)}</span></a>`;
    }).join("") + "</div>";
  }
  function partHtml(p) {
    if (!p || typeof p !== "object") return "";
    if (p.t === "hr") return '<i class="sk-cd-hr"></i>';
    if (p.t === "f") {
      const xs = (Array.isArray(p.xs) ? p.xs : []).filter(x => String(x || "").trim()).slice(0, 10);
      return xs.length ? `<div class="sk-cd-f">${xs.map(x => `<span class="sk-tx">${fmt(x)}</span>`).join("")}</div>` : "";
    }
    const x = String(p.x || "");
    if (!x.trim()) return "";
    return `<div class="${p.t === "h" ? "sk-cd-h" : p.t === "c" ? "sk-cd-c" : "sk-cd-p"} sk-tx">${fmt(x)}</div>`;
  }
  const noLinks = html => String(html).replace(/<a\b[^>]*>|<\/a>/g, "");
  function roomHtml(c, ppl) {
    const huddle = c.kind === "huddle", live = !!c.live, name = String(c.name || "");
    const ids = (Array.isArray(c.people) ? c.people : []).filter(uidOk);
    const start = Number(c.start) || 0, end = Number(c.end) || 0;
    let title, sub = "";
    if (c.missed) title = huddle ? "Missed huddle" : "Missed call";
    else if (huddle) title = live ? "Huddle started" : "Huddle ended";
    else title = (name || "Call") + (live ? "" : " ended");
    if (live && start) sub = "since " + hm(start * 1000);
    else if (!live && !c.missed && start && end > start) sub = howLong(end - start);
    let h = `<div class="sk-cd k-room${live ? " live" : ""}"><div class="sk-cd-k">${live ? '<i class="sk-live" aria-hidden="true"></i>' : ""}`
      + `${huddle ? I.headset : I.phone}<b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
    if (huddle && name) h += `<div class="sk-cd-p">${esc(name)}</div>`;
    if (ids.length) {
      const pics = ids.slice(0, 5).map(u => { const q = ppl[u] || {}; return `<span data-u="${esc(u)}">${av(q.a, q.c, initials(q.f || q.n || "?"), "xs")}</span>`; }).join("");
      const line = whoLine(ids, ppl);
      h += `<div class="sk-cd-ppl"><span class="sk-rcp">${pics}</span>${line ? `<span>${esc((live ? "In it: " : "") + line)}</span>` : ""}</div>`;
    }
    return h + btnsHtml(c.buttons) + "</div>";
  }
  function cardHtml(c, m, ppl) {
    if (!c || typeof c !== "object") return "";
    const kind = String(c.kind || "card");
    if (kind === "huddle" || kind === "call") return roomHtml(c, ppl);
    const bar = /^#[0-9A-Fa-f]{6}$/.test(String(c.color || "")) ? c.color : "";
    let h = c.pre && String(c.pre).trim() ? `<div class="sk-cd-pre sk-tx">${fmt(c.pre)}</div>` : "";
    h += `<div class="sk-cd k-${/^[a-z]{2,10}$/.test(kind) ? kind : "card"}${bar ? " bar" : ""}"${bar ? ` style="--bar:${bar}"` : ""}>`;
    const tag = kind === "cal" ? [I.cal, m.bn || c.by || "Calendar"] : kind === "doc" ? [I.doc, c.by || m.bn || "Document"] : null;
    if (tag) h += `<div class="sk-cd-k">${tag[0]}<span>${esc(String(tag[1]).slice(0, 80))}</span></div>`;
    else if (c.by) h += `<div class="sk-cd-by">${esc(String(c.by).slice(0, 100))}</div>`;
    if (c.title && String(c.title).trim()) {
      h += urlOk(c.link)
        ? `<a class="sk-cd-t" href="${esc(c.link)}" target="_blank" rel="noopener">${noLinks(fmt(c.title))}</a>`
        : `<div class="sk-cd-t sk-tx">${fmt(c.title)}</div>`;
    }
    h += (Array.isArray(c.parts) ? c.parts : []).slice(0, 40).map(partHtml).join("");
    return h + btnsHtml(c.buttons) + "</div>";
  }
  function cardsHtml(m, ppl) {
    const cs = (Array.isArray(m.cards) ? m.cards : []).slice(0, 6).map(c => cardHtml(c, m, ppl)).filter(Boolean);
    return cs.length ? `<div class="sk-cds">${cs.join("")}</div>` : "";
  }
  const noteHtml = m => `<div class="sk-sys" role="note"><span class="sk-tx">${fmt(m.note)}</span></div>`;

  function filesHtml(m, cap) {
    return (m.files || []).map(f => {
      const src = picOk(f.src), full = picOk(f.full);
      if (f.img && src) {
        const ar = f.w && f.h ? ` style="aspect-ratio:${Number(f.w)}/${Number(f.h)}"` : "";
        return `<button type="button" class="sk-img" data-src="${esc(src)}" data-full="${esc(full || src)}" data-cap="${esc(cap)}" aria-label="Picture">`
          + `<img src="${esc(src)}" alt=""${ar} loading="lazy" draggable="false"></button>`;
      }
      const vid = /^video\//.test(String(f.mime || ""));
      const what = String(f.kind || "") + " " + String(f.mime || "");
      const canvas = /canvas|slack-docs/i.test(what);
      const doc = !canvas && /google (docs|sheets|slides)|pdf|word|excel|powerpoint|document|spreadsheet|presentation/i.test(what);
      const verb = /^(shared|edited)$/.test(String(f.verb || "")) ? f.verb : "";
      const meta = [f.kind ? String(f.kind).slice(0, 30) : "", Number(f.size) > 0 ? fmtSize(f.size) : "", verb].filter(Boolean).join(" · ");
      const inner = `${vid ? I.play : canvas ? I.canvas : doc ? I.doc : I.file}<span class="sk-fn"><b>${esc(f.name || "File")}</b>${meta ? `<small>${esc(meta)}</small>` : ""}</span>`;
      if (full) return `<button type="button" class="sk-file" data-full="${esc(full)}" data-name="${esc(f.name || "file")}">${inner}</button>`;
      const link = /^https:\/\//.test(String(f.link || "")) ? f.link : "";
      return link ? `<a class="sk-file" href="${esc(link)}" target="_blank" rel="noopener">${inner}</a>` : `<span class="sk-file">${inner}</span>`;
    }).join("");
  }
  function msgHtml(m, o) {
    const cards = cardsHtml(m, o.ppl);
    const p = o.ppl[m.u] || {}, color = colorOk(p.c), big = !(m.files || []).length && !cards && jumbo(m.text);
    const at = Number(m.ts) * 1000, u = uidOk(m.u) ? ` data-u="${esc(m.u)}"` : "";
    const cap = (o.mine ? "You" : nameOf(m, o.ppl)) + " · " + dayLabel(at) + ", " + hm(at);
    let h = `<div class="sk-m ${o.mine ? "mine" : "theirs"}${o.first ? " first" : ""}${o.last ? " last" : ""}" data-ts="${esc(m.ts)}">`;
    if (o.group && !o.mine) h += o.last ? `<span class="sk-mav"${u}>${av(p.a || m.bp, p.c, initials(nameOf(m, o.ppl)))}</span>` : '<span class="sk-mav"></span>';
    h += '<div class="sk-col">';
    h += `<div class="sk-b${big ? " big" : ""}${(m.files || []).some(f => f.img && picOk(f.src)) ? " pic" : ""}${cards ? " cards" : ""}">`;
    if (o.group && !o.mine && o.first) h += `<b class="sk-n" style="color:${color}"${u}>${esc(nameOf(m, o.ppl))}</b>`;
    if (!o.inThread && tsOk(m.tp)) {
      const to = String(m.tqn || "").slice(0, 60);
      h += `<button type="button" class="sk-tq" data-th="${esc(m.tp)}" aria-label="In a thread${to ? " on " + esc(to) + "'s message" : ""}. Opens the thread">`
        + `<small>${I.reply}<span>${to ? "Thread · " + esc(to) : "Thread"}</span></small>`
        + (m.tq ? `<span class="sk-tqx">${esc(String(m.tq).slice(0, 140))}</span>` : "") + "</button>";
    }
    h += filesHtml(m, cap);
    const words = String(m.text || "").trim() ? m.text : "";
    if (words) h += `<div class="sk-tx">${big ? fmt(words).replace(/\s+/g, "") : fmt(words)}</div>`;
    h += cards;
    h += `<span class="sk-tm">${m.ed && words ? "edited · " : ""}${hm(at)}</span></div>`;
    if ((m.rx || []).length) {
      h += '<div class="sk-rx">' + m.rx.map(r => `<button type="button" class="${r.m ? "mine" : ""}" data-rx="${esc(r.n)}" aria-label="${esc(r.n)}, ${Number(r.c) || 0}">`
        + `${emo(r.n) ? emo(r.n) : ":" + esc(r.n) + ":"}<small>${Number(r.c) || 0}</small></button>`).join("") + "</div>";
    }
    if (!o.inThread && Number(m.rc) > 0) {
      const names = (m.ru || []).map(x => (o.ppl[x] || {}).n).filter(Boolean).slice(0, 3);
      const pics = (m.ru || []).slice(0, 3).map(x => { const q = o.ppl[x] || {}; return av(q.a, q.c, initials(q.n || "?"), "xs"); }).join("");
      h += `<button type="button" class="sk-rc" data-th="${esc(m.ts)}"><span class="sk-rcp">${pics}</span>`
        + `<b>${Number(m.rc)} ${Number(m.rc) === 1 ? "reply" : "replies"}</b>${names.length ? `<span>${esc(names.join(", "))}</span>` : ""}`
        + (Number(m.nr) > 0 ? `<i class="v2-pill sk-nr" aria-label="${Number(m.nr)} new">${Number(m.nr) > 99 ? "99+" : Number(m.nr)}</i>` : "") + "</button>";
    }
    return h + "</div></div>";
  }
  function listHtml(list, ctx) {
    const group = ctx.kind !== "im";
    let h = "", prevDay = ctx.day || "";
    list = list.filter(hasBody);
    list.forEach((m, i) => {
      const at = Number(m.ts) * 1000, day = dayKey(at);
      if (day !== prevDay) { h += `<div class="sk-day"><span>${esc(dayLabel(at))}</span></div>`; prevDay = day; }
      if (m.note) { h += noteHtml(m); return; }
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
      const files = p.files || [], pics = files.filter(x => x.img && x.url), other = files.filter(x => !(x.img && x.url));
      h += `<div class="sk-m mine first last ${p.fail ? "fail" : "pend"}" data-tag="${esc(tag)}"><div class="sk-col"><div class="sk-b${pics.length ? " pic" : ""}">`
        + pics.map(x => `<span class="sk-img"><img src="${esc(x.url)}" alt=""></span>`).join("")
        + other.map(x => `<span class="sk-file">${x.vid ? I.play : I.file}<span class="sk-fn"><b>${esc(x.name)}</b><small>${esc(fmtSize(x.size))}</small></span></span>`).join("")
        + (p.text ? `<div class="sk-tx">${esc(p.text).replace(/\n/g, "<br>")}</div>` : "")
        + `<span class="sk-tm">${p.fail ? "Not sent · tap to try again" : files.length ? "Uploading…" : "Sending…"}</span></div></div></div>`;
    });
    return h;
  }
  const listFor = box => box.closest(".sk-thread") ? (T ? T.replies : []) : (V ? V.msgs : []);
  const newest = list => list.reduce((n, m) => Math.max(n, Number(m.ts) || 0), 0);
  function paint(box, html, first) {
    const near = box.scrollHeight - box.scrollTop - box.clientHeight < 90;
    const fromBottom = box.scrollHeight - box.scrollTop;
    const top = box.firstElementChild && box.querySelector(".sk-m[data-ts]");
    const topTs = top ? top.dataset.ts : "";
    box.innerHTML = html;
    const nt = box.querySelector(".sk-m[data-ts]");
    const list = listFor(box), me = (V && V.me) || "";
    if (first || near) { box.scrollTop = box.scrollHeight; box._seen = newest(list); box._new = 0; }
    else {
      if (topTs && nt && nt.dataset.ts !== topTs && Number(nt.dataset.ts) < Number(topTs)) box.scrollTop = box.scrollHeight - fromBottom;
      box._new = list.filter(m => Number(m.ts) > (box._seen || 0) && m.u !== me && hasBody(m) && !m.note).length;
    }
    downBtn(box);
  }
  function downBtn(box) {
    const b = box.parentElement && box.parentElement.querySelector(".sk-down");
    if (!b) return;
    const far = box.scrollHeight - box.scrollTop - box.clientHeight > 160;
    if (!far) { box._seen = newest(listFor(box)); box._new = 0; }
    if (b.hidden === far) b.hidden = !far;
    const n = box._new || 0, s = b.querySelector("small"), t = n ? (n > 99 ? "99+" : String(n)) : "";
    if (s.textContent !== t) s.textContent = t;
  }
  function onScroll(m) {
    if (m.closest(".sk-chat") && V && m.scrollTop < 240 && V.more && !V.loading && !askedOlder) {
      askedOlder = true;
      say({ act: "older", id: V.id });
    }
    downBtn(m);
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
  function findMsg(ts, inThread) {
    if (inThread && T) return (T.parent && T.parent.ts === ts) ? T.parent : T.replies.find(m => m.ts === ts);
    return V ? V.msgs.find(m => m.ts === ts) : null;
  }

  const ONE = 26214400, ALL = 52428800, MANY = 10;
  function wireComp(f) {
    const ta = f.querySelector("textarea");
    f._files = []; f._ments = new Map(); f._edit = null;
    ta.addEventListener("input", () => { grow(ta); canSend(f); suggest(f); });
    ta.addEventListener("focus", () => emojiPanel(f, false));
    ta.addEventListener("blur", () => { f._caret = ta.selectionStart; setTimeout(() => { if (document.activeElement !== ta) hideSug(f); }, 160); });
    f.addEventListener("submit", e => { e.preventDefault(); send(f); });
    f.addEventListener("click", e => {
      const t = e.target;
      if (t.closest(".sk-plus")) { addSheet(f); return; }
      if (t.closest(".sk-emo")) { emojiPanel(f, f.querySelector(".sk-emos").hidden); return; }
      if (t.closest(".sk-editx")) { endEdit(f, true); return; }
      const rm = t.closest("[data-rm]");
      if (rm) {
        const x = f._files.splice(Number(rm.dataset.rm), 1)[0];
        if (x && x.url) URL.revokeObjectURL(x.url);
        tray(f); canSend(f);
        return;
      }
      const mu = t.closest("[data-mu]");
      if (mu) { pickMention(f, mu.dataset.mu); return; }
      const em = t.closest("[data-em]");
      if (em) insertAt(f, em.dataset.em);
    });
    f.querySelectorAll(".sk-fin").forEach(inp => inp.addEventListener("change", () => {
      addFiles(f, Array.from(inp.files || []));
      inp.value = "";
    }));
  }
  function canSend(f) {
    const ta = f.querySelector("textarea"), has = !!ta.value.trim();
    f.querySelector(".sk-send").disabled = f._edit ? !has : !(has || f._files.length);
  }
  function resetComp(f) {
    if (!f) return;
    endEdit(f, false);
    clearFiles(f);
    const ta = f.querySelector("textarea");
    ta.value = "";
    grow(ta);
    f._ments = new Map();
    f._caret = 0;
    hideSug(f);
    emojiPanel(f, false);
    canSend(f);
  }
  function clearFiles(f) {
    (f._files || []).forEach(x => { if (x.url) URL.revokeObjectURL(x.url); });
    f._files = [];
    tray(f);
  }
  function addSheet(f) {
    const opt = (k, icon, label) => `<button type="button" class="sk-opt" data-pick="${k}">${icon}<span>${label}</span></button>`;
    sheet(opt("lib", I.photo, "Photos & videos") + opt("cam", I.camera, "Camera") + opt("any", I.file, "File")
      + '<p class="sk-note">Up to 10 at a time, 25 MB each.</p>', k => {
      const inp = f.querySelector(`.sk-fin[data-k="${k}"]`);
      if (inp) inp.click();
    });
  }
  function addFiles(f, list) {
    if (!list.length) return;
    if (f._edit) endEdit(f, true);
    let total = f._files.reduce((n, x) => n + x.file.size, 0);
    for (const file of list) {
      if (f._files.length >= MANY) { toast("10 at a time: send these first"); break; }
      if (!file.size) continue;
      if (file.size > ONE) { toast((file.name || "That file") + " is over 25 MB"); continue; }
      if (total + file.size > ALL) { toast("Over 50 MB in one go: send these first"); break; }
      total += file.size;
      const img = /^image\//.test(file.type || "");
      f._files.push({ file, img, vid: /^video\//.test(file.type || ""), url: img ? URL.createObjectURL(file) : "" });
    }
    tray(f);
    canSend(f);
  }
  function tray(f) {
    const t = f.querySelector(".sk-tray");
    if (!t) return;
    t.hidden = !f._files.length;
    t.innerHTML = f._files.map((x, i) => `<span class="sk-att${x.img ? " img" : ""}">`
      + (x.img ? `<img src="${esc(x.url)}" alt="">` : `${x.vid ? I.play : I.file}<span>${esc(x.file.name || "File")}</span><small>${esc(fmtSize(x.file.size))}</small>`)
      + `<button type="button" class="sk-attx" data-rm="${i}" aria-label="Remove">${I.x}</button></span>`).join("");
  }
  function hideSug(f) { const s = f && f.querySelector(".sk-sug"); if (s && !s.hidden) { s.hidden = true; s.innerHTML = ""; } }
  function suggest(f) {
    const ta = f.querySelector("textarea"), box = f.querySelector(".sk-sug");
    const m = ta.value.slice(0, ta.selectionStart || 0).match(/(?:^|\s)@([^\s@]{0,24})$/);
    if (!m || !V) { hideSug(f); return; }
    const q = m[1].toLowerCase(), here = V.people || {}, me = V.me;
    const pool = ROSTER.length ? ROSTER : Object.keys(here).map(id => Object.assign({ id }, here[id]));
    const hit = pool.filter(p => p.id !== me && (!q || String(p.n || "").toLowerCase().startsWith(q)
        || String(p.f || "").toLowerCase().split(/\s+/).some(w => w.startsWith(q))))
      .sort((a, b) => ((here[b.id] ? 1 : 0) - (here[a.id] ? 1 : 0)) || String(a.f || a.n).localeCompare(String(b.f || b.n)))
      .slice(0, 6);
    if (!hit.length) { hideSug(f); return; }
    box.innerHTML = hit.map(p => `<button type="button" role="option" data-mu="${esc(p.id)}">${av(p.a, p.c, initials(p.f || p.n))}`
      + `<span><b>${esc(p.f || p.n)}</b>${p.n && p.n !== p.f ? `<small>@${esc(p.n)}</small>` : ""}</span></button>`).join("");
    box.hidden = false;
  }
  function pickMention(f, u) {
    if (!uidOk(u)) return;
    const p = ROSTER.find(x => x.id === u) || (V && V.people && V.people[u]) || {};
    const name = String(p.n || p.f || "").trim();
    if (!name) return;
    const ta = f.querySelector("textarea"), pos = ta.selectionStart || 0;
    const before = ta.value.slice(0, pos).replace(/@([^\s@]{0,24})$/, "@" + name + " ");
    ta.value = before + ta.value.slice(pos);
    f._ments.set(name, u);
    hideSug(f);
    grow(ta);
    canSend(f);
    ta.focus();
    ta.setSelectionRange(before.length, before.length);
  }
  const mentionsIn = (f, text) => Array.from(f._ments.entries()).filter(([n]) => text.includes("@" + n)).slice(0, 50).map(([n, u]) => ({ n, u }));
  function emojiPanel(f, on) {
    const p = f && f.querySelector(".sk-emos"), ta = f && f.querySelector("textarea");
    if (!p) return;
    if (on) {
      if (!p.firstChild) p.innerHTML = PICK.map(n => `<button type="button" data-em="${esc(emo(n))}" aria-label="${esc(n)}">${emo(n)}</button>`).join("");
      if (document.activeElement === ta) { f._caret = ta.selectionStart; ta.blur(); }
      hideSug(f);
      p.hidden = false;
      f.querySelector(".sk-emo").classList.add("on");
    } else if (!p.hidden) {
      p.hidden = true;
      f.querySelector(".sk-emo").classList.remove("on");
    }
  }
  function insertAt(f, ch) {
    const ta = f.querySelector("textarea");
    const pos = typeof f._caret === "number" ? Math.min(f._caret, ta.value.length) : ta.value.length;
    ta.value = ta.value.slice(0, pos) + ch + ta.value.slice(pos);
    f._caret = pos + ch.length;
    grow(ta);
    canSend(f);
    post({ vibrate: 6 });
  }
  function startEdit(inThread, ts) {
    const m = findMsg(ts, inThread);
    if (!m || !V) return;
    const f = pane(inThread ? "thread" : "chat").querySelector(".sk-comp"), ta = f.querySelector("textarea");
    clearFiles(f);
    emojiPanel(f, false);
    f._ments = new Map();
    ta.value = editable(m.text, f._ments);
    f._edit = ts;
    const bar = f.querySelector(".sk-editbar");
    bar.querySelector("small").textContent = ta.value.replace(/\s+/g, " ").slice(0, 90);
    bar.hidden = false;
    f.classList.add("editing");
    grow(ta);
    canSend(f);
    ta.focus();
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }
  function endEdit(f, clear) {
    if (!f || !f._edit) return;
    f._edit = null;
    f.querySelector(".sk-editbar").hidden = true;
    f.classList.remove("editing");
    if (clear) {
      const ta = f.querySelector("textarea");
      ta.value = "";
      grow(ta);
      f._ments = new Map();
      canSend(f);
    }
  }

  function tag() { return "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function send(form) {
    const inThread = !!form.closest(".sk-thread"), ta = form.querySelector("textarea");
    const text = ta.value.trim();
    if (!V || (inThread && !T)) return;
    const ments = mentionsIn(form, text);
    if (form._edit) {
      if (!text) return;
      const ts = form._edit, m = findMsg(ts, inThread);
      say({ act: "edit", id: V.id, ts, text, mentions: ments });
      if (m) { m.text = slackish(text, ments); m.ed = true; if (inThread) drawThread(false); else drawChat(false); }
      endEdit(form, true);
      hideSug(form);
      return;
    }
    const files = form._files.slice();
    if (!text && !files.length) return;
    const t = tag();
    const p = { id: V.id, text, thread: inThread ? T.ts : "", mentions: ments, fail: false,
                broadcast: !files.length && inThread && form.querySelector(".sk-also input").checked };
    if (files.length) {
      p.raw = files.map(x => x.file);
      p.files = files.map(x => ({ name: x.file.name || "file", img: x.img, vid: x.vid, url: x.url, size: x.file.size }));
    }
    pending.set(t, p);
    form._files = [];
    tray(form);
    ta.value = "";
    grow(ta);
    form._ments = new Map();
    hideSug(form);
    emojiPanel(form, false);
    canSend(form);
    if (inThread) drawThread(false); else drawChat(false);
    const box = pane(inThread ? "thread" : "chat").querySelector(".sk-msgs");
    box.scrollTop = box.scrollHeight;
    if (files.length) load(t, p); else out(t, p);
  }
  function readAll(raw) {
    return Promise.all(raw.map(file => new Promise((ok, no) => {
      const r = new FileReader();
      r.onload = () => ok({ name: String(file.name || "file").slice(0, 120), b64: String(r.result).replace(/^data:[^,]*,/, "") });
      r.onerror = () => no(r.error);
      r.readAsDataURL(file);
    })));
  }
  function load(t, p) {
    readAll(p.raw).then(list => { p.payload = list; if (pending.get(t) === p) out(t, p); },
      () => { p.fail = true; p.why = "The phone couldn't read the file"; redrawFor(p); });
  }
  function out(t, p) {
    let o;
    if (p.files) {
      if (!p.payload) return;
      o = { act: "upload", id: p.id, files: p.payload, text: p.text, tag: t, mentions: p.mentions || [] };
      if (p.thread) o.thread = p.thread;
    } else {
      o = { act: "send", id: p.id, text: p.text, tag: t, mentions: p.mentions || [] };
      if (p.thread) { o.thread = p.thread; o.broadcast = !!p.broadcast; }
    }
    say(o);
  }
  function redrawFor(p) {
    if (p.thread) { if (T && T.ts === p.thread) drawThread(false); }
    else if (V && V.id === p.id) drawChat(false);
  }
  function problem(which, text) {
    const p = pane(which), b = p && p.querySelector(".sk-prob");
    if (!b) return;
    b.textContent = String(text || "Slack didn't answer");
    b.hidden = false;
    clearTimeout(b._t);
    b._t = setTimeout(() => { b.hidden = true; }, 7000);
  }

  function onTap(e) {
    const t = e.target;
    if (t.closest(".sk-back")) { back(); return; }
    if (t.closest(".sk-who")) { aboutChat(); return; }
    if (t.closest(".sk-comp")) return;
    const dn = t.closest(".sk-down");
    if (dn) { const m = dn.parentElement.querySelector(".sk-msgs"); m.scrollTo({ top: m.scrollHeight, behavior: "smooth" }); return; }
    const pu = t.closest("[data-u]");
    if (pu && uidOk(pu.dataset.u)) { openProfile(pu.dataset.u); return; }
    const ch = t.closest("[data-ch]");
    if (ch) { if (rowOf(ch.dataset.ch)) go(ch.dataset.ch); else toast("That channel isn't in your Chats"); return; }
    const rx = t.closest(".sk-rx button[data-rx]");
    if (rx) {
      const m = rx.closest(".sk-m[data-ts]");
      if (m && V) { say({ act: "react", id: V.id, ts: m.dataset.ts, name: rx.dataset.rx }); post({ vibrate: 8 }); }
      return;
    }
    const rc = t.closest(".sk-rc[data-th], .sk-tq[data-th]");
    if (rc) { openThread(rc.dataset.th); return; }
    const img = t.closest(".sk-img[data-src]");
    if (img) { viewFrom(img); return; }
    const fl = t.closest(".sk-file[data-full]");
    if (fl) { say({ act: "file", src: fl.dataset.full, name: fl.dataset.name || "file" }); post({ vibrate: 6 }); return; }
    const sd = t.closest("[data-do]");
    if (sd) { sideAct(sd.dataset.do, sd); return; }
    const f = t.closest(".sk-m.fail[data-tag]");
    if (f) {
      const p = pending.get(f.dataset.tag);
      if (!p) return;
      p.fail = false;
      redrawFor(p);
      if (p.files && !p.payload) load(f.dataset.tag, p); else out(f.dataset.tag, p);
    }
  }

  function gestures(root) {
    const LIMIT = 76, FIRE = 58;
    let g = null, last = { t: 0, el: null };
    const stopHold = d => { if (d.hold) { clearTimeout(d.hold); d.hold = 0; } if (d.b) d.b.classList.remove("pressing"); };
    const unDrag = d => {
      if (!d.on) return;
      d.m.classList.remove("sk-drag");
      d.m.style.transition = "transform .22s cubic-bezier(.2,.8,.2,1)";
      d.m.style.transform = "";
      const ico = d.ico;
      setTimeout(() => { d.m.style.transition = ""; if (ico) ico.remove(); }, 240);
    };
    root.addEventListener("touchstart", e => {
      if (g) { stopHold(g); g = null; }
      if (e.touches.length !== 1) return;
      const m = e.target.closest && e.target.closest(".sk-msgs .sk-m[data-ts]");
      if (!m) return;
      const t = e.touches[0], b = m.querySelector(".sk-b");
      const d = g = { m, b, ts: m.dataset.ts, inThread: !!m.closest(".sk-thread"), x: t.clientX, y: t.clientY, dx: 0,
                      on: false, fired: false, moved: false, dead: false, held: false, hold: 0, ico: null };
      if (b && e.target.closest(".sk-b") && !e.target.closest("a, [data-u], [data-ch]")) {
        b.classList.add("pressing");
        d.hold = setTimeout(() => {
          d.hold = 0;
          d.held = true;
          b.classList.remove("pressing");
          post({ vibrate: 10 });
          msgSheet(d.ts, d.inThread, m.querySelector(".sk-b > .sk-tx") || m.querySelector(".sk-cds"));
        }, 430);
      }
    }, { passive: true });
    root.addEventListener("touchmove", e => {
      const d = g;
      if (!d || d.held) return;
      const t = e.touches[0], dx = t.clientX - d.x, dy = t.clientY - d.y;
      if (!d.moved && (Math.abs(dx) > 9 || Math.abs(dy) > 9)) { d.moved = true; stopHold(d); }
      if (!d.on) {
        if (d.dead || d.x < 28) return;
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { d.dead = true; return; }
        if (dx < 12) { if (dx < -12) d.dead = true; return; }
        d.on = true;
        d.m.classList.add("sk-drag");
        d.ico = document.createElement("span");
        d.ico.className = "sk-rico";
        d.ico.innerHTML = I.reply;
        d.m.prepend(d.ico);
      }
      e.preventDefault();
      d.dx = Math.max(0, Math.min(LIMIT, dx * 0.62));
      d.m.style.transform = `translateX(${d.dx}px)`;
      const k = Math.min(1, d.dx / FIRE);
      d.ico.style.opacity = String(k);
      d.ico.style.transform = `translateX(${-d.dx}px) scale(${0.6 + 0.4 * k})`;
      if (!d.fired && d.dx >= FIRE) { d.fired = true; post({ vibrate: 12 }); }
      if (d.fired && d.dx < FIRE - 8) d.fired = false;
    }, { passive: false });
    root.addEventListener("touchend", e => {
      const d = g;
      g = null;
      if (!d) return;
      stopHold(d);
      if (d.held) { e.preventDefault(); return; }
      if (d.on) { unDrag(d); if (d.fired) replyTo(d.ts, d.inThread); return; }
      if (d.moved || !e.target.closest(".sk-b") || e.target.closest("a, button, [data-u], [data-ch]")) return;
      const now = Date.now();
      if (last.el === d.m && now - last.t < 320) { last = { t: 0, el: null }; e.preventDefault(); like(d); }
      else last = { t: now, el: d.m };
    }, { passive: false });
    root.addEventListener("touchcancel", () => { if (g) { stopHold(g); unDrag(g); } g = null; }, { passive: true });
    root.addEventListener("contextmenu", e => { if (e.target.closest(".sk-b, .sk-img")) e.preventDefault(); });
  }
  function like(d) {
    if (!V) return;
    say({ act: "react", id: V.id, ts: d.ts, name: "+1" });
    post({ vibrate: 10 });
    if (d.b) { d.b.classList.remove("pop"); void d.b.offsetWidth; d.b.classList.add("pop"); }
    const s = document.createElement("span");
    s.className = "sk-burst";
    s.textContent = "👍";
    d.m.appendChild(s);
    setTimeout(() => s.remove(), 760);
  }
  function replyTo(ts, inThread) {
    if (inThread) { pane("thread").querySelector("textarea").focus(); return; }
    const lm = findMsg(ts, false);
    if (lm && tsOk(lm.tp)) ts = lm.tp;
    const px = view && view.querySelector(".sk-proxy");
    if (px) { try { px.focus({ preventScroll: true }); } catch (_) { px.focus(); } }
    openThread(ts);
    setTimeout(() => { if (T && T.ts === ts) pane("thread").querySelector("textarea").focus(); }, 320);
  }

  let sheetEl = null;
  addEventListener("kosmos:tabchange", () => sheetClose());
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
    const m = findMsg(ts, inThread);
    if (!m) return;
    const mine = !!V.me && m.u === V.me, text = tx ? tx.innerText : "";
    const pics = (m.files || []).map(f => f.img && (picOk(f.full) || picOk(f.src))).filter(Boolean);
    const opt = (k, icon, label, warn) => `<button type="button" class="sk-opt${warn ? " warn" : ""}" data-pick="${k}">${icon}<span>${label}</span></button>`;
    let rows = '<div class="sk-quick">' + QUICK.map(n => `<button type="button" data-pick="rx:${n}" aria-label="${n}">${emo(n)}</button>`).join("")
      + `<button type="button" class="sk-qmore" data-pick="more" aria-label="More emoji">${I.plus}</button></div>`;
    if (!inThread) rows += opt("thread", I.reply, "Reply in thread");
    if (text) rows += opt("copy", I.copy, "Copy text");
    rows += opt("link", I.link, "Copy link");
    if (pics.length) rows += opt("save", I.save, pics.length > 1 ? `Save ${Math.min(10, pics.length)} pictures` : "Save to Photos");
    if (!mine && uidOk(m.u)) rows += opt("prof", I.person, "View profile");
    if (mine && m.text) rows += opt("edit", I.edit, "Edit");
    if (!inThread && !mine) rows += opt("unread", I.unread, "Mark unread");
    if (mine) rows += opt("del", I.trash, "Delete", true);
    sheet(rows, v => {
      if (!V) return;
      if (v.startsWith("rx:")) { say({ act: "react", id: V.id, ts, name: v.slice(3) }); post({ vibrate: 8 }); }
      else if (v === "more") reactSheet(ts);
      else if (v === "thread") replyTo(ts, false);
      else if (v === "copy") copy(text);
      else if (v === "link") say({ act: "link", id: V.id, ts });
      else if (v === "save") pics.slice(0, 10).forEach(src => say({ act: "save", src }));
      else if (v === "prof") openProfile(m.u);
      else if (v === "edit") startEdit(inThread, ts);
      else if (v === "unread") say({ act: "unread", id: V.id, ts });
      else if (v === "del") delSheet(ts);
    });
  }
  function reactSheet(ts) {
    sheet('<div class="sk-sh">React</div><div class="sk-grid">'
      + PICK.map(n => `<button type="button" data-pick="rx:${esc(n)}" aria-label="${esc(n)}">${emo(n)}</button>`).join("") + "</div>", v => {
      if (V && v.startsWith("rx:")) { say({ act: "react", id: V.id, ts, name: v.slice(3) }); post({ vibrate: 8 }); }
    });
  }
  function delSheet(ts) {
    sheet('<div class="sk-sh">Delete this message?<small>It goes for everyone in Slack, and Slack can\'t bring it back.</small></div>'
      + `<button type="button" class="sk-opt warn" data-pick="yes">${I.trash}<span>Delete</span></button>`
      + `<button type="button" class="sk-opt" data-pick="no">${I.x}<span>Keep it</span></button>`, v => {
      if (v !== "yes" || !V || !tsOk(ts)) return;
      say({ act: "delete", id: V.id, ts });
      view.querySelectorAll(`.sk-m[data-ts="${ts}"]`).forEach(el => el.classList.add("going"));
      post({ vibrate: 12 });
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
  function toast(text) {
    let t = document.getElementById("skToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "skToast";
      t.className = "sk-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = String(text || "").slice(0, 240);
    t.classList.add("in");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove("in"), 2800);
  }

  let VW = null;
  function viewFrom(btn) {
    const box = btn.closest(".sk-msgs") || btn.closest(".sk-pane") || document;
    const all = Array.from(box.querySelectorAll(".sk-img[data-src]"));
    openViewer(all.map(b => ({ src: b.dataset.src, full: b.dataset.full || b.dataset.src, cap: b.dataset.cap || "" })), Math.max(0, all.indexOf(btn)));
  }
  function openViewer(items, i) {
    const list = items.filter(x => picOk(x.src));
    if (!list.length || VW) return;
    const el = document.createElement("div");
    el.className = "sk-viewer";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML = '<div class="sk-vstage"><img alt="" draggable="false"></div>'
      + `<div class="sk-vtop"><button type="button" class="sk-vx" aria-label="Close">${I.x}</button><span class="sk-vcap"></span><span class="sk-vn"></span></div>`
      + `<div class="sk-vbot"><button type="button" data-v="share">${I.share}<span>Share</span></button><button type="button" data-v="save">${I.save}<span>Save</span></button></div>`;
    document.body.appendChild(el);
    VW = { el, img: el.querySelector("img"), stage: el.querySelector(".sk-vstage"), items: list, i: 0, s: 1, x: 0, y: 0 };
    vShow(i);
    el.addEventListener("click", e => {
      if (e.target.closest(".sk-vx")) { back(); return; }
      const b = e.target.closest("[data-v]");
      if (b && VW) { const it = VW.items[VW.i]; say({ act: b.dataset.v, src: it.full || it.src }); post({ vibrate: 8 }); }
    });
    vGestures(el);
    requestAnimationFrame(() => el.classList.add("in"));
    pushLayer("viewer");
  }
  function closeViewer() {
    const v = VW;
    if (!v) return;
    VW = null;
    v.el.classList.remove("in");
    v.el.classList.add("out");
    setTimeout(() => v.el.remove(), 220);
  }
  function vShow(i) {
    const v = VW;
    if (!v) return;
    v.i = Math.max(0, Math.min(v.items.length - 1, i));
    const it = v.items[v.i];
    v.s = 1; v.x = 0; v.y = 0;
    vApply(false);
    v.img.src = it.src;
    v.el.querySelector(".sk-vcap").textContent = it.cap || "";
    v.el.querySelector(".sk-vn").textContent = v.items.length > 1 ? (v.i + 1) + " of " + v.items.length : "";
    if (it.full && it.full !== it.src && picOk(it.full)) {
      const want = v.i, big = new Image();
      big.onload = () => { if (VW === v && v.i === want) v.img.src = it.full; };
      big.src = it.full;
    }
  }
  function vApply(anim) {
    const v = VW;
    if (!v) return;
    v.img.style.transition = anim ? "transform .24s cubic-bezier(.2,.8,.2,1)" : "none";
    v.img.style.transform = `translate(${v.x}px, ${v.y}px) scale(${v.s})`;
  }
  function vClamp() {
    const v = VW, W = v.stage.clientWidth, H = v.stage.clientHeight;
    const nw = v.img.naturalWidth || W, nh = v.img.naturalHeight || H, k = Math.min(W / nw, H / nh);
    const mx = Math.max(0, (nw * k * v.s - W) / 2), my = Math.max(0, (nh * k * v.s - H) / 2);
    v.x = Math.max(-mx, Math.min(mx, v.x));
    v.y = Math.max(-my, Math.min(my, v.y));
  }
  function vSettle() {
    const v = VW;
    if (!v) return;
    if (v.s < 1.02) { v.s = 1; v.x = 0; v.y = 0; } else { v.s = Math.min(v.s, 5); vClamp(); }
    vApply(true);
  }
  function vSlide(dir) {
    const v = VW, W = v.stage.clientWidth;
    v.x = -dir * W;
    vApply(true);
    setTimeout(() => {
      if (VW !== v) return;
      vShow(v.i + dir);
      v.x = dir * W * 0.35;
      vApply(false);
      requestAnimationFrame(() => requestAnimationFrame(() => { if (VW === v) { v.x = 0; vApply(true); } }));
    }, 200);
  }
  function vGestures(el) {
    let g = null, tap = { t: 0, x: 0, y: 0 }, tapTimer = 0;
    const mid = (a, b, r) => ({ x: (a.clientX + b.clientX) / 2 - r.left - r.width / 2, y: (a.clientY + b.clientY) / 2 - r.top - r.height / 2 });
    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
    el.addEventListener("touchstart", e => {
      const v = VW;
      if (!v || e.target.closest("button")) return;
      const r = v.stage.getBoundingClientRect();
      if (e.touches.length === 2) {
        g = { kind: "pinch", d0: dist(e.touches[0], e.touches[1]), m0: mid(e.touches[0], e.touches[1], r), s0: v.s, x0: v.x, y0: v.y, r };
        return;
      }
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      g = { kind: "", sx: t.clientX, sy: t.clientY, x0: v.x, y0: v.y, t0: Date.now(), moved: false, r };
    }, { passive: true });
    el.addEventListener("touchmove", e => {
      const v = VW;
      if (!v || !g) return;
      e.preventDefault();
      if (g.kind === "pinch") {
        if (e.touches.length < 2) return;
        const m = mid(e.touches[0], e.touches[1], g.r);
        const s = Math.max(0.6, Math.min(6, g.s0 * dist(e.touches[0], e.touches[1]) / g.d0));
        v.x = m.x - (g.m0.x - g.x0) * s / g.s0;
        v.y = m.y - (g.m0.y - g.y0) * s / g.s0;
        v.s = s;
        vApply(false);
        return;
      }
      const t = e.touches[0], dx = t.clientX - g.sx, dy = t.clientY - g.sy;
      if (!g.moved && Math.hypot(dx, dy) < 8) return;
      g.moved = true;
      if (!g.kind) g.kind = v.s > 1.02 ? "pan" : Math.abs(dx) > Math.abs(dy) ? "swipe" : dy > 0 ? "down" : "still";
      if (g.kind === "pan") { v.x = g.x0 + dx; v.y = g.y0 + dy; vApply(false); }
      else if (g.kind === "swipe") {
        const edge = (dx > 0 && v.i === 0) || (dx < 0 && v.i === v.items.length - 1);
        v.x = edge ? dx * 0.3 : dx;
        vApply(false);
      } else if (g.kind === "down") {
        v.y = Math.max(0, dy); v.x = dx * 0.4; v.s = Math.max(0.7, 1 - v.y / 1200);
        vApply(false);
        el.style.setProperty("--fade", String(Math.max(0, 1 - v.y / 380)));
      }
    }, { passive: false });
    el.addEventListener("touchend", e => {
      const v = VW;
      if (!v || !g) return;
      if (g.kind === "pinch") {
        if (e.touches.length) {
          const t = e.touches[0];
          g = { kind: v.s > 1.02 ? "pan" : "still", sx: t.clientX, sy: t.clientY, x0: v.x, y0: v.y, t0: Date.now(), moved: true, r: g.r };
          return;
        }
        g = null;
        vSettle();
        return;
      }
      const d = g;
      g = null;
      const t = e.changedTouches[0];
      if (!d.moved) {
        const now = Date.now();
        if (now - tap.t < 300 && Math.hypot(t.clientX - tap.x, t.clientY - tap.y) < 30) {
          clearTimeout(tapTimer);
          tap.t = 0;
          e.preventDefault();
          if (v.s > 1.02) { v.s = 1; v.x = 0; v.y = 0; }
          else {
            const px = t.clientX - d.r.left - d.r.width / 2, py = t.clientY - d.r.top - d.r.height / 2, s = 2.5;
            v.x = px - (px - v.x) * s / v.s;
            v.y = py - (py - v.y) * s / v.s;
            v.s = s;
            vClamp();
          }
          vApply(true);
          return;
        }
        tap = { t: now, x: t.clientX, y: t.clientY };
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { if (VW) VW.el.classList.toggle("bare"); }, 300);
        return;
      }
      const dx = t.clientX - d.sx, dy = t.clientY - d.sy, fast = Date.now() - d.t0 < 260;
      if (d.kind === "swipe") {
        const dir = (dx < -70 || (fast && dx < -30)) && v.i < v.items.length - 1 ? 1 : (dx > 70 || (fast && dx > 30)) && v.i > 0 ? -1 : 0;
        if (dir) { vSlide(dir); return; }
        v.x = 0;
        vApply(true);
        return;
      }
      if (d.kind === "down") {
        if (dy > 110 || (fast && dy > 50)) { back(); return; }
        v.x = 0; v.y = 0; v.s = 1;
        vApply(true);
        el.style.setProperty("--fade", "1");
        return;
      }
      vSettle();
    }, { passive: false });
    el.addEventListener("touchcancel", () => { g = null; el.style.setProperty("--fade", "1"); vSettle(); }, { passive: true });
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
  addEventListener("resize", fit);

  window.MooGmail = {
    row(p) {
      G.row = p && typeof p === "object" ? p : null;
      watch();
      place();
      if (obs) obs.takeRecords();
    }
  };
  window.MooChief = {
    row(p) {
      C.row = p && typeof p === "object" ? p : null;
      watch();
      place();
      if (obs) obs.takeRecords();
    }
  };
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
                         more: !!p.more, loading: !!p.loading, pic: p.pic, user: uidOk(p.user) ? p.user : "" });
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
      if (o.ok) {
        pending.delete(o.tag);
        (p.files || []).forEach(x => { if (x.url) URL.revokeObjectURL(x.url); });
      } else {
        p.fail = true;
        p.why = o.why || "";
        if (p.why) problem(p.thread && T && T.ts === p.thread ? "thread" : "chat", p.why);
      }
      redrawFor(p);
    },
    problem(o) {
      if (!V || !o || String(o.id) !== V.id) return;
      problem(o.thread && T ? "thread" : "chat", o.text);
      if (o.thread && T) { T.loading = false; drawThread(false); } else if (V.loading) { V.loading = false; drawChat(false); }
    },
    profile(o) {
      if (!PR || !o || o.u !== PR.u) return;
      PR.data = o.fail ? Object.assign({}, PR.data, { fail: String(o.fail) }) : o;
      const s = pane("prof").querySelector(".sk-scroll");
      s.innerHTML = profHtml(PR.data);
    },
    info(o) {
      if (!IN || !o || String(o.id) !== IN.id) return;
      IN.data = o;
      pane("info").querySelector(".sk-scroll").innerHTML = infoHtml(o);
    },
    go(o) { if (o && o.id) go(String(o.id)); },
    toast(o) { if (o && o.text) toast(o.text); },
    roster(list) {
      ROSTER = (Array.isArray(list) ? list : []).filter(p => p && uidOk(p.id) && (p.n || p.f))
        .map(p => ({ id: p.id, n: String(p.n || ""), f: String(p.f || ""), c: p.c, a: p.a }));
    },
    close() { closeAll(); }
  };

  function start() { watch(); say({ act: "ready" }); post({ gmail: { act: "ready" } }); post({ chief: { act: "ready" } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
