(() => {
  if (window.__mooMX) return;
  window.__mooMX = true;
  const post = m => { try { webkit.messageHandlers.shell.postMessage(m); } catch (_) {} };
  const $ = (s, r = document) => r.querySelector(s);
  document.addEventListener("click", e => {
    const b = inApp() && e.target.closest && e.target.closest('[data-act="gym-in"], [data-act="gym"]');
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    post({ vibrate: 8 });
    post({ open: b.dataset.act === "gym" ? "gym" : "gymstart" });
  }, true);
  const CARD_CHATS = new Map([["pulse", "pulsechat"], ["gmail", "gmailchat"]]);
  const cardChat = e => {
    if (!inApp() || e.defaultPrevented || !e.target.closest || e.target.closest(".ios-swact, .ios-swpin")) return "";
    const li = e.target.closest('#chatList li.chat-li[data-id], button.v2-noti[data-act="open"][data-id]');
    return (li && CARD_CHATS.get(li.dataset.id)) || "";
  };
  const openCardChat = (e, to) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    post({ vibrate: 8 });
    post({ open: to });
  };
  document.addEventListener("click", e => { const to = cardChat(e); if (to) openCardChat(e, to); }, true);
  document.addEventListener("keydown", e => {
    const to = (e.key === "Enter" || e.key === " ") && cardChat(e);
    if (to) openCardChat(e, to);
  }, true);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = u => fetch(u, { credentials: "same-origin" }).then(r => (r.ok ? r.json() : Promise.reject(r.status)));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const lifeNow = () => new Date(Date.now() - 6 * 36e5);
  const today = () => ymd(lifeNow()), calDay = () => ymd(new Date());
  const fmt = n => Math.round(Number(n) || 0).toLocaleString("en-IN");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  const SV = (d, vb = "0 0 24 24") => `<svg viewBox="${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    bolt: SV('<path d="M13 2.8 5.5 13.2h5.6L10 21.2l8.5-11h-5.8z"/>'),
    flame: SV('<path d="M12 21c-3.9 0-6.6-2.7-6.6-6.3 0-3.7 2.8-5.6 3.6-9.4 2.2 1.4 3.4 3.4 3.5 5.6 1-.7 1.6-1.8 1.8-3 2.6 2 4.3 4.5 4.3 6.9C18.6 18.3 15.9 21 12 21z"/>'),
    dumbbell: SV('<path d="M6.5 7.5v9M3.8 9.8v4.4M17.5 7.5v9M20.2 9.8v4.4M6.5 12h11"/>'),
    drop: SV('<path d="M12 3.2s6 6.4 6 10.6a6 6 0 0 1-12 0C6 9.6 12 3.2 12 3.2z"/>'),
    moon: SV('<path d="M19.6 14.6A8 8 0 1 1 9.4 4.4a6.4 6.4 0 0 0 10.2 10.2z"/>'),
    steps: SV('<path d="M8.4 3.6c1.7 0 2.7 1.8 2.7 4.3 0 2.2-1 3.4-1.1 5H6.4C6 11.2 5.6 10 5.6 7.9c0-2.5 1.1-4.3 2.8-4.3zM6.5 15.5h3.6v1.6a1.8 1.8 0 0 1-3.6 0zM15.6 7.6c1.7 0 2.8 1.8 2.8 4.3 0 2.1-.4 3.3-.8 5h-3.6c-.1-1.6-1.1-2.8-1.1-5 0-2.5 1-4.3 2.7-4.3zM13.9 19.5h3.6v.8a1.8 1.8 0 0 1-3.6 0z"/>'),
    leaf: SV('<path d="M5 19c0-8 5-13.5 14-14-.3 8.7-5.6 14-13.4 14zM5 19l7-7"/>'),
    cal: SV('<rect x="3.8" y="5" width="16.4" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.8 10h16.4M8.6 14.6l2.2 2.1 4.4-4.3"/>'),
    star: SV('<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>'),
    up: SV('<path d="M5 17.5 10.5 12l3.2 3.2L19.5 9.4M14.2 9.2h5.3v5.3"/>'),
    book: SV('<path d="M5 5.5A2 2 0 0 1 7 3.5h11.5v14H7a2 2 0 0 0-2 2zM5 19.5a2 2 0 0 0 2 1.9h11.5"/>'),
    tools: SV('<path d="M14.6 5.2a4 4 0 0 0 4.7 5.4l-8.7 8.7a2.2 2.2 0 0 1-3.1-3.1l8.7-8.7A4 4 0 0 0 14.6 5.2z"/><path d="m16.2 4.6 1.3 2.6 2.6 1.3"/>'),
    grid: SV('<rect x="3.5" y="3.5" width="7.4" height="7.4" rx="2"/><rect x="13.1" y="3.5" width="7.4" height="7.4" rx="2"/><rect x="3.5" y="13.1" width="7.4" height="7.4" rx="2"/><rect x="13.1" y="13.1" width="7.4" height="7.4" rx="2"/>'),
    chev: SV('<path d="m9.5 6 6 6-6 6"/>'),
    saved: SV('<path d="M6.5 4.2h11a.8.8 0 0 1 .8.8v15.2l-6.3-4.3-6.3 4.3V5a.8.8 0 0 1 .8-.8z"/>'),
    play: SV('<path d="M8 5.5v13l10.5-6.5z"/>'),
    timer: SV('<circle cx="12" cy="13.2" r="7.4"/><path d="M12 9.4v4l2.6 1.6M9.6 2.8h4.8"/>'),
    scale: SV('<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.2"/><path d="M8.6 9.4a4.6 4.6 0 0 1 6.8 0l-2.2 2.7"/>'),
    lock: SV('<rect x="5.2" y="10.6" width="13.6" height="9.8" rx="2.6"/><path d="M8.4 10.6V8a3.6 3.6 0 0 1 7.2 0v2.6"/>'),
    plate: SV('<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="2.6"/>'),
    down: SV('<path d="m6 9.5 6 6 6-6"/>'),
    plus: SV('<path d="M12 5.5v13M5.5 12h13"/>')
  };

  function ring(f, inner = "", size = 84, w = 9) {
    const r = (size - w) / 2, c = 2 * Math.PI * r, m = size / 2, p = clamp(Number(f) || 0, 0, 1);
    return `<span class="mx-ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" aria-hidden="true">`
      + `<circle class="t" cx="${m}" cy="${m}" r="${r}" stroke-width="${w}"/>`
      + (p > 0 ? `<circle class="v" cx="${m}" cy="${m}" r="${r}" stroke-width="${w}" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${m} ${m})"/>` : "")
      + `</svg>${inner ? `<b>${inner}</b>` : ""}</span>`;
  }
  const meter = f => `<span class="mx-bar" aria-hidden="true"><i style="width:${(clamp(Number(f) || 0, 0, 1) * 100).toFixed(1)}%"></i></span>`;
  const daysRow = () => `<div class="mx-days" aria-hidden="true">${"MTWTFSS".split("").map(c => `<span>${c}</span>`).join("")}</div>`;
  function cols(vals, { max = 0, labels = [], target = null, hot = () => false, w = 240, h = 84 } = {}) {
    const top = Math.max(max, target || 0, ...vals.map(v => Number(v) || 0), 1) * 1.06, slot = w / Math.max(1, vals.length), bw = Math.min(14, slot * 0.58);
    let s = "";
    vals.forEach((v, i) => {
      const x = (i * slot + (slot - bw) / 2).toFixed(1), bh = v ? Math.max(bw * 0.6, (v / top) * h) : 0;
      s += `<rect class="o" x="${x}" y="0" width="${bw.toFixed(1)}" height="${h}" rx="${(bw / 2).toFixed(1)}"/>`;
      if (bh) s += `<rect class="${hot(v, i) ? "hot" : "on"}" x="${x}" y="${(h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(bw / 2, bh / 2).toFixed(1)}"/>`;
      if (labels[i]) s += `<text x="${(i * slot + slot / 2).toFixed(1)}" y="${h + 13}">${esc(labels[i])}</text>`;
    });
    if (target != null) {
      const y = (h - (target / top) * h).toFixed(1);
      s += `<line x1="0" x2="${w}" y1="${y}" y2="${y}" class="t"/>`;
    }
    return `<svg class="mx-cols" viewBox="0 0 ${w} ${h + 17}" aria-hidden="true">${s}</svg>`;
  }
  const heat = cells => `<div class="mx-heat" aria-hidden="true">${cells.map(c => `<i class="h${c}"></i>`).join("")}</div>`;

  const L = (x1, y1, x2, y2, w) => ["l", x1, y1, x2, y2, w];
  const SIL = [["c", 60, 17, 11.5], ["r", 54, 26, 12, 12, 4],
    ["p", "M35 45C39 37 50 34.5 60 34.5S81 37 85 45L87 62C86 78 82 92 80 104H40C38 92 34 78 33 62Z"],
    ["p", "M40 100H80C82 110 83 120 81 130H39C37 120 38 110 40 100Z"],
    L(33, 47, 27, 84, 13), L(87, 47, 93, 84, 13), L(27, 86, 23, 117, 11), L(93, 86, 97, 117, 11), ["c", 22, 124, 5.5], ["c", 98, 124, 5.5],
    L(50, 128, 48, 170, 19), L(70, 128, 72, 170, 19), L(48, 174, 47, 208, 14), L(72, 174, 73, 208, 14), ["e", 46, 215, 7, 4.5], ["e", 74, 215, 7, 4.5]];
  const MUSCLES = {
    chest: { f: [["p", "M42 48C48 43.5 57 44.5 59 48V60C53 64 45 63 41 58Z"], ["p", "M78 48C72 43.5 63 44.5 61 48V60C67 64 75 63 79 58Z"]] },
    shoulders: { f: [["c", 35, 47, 7.5], ["c", 85, 47, 7.5]], b: [["c", 35, 47, 7.5], ["c", 85, 47, 7.5]] },
    biceps: { f: [L(31.2, 58, 28, 78, 9), L(88.8, 58, 92, 78, 9)] },
    triceps: { b: [L(31.2, 58, 28, 78, 9), L(88.8, 58, 92, 78, 9)] },
    forearms: { f: [L(26.5, 90, 23.8, 111, 8), L(93.5, 90, 96.2, 111, 8)], b: [L(26.5, 90, 23.8, 111, 8), L(93.5, 90, 96.2, 111, 8)] },
    core: { f: [["r", 50, 66, 20, 34, 7]] },
    back: { b: [["p", "M43 46C50 42 70 42 77 46L80 60C76 74 70 84 60 88C50 84 44 74 40 60Z"]] },
    lowerback: { b: [["r", 52, 88, 16, 15, 6]] },
    glutes: { b: [["e", 51.5, 115, 9.5, 9], ["e", 68.5, 115, 9.5, 9]] },
    quads: { f: [L(49.7, 134, 48.4, 165, 14), L(70.3, 134, 71.6, 165, 14)] },
    hamstrings: { b: [L(49.7, 134, 48.4, 165, 14), L(70.3, 134, 71.6, 165, 14)] },
    calves: { f: [L(47.7, 180, 47.3, 202, 9), L(72.3, 180, 72.7, 202, 9)], b: [L(47.8, 178, 47.3, 202, 12), L(72.2, 178, 72.7, 202, 12)] }
  };
  const ALIAS = { chest: "chest", pecs: "chest", shoulder: "shoulders", shoulders: "shoulders", delts: "shoulders", bicep: "biceps", biceps: "biceps",
    tricep: "triceps", triceps: "triceps", forearm: "forearms", forearms: "forearms", core: "core", abs: "core", back: "back", lats: "back",
    "upper back": "back", "lower back": "lowerback", glutes: "glutes", glute: "glutes", quads: "quads", quadriceps: "quads", legs: "quads",
    hamstrings: "hamstrings", hamstring: "hamstrings", calves: "calves", calf: "calves" };
  const musclesOf = text => [...new Set(String(text || "").toLowerCase().split(/,|\band\b|·|\//).map(s => ALIAS[s.trim()]).filter(Boolean))];
  const shape = (s, cls) => s[0] === "c" ? `<circle class="${cls}" cx="${s[1]}" cy="${s[2]}" r="${s[3]}"/>`
    : s[0] === "e" ? `<ellipse class="${cls}" cx="${s[1]}" cy="${s[2]}" rx="${s[3]}" ry="${s[4]}"/>`
    : s[0] === "r" ? `<rect class="${cls}" x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="${s[5]}"/>`
    : s[0] === "l" ? `<line class="${cls}" x1="${s[1]}" y1="${s[2]}" x2="${s[3]}" y2="${s[4]}" stroke-width="${s[5]}"/>`
    : `<path class="${cls}" d="${s[1]}"/>`;
  function body(on, todayM) {
    const view = (side, x) => {
      let s = `<g transform="translate(${x} 0)">` + SIL.map(p => shape(p, "s")).join("");
      for (const [m, v] of Object.entries(MUSCLES)) {
        const cls = on.includes(m) ? "m on" : todayM.includes(m) ? "m today" : "m";
        for (const p of v[side] || []) s += shape(p, cls);
      }
      return s + "</g>";
    };
    return `<svg class="mx-body" viewBox="0 0 260 228" aria-hidden="true">${view("f", 0)}${view("b", 140)}<text x="60" y="227">Front</text><text x="200" y="227">Back</text></svg>`;
  }
  function climb(f) {
    const pts = [[8, 92], [52, 70], [78, 78], [122, 44], [146, 52], [190, 16]];
    const seglen = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), total = seglen.reduce((a, b) => a + b, 0);
    let left = clamp(f, 0, 1) * total, at = pts[0];
    for (let i = 0; i < seglen.length; i++) {
      if (left <= seglen[i]) { const t = left / seglen[i]; at = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]; break; }
      left -= seglen[i]; at = pts[i + 1];
    }
    const line = pts.map(p => p.join(",")).join(" ");
    return `<svg class="mx-climb" viewBox="0 0 200 100" aria-hidden="true"><polygon class="g" points="${line} 190,100 8,100"/><polyline class="p" points="${line}"/>`
      + `<line class="fp" x1="190" y1="16" x2="190" y2="2"/><path class="f" d="M190.6 2.4l8.6 3.6-8.6 3.6z"/><circle class="d" cx="${at[0].toFixed(1)}" cy="${at[1].toFixed(1)}" r="5.5"/></svg>`;
  }

  const D = { at: 0, job: null, health: null, days: [], gym: null, journal: null, pc: null };
  function load(force) {
    if (D.job) return D.job;
    if (!force && Date.now() - D.at < 120000 && D.health) return Promise.resolve(D);
    D.job = Promise.all([
      get("/api/health").catch(() => null), get("/api/health/days").catch(() => null), get("/api/gym").catch(() => null),
      get("/api/journal").catch(() => null), get("/api/deck?parts=activity").catch(() => null)
    ]).then(([h, hd, g, j, pc]) => {
      if (h) D.health = h;
      if (hd && Array.isArray(hd.days)) D.days = hd.days;
      if (g) D.gym = g;
      if (j) D.journal = j;
      if (pc && pc.activity) D.pc = pc.activity;
      D.at = Date.now();
      D.job = null;
      D.game = game();
      return D;
    }, () => { D.job = null; return D; });
    return D.job;
  }

  const XP = { session: 120, protein: 40, steps: 40, water: 20, sleep: 25, meals: 10 };
  const targetsOf = () => Object.assign({ kcal: 2500, protein_g: 120, water_l: 2.5, sleep_h: 7.5 }, (D.health && D.health.targets) || {});
  function dayXP(r, t) {
    let x = 0;
    const parts = {};
    if (r.workout === "done") parts.session = XP.session + clamp(Number(r.workout_min) || 0, 0, 60);
    const p = Number(r.protein_g) || 0;
    if (p >= t.protein_g) parts.protein = XP.protein; else if (p >= t.protein_g * 0.8) parts.protein = XP.protein / 2;
    const st = Number(r.steps) || 0;
    if (st >= 10000) parts.steps = XP.steps; else if (st >= 7000) parts.steps = XP.steps / 2; else if (st >= 4000) parts.steps = 8;
    const w = Number(r.water_l) || 0;
    if (w >= t.water_l) parts.water = XP.water; else if (w >= t.water_l * 0.6) parts.water = 8;
    const sl = Number(r.sleep_h) || 0;
    if (sl >= t.sleep_h - 0.25) parts.sleep = XP.sleep; else if (sl >= t.sleep_h - 1.5) parts.sleep = 10;
    const m = Number(r.meals) || 0;
    if (m >= 3) parts.meals = XP.meals; else if (m >= 1) parts.meals = 4;
    for (const v of Object.values(parts)) x += v;
    return { xp: Math.round(x), parts };
  }
  const need = lv => 300 + 75 * (lv - 1);
  const BADGES = [
    ["first", "First session", "Finish a gym session", IC.dumbbell],
    ["streak3", "On a roll", "3 sessions in a row", IC.flame],
    ["week", "Full week", "Every planned session in a week", IC.cal],
    ["protein3", "Protein run", "Protein target 3 days running", IC.leaf],
    ["steps10k", "10K club", "10,000 steps in a day", IC.steps],
    ["water5", "Hydrated", "Water target on 5 days", IC.drop],
    ["sleep7", "Well rested", "Sleep target on 7 nights", IC.moon],
    ["comeback", "Comeback", "A session after 2 missed", IC.up],
    ["logger", "Food logger", "Meals logged 7 days running", IC.book],
    ["level5", "Level 5", "Reach level 5", IC.star]
  ];
  function game() {
    const t = targetsOf(), rows = (D.days || []).slice().sort((a, b) => (a.day < b.day ? 1 : -1));
    const kept = store.get("mx.xp", {});
    for (const r of rows) kept[r.day] = dayXP(r, t).xp;
    const keys = Object.keys(kept).sort();
    while (keys.length > 800) delete kept[keys.shift()];
    store.set("mx.xp", kept);
    let total = Object.values(kept).reduce((a, b) => a + b, 0), lv = 1, left = total;
    while (left >= need(lv)) { left -= need(lv); lv++; }
    let streak = 0, best = store.get("mx.best", 0), run = 0, missRun = 0, comeback = false;
    const asc = rows.slice().reverse();
    for (const r of asc) {
      if (r.workout === "done") { run++; if (missRun >= 2) comeback = true; missRun = 0; best = Math.max(best, run); }
      else if (r.workout === "missed" || r.workout === "skipped") { run = 0; missRun++; }
    }
    for (const r of rows) {
      if (r.day === today() && r.workout !== "done") continue;
      if (r.workout === "done") streak++;
      else if (r.workout === "missed" || r.workout === "skipped") break;
    }
    store.set("mx.best", best);
    const got = store.get("mx.badges", {});
    const earn = k => { if (!got[k]) got[k] = today(); };
    if (rows.some(r => r.workout === "done")) earn("first");
    if (best >= 3) earn("streak3");
    if (comeback) earn("comeback");
    if (rows.some(r => (Number(r.steps) || 0) >= 10000)) earn("steps10k");
    if (rows.filter(r => (Number(r.water_l) || 0) >= t.water_l).length >= 5) earn("water5");
    if (rows.filter(r => (Number(r.sleep_h) || 0) >= t.sleep_h - 0.25).length >= 7) earn("sleep7");
    const runOf = test => { let b = 0, c = 0; for (const r of asc) { if (test(r)) { c++; b = Math.max(b, c); } else c = 0; } return b; };
    if (runOf(r => (Number(r.protein_g) || 0) >= t.protein_g) >= 3) earn("protein3");
    if (runOf(r => (Number(r.meals) || 0) >= 1) >= 7) earn("logger");
    if (lv >= 5) earn("level5");
    const weeks = {};
    for (const r of rows) {
      const d = new Date(r.day + "T12:00:00"), mon = new Date(d); mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
      const w = weeks[ymd(mon)] || (weeks[ymd(mon)] = { done: 0, miss: 0 });
      if (r.workout === "done") w.done++; else if (r.workout === "missed" || r.workout === "skipped") w.miss++;
    }
    if (Object.values(weeks).some(w => w.done >= 2 && !w.miss)) earn("week");
    store.set("mx.badges", got);
    const wk = (D.gym && D.gym.week) || [];
    const weekDone = wk.filter(w => w.state === "done").length, weekPlanned = wk.filter(w => w.state && w.state !== "rest").length;
    const todayRow = rows.find(r => r.day === today()) || {};
    return { total, level: lv, xp: left, need: need(lv), pct: left / need(lv), streak, best, got, weekDone, weekPlanned,
      todayXP: dayXP(todayRow, t), todayRow, t };
  }
  function leftToday() {
    const n = new Date(), end = new Date(n); end.setHours(n.getHours() < 6 ? 6 : 30, 0, 0, 0);
    const m = Math.max(0, Math.round((end - n) / 60000));
    return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min left` : `${m} min left`;
  }
  function challenges(G) {
    const g = D.gym || {}, ses = g.session, r = G.todayRow || {}, t = G.t, out = [];
    if (ses && ses.status !== "done") out.push({ k: "session", icon: IC.dumbbell, title: `${ses.name} day`, sub: [ses.focus, plural((ses.exercises || []).length, "exercise")].filter(Boolean).join(" · "),
      f: (ses.sets_total ? (ses.sets_done || 0) / ses.sets_total : 0), xp: XP.session, go: "in" });
    else if (ses && ses.status === "done") out.push({ k: "session", icon: IC.dumbbell, title: `${ses.name} done`, sub: "Nice work. It's in your journal.", f: 1, xp: XP.session, done: true });
    const p = Number(r.protein_g) || 0;
    out.push({ k: "protein", icon: IC.leaf, title: `${fmt(t.protein_g)} g protein`, sub: `${fmt(p)} of ${fmt(t.protein_g)} g so far`, f: p / t.protein_g, xp: XP.protein, done: p >= t.protein_g });
    const st = Number(r.steps) || 0;
    out.push({ k: "steps", icon: IC.steps, title: "10,000 steps", sub: `${fmt(st)} so far`, f: st / 10000, xp: XP.steps, done: st >= 10000 });
    const w = Number(r.water_l) || 0;
    out.push({ k: "water", icon: IC.drop, title: `${t.water_l} L water`, sub: w ? `${w} L so far` : "Nothing logged yet", f: w / t.water_l, xp: XP.water, done: w >= t.water_l, tool: "water" });
    return out;
  }
  let sentGame = "";
  function share(G) {
    const ses = D.gym && D.gym.session;
    const msg = { level: G.level, xp: G.xp, need: G.need, total: G.total, streak: G.streak, best: G.best, weekDone: G.weekDone, weekPlanned: G.weekPlanned,
      todayXP: G.todayXP.xp, session: ses ? ses.name : "", sessionDone: !!(ses && ses.status === "done"), focus: ses ? ses.focus || "" : "",
      badges: Object.keys(G.got).length, day: today() };
    const s = JSON.stringify(msg);
    if (s !== sentGame) { sentGame = s; post({ game: msg }); }
  }

  const kick = (t, right = "") => `<div class="mx-kick"><span>${esc(t)}</span>${right}</div>`;
  const chip = (t, cls = "") => `<span class="mx-chip ${cls}">${esc(t)}</span>`;
  function levelCard(G) {
    const said = G.streak ? `${plural(G.streak, "session")} in a row.` : G.got.first ? "Back at it." : "Day one is waiting.";
    return `<section class="mx-card mx-hero" data-mx="level">${kick("Moo gym", chip("Level " + G.level, "acc"))}`
      + `<div class="mx-big">${ring(G.pct, Math.round(G.pct * 100) + "<small>%</small>")}<span class="mx-side"><b>${fmt(G.xp)}<small>XP</small></b><small>of ${fmt(G.need)} to level ${G.level + 1}</small></span></div>`
      + `<p class="mx-cap">${esc(said)} ${G.todayXP.xp ? `+${G.todayXP.xp} XP today.` : `A session is +${XP.session} XP, protein +${XP.protein}, 10k steps +${XP.steps}.`}</p></section>`;
  }
  function week7(wk) {
    return `<div class="mx-wk7" aria-hidden="true">${wk.slice(0, 7).map(w => {
      const s = w.state || "", c = s === "done" ? "d" : s === "missed" || s === "skipped" ? "x" : s && s !== "rest" ? "p" : "";
      return `<span><i class="${c}${w.today ? " t" : ""}"></i><b>${esc(String(w.dow || "").slice(0, 1))}</b></span>`;
    }).join("")}</div>`;
  }
  function statsPair(G) {
    const wk = (D.gym && D.gym.week) || [];
    return `<div class="mx-pair" data-mx="gstats"><div class="mx-tile">${kick("Streak")}<div class="mx-num">${G.streak}<small>${G.streak === 1 ? "session" : "sessions"}</small></div>`
      + `<p class="mx-cap">Best run: ${G.best}</p></div><div class="mx-tile">${kick("This week")}`
      + `<div class="mx-num">${G.weekDone}<small>of ${G.weekPlanned || 0}</small></div>${wk.length ? week7(wk) : '<p class="mx-cap">sessions done</p>'}</div></div>`;
  }
  function challengeCard(G) {
    const list = challenges(G);
    return `<section class="mx-card" data-mx="challenges">${kick("Today's challenges", chip(leftToday()))}`
      + list.map(c => `<div class="mx-ch${c.done ? " done" : ""}" data-k="${c.k}"><span class="mx-ci">${c.icon}</span><span class="mx-ct"><b>${esc(c.title)}</b><small>${esc(c.sub)}</small>`
        + `${meter(c.f)}</span>${c.go && !c.done ? `<button type="button" class="mx-btn" data-mxgo="${c.go}">Start</button>`
          : c.tool && !c.done ? `<button type="button" class="mx-btn ghost" data-mxtool="${c.tool}">Log</button>` : `<em>${c.done ? "✓ " : "+"}${c.xp} XP</em>`}</div>`).join("")
      + "</section>";
  }
  function badgeCard(G) {
    const n = Object.keys(G.got).length;
    return `<section class="mx-card" data-mx="badges">${kick("Badges", `<span class="mx-note">${n} of ${BADGES.length}</span>`)}<div class="mx-badges">`
      + BADGES.map(([k, name, how, icon]) => `<div class="mx-bd${G.got[k] ? " got" : ""}" title="${esc(how)}"><i>${G.got[k] ? icon : IC.lock}</i><b>${esc(name)}</b><small>${esc(G.got[k] ? "Earned" : how)}</small></div>`).join("")
      + "</div></section>";
  }
  function muscleCard() {
    const g = D.gym || {}, cyc = g.cycle || [], focusOf = name => ((cyc.find(c => c.name === name) || {}).focus || "");
    const on = [...new Set((g.week || []).filter(w => w.state === "done").flatMap(w => musclesOf(focusOf(w.name))))];
    const ses = g.session && g.session.status !== "done" ? g.session : null;
    const todayM = ses ? musclesOf(ses.focus) : [];
    const rest = Object.keys(MUSCLES).filter(m => !on.includes(m) && !todayM.includes(m) && m !== "forearms");
    const head = on.length ? `This week: ${on.join(", ")}` : ses ? `Today's ${ses.name} works ${todayM.join(", ") || ses.focus}` : "No muscles trained this week yet";
    return `<section class="mx-card mx-ins" data-mx="muscles">${kick("Insight · muscles")}${body(on, todayM)}`
      + `<p class="mx-say">${esc(head)}.</p><p class="mx-cap">${on.length && rest.length ? "Still waiting: " + esc(rest.slice(0, 4).join(", ")) + "." : ses ? "Lit: today's session. Solid: done this week." : "Get in once and the map fills up."}</p></section>`;
  }
  function weeksCard() {
    const rows = D.days || [], by = {};
    rows.forEach(r => { by[r.day] = r.workout; });
    const end = lifeNow(), start = new Date(end); start.setDate(end.getDate() - ((end.getDay() + 6) % 7) - 28);
    const cells = [];
    for (let i = 0; i < 35; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const s = by[ymd(d)], fut = d > end;
      cells.push(fut ? "f" : s === "done" ? 3 : s === "missed" || s === "skipped" ? "x" : s === "planned" || s === "moved" ? 1 : "");
    }
    const done = rows.filter(r => r.workout === "done").length, miss = rows.filter(r => r.workout === "missed").length;
    return `<section class="mx-card mx-ins" data-mx="weeks">${kick("Five weeks at the gym")}${daysRow()}${heat(cells)}`
      + `<div class="mx-key"><span><i class="h3"></i>Done</span><span><i class="hx"></i>Missed</span><span><i class="h1"></i>Planned</span></div>`
      + `<p class="mx-say">${done ? `${plural(done, "session")} done in 30 days.` : miss ? "No session done in 30 days yet. The next one starts the run." : "A clean slate: the first session is the hardest."}</p>`
      + `<p class="mx-cap">${miss ? `Missed ones move to the next free day; each one you make is +${XP.session} XP.` : "Keep them coming."}</p></section>`;
  }
  const dayOf = s => { const [y, m, d] = String(s || "").split("-").map(Number); return y ? new Date(y, m - 1, d) : null; };
  const shortDay = d => d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";
  function goalCard(e, tap) {
    const by = dayOf(e.by), today = lifeNow(), nd = dayOf(e.nowDay);
    const isToday = nd && nd.toDateString() === today.toDateString();
    const f = Math.max(0, Math.min(1, Number(e.part) || 0)), kgw = Number(e.perWeek) || 0;
    const kg1 = v => (Math.round((Number(v) || 0) * 10) / 10).toLocaleString("en-GB", { maximumFractionDigits: 1 });
    const pace = `${kgw > 0 ? "+" : kgw < 0 ? "−" : ""}${Math.abs(kgw).toLocaleString("en-GB", { maximumFractionDigits: 2 })} kg a week, `
      + (e.real ? "your pace these four weeks" : "your " + esc(e.plan));
    const mark = (kg, when) => `<span><b>${kg1(kg)} kg</b><small>${esc(when)}</small></span>`;
    return `<section class="mx-card mx-goal" data-mx="weight"${tap}>`
      + `<p class="mx-gq">${by ? "You'll be at your goal weight by" : "You're at your goal weight"}${tap ? IC.chev : ""}</p>`
      + `<div class="mx-gd">${by ? `<b>${esc(shortDay(by))}</b><small>${by.getFullYear()}</small>` : "<b>Now</b>"}<span class="mx-gk">${kg1(e.goal)} kg</span></div>`
      + `<div class="mx-ticks" style="--f:${f.toFixed(3)}"></div>`
      + `<div class="mx-gm">${mark(e.from, shortDay(dayOf(e.fromDay)))}${mark(e.now, isToday ? "Today" : shortDay(nd))}${mark(e.goal, by ? shortDay(by) : "Now")}</div>`
      + (by ? `<p class="mx-cap">${pace}${e.real ? "." : ". Weigh in a few mornings a week and this follows your real pace."}</p>` : "")
      + "</section>";
  }
  function weightCard(open) {
    const pr = (D.health && D.health.profile) || {}, rows = D.days || [];
    const now = Number((rows.find(r => r.weight_kg) || {}).weight_kg) || Number(pr.weight_kg) || 0, goal = Number(pr.goal_weight_kg) || 0;
    if (!now || !goal) return !open ? "" : `<button type="button" class="mx-card mx-strip" data-mx="weight" data-mxopen="body"><span class="mx-ci">${IC.scale}</span>`
      + `<span class="mx-ct"><b>Set a goal weight</b><small>See the way there and what moves it</small></span>${IC.chev}</button>`;
    const tap = open ? ' data-mxopen="goal" role="button" tabindex="0" aria-label="Your goal weight: open"' : "";
    const est = window.__mooGoal;
    if (inApp() && est && est.goal) return goalCard(est, tap);
    const start = Number(store.get("mx.w0", 0)) || now;
    if (!store.get("mx.w0", 0)) store.set("mx.w0", now);
    const f = goal === start ? 1 : (now - start) / (goal - start), gap = Math.abs(goal - now);
    const gain = goal > now;
    return `<section class="mx-card mx-ins" data-mx="weight"${tap}>${kick("Your goal", open ? IC.chev : "")}${climb(f)}`
      + `<div class="mx-row mx-wt"><span><b>${fmt(now)}</b> kg now</span><i class="mx-to"></i><span><b>${fmt(goal)}</b> kg goal</span></div>`
      + `<p class="mx-say">${gap < 0.5 ? "You're at your goal weight." : `${fmt(gap)} kg to ${gain ? "gain" : "lose"}.`}</p>`
      + `<p class="mx-cap">${gain ? "Muscle comes from sessions plus protein: both earn XP." : "Steps and sessions move this."}${rows.some(r => r.weight_kg) ? "" : " Tell Moo your weight now and then to move the marker."}</p></section>`;
  }
  function proteinCard() {
    const t = targetsOf(), rows = (D.days || []).slice(0, 14).reverse();
    if (!rows.some(r => r.protein_g)) return "";
    const vals = rows.map(r => r.protein_g || 0);
    const hit = rows.filter(r => (r.protein_g || 0) >= t.protein_g).length, logged = rows.filter(r => r.protein_g).length;
    const avg = logged ? Math.round(vals.filter(Boolean).reduce((a, b) => a + b, 0) / logged) : 0;
    return `<section class="mx-card mx-ins" data-mx="protein">${kick("Protein · 14 days", `<span class="mx-note">Target ${fmt(t.protein_g)} g</span>`)}`
      + cols(vals, { target: t.protein_g, labels: rows.map(r => "MTWTFSS"[(new Date(r.day + "T12:00:00").getDay() + 6) % 7]), hot: v => v >= t.protein_g })
      + `<p class="mx-say">${hit ? `Target hit on ${plural(hit, "day")}.` : `Averaging ${avg} g on the days you logged.`}</p><p class="mx-cap">The line is your ${t.protein_g} g target. ${D.health && D.health.lacking && D.health.lacking.tip ? esc(D.health.lacking.tip) : ""}</p></section>`;
  }
  function screenCard() {
    const day = D.pc && D.pc.today;
    if (!day || !Array.isArray(day.hours) || day.day !== calDay()) return "";
    const hrs = day.hours.slice(7, 24), vals = hrs.map(h => Math.round((h.active || 0) / 60));
    const tot = Math.round((day.active || 0) / 60), top = (day.apps || []).filter(a => a.app !== "Other")[0];
    return `<section class="mx-card mx-ins" data-mx="screen">${kick("Screen time · by hour", `<span class="mx-note">Minutes an hour</span>`)}`
      + cols(vals, { max: 60, labels: hrs.map(h => (h.hour % 3 === 0 ? String(h.hour) : "")), hot: v => v >= 50 })
      + `<p class="mx-say">${Math.floor(tot / 60)} h ${tot % 60} min of screen time on the PC today.</p><p class="mx-cap">${top ? `Most of it in ${esc(top.app)}. ` : ""}In colour: busy hours, 50+ minutes at the keys.</p></section>`;
  }
  function weekCard() {
    const t = targetsOf(), rows = (D.days || []).slice(0, 7).reverse();
    if (!rows.length) return "";
    const lab = rows.map(r => "MTWTFSS"[(new Date(r.day + "T12:00:00").getDay() + 6) % 7]);
    return `<div class="mx-pair" data-mx="week"><div class="mx-tile" data-mxhist="steps" role="button" tabindex="0">${kick("Steps · 7 days")}${cols(rows.map(r => r.steps || 0), { max: 10000, labels: lab, target: 10000, hot: v => v >= 10000, w: 132, h: 64 })}</div>`
      + `<div class="mx-tile" data-mxhist="kcal" role="button" tabindex="0">${kick("Energy · 7 days")}${cols(rows.map(r => r.kcal || 0), { max: t.kcal, labels: lab, target: t.kcal, hot: v => v >= t.kcal, w: 132, h: 64 })}</div></div>`;
  }
  const toolChips = list => `<div class="mx-tools" data-mx="tools">${list.map(([id, name, icon]) => `<button type="button" data-mxtool="${id}">${icon}<span>${esc(name)}</span></button>`).join("")}</div>`;

  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const put = (where, how, key, html) => {
    if (!where || !html) return;
    const old = $(`#uiPage [data-mx="${key}"]`);
    if (old) { if (old.dataset.h !== hash(html)) old.replaceWith(frag(html)); return; }
    where.insertAdjacentElement(how, frag(html));
  };
  function frag(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    const n = t.content.firstElementChild;
    n.dataset.h = hash(html);
    return n;
  }
  let gymShut = false, fullNow = null;
  const atGym = () => window.__mxAtGym === true;
  const liveBar = () => `<button type="button" class="mx-live" data-mx="live" aria-label="Back to the workout full screen">`
    + `<span class="mx-lvi">${IC.dumbbell}</span><span class="mx-lvt"><b>Back to full screen</b><small>The whole workout on its own screen</small></span>${IC.chev}</button>`;
  const fullHead = (name, focus, min) => `<div class="mx-gfh" data-mx="gfh"><button type="button" class="mx-gmin" data-mx="gmin" aria-label="Smaller: the plain Gym page">${IC.down}</button>`
    + `<span class="mx-gft"><b>${esc(name)}</b>${focus ? `<small>${esc(focus)}</small>` : ""}</span>`
    + `<span class="mx-gclk">${IC.timer}<span id="mxGymMin">${esc(min)}</span> min</span></div>`;
  const gymTools = () => `<div class="mx-tools mx-gtools" data-mx="gtools">${[["plates", "Plates", IC.plate], ["warmup", "Warm-up", IC.flame],
    ["onerm", "1 rep max", IC.bolt], ["rest", "Rest timer", IC.timer]].map(([id, name, icon]) => `<button type="button" data-mxtool="${id}">${icon}<span>${esc(name)}</span></button>`).join("")}</div>`;
  function gymFull(life, work) {
    if (window.__mxFull) { window.__mxFull = 0; gymShut = false; }
    const page = document.getElementById("uiPage"), ph = page && $(":scope > .v2-ph", page);
    const tl = $(".v2-tl", work), parts = ((tl && tl.textContent) || "Workout").split(" · "), m = document.getElementById("lifeGymMin");
    if (ph) put(ph, "afterbegin", "gfh", fullHead(parts[0].trim(), parts.slice(1).join(" · ").trim(), m ? m.textContent.trim() : "1"));
    put(work, "beforebegin", "live", liveBar());
    put(work, "afterend", "gtools", gymTools());
    fullSync();
  }
  function fullSync() {
    const tab = document.documentElement.dataset.tab || "", page = document.getElementById("uiPage"), life = document.getElementById("uiLife");
    const work = life && $(".v2-work", life);
    const want = inApp() && (tab === "gym" || tab === "health") && !!work && !gymShut && atGym();
    document.documentElement.classList.toggle("mx-gymfull", want);
    document.documentElement.classList.toggle("mx-offgym", inApp() && window.__mxAtGym === false);
    if (page && !want) $$(".mx-ghide", page).forEach(n => n.classList.toggle("mx-ghide", false));
    if (want && page) {
      for (let a = work; a && a !== page && a.parentElement; a = a.parentElement)
        for (const sib of a.parentElement.children)
          if (sib !== a && !sib.classList.contains("v2-ph") && !/^(gtools|live)$/.test(sib.dataset.mx || "")) sib.classList.add("mx-ghide");
    }
    if (want !== fullNow) { fullNow = want; post({ gymfull: want }); }
  }
  function inApp() { try { return !!(window.webkit && webkit.messageHandlers && webkit.messageHandlers.shell); } catch (_) { return false; } }
  function gymPage(life) {
    const work = $(".v2-work", life);
    if (work) {
      if (inApp()) gymFull(life, work);
      return;
    }
    const top = $(".v2-gin, .v2-sum", life);
    if (!top) return;
    const gin = $('[data-g="in"]', top);
    if (gin) put(gin, "afterend", "gaway", '<p class="mx-gaway" data-mx="gaway">Get in comes up when you\'re at the gym. Away from it, nothing counts as a gym day.</p>');
    const G = D.game;
    life.classList.add("mx-gym");
    put(top, "beforebegin", "level", levelCard(G));
    put($('[data-mx="level"]', life), "beforebegin", "weight", weightCard(true));
    put($('[data-mx="level"]', life), "afterend", "gstats", statsPair(G));
    const links = $(".v2-links", life) || top;
    put(links, "afterend", "challenges", challengeCard(G));
    put($('[data-mx="challenges"]', life), "afterend", "muscles", muscleCard());
    const grp = $(".v2-group", life);
    if (grp) put(grp, "afterend", "badges", badgeCard(G));
    const wk = $(".v2-wk", life);
    if (wk) put(wk.closest("section"), "afterend", "weeks", weeksCard());
  }
  const GYI = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 12.5 4 4 8-8.5"/></svg>',
    arrow: SV('<path d="M5 12h13M13 6l6 6-6 6"/>'),
    pin: SV('<path d="M12 21.2s-6.6-6.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.1-6.6 11.2-6.6 11.2z"/><circle cx="12" cy="10" r="2.4"/>'),
  };
  const gymClock = start => {
    const t = Math.max(0, Math.round(Date.now() / 1000 - (Number(start) || 0)));
    const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : String(m)) + ":" + String(s).padStart(2, "0");
  };
  function gymCard() {
    const g = window.__mooGym;
    if (!g) return "";
    if (window.__mooRoutine?.gymCancelled && !g.live) return "";
    const live = g.live, state = live ? "live" : g.state;
    const right = live ? '<span class="mx-gyr">In progress</span>'
      : state === "gym" ? `<span class="mx-gyr">${GYI.pin}At the gym</span>` : `<span class="mx-gyr dim">This week${IC.chev}</span>`;
    let mid;
    if (live) {
      mid = `<span class="mx-gyl"><span><b>${esc(live.title)}</b><small>${esc(live.line)}</small></span>`
        + `<span class="mx-gyc" data-mxclock="${Number(live.start) || 0}">${gymClock(live.start)}</span></span>${meter(live.pct)}`;
    } else {
      const days = (g.week || []).map(d => `<span class="${d.today ? "now" : ""}"><em>${esc(d.l)}</em><i class="${d.on ? "on" : ""}">${d.on ? GYI.check : ""}</i></span>`).join("");
      mid = `<span class="mx-num">${Number(g.done) || 0}<small>of ${Number(g.target) || 0} workouts</small></span><span class="mx-gyw">${days}</span>`
        + `<span class="mx-gyf"><span><b>Last</b> ${esc(g.last || "none yet")}</span><span><b>Streak</b> ${Number(g.streak) || 0} wk</span>`
        + (g.next ? `<span><b>Next</b> ${esc(g.next)}</span></span>` : `<span><b>Round</b> ${esc(g.round || "")}</span></span>`)
        + (state === "gym" ? `<span class="mx-gys" data-mxgym="start">${IC.timer}<b>Start a new session</b><i>${GYI.arrow}</i></span>` : "");
    }
    return `<div role="button" tabindex="0" class="mx-card mx-gym" data-mx="gymcard" data-mxgym="${live ? "live" : "page"}">`
      + `<span class="mx-row"><span class="mx-gyt">${IC.dumbbell}Gym</span>${right}</span>${mid}</div>`;
  }
  setInterval(() => {
    const c = document.querySelector("[data-mxclock]");
    if (c && !document.hidden) c.textContent = gymClock(c.dataset.mxclock);
  }, 1000);
  function healthPage(page) {
    const tiles = $("#uiHealthNow", page);
    if (!tiles) return;
    $$(".v2-tile2", tiles).forEach(t => {
      const n = t.querySelector("strong"), e = t.querySelector("em");
      if (n && e && e.textContent.trim() && !/\d/.test(n.textContent)) t.classList.add("mx-none");
    });
    localTiles(tiles);
    put(tiles, "afterend", "week", weekCard());
    const lvl = $('[data-mx="hlevel"]', page);
    if (lvl) lvl.remove();
    const lack = $("#uiLack", page);
    put(lack, "afterend", "weight", weightCard(true));
    put($('[data-mx="weight"]', page) || lack, "afterend", "protein", proteinCard());
    if (inApp()) put($('[data-mx="protein"]', page) || lack, "afterend", "gymcard", gymCard());
  }
  const daysTo = day => {
    const [y, m, d] = String(day || "").split("-").map(Number), t = new Date();
    t.setHours(0, 0, 0, 0);
    return Math.round((new Date(y, (m || 1) - 1, d || 1) - t) / 864e5);
  };
  const BELL = SV('<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.8H4.4z"/><path d="M10 20.6a2.1 2.1 0 0 0 4 0"/>');
  function routineCard() {
    const R = window.__mooRoutine;
    if (!R || typeof R !== "object") return "";
    const ok = o => o && /^[A-Za-z0-9._-]{1,48}$/.test(String(o.id || "")) && /^\d{4}-\d{2}-\d{2}$/.test(String(R.day || ""));
    const open = (Array.isArray(R.open) ? R.open : []).filter(ok).reverse();
    const run = (Array.isArray(R.on) ? R.on : []).filter(o => ok(o) && Number(o.start) && Number(o.end));
    const n = ok(R.next) ? R.next : null, to = o => `routine/${R.day}/${o.id}`;
    const face = (cls, data, link, word, title, big, sub, bar) => `<div class="mx-now${cls}"${data}><div role="button" tabindex="0" class="mx-nowt" data-mxopen="${link}" aria-label="${title}: open">`
      + `<em>${word}</em><span class="mx-nowm"><b>${title}</b>${big === null ? "" : `<strong>${big}</strong>`}</span>${bar ? `<span class="mx-nowbar"><i></i></span>` : ""}${sub ? `<small>${sub}</small>` : ""}</div>`;
    const go = (o, cls) => `<button type="button" class="${cls}" data-mxopen="${to(o)}${o.direct ? "/start" : ""}" aria-label="${esc(o.go || "Answer")}: ${esc(o.title)}">${esc(o.go || "Answer")}</button>`;
    let wait = open, then = n, h;
    if (run.length) {
      const o = run[0], far = ["out", "call", "game"].includes(o.open) ? o.open : "";
      h = face(" run", ` data-mxrun="${Number(o.start)}|${Number(o.end)}|${far}"`, to(o), "On now", esc(o.title), "", [o.note, o.line].filter(Boolean).map(esc).join(" · "), !far)
        + (far ? "" : `<div class="mx-nowb"><button type="button" class="on" data-mxopen="${to(o)}/done" aria-label="Done: ${esc(o.title)}">Done</button>`
          + (o.more ? `<button type="button" data-mxopen="${to(o)}/more" aria-label="15 minutes more for ${esc(o.title)}">+15 min</button>` : "") + `</div>`)
        + run.slice(1).map(x => `<div class="mx-nowr"><span role="button" tabindex="0" data-mxopen="${to(x)}"><b>${esc(x.title)}</b><small>${esc(x.line)}</small></span></div>`).join("");
    } else if (R.night) {
      const bed = open.find(o => o.id === "bed"), late = /^Sleep delayed/.test(R.night);
      wait = open.filter(o => o.id !== "bed");
      h = face(late ? " ask" : "", "", bed ? to(bed) : "routine", late ? "Sleep delayed" : "Good night", esc(String(R.night).replace(/^Sleep delayed since/, "Awake since")), null, "", false)
        + (bed ? `<div class="mx-nowb">${go(bed, "on")}<button type="button" data-mxopen="${to(bed)}/alarm">Alarm options</button></div>` : "");
    } else if (open.length) {
      const o = open[0];
      wait = open.slice(1);
      h = face(" ask", "", to(o), `${o.late ? "Delayed, since" : "Since"} ${esc(o.at)}`, esc(o.title), null, esc(o.sub || ""), false)
        + `<div class="mx-nowb">${go(o, "on")}<button type="button" data-mxopen="${to(o)}/alarm" aria-label="Alarm options for ${esc(o.title)}">Alarm options</button></div>`;
    } else if (n && !R.off) {
      h = face("", ` data-mxnext="${Number(n.start) || 0}"`, to(n), "Next", esc(n.title), esc(n.at), esc(n.sub || ""), false);
      then = R.then && R.then.title ? R.then : null;
    } else {
      h = face("", "", "routine", R.off ? "Off today" : "Today", R.off ? esc(String(R.off).replace(/^./, x => x.toUpperCase())) : "Nothing left today", null, "", false);
      then = null;
    }
    const rows = wait.slice(0, 2).map(o => `<div class="mx-nowr"><span role="button" tabindex="0" data-mxopen="${to(o)}"><b>${esc(o.title)}</b><small class="due">since ${esc(o.at)}</small></span>${go(o, "")}</div>`).join("");
    const more = wait.length - 2;
    const foot = more > 0 ? `${more} more waiting` : then ? `Then ${esc(then.low || then.title)} at ${esc(then.at)}` : "The whole day";
    return `<section class="mx-dls" data-mx="routine"><div class="mx-dlh"><h2 class="v2-sec">Your day</h2>`
      + `<button type="button" class="mx-dladd mx-dlbell" data-mxopen="alarms" aria-label="Alarms">${BELL}</button></div>${h}${rows}`
      + `<button type="button" class="mx-nowf" data-mxopen="routine" aria-label="${foot}. Open the whole day"><span>${foot}</span>${IC.chev}</button></div></section>`;
  }
  function dayTick() {
    document.querySelectorAll("[data-mxrun]").forEach(c => {
      const run = c.dataset.mxrun.split("|"), far = run[2], [a, b] = run.slice(0, 2).map(Number), now = Date.now(), over = !far && now >= b;
      const s = far ? Math.max(0, Math.floor((now - a) / 1000)) : over ? Math.floor((now - b) / 1000) : Math.ceil((b - now) / 1000), h = Math.floor(s / 3600), z = x => String(x).padStart(2, "0");
      const t = c.querySelector("strong"), w = c.querySelector("em"), i = c.querySelector(".mx-nowbar i");
      c.classList.toggle("over", over);
      if (t) t.textContent = (over ? "+" : "") + (h ? `${h}:${z(Math.floor(s % 3600 / 60))}:${z(s % 60)}` : `${Math.floor(s / 60)}:${z(s % 60)}`);
      if (w) w.textContent = over ? "Time's up" : far === "out" ? "Out" : far === "call" ? "On the call" : far === "game" ? "Playing" : "On now";
      if (i) i.style.width = Math.min(100, Math.max(2, (now - a) / Math.max(1, b - a) * 100)) + "%";
    });
    document.querySelectorAll("[data-mxnext]").forEach(c => {
      const m = Math.ceil((Number(c.dataset.mxnext) - Date.now()) / 6e4), w = c.querySelector("em");
      if (w) w.textContent = m > 0 && m <= 90 ? `Next, in ${m >= 60 ? "1 h" + (m % 60 ? ` ${m % 60} min` : "") : m + " min"}` : "Next";
    });
  }
  setInterval(() => { if (!document.hidden) dayTick(); }, 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) dayTick(); });
  function deadlinesCard() {
    const list = window.__mooDeadlines;
    if (!Array.isArray(list)) return "";
    const rows = list.slice(0, 4).map(x => {
      const n = daysTo(x.day), past = n < 0, [y, m, d] = String(x.day).split("-").map(Number);
      const unit = n === 0 ? "today" : past ? (n === -1 ? "day past" : "days past") : n === 1 ? "day" : "days";
      const when = new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: y === new Date().getFullYear() ? undefined : "numeric" });
      const id = /^[A-Za-z0-9-]{1,64}$/.test(String(x.id || "")) ? "/" + x.id : "";
      const sn = Number(x.sn) || 0, sd = Math.min(Number(x.sd) || 0, sn);
      const steps = sn ? `<span class="mx-dlp"><i style="width:${Math.round(sd / sn * 100)}%"></i></span><em>${sd}/${sn} done</em>` : "";
      return `<button type="button" class="mx-dl${past ? " past" : n <= 7 ? " near" : ""}" data-mxopen="deadlines${id}"><span class="mx-dln"><b>${Math.abs(n)}</b><small>${unit}</small></span>`
        + `<span class="mx-dlt"><b>${esc(x.title)}</b><small>${esc(when)}${x.note ? " · " + esc(x.note) : ""}</small>${steps ? `<span class="mx-dls2">${steps}</span>` : ""}</span>${IC.chev}</button>`;
    }).join("");
    return `<section class="mx-dls" data-mx="deadlines"><div class="mx-dlh"><h2 class="v2-sec">Deadlines</h2>`
      + `<button type="button" class="mx-dladd" data-mxopen="deadlines/new" aria-label="New deadline">${IC.plus}</button></div>`
      + (rows ? `<div class="mx-dlg">${rows}${list.length > 4 ? `<button type="button" class="mx-dlmore" data-mxopen="deadlines">All ${list.length} deadlines</button>` : ""}</div>`
        : `<button type="button" class="mx-card mx-strip" data-mxopen="deadlines/new"><span class="mx-ci">${IC.cal}</span><span class="mx-ct"><b>Add a deadline</b>`
          + `<small>A date you want to meet: the days left show here</small></span>${IC.chev}</button>`) + "</section>";
  }
  const XP_KIND = [["session", "Gym", "var(--mx-acc)"], ["protein", "Protein", "#F2711C"], ["steps", "Steps", "#2F86E0"],
    ["water", "Water", "#0F9DB0"], ["sleep", "Sleep", "#8E5CF7"], ["meals", "Meals", "#E8365B"]];
  function dial(f, inner, n = 48) {
    const lit = Math.round(clamp(Number(f) || 0, 0, 1) * n);
    let t = "";
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI - Math.PI / 2, x = Math.cos(a), y = Math.sin(a);
      t += `<line x1="${(50 + x * 47).toFixed(2)}" y1="${(50 + y * 47).toFixed(2)}" x2="${(50 + x * 38).toFixed(2)}" y2="${(50 + y * 38).toFixed(2)}"${i < lit ? ' class="on"' : ""}/>`;
    }
    return `<span class="mx-dial"><svg viewBox="0 0 100 100" aria-hidden="true">${t}</svg><span>${inner}</span></span>`;
  }
  function todayParts(G) {
    const tx = G.todayXP || { xp: 0, parts: {} };
    return { xp: tx.xp || 0, list: XP_KIND.filter(([k]) => tx.parts && tx.parts[k]).map(([k, name, c]) => ({ k, name, c, xp: Math.round(tx.parts[k]) })) };
  }
  function rankCard(G) {
    const tp = todayParts(G);
    return `<button type="button" class="mx-card mx-ins mx-rank" data-mxhow="xp" aria-label="Level ${G.level}, ${fmt(G.xp)} of ${fmt(G.need)} XP. How scoring works">`
      + kick("Experience", chip("Level " + G.level, "acc"))
      + `<div class="mx-rk">${dial(G.pct, `<b>${G.level}</b><small>level</small>`)}<span class="mx-rks"><b>${fmt(G.xp)}<small> / ${fmt(G.need)} XP</small></b>`
      + `<small>${fmt(G.need - G.xp)} XP to level ${G.level + 1}</small><small>${fmt(G.total)} XP in all</small></span></div>`
      + `<div class="mx-rkt"><div class="mx-rkh"><span>Today</span><b>+${fmt(tp.xp)} XP</b></div>`
      + (tp.list.length ? `<div class="mx-rkb">${tp.list.map(x => `<i style="flex:${x.xp};background:${x.c}"></i>`).join("")}</div>`
        + `<div class="mx-rkk">${tp.list.map(x => `<span><i style="background:${x.c}"></i>${esc(x.name)} ${x.xp}</span>`).join("")}</div>`
        : `<p class="mx-cap">Nothing yet today: a gym session is worth ${XP.session}+ XP.</p>`)
      + `</div><span class="mx-more">How scoring works${IC.chev}</span></button>`;
  }
  function howXP() {
    const G = D.game;
    if (!G) return;
    const t = targetsOf(), tp = todayParts(G), max = XP.session + 60 + XP.protein + XP.steps + XP.water + XP.sleep + XP.meals;
    const rule = (c, name, how, pts) => `<div class="mx-hwr"><i style="background:${c}"></i><span><b>${esc(name)}</b><small>${esc(how)}</small></span><em>${esc(pts)}</em></div>`;
    const lv = [1, 2, 3, 4, 5, 6].map(n => `<span class="${n < G.level ? "on" : n === G.level ? "now" : ""}"><b>${n}</b><small>${fmt(need(n))}</small></span>`).join("");
    const h = `<div class="mx-how" role="dialog" aria-modal="true" aria-label="How scoring works"><div class="mx-howb" data-mxclose></div><section class="mx-hows">`
      + `<div class="mx-howh"><h3>How scoring works</h3><button type="button" class="mx-howx" data-mxclose aria-label="Close">${IC.plus}</button></div>`
      + `<div class="mx-rk">${dial(G.pct, `<b>${G.level}</b><small>level</small>`)}<span class="mx-rks"><b>${fmt(G.xp)}<small> / ${fmt(G.need)} XP</small></b>`
      + `<small>${fmt(G.need - G.xp)} XP to level ${G.level + 1}</small><small>Today +${fmt(tp.xp)} XP</small></span></div>`
      + `<h4>Every day earns XP</h4><p class="mx-hwp">Each day is scored on its own, up to ${max} XP. Half points come before the target.</p>`
      + rule(XP_KIND[0][2], "Gym session done", "Plus 1 XP for every minute trained, up to an hour", `${XP.session}–${XP.session + 60}`)
      + rule(XP_KIND[1][2], "Protein", `${fmt(t.protein_g)} g is the target; ${XP.protein / 2} XP from 80% of it`, `${XP.protein}`)
      + rule(XP_KIND[2][2], "Steps", `10,000 steps; ${XP.steps / 2} XP at 7,000, 8 XP at 4,000`, `${XP.steps}`)
      + rule(XP_KIND[3][2], "Water", `${t.water_l} L is the target; 8 XP from 60% of it`, `${XP.water}`)
      + rule(XP_KIND[4][2], "Sleep", `${t.sleep_h} h is the target; 10 XP within 1.5 h of it`, `${XP.sleep}`)
      + rule(XP_KIND[5][2], "Meals logged", "3 meals or more; 4 XP for 1 or 2", `${XP.meals}`)
      + `<h4>Levels</h4><p class="mx-hwp">All your XP adds up. Level 1 takes ${fmt(need(1))} XP and every level after it takes 75 more. Your level shows on Gym, Health and here.</p>`
      + `<div class="mx-hwl">${lv}</div>`
      + `<h4>Streak</h4><p class="mx-hwp">Gym sessions done in a row: ${plural(G.streak, "session")} now, ${G.best} at best. A missed or skipped session starts it again; today counts once it's done.</p>`
      + `<h4>Badges</h4><p class="mx-hwp">${Object.keys(G.got).length} of ${BADGES.length} earned. Once earned, a badge stays.</p><div class="mx-hwg">`
      + BADGES.map(([k, name, how, icon]) => `<div class="${G.got[k] ? "got" : ""}"><i>${G.got[k] ? icon : IC.lock}</i><span><b>${esc(name)}</b><small>${esc(how)}</small></span></div>`).join("")
      + `</div><p class="mx-hwn">Scored on this phone from Moo's health days, so days older than her last 30 stay counted.</p></section></div>`;
    closeHow(true);
    document.body.insertAdjacentHTML("beforeend", h);
    const el = document.body.lastElementChild;
    requestAnimationFrame(() => el.classList.add("on"));
    post({ vibrate: 8 });
  }
  addEventListener("kosmos:tabchange", () => closeHow(true));
  function closeHow(immediate = false) {
    document.querySelectorAll(".mx-how").forEach(x => {
      if (immediate) { x.remove(); return; }
      x.classList.remove("on");
      x.inert = true;
      setTimeout(() => x.remove(), 260);
    });
  }
  function updatesPage(page) {
    const after = $("#uiStatus", page);
    if (!after) return;
    const G = D.game;
    const cards = [
      rankCard(G),
      screenCard(), muscleCard(), proteinCard(), weeksCard(), weightCard()
    ].filter(Boolean).map(h => h.replace(/data-mx="[a-z]+"/, ""));
    put(after, "afterend", "insights", `<section class="mx-rail" data-mx="insights"><h2 class="v2-sec">Insights</h2><div class="mx-scroll">${cards.join("")}</div></section>`);
    if (inApp()) put(after, "afterend", "deadlines", deadlinesCard());
    if (inApp()) { put(after, "afterend", "routine", routineCard()); dayTick(); }
  }
  const M = () => window.__mooMoney || {};
  const rs = n => {
    n = Math.round(Number(n) || 0);
    const k = Math.abs(n);
    return "₹" + (k >= 1e7 ? (n / 1e7).toFixed(1).replace(/\.0$/, "") + "Cr" : k >= 1e5 ? (n / 1e5).toFixed(k >= 1e6 ? 0 : 1).replace(/\.0$/, "") + "L"
      : n.toLocaleString("en-IN"));
  };
  const hm = s => { const m = Math.round((Number(s) || 0) / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
  const hmBig = s => { const m = Math.round((Number(s) || 0) / 60); return m >= 60 ? `${Math.floor(m / 60)}<small>h</small> ${m % 60}<small>min</small>` : `${m}<small>min</small>`; };
  const PIN = SV('<path d="M12 21.2s-6.6-6.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.1-6.6 11.2-6.6 11.2z"/><circle cx="12" cy="10" r="2.4"/>');
  const PCI = SV('<rect x="3" y="4.5" width="18" height="12" rx="2.2"/><path d="M9 20h6M12 16.5V20"/>');

  function hereHTML() {
    const h = M().here;
    if (!h) return "";
    const st = h.state, name = h.name || "", area = h.area || "";
    const main = st === "off" ? "Location is off for Moo" : st === "ask" ? "Show where you are" : st === "wait" ? "Finding where you are…"
      : name || area || "Where you are";
    const sub = st === "ok" && name && area ? area : st === "ok" && !name ? "Name it" : st === "off" ? "Turn it on" : "";
    return `<button type="button" class="mx-here${name ? " named" : ""}" data-mx="here" data-mxopen="here" aria-label="${esc(main + (sub ? ", " + sub : ""))}: change or name it">`
      + `${PIN}<b>${esc(main)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}${IC.chev}</button>`;
  }

  const TOT = { i: 0, hold: 0, J: null, jSeen: null, job: null, failAt: 0 };
  const NT = () => window.__mooTotals || store.get("mx.tot.n", null) || {};
  const jLedger = () => (TOT.J = TOT.J || store.get("mx.tot.j", {}) || {});
  function jTake(days, into) {
    (days || []).forEach(d => {
      if (!d || !d.day) return;
      const es = (d.entries || []).filter(e => e && e.kind !== "pc");
      if (es.length) into[d.day] = [es.length, es.some(e => e.kind === "gym") ? 1 : 0]; else delete into[d.day];
    });
    return into;
  }
  async function journalRead(path) {
    const r = await fetch(path, { credentials: "same-origin" });
    if (!r.ok) throw new Error("Journal unavailable");
    const data = await r.json();
    data.kept = !!r.headers.get("X-Moo-Kept");
    return data;
  }
  function journalCounts(rows) {
    if (!Array.isArray(rows)) return;
    const ledger = {};
    for (const [day, count, gym] of rows) ledger[day] = [count, gym];
    TOT.J = ledger;
    TOT.jSeen = D.journal;
    store.set("mx.tot.j", ledger);
    store.set("mx.tot.jat", Date.now());
    TOT.failAt = 0;
    soon();
  }
  let journalVersion = 0;
  addEventListener("moo:journalCounts", e => {
    journalVersion++;
    journalCounts(e.detail);
  });
  addEventListener("moo:life", () => {
    journalVersion++; TOT.failAt=0;
    store.set("mx.tot.jat", 0);
    soon();
  });
  function recount() {
    if (TOT.job || Date.now() - store.get("mx.tot.jat", 0) < 6 * 3600e3 || Date.now() - TOT.failAt < 300e3) return;
    const version = journalVersion;
    TOT.job = (async () => {
      const timeline = await fetch("/api/journal/timeline", { credentials: "same-origin" });
      if (timeline.ok) {
        if (timeline.headers.get("X-Moo-Kept")) throw new Error("away");
        const {counts} = await timeline.json();
        if (version === journalVersion) journalCounts(counts);
        return;
      }
      if (timeline.status !== 404 && timeline.status !== 405) throw new Error("away");
      const got = {};
      let before = "", complete = false, newest = "";
      for (let n = 0; n < 60; n++) {
        const r = await fetch("/api/journal?n=60" + (before ? "&before=" + encodeURIComponent(before) : ""), { credentials: "same-origin" });
        if (!r.ok || r.headers.get("X-Moo-Kept")) throw new Error("away");
        const x = (await r.json()) || {};
        const days = Array.isArray(x.days) ? x.days : [];
        if (!newest && days[0]) newest = days[0].day;
        jTake(days, got);
        if (!x.more || !x.next) { complete = true; break; }
        before = x.next;
      }
      if (version !== journalVersion) return;
      const old = jLedger();
      let fresh = got;
      if (complete) Object.keys(old).forEach(k => { if (newest && k > newest) fresh[k] = old[k]; });
      else fresh = Object.assign({}, old, got);
      if (D.journal) jTake(D.journal.days, fresh);
      TOT.J = fresh;
      store.set("mx.tot.j", fresh);
      store.set("mx.tot.jat", Date.now());
    })().catch(() => { TOT.failAt = Date.now(); }).then(() => { TOT.job = null; soon(); });
  }
  function gymDays() {
    const s = new Set(), J = jLedger();
    Object.keys(J).forEach(k => { if (J[k] && J[k][1]) s.add(k); });
    (D.days || []).forEach(r => { if (r && r.day && r.workout === "done") s.add(r.day); });
    (NT().gym || []).forEach(d => { if (typeof d === "string") s.add(d); });
    return [...s].sort();
  }
  const MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const longDay = s => { const d = dayOf(s); return d ? `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` : ""; };
  const monday0 = () => { const d = lifeNow(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  const weekBack = (s, mon) => { const t = dayOf(s); if (!t) return -1; const back = Math.round((mon - t) / 864e5); return back <= 0 ? 0 : Math.ceil(back / 7); };
  function weeks12(byDay) {
    const mon = monday0(), out = Array(12).fill(0);
    Object.keys(byDay).forEach(k => { const w = weekBack(k, mon); if (w >= 0 && w < 12) out[11 - w] += Number(byDay[k]) || 0; });
    return out;
  }
  function monthRow() {
    const mon = monday0(), out = [];
    let prev = -1;
    for (let i = 0; i < 12; i++) {
      const th = new Date(mon); th.setDate(mon.getDate() - (11 - i) * 7 + 3);
      out.push(th.getMonth() !== prev ? MON[th.getMonth()] : "");
      prev = th.getMonth();
    }
    return `<span class="mx-tm" aria-hidden="true">${out.map(t => `<span>${esc(t)}</span>`).join("")}</span>`;
  }
  function bars12(vals) {
    const top = Math.max(0, ...vals);
    return `<span class="mx-tb" aria-hidden="true">${vals.map((v, i) => `<i class="${i === 11 ? "now" : ""}" style="height:${top > 0 && v > 0 ? Math.max(8, (v / top) * 100).toFixed(0) : 0}%"></i>`).join("")}</span>`;
  }
  function gymCal(set) {
    const start = monday0(), now = today(), cells = [];
    start.setDate(start.getDate() - 77);
    for (let i = 0; i < 84; i++) { const d = new Date(start); d.setDate(start.getDate() + i); const k = ymd(d); cells.push(k > now ? "f" : set.has(k) ? "d" : ""); }
    return `<span class="mx-tg" aria-hidden="true">${cells.map(c => `<i class="${c}"></i>`).join("")}</span>`;
  }
  const totCard = (attr, go, icon, label, since, num, vis, foot, aria) => `<button type="button" class="mx-tc" ${attr}="${go}" aria-label="${esc(aria)}">`
    + `<span class="mx-th"><span class="mx-ti">${icon}</span><span class="mx-tl">${esc(label)}</span><span class="mx-ts">${esc(since)}</span></span>`
    + `<span class="mx-tn">${num}</span><span class="mx-tv">${vis}</span><span class="mx-tf">${esc(foot)}</span></button>`;
  function totalsHTML() {
    const N = NT(), J = jLedger(), mon = monday0();
    const gd = gymDays(), gs = new Set(gd);
    const gWeek = gd.filter(d => weekBack(d, mon) === 0).length, g12 = gd.filter(d => { const w = weekBack(d, mon); return w >= 0 && w < 12; }).length;
    const gSince = gd.length ? "Since " + longDay(gd[0]) : "Nothing yet";
    const P = N.pulse || null, done = P && typeof P.done === "number" ? P.done : null, open = P && typeof P.open === "number" ? P.open : null;
    const pOff = !!P && P.key === false;
    const pNum = pOff || done == null ? "–" : `${fmt(done)}<small>done</small>`;
    const pf = done != null && open != null && done + open > 0 ? done / (done + open) : 0;
    const pFoot = pOff ? "Connect Pulse in Setup" : done == null ? "Counting…" : open == null ? "Assigned to you and done"
      : `${fmt(open)} still open · ${Math.round(pf * 100)}% of yours done`;
    const jd = Object.keys(J).filter(k => J[k] && J[k][0] > 0).sort(), jw = {};
    let jn = 0;
    jd.forEach(k => { jn += J[k][0]; jw[k] = J[k][0]; });
    const S = N.screen || {}, sec = Number(S.sec) || 0, sdays = Number(S.days) || 0;
    const sNum = sec >= 36000 ? `${fmt(sec / 3600)}<small>h</small>` : hmBig(sec);
    const sw = weeks12(S.recent || {});
    const cards = [
      totCard("data-mxopen", "gym", IC.dumbbell, "Days at the gym", gSince, `${fmt(gd.length)}<small>${gd.length === 1 ? "day" : "days"}</small>`,
        gymCal(gs) + monthRow(), gd.length ? `${fmt(gWeek)} this week · ${fmt(g12)} in 12 weeks` : "Each workout counts here", `${plural(gd.length, "day")} at the gym. ${gSince}`),
      totCard("data-mxopen", "pulse/work", IC.cal, "Work items done", pOff ? "Pulse" : "All time in Pulse", pNum,
        `<span class="mx-ticks" style="--f:${pf.toFixed(3)}"></span>`, pFoot, pOff || done == null ? "Work items done: " + pFoot : `${fmt(done)} work items done in Pulse`),
      totCard("data-mxgo", "journal", IC.book, "Journal events", jd.length ? "Since " + longDay(jd[0]) : "Nothing yet",
        `${fmt(jn)}<small>${jn === 1 ? "event" : "events"}</small>`, bars12(weeks12(jw)) + monthRow(),
        jd.length ? `Written on ${plural(jd.length, "day")}` : "Each thing you log counts here", `${plural(jn, "journal event")}`),
      totCard("data-mxopen", "pc", PCI, "Screen time", S.since ? "Since " + longDay(S.since) : "Nothing yet", sNum, bars12(sw) + monthRow(),
        sdays ? `About ${hm(sec / sdays)} a day · PC and laptop` : "Her PC and your laptop, at the keys", `${hm(sec)} of screen time`)
    ];
    return `<section class="mx-tot" data-mx="ystats" aria-label="All-time totals">`
      + `<div class="mx-totr">${cards.join("")}</div>`
      + `<div class="mx-dots">${cards.map((_, i) => `<button type="button" data-mxdot="${i}" aria-label="Card ${i + 1} of ${cards.length}"></button>`).join("")}</div></section>`;
  }
  const railStep = r => (r.children.length > 1 ? r.children[1].offsetLeft - r.children[0].offsetLeft : r.clientWidth) || 1;
  const railDots = (r, i) => { if (r.parentElement) $$(".mx-dots button", r.parentElement).forEach((d, k) => d.classList.toggle("on", k === i)); };
  function railSync(r) {
    TOT.i = clamp(Math.round(r.scrollLeft / railStep(r)), 0, Math.max(0, r.children.length - 1));
    railDots(r, TOT.i);
  }
  function railGo(r, i, smooth) {
    TOT.i = i;
    r.scrollTo({ left: i * railStep(r), behavior: smooth ? "smooth" : "auto" });
    railDots(r, i);
  }

  function pcCard() {
    const m = M(), a = D.pc, day = a && a.today && a.today.day === calDay() ? a.today : null;
    const st = m.pc === "on" ? "on" : m.pc === "off" ? "off" : "";
    const hrs = day && Array.isArray(day.hours) && day.hours.length === 24 ? day.hours : null;
    const now = new Date().getHours();
    let bars = "";
    if (hrs) {
      const peak = Math.max(3600, ...hrs.map(h => h.active || 0));
      bars = `<span class="mx-pcb" aria-hidden="true">${hrs.map((h, i) => `<i class="${i > now ? "f" : (h.active || 0) >= 3000 ? "hot" : ""}${i === now ? " now" : ""}" style="height:${Math.max(8, ((h.active || 0) / peak) * 100).toFixed(0)}%"></i>`).join("")}</span>`
        + `<span class="mx-pcx" aria-hidden="true"><span>12a</span><span>6a</span><span>12p</span><span>6p</span></span>`;
    }
    const apps = day ? (day.apps || []).filter(x => x.app !== "Other" && x.seconds >= 60).slice(0, 2) : [];
    const laps = ((a && a.laptops) || []).filter(l => l.today && l.today.day === calDay() && (l.today.active || 0) >= 60);
    const foot = [apps.length ? "Most in " + apps.map(x => `${x.app} ${hm(x.seconds)}`).join(", ") : day ? "Nothing at the keys yet today" : "",
      ...laps.map(l => `${l.name} ${hm(l.today.active)}`)].filter(Boolean).join(" · ");
    const sub = st === "on" ? "On · sleep, wake, today's apps" : st === "off" ? "Off · wake it from here" : "Control her PC, wake it, put it to sleep";
    return `<button type="button" class="mx-pc" data-mx="ypc" data-mxopen="pc" aria-label="PC: ${esc(day ? hm(day.active) + " today" : "open")}">`
      + `<span class="mx-pch"><span class="mx-pci">${PCI}</span><span class="mx-pct"><b>PC</b><small>${esc(sub)}</small></span>`
      + (st ? `<span class="mx-dot ${st}">${st === "on" ? "On" : "Off"}</span>` : "") + IC.chev + `</span>`
      + (day ? `<span class="mx-pcn">${hmBig(day.active)}<em>screen time today</em></span>${bars}` : "")
      + (foot ? `<span class="mx-pcf">${esc(foot)}</span>` : "") + `</button>`;
  }

  const QK = "mx.quote";
  const QS = { on: false, draft: "", was: "", busy: false, tryAt: 0, shown: "", shownAt: 0 };
  const say = t => { try { if (typeof toast === "function") toast(t); } catch (_) {} };
  const qcall = (method, url, body) => fetch(url, { method, credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined })
    .then(async r => {
      if (r.ok) return r.json().catch(() => ({}));
      const t = await r.text().catch(() => "");
      let why = t;
      try { why = JSON.parse(t).detail || t; } catch (_) {}
      throw Object.assign(new Error(String(why || r.status)), { status: r.status });
    });
  const qText = p => (p.classList.contains("dim") && !p.dataset.mxq ? "" : p.textContent.trim().replace(/^“/, "").replace(/”$/, "").trim());
  const grow = ta => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + "px"; };
  function quoteField(p, focus) {
    p.classList.add("mx-qhide");
    const ta = document.createElement("textarea");
    ta.className = "mx-qed";
    ta.dataset.mx = "qed";
    ta.rows = 1;
    ta.maxLength = 300;
    ta.setAttribute("enterkeyhint", "done");
    ta.setAttribute("aria-label", "Your quote");
    ta.placeholder = "A quote that drives you";
    ta.value = QS.draft;
    p.insertAdjacentElement("afterend", ta);
    grow(ta);
    if (focus) { ta.focus(); const n = ta.value.length; try { ta.setSelectionRange(n, n); } catch (_) {} }
  }
  function quoteOpen(p) {
    QS.on = true;
    QS.was = qText(p);
    QS.draft = QS.was;
    post({ vibrate: 8 });
    quoteField(p, true);
  }
  function quoteClose() {
    QS.on = false;
    const ta = $('#uiPage [data-mx="qed"]');
    if (ta) ta.remove();
    const p = $("#uiPage .v2-you .v2-quote");
    if (p) p.classList.remove("mx-qhide");
  }
  function quoteSave() {
    const ta = $('#uiPage [data-mx="qed"]');
    const text = String(ta ? ta.value : QS.draft).replace(/\s+/g, " ").trim().slice(0, 300);
    const was = QS.was;
    quoteClose();
    if (!text || text === was) return;
    const pend = store.get(QK, null);
    const job = { text, was: pend && typeof pend.was === "string" ? pend.was : was, at: Date.now() };
    QS.shown = text;
    QS.shownAt = Date.now();
    post({ vibrate: 8 });
    if (job.text === job.was) { store.set(QK, null); soon(); return; }
    store.set(QK, job);
    soon();
    quoteSend(job, true);
  }
  async function quoteSend(job, direct) {
    if (QS.busy) return;
    QS.busy = true;
    let ok = false, away = false;
    const drop = id => qcall("POST", `/api/you/quotes/${encodeURIComponent(id)}/drop`);
    try {
      const list = ((await qcall("GET", "/api/you/quotes")) || {}).quotes || [];
      const old = job.was ? list.find(q => q.text === job.was) : null;
      const has = list.find(q => q.text === job.text), top = list.filter(q => q !== old)[0];
      let gone = false;
      if (has && has !== top) await drop(has.id);
      if (!has || has !== top) {
        try { await qcall("POST", "/api/you/quotes", { text: job.text }); }
        catch (e) {
          if (e.status !== 400 || !old) throw e;
          await drop(old.id);
          gone = true;
          await qcall("POST", "/api/you/quotes", { text: job.text });
        }
      }
      if (old && !gone) await drop(old.id).catch(e => { if (e.status !== 404) throw e; });
      ok = true;
      const cur = store.get(QK, null);
      if (cur && cur.at === job.at) store.set(QK, null);
      else if (cur && cur.was === job.was) { cur.was = job.text; store.set(QK, cur); }
      QS.shown = job.text;
      QS.shownAt = Date.now();
      QS.tryAt = 0;
    } catch (e) {
      away = !e || !e.status || e.status === 502 || e.status === 503 || e.status === 504;
      if (away) {
        QS.tryAt = Date.now() + 60000;
        if (direct) say("Kept on this phone. It goes to Moo when she's back.");
      } else {
        const cur = store.get(QK, null);
        if (cur && cur.at === job.at) store.set(QK, null);
        QS.shown = "";
        say("Couldn't change the quote: " + (e.message || "try again"));
      }
    }
    QS.busy = false;
    const page = document.getElementById("uiPage"), next = store.get(QK, null);
    if (next && next.at !== job.at && !away) { setTimeout(() => quoteSend(next, true), 0); return; }
    if (ok && !QS.on && (direct || (page && page.scrollTop < 40)) && window.MooUI && MooUI.route) { try { MooUI.route(); } catch (_) {} }
    soon();
  }
  function quoteFix(page) {
    const p = $(".v2-you .v2-quote", page);
    if (!p) return;
    if (!p.hasAttribute("role")) { p.setAttribute("role", "button"); p.tabIndex = 0; }
    const pend = store.get(QK, null);
    if (QS.shown && !pend && Date.now() - QS.shownAt > 600000) QS.shown = "";
    const want = (pend && pend.text) || QS.shown;
    if (want) {
      const shows = p.textContent === "“" + want + "”";
      if (shows && !p.dataset.mxq && !pend) QS.shown = "";
      else if (!shows) { p.textContent = "“" + want + "”"; p.classList.remove("dim"); p.dataset.mxq = "1"; }
    }
    if (QS.on && !$('[data-mx="qed"]', page)) quoteField(p, true);
    if (pend && !QS.busy && Date.now() >= QS.tryAt) quoteSend(pend, false);
  }
  document.addEventListener("click", e => {
    const p = e.target.closest && e.target.closest("#uiPage .v2-you .v2-quote");
    if (!p || QS.on) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    quoteOpen(p);
  }, true);
  document.addEventListener("input", e => {
    const t = e.target;
    if (t && t.matches && t.matches(".mx-qed")) { QS.draft = t.value; grow(t); }
  }, true);
  window.addEventListener("keydown", e => {
    const t = e.target;
    if (!t || !t.matches || !t.matches(".mx-qed")) return;
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.stopPropagation(); t.blur(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); quoteClose(); }
  }, true);
  document.addEventListener("focusout", e => {
    const t = e.target;
    if (!t || !t.matches || !t.matches(".mx-qed")) return;
    setTimeout(() => { if (QS.on && t.isConnected) quoteSave(); }, 0);
  }, true);

  const lessMotion = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (_) { return false; } };
  setInterval(() => {
    const r = $("#uiPage .mx-totr");
    if (!r || document.hidden || QS.on || Date.now() < TOT.hold || lessMotion() || r.children.length < 2) return;
    const b = r.getBoundingClientRect();
    if (!b.width || b.bottom < 0 || b.top > innerHeight) return;
    railGo(r, (Math.round(r.scrollLeft / railStep(r)) + 1) % r.children.length, true);
  }, 5000);
  document.addEventListener("touchstart", e => { if (e.target.closest && e.target.closest(".mx-tot")) TOT.hold = Date.now() + 9000; }, { passive: true, capture: true });
  document.addEventListener("scroll", e => { const r = e.target; if (r && r.classList && r.classList.contains("mx-totr")) railSync(r); }, true);
  document.addEventListener("click", e => {
    const d = e.target.closest && e.target.closest("[data-mxdot]");
    if (!d) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const r = d.closest(".mx-tot") && $(".mx-totr", d.closest(".mx-tot"));
    if (!r) return;
    TOT.hold = Date.now() + 9000;
    railGo(r, Number(d.dataset.mxdot) || 0, !lessMotion());
  }, true);

  function youPage(page) {
    const head = $(".v2-you", page);
    if (!head || !$("#uiQuote", page)) { if (QS.on) quoteSave(); return; }
    quoteFix(page);
    put($(".v2-quote", head) || head.lastElementChild, "afterend", "here", hereHTML());
    if (D.journal && D.journal !== TOT.jSeen) { TOT.jSeen = D.journal; store.set("mx.tot.j", jTake(D.journal.days, jLedger())); }
    put(head, "afterend", "ystats", totalsHTML());
    const rail = $(".mx-totr", page);
    if (rail && !rail.__mx) { rail.__mx = true; railGo(rail, Math.min(TOT.i, rail.children.length - 1), false); }
    recount();
    put($('[data-mx="ystats"]', page) || head, "afterend", "ypc", pcCard());
    put($('[data-mx="ypc"]', page), "afterend", "ytools",
      `<div class="v2-group" data-mx="ytools"><button type="button" class="v2-item" data-mxtool="">${IC.tools}<span><b>Tools</b><small>Timers, converters, compass, scanner, weather: they work without her PC</small></span>${IC.chev}</button>`
      + `<button type="button" class="v2-item" data-mxopen="widgets">${IC.grid}<span><b>Widgets</b><small>Moo stats, Pulse to-do and Moo gym, here and on your Home Screen</small></span>${IC.chev}</button>`
      + `<button type="button" class="v2-item" data-mxopen="reels">${IC.saved}<span><b>Saved reels</b><small>And the stories you saved: quick to open, offline too</small></span>${IC.chev}</button></div>`);
  }
  function journalPage(life) {
    if (!$(".v2-dayh", life) || $(".v2-gin, .v2-work, .v2-sum", life)) return;
    $$(".v2-dayh", life).forEach(h => {
      const list = h.nextElementSibling && h.nextElementSibling.matches("ul") ? h.nextElementSibling : null;
      if (!list || h.querySelector(".mx-dsum")) return;
      let kcal = 0, prot = 0, water = 0;
      $$(".v2-ent", list).forEach(e => {
        const t = e.textContent;
        const k = t.match(/≈\s*([\d,]+)\s*kcal/), p = t.match(/([\d.]+)\s*g protein/), w = e.dataset.k === "water" && t.match(/([\d.]+)\s*L\b/);
        if (k) kcal += Number(k[1].replace(/,/g, "")); if (p) prot += Number(p[1]); if (w) water += Number(w[1]);
      });
      const bits = [kcal ? fmt(kcal) + " kcal" : "", prot ? fmt(prot) + " g protein" : "", water ? water + " L water" : ""].filter(Boolean);
      if (bits.length) h.insertAdjacentHTML("beforeend", `<span class="mx-dsum" data-mx="dsum">${esc(bits.join(" · "))}</span>`);
    });
    if ($(".jd-map", life)) return;
    const days = ((D.journal && D.journal.days) || []), by = {};
    days.forEach(d => { by[d.day] = (d.entries || []).length; });
    const cells = [], end = lifeNow(), start = new Date(end); start.setDate(end.getDate() - ((end.getDay() + 6) % 7) - 21);
    for (let i = 0; i < 28; i++) { const d = new Date(start); d.setDate(start.getDate() + i); const n = by[ymd(d)] || 0; cells.push(d > end ? "f" : n >= 6 ? "j3" : n >= 3 ? "j2" : n ? "j1" : ""); }
    const written = cells.filter(c => c && c !== "f").length;
    put($(".v2-dayh", life), "beforebegin", "jheat", `<section class="mx-card" data-mx="jheat">${kick("Four weeks of journal")}${daysRow()}${heat(cells)}`
      + `<p class="mx-cap">${written ? `Something written on ${plural(written, "day")} of the last 28.` : "Each day you write fills a square."}</p></section>`);
  }

  function paint() {
    const page = document.getElementById("uiPage");
    if (!page || !D.game) return;
    const life = document.getElementById("uiLife");
    try {
      if (life) { gymPage(life); journalPage(life); }
      healthPage(page);
      if (document.getElementById("uiStatus")) updatesPage(page);
      youPage(page);
      share(D.game);
    } catch (e) { console.log("mx", e); }
  }
  let queued = false;
  const soon = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; paint(); }); };
  function watch() {
    const page = document.getElementById("uiPage");
    if (!page) return setTimeout(watch, 400);
    new MutationObserver(muts => {
      if (muts.every(m => [...m.addedNodes].every(n => n.nodeType !== 1 || (n.dataset && n.dataset.mx) || (n.closest && n.closest("[data-mx]"))))) return;
      soon();
    }).observe(page, { childList: true, subtree: true });
    load().then(soon);
    addEventListener("moo:money", soon);
    addEventListener("moo:totals", () => {
      if (window.__mooTotals) store.set("mx.tot.n", window.__mooTotals);
      soon();
    });
    addEventListener("moo:deadlines", soon);
    addEventListener("moo:goal", soon);
    addEventListener("moo:gym", soon);
    addEventListener("moo:atgym", () => { fullSync(); soon(); });
    addEventListener("moo:local", () => {
      soon();
      if (document.querySelector(".mx-hist.on") && HM[H.k] && HM[H.k].log) {
        const L = LOC() || {};
        if (L.note_kind === "sleep" && L.sleep_h) { HL.halves = clamp(Math.round(L.sleep_h * 2), 1, 24); HL.q = L.sleep_q || 0; }
        histPaint();
      }
    });
    setInterval(() => { if (!document.hidden) load().then(soon); }, 150000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { load().then(soon); post({ log: { ask: true } }); } });
    post({ log: { ask: true } });
  }

  const phoneOf = r => (r && r.extra && r.extra.phone) || {};
  const numOf = v => (v === null || v === undefined || v === "" || isNaN(Number(v)) ? null : Number(v));
  const firstOf = (...v) => { for (const x of v) { const n = numOf(x); if (n != null) return n; } return null; };
  const HM = {
    kcal: { name: "Energy", unit: "kcal", val: r => firstOf(r.kcal), goal: () => targetsOf().kcal, tools: [["tools/calories", "Calories"]] },
    protein: { name: "Protein", unit: "g", val: r => firstOf(r.protein_g), goal: () => targetsOf().protein_g, tools: [["tools/calories", "Calories"]] },
    water: { name: "Water", unit: "L", dec: 1, val: r => firstOf(r.water_l), goal: () => targetsOf().water_l, log: true },
    sleep: { name: "Sleep", unit: "h", dec: 1, val: r => firstOf(r.sleep_h), goal: () => targetsOf().sleep_h, log: true },
    steps: { name: "Steps", unit: "steps", val: r => firstOf(r.steps, phoneOf(r).steps), goal: () => 10000 },
    active: { name: "Active energy", unit: "kcal", val: r => firstOf(r.active_kcal, phoneOf(r).active_kcal) },
    walked: { name: "Walked", unit: "km", dec: 1, val: r => firstOf(phoneOf(r).distance_km) },
    exercise: { name: "Exercise", unit: "min", val: r => firstOf(phoneOf(r).exercise_min, r.workout_min) },
    heart: { name: "Resting heart rate", unit: "bpm", line: true, low: true, val: r => firstOf(r.resting_hr, phoneOf(r).resting_hr) },
    weight: { name: "Weight", unit: "kg", dec: 1, line: true, val: r => firstOf(r.weight_kg, phoneOf(r).weight_kg),
      goal: () => Number(((D.health && D.health.profile) || {}).goal_weight_kg) || null, tools: [["goal", "Your goal"], ["tools/bmi", "BMI"]] }
  };
  const TILE_K = { ate: "kcal", felt: "protein", water: "water", sleep: "sleep" };
  const PHONE_K = { Slept: "sleep", "In bed": "sleep", Steps: "steps", Walked: "walked", Active: "active", Exercise: "exercise", Resting: "heart", Weight: "weight" };
  function histKey(el) {
    const t = el.closest('.v2-tile2[data-k]');
    if (t) return TILE_K[t.dataset.k];
    const h = el.closest("[data-mxhist]");
    if (h) return h.dataset.mxhist;
    const pc = el.closest("#uiPhone .v2-pc");
    if (pc) return PHONE_K[((pc.querySelector(".v2-tl") || {}).textContent || "").trim()];
    const lk = el.closest("#uiLack .v2-lack[data-k]");
    if (lk) return TILE_K[lk.dataset.k];
    if (el.closest('[data-mx="weight"]') && !el.closest(".mx-strip")) return "weight";
    if (el.closest('[data-mx="protein"]')) return "protein";
    return null;
  }
  const HD = { rows: [], at: 0, end: false, job: null };
  const dayBefore = d => { const t = new Date(d + "T12:00:00"); t.setDate(t.getDate() - 1); return ymd(t); };
  function histMore() {
    if (HD.job) return HD.job;
    const last = HD.rows.length ? HD.rows[HD.rows.length - 1].day : "";
    HD.job = get("/api/health/days?n=120" + (last ? "&end=" + dayBefore(last) : "")).then(x => {
      const got = (x && Array.isArray(x.days)) ? x.days : [];
      HD.rows = HD.rows.concat(got);
      if (!last && !got.length) HD.rows = D.days.slice();
      if (!got.length || got.every(r => r.empty)) HD.end = true;
      HD.job = null;
    }, () => { if (!last) HD.rows = D.days.slice(); HD.job = null; HD.end = true; });
    return HD.job;
  }
  function histFirst() {
    if (HD.rows.length && Date.now() - HD.at < 120000) return Promise.resolve();
    HD.rows = []; HD.end = false;
    return histMore().then(() => { HD.at = Date.now(); });
  }
  async function histAll() { for (let i = 0; i < 15 && !HD.end; i++) await histMore(); }
  const H = { day: "", request: 0, logs: [], scroll: 0, k: null, span: store.get("mx.hspan", 30), sel: -1, pts: [] };
  const SPANS = [[7, "Week"], [30, "Month"], [90, "3 months"], [0, "All"]];
  const dayName = (d, wd = true) => {
    const t = new Date(d + "T12:00:00");
    return t.toLocaleDateString("en-GB", { weekday: wd ? "short" : undefined, day: "numeric", month: "short", year: t.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
  };
  const nice = (m, v) => v == null ? "–" : m.dec ? String(Math.round(v * 10 ** m.dec) / 10 ** m.dec) : fmt(v);
  const LOC = () => window.__mooLocal || null;
  function localOf(k, day) {
    const L = LOC();
    if (!L || L.day !== day) return null;
    if (k === "water") return L.water_ml ? L.water_ml / 1000 : null;
    if (k === "sleep") return L.sleep_h || null;
    return null;
  }
  const withLocal = (k, day, v) => { const l = localOf(k, day); return l == null ? v : k === "sleep" ? l : Math.max(v || 0, l); };
  function localTiles(tiles) {
    const L = LOC(), t = targetsOf();
    if (!L || L.day !== today()) return;
    [["water", L.water_ml ? L.water_ml / 1000 : null, t.water_l, "L"], ["sleep", L.sleep_h || null, t.sleep_h, "h"]].forEach(([k, v, goal, unit]) => {
      const el = tiles.querySelector(`.v2-tile2[data-k="${k}"]`), n = el && el.querySelector("strong");
      if (!n || v == null) return;
      const shown = parseFloat(n.textContent);
      if (!isNaN(shown) && (k === "water" ? shown >= v - 0.04 : Math.abs(shown - v) < 0.05)) return;
      n.innerHTML = `${Math.round(v * 100) / 100}<small> ${unit}</small>`;
      const b = el.querySelector(".v2-bar b");
      if (b && goal) b.style.width = Math.min(100, Math.round(v / goal * 100)) + "%";
      el.classList.remove("mx-none");
    });
  }
  const spanH = h => { const m = Math.round(h * 60); return m % 60 ? `${Math.floor(m / 60)} h ${m % 60} m` : `${m / 60} h`; };
  const QF = ["Awful", "Poor", "Okay", "Good", "Great"];
  const HL = { halves: null, q: null };
  function logBox(k) {
    if (!inApp() || !HM[k].log) return "";
    const L = LOC() || {}, on = L.day === today();
    const note = L.note && L.note_kind === k ? `<p class="mx-lgn">${esc(L.note)}</p>` : "";
    if (k === "water") {
      const ml = on ? L.water_ml || 0 : 0, goal = targetsOf().water_l || L.water_goal_l || 3;
      const done = Math.floor(ml / 250), n = Math.max(done, clamp(Math.round(goal * 4), 4, 16));
      return `<div class="mx-lg"><div class="mx-lgh"><b>${Math.round(ml / 10) / 100}<small> of ${goal} L today</small></b><span>${done === 1 ? "1 glass" : done + " glasses"}</span></div>`
        + `<div class="mx-lgd" style="grid-template-columns: repeat(${n <= 10 ? n : Math.ceil(n / 2)}, 1fr)">${Array.from({ length: n }, (_, i) => `<i${i < done ? ' class="on"' : ""}>${IC.drop}</i>`).join("")}</div>`
        + `<div class="mx-lgb"><button type="button" data-mxlog="water" data-ml="250">${IC.plus}Glass</button>`
        + `<button type="button" class="q" data-mxlog="water" data-ml="500">${IC.plus}Bottle</button></div>`
        + (L.water_undo ? `<button type="button" class="mx-lgu" data-mxlog="water" data-undo="1">Undo the last one</button>` : "") + note + "</div>";
    }
    const s = on && L.sleep_h ? L.sleep_h : null;
    if (HL.halves == null) HL.halves = s ? clamp(Math.round(s * 2), 1, 24) : 14;
    if (HL.q == null) HL.q = s ? L.sleep_q || 0 : 0;
    const h = HL.halves / 2;
    return `<div class="mx-lg"><div class="mx-lgh"><b>${spanH(h)}<small> last night</small></b><span>${s ? "Logged this morning" : "A moon is half an hour"}</span></div>`
      + `<div class="mx-lgd moons">${Array.from({ length: 24 }, (_, i) => `<button type="button" data-mxmoon="${i + 1}"${i < HL.halves ? ' class="on"' : ""} aria-label="${spanH((i + 1) / 2)}">${IC.moon}</button>`).join("")}</div>`
      + `<div class="mx-lgq" role="radiogroup" aria-label="How it felt">${QF.map((f, i) => `<button type="button" data-mxq="${i + 1}"${HL.q === i + 1 ? ' class="on"' : ""}>${f}</button>`).join("")}</div>`
      + `<div class="mx-lgb"><button type="button" data-mxlog="sleep">${IC.moon}${s && Math.abs(s - h) < 0.01 ? "Log again" : "Log " + spanH(h)}</button></div>`
      + (L.sleep_undo ? `<button type="button" class="mx-lgu" data-mxlog="sleep" data-undo="1">Undo this morning's</button>` : "") + note + "</div>";
  }
  function histSeries(m) {
    const t = today(), logged = HD.rows.filter(r => !r.empty && m.val(r) != null);
    let from;
    if (H.span) { const f = lifeNow(); f.setDate(f.getDate() - H.span + 1); from = ymd(f); }
    else from = logged.length ? logged[logged.length - 1].day : t;
    const rows = !HD.rows.length || HD.rows[0].day < t ? [{ day: t, empty: true }].concat(HD.rows) : HD.rows;
    const days = rows.filter(r => r.day >= from && r.day <= t).map(r => ({ day: r.day, v: withLocal(H.k, r.day, r.empty ? null : m.val(r)) })).reverse();
    if (days.length <= 120) return { days, pts: days.map(d => ({ day: d.day, v: d.v, n: 1 })), unit: "day" };
    const byMonth = days.length > 730, key = d => {
      if (byMonth) return d.day.slice(0, 7);
      const x = new Date(d.day + "T12:00:00"); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return ymd(x);
    };
    const groups = new Map();
    for (const d of days) { const k = key(d); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(d); }
    const pts = [...groups.entries()].map(([k, g]) => {
      const v = g.map(x => x.v).filter(x => x != null);
      return { day: g[0].day, v: v.length ? v.reduce((a, b) => a + b, 0) / v.length : null, n: g.length };
    });
    return { days, pts, unit: byMonth ? "month" : "week" };
  }
  function histChart(m, pts, goal) {
    const w = 340, h = 150, vals = pts.map(p => p.v).filter(v => v != null);
    if (!vals.length) return `<div class="mx-hnone">Nothing logged in this time yet.</div>`;
    let lo = 0, hi = Math.max(...vals, goal || 0, 1) * 1.08;
    if (m.line) { const all = vals.concat(goal ? [goal] : []); const a = Math.min(...all), b = Math.max(...all), pad = Math.max((b - a) * 0.18, 1); lo = a - pad; hi = b + pad; }
    const y = v => h - ((v - lo) / (hi - lo)) * h, slot = w / pts.length;
    let s = "";
    if (m.line) {
      const xy = pts.map((p, i) => p.v == null ? null : [i * slot + slot / 2, y(p.v)]).filter(Boolean);
      s += `<polyline class="ln" points="${xy.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")}"/>`;
      pts.forEach((p, i) => { if (p.v != null) s += `<circle class="dt${i === H.sel ? " sel" : ""}" data-i="${i}" cx="${(i * slot + slot / 2).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="${pts.length > 60 ? 2.2 : 3.6}"/>`; });
    } else {
      const bw = Math.max(1.6, Math.min(18, slot * 0.62));
      pts.forEach((p, i) => {
        const x = (i * slot + (slot - bw) / 2).toFixed(1);
        s += `<rect class="o" x="${x}" y="0" width="${bw.toFixed(1)}" height="${h}" rx="${(bw / 2).toFixed(1)}"/>`;
        if (p.v == null || p.v <= 0) return;
        const bh = Math.max(bw * 0.6, h - y(p.v)), hit = goal && (m.low ? p.v <= goal : p.v >= goal);
        s += `<rect class="${hit ? "hot" : "on"}${i === H.sel ? " sel" : ""}" data-i="${i}" x="${x}" y="${(h - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(bw / 2, bh / 2).toFixed(1)}"/>`;
      });
    }
    if (goal && goal > lo && goal < hi) s += `<line class="t" x1="0" x2="${w}" y1="${y(goal).toFixed(1)}" y2="${y(goal).toFixed(1)}"/>`;
    const lab = i => `<text x="${(i * slot + slot / 2).toFixed(1)}" y="${h + 16}" text-anchor="${i === 0 ? "start" : i === pts.length - 1 ? "end" : "middle"}">${esc(dayName(pts[i].day, false))}</text>`;
    s += lab(0) + (pts.length > 2 ? lab(Math.floor((pts.length - 1) / 2)) : "") + (pts.length > 1 ? lab(pts.length - 1) : "");
    return `<svg class="mx-hc${H.sel >= 0 ? " picked" : ""}${m.line ? " line" : ""}" viewBox="-4 -6 ${w + 8} ${h + 24}" data-n="${pts.length}" aria-hidden="true">${s}</svg>`;
  }
  function dayDetail(m, days) {
    const ix = days.findIndex(d => d.day === H.day);
    const r = HD.rows.find(r => r.day === H.day) || {}, x = r.extra || {}, ph = phoneOf(r);
    const v = ix < 0 ? null : days[ix].v, rows = [], notes = [];
    const val = (n, unit) => numOf(n) == null ? "" : n + " " + unit;
    const item = (name, value, sub = "") => {
      if (!value && !sub) return;
      rows.push(`<li><div>${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ""}</div><b>${esc(value)}</b></li>`);
    };
    const join = a => a.filter(Boolean).join(" · ");
    const isFood = H.k === "kcal" || H.k === "protein", local = LOC() || {};
    if (isFood) {
      for (const food of x.meals || []) {
        const primary = H.k === "kcal" ? val(food.kcal, "kcal") : val(food.protein, "g");
        item(food.text || food.meal || "Meal", primary || "Unknown", join([food.at,
          H.k === "kcal" ? val(food.protein, "g protein") : val(food.kcal, "kcal"),
          val(food.carbs, "g carbs"), val(food.fat, "g fat"), food.est && "Estimate"]));
      }
      if (x.kcal_partial || (x.meals || []).some(f => numOf(f[H.k]) == null))
        notes.push("Some items have missing values. The total covers known amounts only.");
      if (x.estimated) notes.push("Some values are estimates.");
    } else if (H.k === "sleep") {
      const s = x.sleep || {}, a = ph.sleep || {};
      const q = (local.day === H.day && local.sleep_q) || s.quality;
      if (q) item("Quality", (QF[q - 1] || "Logged") + " · " + q + "/5");
      item("Bedtime", s.bed || a.bed);
      item("Wake time", s.wake || a.wake);
      for (const [key, name] of [["inbed_h","In bed"],["asleep_h","Asleep"],["deep_h","Deep"],["core_h","Core"],["rem_h","REM"],["awake_h","Awake"]])
        if (numOf(a[key]) != null) item(name, spanH(a[key]), "Apple Health");
      if (s.source === "iphone" && !a.asleep_h && a.inbed_h) notes.push("Only time in bed was available for this night.");
    } else if (H.k === "heart") {
      item("Heart rate variability", val(ph.hrv_ms, "ms"));
      item("Resting heart rate", val(ph.resting_hr, "bpm"), ph.resting_hr ? "Apple Health" : "");
    } else if (H.k === "water" || H.k === "weight") {
      if (H.k === "weight") item("Apple Health", val(ph.weight_kg, "kg"));
      if (H.k === "water" && local.day === H.day && local.water_ml)
        item("On this iPhone", val(local.water_ml, "ml"), "Included in the daily total");
      if (H.logs === null) notes.push("Loading entries…");
      else if (H.logs === false) notes.push("Couldn’t reach the journal. Reopen this day to try again.");
      else for (const e of H.logs) item(e.text || e.label, e.meta, e.time);
      if (H.k === "water" && local.day === H.day && local.water_ml > (Number(r.water_l) || 0) * 1000)
        notes.push("Some water logged on this iPhone has no entry in the journal yet.");
    } else {
      for (const [k, name, key, unit] of [["steps","Steps","steps","steps"],["walked","Distance","distance_km","km"],
          ["active","Active energy","active_kcal","kcal"],["exercise","Exercise","exercise_min","min"],["flights","Flights climbed","flights","flights"]])
        if (k !== H.k) item(name, val(ph[key] ?? r[key], unit));
      for (const w of ph.workouts || []) item(w.kind || "Workout", val(w.minutes,"min"),
        join([w.at, "Apple Health", val(w.km,"km"), val(w.kcal,"kcal")]));
      for (const w of x.workouts || []) item(w.text || "Workout", val(w.minutes,"min"), join([w.at,"Journal"]));
      if ((x.workouts || []).length && (ph.workouts || []).length) notes.push("The same workout may appear in both sources.");
    }
    if (!rows.length && !notes.length) notes.push("Only a daily reading was saved for this date.");
    const previous = ix > 0 && days[ix - 1], goal = m.goal && m.goal();
    const diff = previous && v != null ? Number((v - previous.v).toFixed(m.dec || 0)) : null;
    const change = diff == null ? "" : (diff > 0 ? "+" : "") + nice(m, diff) + " " + m.unit + " since " + dayName(previous.day, false);
    const nav = (d, label, arrow) => `<button type="button" aria-label="${label} logged day" ${d ? `data-mxday="${esc(d.day)}"` : "disabled"}>${arrow}</button>`;
    const controls = m.log && H.day === today()
      ? histChart(m, H.pts, goal) + logBox(H.k) : "";
    return `<div class="mx-hnav">${nav(days[ix-1],"Previous","‹")}<strong>${esc(dayName(H.day))}</strong>${nav(days[ix+1],"Next","›")}</div>`
      + `<div class="mx-hread"><small>${esc(m.name)}</small><b>${nice(m,v)} <small>${esc(m.unit)}</small></b><span>${esc(join([goal && "Goal " + nice(m,goal) + " " + m.unit, change]))}</span></div>`
      + controls
      + `<h4>${isFood ? "Meals" : H.k === "sleep" ? "Through the night" : "Recorded details"}</h4><ul class="mx-hparts">${rows.join("")}</ul>`
      + notes.map(n => `<p class="mx-hwp">${esc(n)}</p>`).join("");
  }
  function showDay(day) {
    const sheet = $(".mx-hist .mx-hows");
    if (!sheet || !histSeries(HM[H.k]).days.some(d => d.day === day && d.v != null)) return;
    if (!H.day) H.scroll = sheet.scrollTop;
    H.day = day;
    const req = ++H.request, k = H.k;
    const entries = j => ((j?.days || []).find(d => d.day === day)?.entries || []).filter(e => e.kind === k);
    H.logs = entries(D.journal);
    if ((k === "water" || k === "weight") && (!H.logs.length || day === today())) {
      const next = new Date(day + "T12:00:00");
      next.setDate(next.getDate() + 1);
      if (!H.logs.length) H.logs = null;
      get("/api/journal?n=1&before=" + ymd(next)).then(entries, () => H.logs || false).then(logs => {
        if (req !== H.request || !sheet.isConnected || day !== H.day) return;
        H.logs = logs;
        histPaint();
      });
    }
    histPaint();
    sheet.scrollTop = 0;
    $(".mx-hist [data-mxback]").focus({ preventScroll: true });
  }
  function histBody() {
    const m = HM[H.k], goal = m.goal ? m.goal() : null, ser = histSeries(m);
    H.pts = ser.pts;
    const got = ser.days.filter(d => d.v != null), vals = got.map(d => d.v);
    if (H.day) return dayDetail(m, got);
    const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    const best = vals.length ? (m.low ? Math.min(...vals) : Math.max(...vals)) : null;
    const hit = goal && !m.line ? vals.filter(v => v >= goal).length : null;
    const p = H.sel >= 0 ? H.pts[H.sel] : null;
    const head = p ? (ser.unit === "day" ? dayName(p.day) : (ser.unit === "week" ? "Week of " : "") + dayName(p.day, false)) + (ser.unit === "day" ? "" : " · average")
      : m.line ? "Latest" : "Average a day";
    const big = p ? p.v : m.line ? (got.length ? got[got.length - 1].v : null) : avg;
    const when = ser.days.length ? `${dayName(ser.days[0].day, false)} – ${dayName(ser.days[ser.days.length - 1].day, false)}` : "";
    const stat = (k, v) => `<div><small>${esc(k)}</small><b>${v}</b></div>`;
    const change = m.line && got.length > 1 ? got[got.length - 1].v - got[0].v : null;
    const selected = p && ser.unit === "day" ? p : got[got.length - 1];
    const list = got.slice().reverse().map(d => {
      const on = goal && !m.line && (m.low ? d.v <= goal : d.v >= goal);
      return `<button type="button" data-mxday="${esc(d.day)}" class="mx-hr${on ? " on" : ""}"><span>${esc(dayName(d.day))}</span><b>${nice(m, d.v)}<small> ${esc(m.unit)}</small></b>`
        + (goal && !m.line ? `<i><em style="width:${Math.min(100, Math.round(d.v / goal * 100))}%"></em></i>` : "") + "</button>";
    }).join("");
    return `<div class="mx-hread"><small>${esc(head)}</small><b>${nice(m, big)}<small> ${esc(m.unit)}</small></b><span>${esc(when)}${ser.unit === "day" ? "" : ` · a ${ser.unit} a bar`}</span></div>`
      + histChart(m, H.pts, goal)
      + (selected ? `<button type="button" class="mx-hdetails" data-mxday="${esc(selected.day)}">Details for ${esc(dayName(selected.day))} <span aria-hidden="true">›</span></button>` : "")
      + logBox(H.k)
      + `<div class="mx-hst">${stat("Average", nice(m, avg) + " " + esc(m.unit))}${stat(m.low ? "Lowest" : m.line ? "Highest" : "Best", nice(m, best) + " " + esc(m.unit))}`
      + stat("Logged", `${got.length} of ${ser.days.length} days`)
      + (hit != null ? stat("On target", plural(hit, "day")) : change != null ? stat("Change", (change > 0 ? "+" : "") + nice(m, change) + " " + esc(m.unit)) : stat("Goal", goal ? nice(m, goal) + " " + esc(m.unit) : "–"))
      + "</div>"
      + (goal ? `<p class="mx-hwp">The dashed line is your ${m.line ? "goal" : "target"}, ${nice(m, goal)} ${esc(m.unit)}.${hit != null ? " Green: target met." : ""}</p>` : "")
      + `<h4>Every day</h4>` + (list ? `<div class="mx-hl">${list}</div>` : `<p class="mx-hwp">No ${esc(m.name.toLowerCase())} logged in this time.</p>`)
      + (m.tools ? `<div class="mx-hgo">${m.tools.map(([o, t]) => `<button type="button" data-mxhgo="${o}">${esc(t)}</button>`).join("")}</div>` : "");
  }
  function histPaint() {
    const box = $(".mx-hist .mx-hb");
    if (!box) return;
    $(".mx-hist .mx-hseg").hidden = !!H.day;
    $(".mx-hist [data-mxback]").hidden = !H.day;
    box.innerHTML = histBody();
    $$(".mx-hist .mx-hseg button").forEach(b => b.classList.toggle("on", Number(b.dataset.mxhs) === H.span));
  }
  function histOpen(k, overview = false) {
    if (!HM[k]) return;
    H.k = k; H.sel = -1; H.day = ""; H.request++; H.logs = []; HL.halves = null; HL.q = null;
    closeHow(true);
    if (HM[k].log) post({ log: { ask: true } });
    const h = `<div class="mx-how mx-hist" role="dialog" aria-modal="true" aria-label="${esc(HM[k].name)} over time"><div class="mx-howb" data-mxclose></div><section class="mx-hows">`
      + `<div class="mx-howh"><button type="button" data-mxback hidden>‹ History</button><h3>${esc(HM[k].name)}</h3><button type="button" class="mx-howx" data-mxclose aria-label="Close">${IC.plus}</button></div>`
      + `<div class="mx-hseg" role="tablist">${SPANS.map(([n, t]) => `<button type="button" role="tab" data-mxhs="${n}"${n === H.span ? ' class="on"' : ""}>${t}</button>`).join("")}</div>`
      + `<div class="mx-hb"><div class="mx-hnone">Loading…</div></div></section></div>`;
    document.body.insertAdjacentHTML("beforeend", h);
    const el = document.body.lastElementChild;
    requestAnimationFrame(() => el.classList.add("on"));
    histFirst().then(() => {
      if (!el.isConnected || el.inert) return;
      const latest = histSeries(HM[k]).days.filter(d => d.v != null).at(-1);
      if (!overview && latest && (!HM[k].log || latest.day === today())) showDay(latest.day);
      else histPaint();
      if (!H.span) histAll().then(() => { if (el.isConnected && !el.inert) histPaint(); });
    });
  }
  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest(".mx-hist [data-mxday],.mx-hist [data-mxback]");
    if (btn) {
      e.preventDefault();
      if (btn.dataset.mxday) return showDay(btn.dataset.mxday);
      const day = H.day;
      H.day = ""; H.request++; H.logs = [];
      histPaint();
      $(".mx-hist .mx-hows").scrollTop = H.scroll;
      const target = $$(".mx-hist [data-mxday]").find(b => b.dataset.mxday === day);
      if (target) target.focus({ preventScroll: true });
      return;
    }
    const s = e.target.closest && e.target.closest(".mx-hist [data-mxhs]");
    if (s) {
      e.preventDefault();
      H.span = Number(s.dataset.mxhs); H.sel = -1;
      store.set("mx.hspan", H.span);
      post({ vibrate: 6 });
      if (!H.span && !HD.end) { histPaint(); histAll().then(histPaint); } else histPaint();
      return;
    }
    const lg = e.target.closest && e.target.closest(".mx-hist [data-mxlog], .mx-hist [data-mxmoon], .mx-hist [data-mxq]");
    if (lg) {
      e.preventDefault();
      const d = lg.dataset;
      if (d.mxmoon) { const i = Number(d.mxmoon); HL.halves = HL.halves === i ? i - 1 : i; if (!HL.halves) HL.halves = 1; post({ vibrate: 4 }); return histPaint(); }
      if (d.mxq) { const q = Number(d.mxq); HL.q = HL.q === q ? 0 : q; post({ vibrate: 4 }); return histPaint(); }
      post({ vibrate: d.undo ? 6 : 10 });
      if (d.mxlog === "water") post({ log: d.undo ? { kind: "water", undo: true } : { kind: "water", ml: Number(d.ml) || 250 } });
      else if (d.mxlog === "sleep") post({ log: d.undo ? { kind: "sleep", undo: true } : { kind: "sleep", hours: HL.halves / 2, quality: HL.q || 0 } });
      return;
    }
    const g = e.target.closest && e.target.closest(".mx-hist [data-mxhgo]");
    if (g) { e.preventDefault(); closeHow(); post({ vibrate: 8 }); post({ open: g.dataset.mxhgo }); }
  }, true);
  const histPick = e => {
    const svg = e.target.closest && e.target.closest(".mx-hist .mx-hc");
    if (!svg || !H.pts.length) return;
    const t = e.touches ? e.touches[0] : e, r = svg.getBoundingClientRect();
    const i = clamp(Math.floor(((t.clientX - r.left) / r.width) * H.pts.length), 0, H.pts.length - 1);
    const pick = H.pts[i].v == null ? -1 : i;
    if (H.day) {
      if (e.type !== "click") return;
      if (pick >= 0 && H.pts[pick].n === 1 && H.pts[pick].day !== H.day) showDay(H.pts[pick].day);
      return;
    }
    if (pick === H.sel) return;
    H.sel = pick;
    if (pick >= 0) post({ vibrate: 4 });
    histPaint();
  };
  document.addEventListener("touchstart", histPick, { passive: true });
  document.addEventListener("touchmove", histPick, { passive: true });
  document.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest(".mx-hist .mx-hb")) return;
    if (e.target.closest(".mx-hc")) return histPick(e);
    if (!H.day && H.sel >= 0 && !e.target.closest("button")) { H.sel = -1; histPaint(); }
  });
  let restAt = 0;
  setInterval(() => {
    if (!inApp() || document.hidden) return;
    fullSync();
    const gm = document.getElementById("lifeGymMin"), mm = document.getElementById("mxGymMin");
    if (gm && mm && mm.textContent !== gm.textContent.trim()) mm.textContent = gm.textContent.trim();
    const box = document.getElementById("lifeRest"), t = document.getElementById("lifeRestT");
    if (!box || !t || box.classList.contains("over")) return;
    const m = /(\d+):(\d\d)/.exec(t.textContent || "");
    if (!m) return;
    const secs = +m[1] * 60 + +m[2], end = Date.now() + secs * 1000;
    if (secs < 2 || Math.abs(end - restAt) < 2500) return;
    restAt = end;
    post({ rest: secs });
  }, 1000);
  document.addEventListener("click", e => {
    if (!inApp() || !e.target.closest || !e.target.closest('#uiLife [data-g="rest"][data-d="0"]')) return;
    restAt = 0;
    post({ rest: 0 });
  }, true);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('[data-mx="gmin"], [data-mx="live"]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    gymShut = b.dataset.mx === "gmin";
    post({ vibrate: 8 });
    fullSync();
    const page = document.getElementById("uiPage");
    if (page && !gymShut) page.scrollTop = 0;
  }, true);
  document.addEventListener("click", e => {
    if (!inApp() || !e.target.closest || !e.target.closest('#uiLife [data-g="in"]')) return;
    e.preventDefault();
    e.stopPropagation();
    post({ vibrate: 8 });
    post({ open: "gymstart" });
  }, true);
  document.addEventListener("click", e => {
    if (!inApp() || document.documentElement.dataset.tab !== "health" || !e.target.closest || !e.target.closest("#uiPage")) return;
    const k = histKey(e.target);
    if (!k) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    post({ vibrate: 8 });
    histOpen(k, !!e.target.closest("[data-mxhist]"));
  }, true);
  document.addEventListener("click", e => {
    const g = inApp() && e.target.closest && e.target.closest("[data-mxgym]");
    if (!g) return;
    e.preventDefault();
    e.stopPropagation();
    post({ vibrate: 8 });
    post({ open: g.dataset.mxgym === "start" ? "gymstart" : g.dataset.mxgym === "live" ? "gymlive" : "gym" });
  }, true);
  document.addEventListener("click", e => {
    const hw = e.target.closest("[data-mxhow], [data-mxclose]");
    if (hw) { e.preventDefault(); return hw.dataset.mxhow ? howXP() : closeHow(); }
    const b = e.target.closest("[data-mxgo], [data-mxtool], [data-mxopen]");
    if (!b) return;
    e.preventDefault();
    if (b.dataset.mxtool !== undefined) return post({ open: b.dataset.mxtool ? "tools/" + b.dataset.mxtool : "tools" });
    if (b.dataset.mxopen) return post({ open: b.dataset.mxopen });
    const go = b.dataset.mxgo;
    if (go === "in") { const gin = $('#uiLife [data-g="in"]'); if (gin) gin.click(); return; }
    if (window.MooUI && MooUI.tab) MooUI.tab(go);
  }, true);

  (() => {
    let y0 = null, box = null, pulled = 0;
    const tip = document.createElement("div");
    tip.className = "mx-ptr";
    tip.innerHTML = '<i></i>';
    const scroller = t => t.closest("#uiPage, #chatList");
    addEventListener("touchstart", e => {
      if (document.documentElement.classList.contains("ios-sv-open") || e.touches.length !== 1) return;
      const s = scroller(e.target);
      if (!s || s.scrollTop > 0) return;
      box = s; y0 = e.touches[0].clientY; pulled = 0;
    }, { passive: true });
    addEventListener("touchmove", e => {
      if (y0 == null || !box) return;
      const dy = e.touches[0].clientY - y0;
      if (dy <= 0 || box.scrollTop > 0) { pulled = 0; tip.style.opacity = 0; return; }
      pulled = Math.min(110, dy * 0.55);
      if (!tip.isConnected) document.body.appendChild(tip);
      tip.style.opacity = String(Math.min(1, pulled / 72));
      tip.style.transform = `translate(-50%, ${pulled - 40}px) rotate(${pulled * 4}deg)`;
      tip.classList.toggle("go", pulled >= 72);
    }, { passive: true });
    addEventListener("touchend", () => {
      if (y0 == null) return;
      const go = pulled >= 72, s = box;
      y0 = null; box = null; pulled = 0;
      if (!go) { tip.style.opacity = 0; return; }
      tip.classList.add("spin");
      post({ vibrate: 12 });
      load(true).then(() => {
        try {
          if (s && s.id === "chatList") { if (window.MooUI && MooUI.check) MooUI.check(); }
          else if (window.MooUI && MooUI.route) MooUI.route();
        } catch (_) {}
        soon();
        setTimeout(() => { tip.classList.remove("spin", "go"); tip.style.opacity = 0; }, 350);
      });
    });
  })();

  window.MooMX = { load, paint, journalRead, game: () => D.game };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watch); else watch();
})();
