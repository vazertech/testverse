"use strict";
(function () {
  const $ = id => document.getElementById(id);
  let data = null, timer = null, estTimer = null, estSeq = 0;

  function store(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  const theme = store("moo-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  function api(path, body) {
    const o = { credentials: "same-origin", cache: "no-store" };
    if (body !== undefined) { o.method = "POST"; o.headers = { "Content-Type": "application/json" }; o.body = JSON.stringify(body); }
    return fetch(path, o).then(r => r.json().catch(() => ({})).then(j => {
      if (r.status === 401) { location.replace("/login"); throw new Error("signed out"); }
      if (!r.ok) throw new Error(j.detail || ("error " + r.status));
      return j;
    }));
  }

  function say(id, text, how) {
    const m = $(id);
    m.textContent = text;
    m.classList.toggle("bad", how === "bad");
    m.classList.toggle("good", how === "good");
  }

  const num = (x, d) => (x === null || x === undefined || x === "") ? null : Number(Number(x).toFixed(d === undefined ? 1 : d));
  const fmt = (x, d) => { const n = num(x, d); return n === null ? "" : n.toLocaleString(); };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function dayLabel(iso, today) {
    if (iso === today) return "Today";
    const d = new Date(iso + "T12:00:00"), t = new Date(today + "T12:00:00");
    const diff = Math.round((d - t) / 86400000);
    if (diff === 1) return "Tomorrow";
    if (diff === -1) return "Yesterday";
    return WD[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  }

  const KINDS = [["meal", "Meal"], ["workout", "Gym"], ["sleep", "Sleep"], ["water", "Water"], ["weight", "Weight"],
                 ["work", "Work"], ["mood", "Mood"], ["steps", "Steps"], ["symptom", "Symptom"], ["note", "Note"]];

  function mealNow() {
    const h = new Date().getHours();
    return h < 6 ? "snack" : h < 11 ? "breakfast" : h < 16 ? "lunch" : h < 19 ? "snack" : "dinner";
  }

  const FIELDS = {
    meal: [{ name: "meal", label: "Which meal", type: "select", options: [["breakfast", "Breakfast"], ["lunch", "Lunch"], ["snack", "Snack"], ["dinner", "Dinner"]], value: mealNow },
           { name: "text", label: "What you ate", type: "area", full: true, ph: "2 roti, dal, sabzi, a katori of dahi", est: true },
           { name: "kcal", label: "kcal", opt: "if you know", type: "number", min: 0, max: 5000 },
           { name: "protein", label: "Protein (g)", opt: "if you know", type: "number", min: 0, max: 300 }],
    workout: [{ name: "text", label: "What you did", type: "text", full: true, ph: "Chest day, or a 30 min run" },
              { name: "minutes", label: "Minutes", type: "number", min: 1, max: 600 }],
    sleep: [{ name: "bed", label: "Slept at", type: "time" }, { name: "wake", label: "Woke at", type: "time" },
            { name: "hours", label: "Or hours", opt: "instead", type: "number", min: 0, max: 16, step: 0.25 },
            { name: "quality", label: "How well", type: "scale", full: true, words: ["Bad", "", "OK", "", "Great"] }],
    water: [{ name: "quick", label: "Add", type: "quick", full: true, items: [[1, "+1 glass"], [2, "+2 glasses"], [4, "+1 litre"]] },
            { name: "liters", label: "Or litres", type: "number", min: 0, max: 5, step: 0.1 }],
    weight: [{ name: "kg", label: "Weight (kg)", type: "number", min: 30, max: 250, step: 0.1 }],
    work: [{ name: "start", label: "Started", type: "time" }, { name: "end", label: "Stopped", type: "time" },
           { name: "hours", label: "Or hours", opt: "instead", type: "number", min: 0, max: 20, step: 0.25 }],
    mood: [{ name: "mood", label: "Mood", type: "scale", full: true, words: ["Low", "", "OK", "", "Great"] },
           { name: "energy", label: "Energy", type: "scale", full: true, words: ["Drained", "", "OK", "", "Full"] },
           { name: "stress", label: "Stress", type: "scale", full: true, words: ["Calm", "", "Some", "", "A lot"] },
           { name: "text", label: "Anything else", opt: "(optional)", type: "text", full: true }],
    steps: [{ name: "steps", label: "Steps", type: "number", min: 0, max: 100000 }],
    symptom: [{ name: "text", label: "What you feel", type: "area", full: true, ph: "Headache since morning, a sore knee…" }],
    note: [{ name: "text", label: "Note", type: "area", full: true, ph: "Anything about today's body or routine" }],
  };

  function kind() { return (document.querySelector('input[name="kind"]:checked') || {}).value || "meal"; }

  function buildKinds() {
    const box = $("kinds");
    KINDS.forEach(([k, label], i) => {
      const l = el("label"), r = el("input");
      r.type = "radio"; r.name = "kind"; r.value = k; if (!i) r.checked = true;
      r.addEventListener("change", buildFields);
      l.append(r, el("span", null, label));
      box.appendChild(l);
    });
  }

  function buildFields() {
    const box = $("fields");
    box.textContent = "";
    say("msg", "");
    FIELDS[kind()].forEach(f => {
      const w = el("div", "field" + (f.full ? " full" : ""));
      const id = "f_" + f.name;
      const lab = el("label", "lbl", f.label + " ");
      lab.htmlFor = id;
      if (f.opt) lab.appendChild(el("span", "opt", f.opt));
      w.appendChild(lab);
      let input;
      if (f.type === "area") { input = el("textarea"); input.rows = 3; }
      else if (f.type === "select") {
        input = el("select");
        f.options.forEach(([v, t]) => { const o = el("option", null, t); o.value = v; input.appendChild(o); });
        input.value = typeof f.value === "function" ? f.value() : (f.value || f.options[0][0]);
      } else if (f.type === "scale") {
        input = el("div", "scale"); input.setAttribute("role", "radiogroup"); input.setAttribute("aria-label", f.label);
        for (let n = 1; n <= 5; n++) {
          const l = el("label"), r = el("input");
          r.type = "radio"; r.name = id; r.value = String(n);
          l.title = f.words[n - 1] || String(n);
          l.append(r, el("span", null, f.words[n - 1] ? n + " " + f.words[n - 1] : String(n)));
          input.appendChild(l);
        }
        lab.removeAttribute("for");
      } else if (f.type === "quick") {
        input = el("div", "quick");
        f.items.forEach(([g, t]) => {
          const b = el("button", "small", t); b.type = "button";
          b.addEventListener("click", () => send({ kind: "water", text: "", data: { glasses: g } }));
          input.appendChild(b);
        });
        lab.removeAttribute("for");
      } else {
        input = el("input");
        input.type = f.type === "number" ? "number" : f.type === "time" ? "time" : "text";
        if (f.type === "number") { input.inputMode = "decimal"; input.min = f.min; input.max = f.max; input.step = f.step || 1; }
        if (f.type === "text") { input.maxLength = 600; input.autocomplete = "off"; }
      }
      if (f.ph) input.placeholder = f.ph;
      input.id = id;
      w.appendChild(input);
      if (f.est) {
        const e = el("div", "est"); e.id = "est"; w.appendChild(e);
        input.addEventListener("input", () => { clearTimeout(estTimer); estTimer = setTimeout(estimate, 350); });
      }
      box.appendChild(w);
    });
  }

  function estimate() {
    const t = ($("f_text") || {}).value || "", seq = ++estSeq, e = $("est");
    if (!e) return;
    if (!t.trim()) { e.textContent = ""; return; }
    api("/api/health/estimate", { text: t }).then(j => {
      if (seq !== estSeq || !$("est")) return;
      if (!j.items || !j.items.length) { e.textContent = "No food I know yet: add kcal yourself if you like."; return; }
      let s = "≈ " + j.kcal.toLocaleString() + " kcal · " + j.protein + " g protein · " + j.carbs + " g carbs · " +
        j.fat + " g fat (" +
        j.items.map(i => (i.qty !== 1 ? i.qty + " × " : "") + i.food).join(", ") + ")";
      if (j.unknown && j.unknown.length) s += " · not counted: " + j.unknown.join(", ");
      e.textContent = s;
    }).catch(() => {});
  }

  function value(f) {
    const id = "f_" + f.name;
    if (f.type === "scale") { const r = document.querySelector('input[name="' + id + '"]:checked'); return r ? r.value : ""; }
    if (f.type === "quick") return "";
    const i = $(id);
    return i ? i.value.trim() : "";
  }

  function send(body) {
    const at = $("at").value;
    if (at) body.at = at.replace("T", " ");
    $("go").disabled = true;
    return api("/api/health/log", body)
      .then(() => {
        say("msg", "Logged.", "good");
        buildFields();
        say("msg", "Logged.", "good");
        $("at").value = "";
        load();
      })
      .catch(e => say("msg", e.message, "bad"))
      .finally(() => { $("go").disabled = false; });
  }

  function submit(ev) {
    ev.preventDefault();
    const k = kind(), body = { kind: k, text: "", data: {} };
    FIELDS[k].forEach(f => {
      const v = value(f);
      if (f.name === "text") body.text = v;
      else if (v !== "") body.data[f.name] = f.type === "number" || f.type === "scale" ? Number(v) : v;
    });
    send(body);
  }

  function tile(k, v, s, ratio, low) {
    const t = el("div", "tile" + (v === null ? " empty" : "") + (low ? " low" : ""));
    t.append(el("div", "k", k), el("div", "v", v === null ? "—" : v));
    if (s) t.appendChild(el("div", "s", s));
    if (ratio !== null && ratio !== undefined && v !== null) {
      const m = el("div", "meter"), i = el("i");
      i.style.width = Math.max(2, Math.min(100, Math.round(ratio * 100))) + "%";
      m.appendChild(i); t.appendChild(m);
    }
    return t;
  }

  const GYM = { done: "Done", rest: "Rest day", missed: "Missed", moved: "Moved", skipped: "Skipped" };

  function showToday(d) {
    const r = d.row, t = d.targets, box = $("tiles");
    box.textContent = "";
    const hour = new Date().getHours(), late = hour >= 18 || hour < 6;
    box.appendChild(tile("Sleep", r.sleep_h !== null ? fmt(r.sleep_h, 2) + " h" : null,
      t.sleep_h ? "goal " + fmt(t.sleep_h) + " h" : "", t.sleep_h && r.sleep_h !== null ? r.sleep_h / t.sleep_h : null,
      r.sleep_h !== null && t.sleep_h && r.sleep_h < t.sleep_h - 1));
    box.appendChild(tile("Food", r.kcal ? "~" + fmt(r.kcal, 0) + " kcal" : r.meals ? r.meals + (r.meals === 1 ? " meal" : " meals") : null,
      (r.meals ? r.meals + (r.meals === 1 ? " meal" : " meals") : "nothing yet") + (t.kcal ? " · of ~" + fmt(t.kcal, 0) : ""),
      t.kcal && r.kcal ? r.kcal / t.kcal : null, late && t.kcal && r.kcal && r.kcal < 0.65 * t.kcal));
    box.appendChild(tile("Protein", r.protein_g !== null ? "~" + fmt(r.protein_g, 0) + " g" : null,
      t.protein_g ? "of " + t.protein_g + " g" : "", t.protein_g && r.protein_g !== null ? r.protein_g / t.protein_g : null,
      late && t.protein_g && r.protein_g !== null && r.protein_g < 0.6 * t.protein_g));
    const ex = r.extra || {};
    box.appendChild(tile("Carbs", ex.carbs_g !== null && ex.carbs_g !== undefined ? "~" + fmt(ex.carbs_g, 0) + " g" : null,
      ex.fat_g !== null && ex.fat_g !== undefined ? "fat ~" + fmt(ex.fat_g, 0) + " g" : ""));
    box.appendChild(tile("Water", r.water_l !== null ? fmt(r.water_l) + " L" : null, t.water_l ? "of " + fmt(t.water_l) + " L" : "",
      t.water_l && r.water_l !== null ? r.water_l / t.water_l : null, late && t.water_l && r.water_l !== null && r.water_l < 0.5 * t.water_l));
    const sess = d.plan.filter(p => p.day === d.day && p.status !== "missed" && p.status !== "moved");
    const s0 = sess[0] || {};
    box.appendChild(tile("Gym", r.workout === "planned" ? s0.name || "Planned" : GYM[r.workout] || null,
      r.workout === "planned" ? "planned today" : [s0.name, r.workout_min ? r.workout_min + " min" : ""].filter(Boolean).join(" · ")));
    box.appendChild(tile("Work", r.work_h !== null ? fmt(r.work_h, 2) + " h" : null, ""));
    const kg = r.weight_kg !== null ? r.weight_kg : d.profile.weight_kg;
    box.appendChild(tile("Weight", kg ? fmt(kg) + " kg" : null, [r.weight_kg === null && kg ? "from your profile" : "",
      d.profile.goal_weight_kg ? "goal " + fmt(d.profile.goal_weight_kg) + " kg" : ""].filter(Boolean).join(" · ")));
    box.appendChild(tile("Steps", r.steps !== null ? fmt(r.steps, 0) : null, ""));
    const fl = $("flags");
    fl.textContent = "";
    (r.flags || []).forEach(f => fl.appendChild(el("li", f.level, f.text)));
    const now = new Date(d.day + "T12:00:00");
    $("dayLine").textContent = now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }) +
      ". Food, sleep, gym and work. Moo reads this.";
  }

  const KIND_LABEL = Object.fromEntries(KINDS);

  function entryMeta(e) {
    const x = e.data || {}, b = [];
    if (e.kind === "meal") {
      if (x.meal) b.push(x.meal);
      if (x.kcal !== undefined) b.push((x.kcal_est ? "~" : "") + x.kcal + " kcal");
      if (x.protein !== undefined) b.push((x.protein_est ? "~" : "") + x.protein + " g protein");
      if (x.carbs !== undefined) b.push((x.carbs_est ? "~" : "") + x.carbs + " g carbs");
      if (x.fat !== undefined) b.push((x.fat_est ? "~" : "") + x.fat + " g fat");
      if (x.unknown && x.unknown.length) b.push("not counted: " + x.unknown.join(", "));
    } else if (e.kind === "sleep") {
      b.push(x.hours + " h"); if (x.bed) b.push(x.bed + " to " + x.wake); if (x.quality) b.push("quality " + x.quality + "/5");
    } else if (e.kind === "water") b.push(x.liters + " L");
    else if (e.kind === "weight") b.push(x.kg + " kg");
    else if (e.kind === "work") { b.push(x.hours + " h"); if (x.start) b.push(x.start + " to " + x.end); }
    else if (e.kind === "workout") { if (x.minutes) b.push(x.minutes + " min"); }
    else if (e.kind === "mood") ["mood", "energy", "stress"].forEach(k => { if (x[k]) b.push(k + " " + x[k] + "/5"); });
    else if (e.kind === "steps") b.push(Number(x.steps).toLocaleString() + " steps");
    else if (e.kind === "symptom" && x.red) b.push("see a doctor");
    if (e.source !== "page") b.push("from " + e.source);
    return b.join(" · ");
  }

  function showEntries(list) {
    const ul = $("entries");
    ul.textContent = "";
    if (!list.length) { ul.appendChild(el("li", "empty", "Nothing logged today yet.")); return; }
    list.slice().reverse().forEach(e => {
      const li = el("li");
      li.appendChild(el("span", "when", e.at.slice(11, 16)));
      const m = el("div", "main");
      m.append(el("div", "t", KIND_LABEL[e.kind] + (e.text ? ": " + e.text : "")), el("div", "m", entryMeta(e)));
      li.appendChild(m);
      const b = el("button", "small", "Undo"); b.type = "button";
      b.addEventListener("click", () => {
        if (!confirm("Remove this entry?")) return;
        b.disabled = true;
        api("/api/health/log/" + e.id + "/undo", {}).then(load).catch(err => { b.disabled = false; alert(err.message); });
      });
      const a = el("div", "acts"); a.appendChild(b);
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  const STATUS = { planned: "planned", done: "done", missed: "missed", moved: "moved", skipped: "skipped" };

  function act(p, action, extra) {
    return api("/api/health/plan/" + p.id, Object.assign({ action: action }, extra || {})).then(load)
      .catch(err => alert(err.message));
  }

  function showPlan(d) {
    const ul = $("plan");
    ul.textContent = "";
    const rt = d.routine || {}, names = Object.keys(rt), turn = (d.cycle || []).map(String);
    const SLOT = { full_a: "Full body A", full_b: "Full body B", upper_c: "Upper body C" };
    const cap = s => s[0].toUpperCase() + s.slice(1);
    $("routine").textContent = turn.length ? (names.length ? names.map(cap).join(" · ") + ": " : "") + turn.join(", ") + " in turn"
      : names.length ? names.map(k => cap(k) + " " + (SLOT[rt[k]] || cap(rt[k]))).join(" · ") : "no gym days set";
    const rows = d.plan.filter(p => p.day >= d.day || p.status !== "planned");
    if (!rows.length) { ul.appendChild(el("li", "empty", "No sessions yet. Set your gym days in Your body and goals.")); return; }
    rows.forEach(p => {
      const li = el("li", p.day === d.day ? "today" : "");
      li.appendChild(el("span", "day", dayLabel(p.day, d.day)));
      const m = el("div", "main"), t = el("div", "t");
      t.append(el("span", "badge " + p.status, STATUS[p.status] || p.status), document.createTextNode(p.name));
      m.append(t, el("div", "m", [p.focus, p.minutes ? p.minutes + " min" : "", p.note].filter(Boolean).join(" · ")));
      if (p.exercises && p.exercises.length) {
        const det = el("details"), sum = el("summary", null, "Exercises"), list = el("ul");
        p.exercises.forEach(x => list.appendChild(el("li", null, x)));
        det.append(sum, list); m.appendChild(det);
      }
      li.appendChild(m);
      const a = el("div", "acts");
      const btn = (label, fn) => { const b = el("button", "small", label); b.type = "button"; b.addEventListener("click", () => { b.disabled = true; fn(); }); a.appendChild(b); };
      if (p.status === "planned" && p.day <= d.day) btn("Done", () => act(p, "done"));
      if (p.status === "planned") btn("Move on", () => act(p, "move"));
      if (p.status === "planned") btn("Skip", () => act(p, "skip"));
      if ((p.status === "done" || p.status === "skipped") && p.day >= d.day) btn("Undo", () => act(p, "undo"));
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  const COLS = [["day", "Day"], ["sleep_h", "Sleep h"], ["meals", "Meals"], ["kcal", "kcal"], ["protein_g", "Protein g"],
                ["water_l", "Water L"], ["workout", "Gym"], ["work_h", "Work h"], ["weight_kg", "kg"], ["steps", "Steps"], ["flags", "Flags"]];
  const WARN_COL = { sleep_h: ["sleep_short", "sleep_very_short", "sleep_debt"], meals: ["no_meal", "one_meal"], kcal: ["low_kcal"],
                     protein_g: ["low_protein"], water_l: ["low_water"], workout: ["missed_gym"], work_h: ["long_work"], weight_kg: ["weight_jump"] };

  function showTable(d) {
    const tb = $("days");
    tb.textContent = "";
    const head = el("tr");
    COLS.forEach(([, h]) => head.appendChild(el("th", null, h)));
    const th = el("thead"); th.appendChild(head); tb.appendChild(th);
    const body = el("tbody");
    d.table.forEach(r => {
      const tr = el("tr", r.day === d.day ? "today" : "");
      const codes = {}; (r.flags || []).forEach(f => { codes[f.code] = f.level; });
      COLS.forEach(([k]) => {
        let v = r[k], cls = "";
        if (k === "day") v = dayLabel(r.day, d.day);
        else if (k === "flags") {
          const n = (r.flags || []).filter(f => f.level !== "info").length;
          v = n ? String(n) : "";
          if ((r.flags || []).some(f => f.level === "alert")) cls = "a"; else if (n) cls = "w";
        } else if (k === "workout") v = r.empty ? "" : (v === "rest" ? "rest" : v || "");
        else if (v === null || v === undefined) v = "";
        else v = fmt(v, k === "sleep_h" || k === "work_h" ? 2 : k === "water_l" || k === "weight_kg" ? 1 : 0);
        if (!cls && WARN_COL[k]) {
          const lv = WARN_COL[k].map(c => codes[c]).filter(Boolean);
          if (lv.includes("alert")) cls = "a"; else if (lv.includes("warn")) cls = "w";
        }
        const td = el("td", (cls || "") + (v === "" ? " none" : ""), v === "" ? "—" : v);
        if (k !== "day" && k !== "flags" && r.flags && r.flags.length && cls) td.title = r.flags.map(f => f.text).join("\n");
        if (k === "flags" && r.flags && r.flags.length) td.title = r.flags.map(f => f.text).join("\n");
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    tb.appendChild(body);
  }

  const PROF = [
    { k: "birthday", label: "Birthday", type: "date", lock: true },
    { k: "age", label: "Age", type: "number", min: 10, max: 100, lock: true },
    { k: "sex", label: "Sex", type: "select", options: [["", "—"], ["male", "Male"], ["female", "Female"], ["other", "Other"]], lock: true },
    { k: "height_cm", label: "Height (cm)", type: "number", min: 100, max: 230, lock: true },
    { k: "weight_kg", label: "Weight (kg)", type: "number", min: 30, max: 250, step: 0.1 },
    { k: "goal_weight_kg", label: "Goal weight (kg)", type: "number", min: 30, max: 250, step: 0.1 },
    { k: "goal", label: "Goal", type: "select", options: [["fitness", "Get fitter"], ["lose_fat", "Lose fat"], ["build_muscle", "Build muscle"], ["recomp", "Lose fat, keep muscle"], ["maintain", "Stay as I am"]] },
    { k: "activity", label: "Day job", type: "select", options: [["desk", "Desk, sitting most of the day"], ["light", "On my feet some"], ["active", "On my feet a lot"]] },
    { k: "diet", label: "Diet", type: "select", options: [["", "—"], ["veg", "Vegetarian"], ["eggetarian", "Veg + eggs"], ["nonveg", "Non-veg"], ["vegan", "Vegan"]] },
    { k: "sleep_target_h", label: "Sleep goal (h)", type: "number", min: 4, max: 12, step: 0.5 },
    { k: "gym_days", label: "Gym days", type: "days", full: true },
    { k: "gym_time", label: "Gym time", type: "time" },
    { k: "session_min", label: "Session (min)", type: "number", min: 15, max: 180 },
    { k: "water_target_l", label: "Water goal (L)", type: "number", min: 0.5, max: 8, step: 0.1 },
    { k: "work_start", label: "Work starts", type: "time" },
    { k: "work_end", label: "Work ends", type: "time" },
    { k: "first_meal_by", label: "First meal by", type: "time" },
    { k: "kcal_target", label: "kcal a day", opt: "auto if empty", type: "number", min: 1000, max: 5000 },
    { k: "protein_target_g", label: "Protein a day (g)", opt: "auto if empty", type: "number", min: 20, max: 400 },
    { k: "allergies", label: "Allergies", type: "text", max: 200, full: true },
    { k: "conditions", label: "Health conditions", type: "text", max: 300, full: true },
    { k: "injuries", label: "Injuries or pain to work around", type: "text", max: 300, full: true },
    { k: "meds", label: "Medicines", type: "text", max: 200, full: true },
    { k: "notes", label: "Anything else Moo should know about your body", type: "area", max: 600, full: true },
  ];
  const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  let profBuilt = false;

  function buildProfile(p) {
    const f = $("profForm"), locked = p.locked || [];
    f.textContent = "";
    const names = { birthday: "birthday", age: "age", sex: "sex", height_cm: "height" };
    f.appendChild(el("p", "hint full", locked.length
      ? "Saved and locked: your " + locked.map(k => names[k]).join(", ") + ". They stay in Moo's database and aren't shown here."
      : "Birthday, age, sex and height are asked once: when you save them they're locked and not shown again."));
    PROF.forEach(x => {
      if (x.lock && locked.includes(x.k)) return;
      const w = el("div", "field" + (x.full ? " full" : "") + (x.type === "area" ? " full" : ""));
      const id = "p_" + x.k, lab = el("label", "lbl", x.label + " ");
      lab.htmlFor = id;
      if (x.opt) lab.appendChild(el("span", "opt", x.opt));
      w.appendChild(lab);
      let input;
      if (x.type === "select") {
        input = el("select");
        x.options.forEach(([v, t]) => { const o = el("option", null, t); o.value = v; input.appendChild(o); });
        input.value = p[x.k] || "";
      } else if (x.type === "days") {
        input = el("div", "days-pick"); input.setAttribute("role", "group"); input.setAttribute("aria-label", x.label);
        const on = String(p.gym_days || "").split(",");
        DAYS.forEach(dd => {
          const l = el("label"), c = el("input");
          c.type = "checkbox"; c.value = dd; c.checked = on.includes(dd); c.name = "gymday";
          l.append(c, el("span", null, dd[0].toUpperCase() + dd.slice(1)));
          input.appendChild(l);
        });
        lab.removeAttribute("for");
      } else if (x.type === "area") {
        input = el("textarea"); input.rows = 3; input.maxLength = x.max; input.value = p[x.k] || "";
      } else {
        input = el("input");
        input.type = x.type;
        if (x.type === "number") { input.inputMode = "decimal"; input.min = x.min; input.max = x.max; input.step = x.step || 1; }
        if (x.type === "text") { input.maxLength = x.max; input.autocomplete = "off"; }
        input.value = p[x.k] === undefined || p[x.k] === null ? "" : p[x.k];
      }
      input.id = id;
      w.appendChild(input);
      f.appendChild(w);
    });
    const b = el("button", "full", "Save"); b.type = "submit"; b.id = "profGo";
    f.appendChild(b);
    profBuilt = true;
  }

  function showTargets(d) {
    const t = d.targets, bits = [];
    if (!t.kcal) { $("targets").textContent = "Fill in your age, height and weight for your daily kcal and protein."; return; }
    bits.push("~" + t.kcal.toLocaleString() + " kcal a day (" + t.kcal_why + ")");
    if (t.protein_g) bits.push(t.protein_g + " g protein");
    if (t.water_l) bits.push(t.water_l + " L water");
    if (t.sleep_h) bits.push(t.sleep_h + " h sleep");
    $("targets").textContent = "Your day: " + bits.join(", ") + ".";
  }

  function saveProfile(ev) {
    ev.preventDefault();
    const body = {};
    PROF.forEach(x => {
      if (x.type === "days") body[x.k] = Array.from(document.querySelectorAll('input[name="gymday"]:checked')).map(c => c.value).join(",");
      else if ($("p_" + x.k)) body[x.k] = $("p_" + x.k).value.trim();
    });
    if (!body.gym_days) { say("profMsg", "Pick at least one gym day.", "bad"); return; }
    $("profGo").disabled = true;
    api("/api/health/profile", body)
      .then(() => { say("profMsg", "Saved. Your targets and plan are updated.", "good"); profBuilt = false; load(); })
      .catch(e => say("profMsg", e.message, "bad"))
      .finally(() => { const b = $("profGo"); if (b) b.disabled = false; });
  }

  function show(d) {
    data = d;
    showToday(d);
    showEntries(d.entries || []);
    showPlan(d);
    showTable(d);
    showTargets(d);
    if (!profBuilt) {
      buildProfile(d.profile);
      const lk = d.profile.locked || [];
      if (!lk.includes("age") || !lk.includes("height_cm") || !d.profile.weight_kg || location.hash === "#profile") $("profBox").open = true;
      if (location.hash === "#profile") $("profBox").scrollIntoView({ block: "start" });
    }
    $("state").textContent = "";
  }

  function load() {
    clearTimeout(timer);
    return api("/api/health")
      .then(show)
      .catch(e => { if (e.message !== "signed out") $("state").textContent = "Moo can't be reached right now"; })
      .finally(() => { timer = setTimeout(load, 300000); });
  }

  function fromHash() {
    const k = location.hash.slice(1), r = k && document.querySelector('input[name="kind"][value="' + k.replace(/[^a-z]/g, "") + '"]');
    if (!r) return;
    r.checked = true;
    buildFields();
    $("logForm").scrollIntoView({ block: "start" });
  }

  buildKinds();
  buildFields();
  fromHash();
  window.addEventListener("hashchange", () => { fromHash(); if (location.hash === "#profile" && $("profBox")) { $("profBox").open = true; $("profBox").scrollIntoView({ block: "start" }); } });
  $("logForm").addEventListener("submit", submit);
  $("profForm").addEventListener("submit", saveProfile);
  load();
})();
