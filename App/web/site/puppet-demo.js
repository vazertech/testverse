import { Puppet, AmpDriver, SimDriver, MOOD_FACE, FILTERS, TOUCH } from "./puppet.js?v=35";
import { FACE, FRONT_FACE } from "./desk-photo.js?v=32";

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const puppet = new Puppet($("puppet"), { framing: q.get("framing") || "bust", body: q.get("body") || "still" });
const amp = new AmpDriver(puppet), sim = new SimDriver(puppet);
const FACE_NAMES = {};
let following = !q.get("look") && !q.get("t");

function chip(parent, label, onclick, cls = "") {
  const b = document.createElement("button");
  b.innerHTML = label; b.className = cls; b.onclick = onclick; parent.appendChild(b); return b;
}

function at(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const now = new Date(), p = {};
  for (const x of new Intl.DateTimeFormat("en-GB", { timeZone: puppet.tz, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(now)) p[x.type] = +x.value;
  const local = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute);
  const off = local - Math.floor(now.getTime() / 60000) * 60000;
  return new Date(Date.UTC(p.year, p.month - 1, p.day, h, m) - off);
}

async function apply() {
  const opts = { rain: $("rain").checked, festival: $("festival").checked };
  let pick;
  if (following) pick = await puppet.followClock(opts);
  else {
    clearTimeout(puppet.clockT);
    pick = $("look").value && !$("look").dataset.auto ? { look: $("look").value, slot: "picked", filter: null }
      : puppet.lookFor(at($("time").value), opts);
    puppet.slot = pick.slot;
    await puppet.setLook(pick.look, { filter: pick.filter });
  }
  $("look").value = pick.look;
  $("clock").classList.toggle("on", following);
}

function status() {
  const L = puppet.look;
  if (!L) return;
  const al = L.meta.align, flt = puppet.filterFor(L, puppet.filterOverride === undefined ? puppet.slotFilter : puppet.filterOverride);
  $("status").innerHTML = [
    `look <b>${L.id}</b> ${L.meta.file.slice(4, -4)}`, `slot <b>${puppet.slot || "-"}</b>`, `filter <b>${flt || "none"}</b>`,
    `face <b>${puppet.expr}</b> ${FACE_NAMES[puppet.expr] || ""}`,
    `view <b>${puppet.turning ? "turning" : puppet.view}</b>${puppet.engaged ? " (he talks)" : ""}`, `fit ${al.kept}/7, tilt ${al.tilt}°`, `${puppet.stats.fps} fps`,
  ].join(" · ");
  for (const b of document.querySelectorAll("#faces button")) b.classList.toggle("on", b.dataset.id === puppet.expr);
}

async function main() {
  await puppet.init();
  const fronts = new Set(Object.values(puppet.plan.views || {}));
  for (const id of puppet.index.looks) {
    if (fronts.has(id)) continue;
    const o = document.createElement("option");
    o.value = id; const what = puppet.plan.looks?.[id]?.what || puppet.plan.scene_looks?.[id] || "";
    o.textContent = `${id} ${what}`; $("look").appendChild(o);
  }
  for (const f of Object.keys(FILTERS)) { const o = document.createElement("option"); o.value = f; o.textContent = "filter: " + f; $("filter").appendChild(o); }
  const now = new Intl.DateTimeFormat("en-GB", { timeZone: puppet.tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
  $("time").value = q.get("t") || now;
  if (q.get("look")) $("look").value = q.get("look"); else $("look").dataset.auto = "1";
  $("framing").value = puppet.framing;
  $("clock").onclick = () => { following = true; $("look").dataset.auto = "1"; $("time").value = now; apply(); };
  $("time").onchange = () => { following = false; $("look").dataset.auto = "1"; apply(); };
  $("look").onchange = () => { following = false; delete $("look").dataset.auto; apply(); };
  $("turn").value = puppet.turnStyle;
  $("turn").onchange = () => { puppet.turnStyle = $("turn").value; };
  $("rain").onchange = $("festival").onchange = apply;
  $("filter").onchange = () => { const v = $("filter").value; puppet.setFilter(v === "slot" ? undefined : v === "none" ? null : v); };
  $("framing").onchange = () => { puppet.framing = $("framing").value; };

  await apply();
  for (const [id, f] of Object.entries(puppet.look.meta.faces)) FACE_NAMES[id] = f.name.replace(/-/g, " ");
  for (const [id, name] of Object.entries(FACE_NAMES)) {
    if (id === "F01" || id === "F02") continue;
    const b = chip($("faces"), `<small>${id.slice(1)}</small>${name.replace(/^viseme /, "")}`, () => puppet.setExpression(id));
    b.dataset.id = id;
  }
  for (const [tag, id] of Object.entries(MOOD_FACE)) chip($("moods"), tag, () => puppet.setExpression(id));
  for (const n of new Set([...Object.keys(FRONT_FACE), ...Object.keys(FACE)])) {
    chip($("desk"), n, () => {
      puppet.engage(n === "listening" || n === "thinking");
      puppet.setExpression((puppet.frontOf(puppet.home) && FRONT_FACE[n]) || FACE[n]);
    });
  }
  const eng = chip($("moods"), "he talks", () => { puppet.engage(!puppet.engaged); eng.classList.toggle("on", puppet.engaged); });

  $("sim").onclick = () => sim.start(6);
  $("mic").onclick = async () => {
    if (amp.mic) { amp.detachMic(); $("mic").classList.remove("on"); return; }
    try { await amp.attachMic(); $("mic").classList.add("on"); } catch (e) { $("mic").textContent = "mic blocked"; }
  };
  amp.attachElement($("audio"));
  $("file").onchange = () => {
    const f = $("file").files[0]; if (!f) return;
    const a = $("audio"); a.hidden = false; a.src = URL.createObjectURL(f); a.play();
  };

  for (const [id, m] of Object.entries(puppet.moments)) chip($("moments"), m.name.replace(/-/g, " "), () => puppet.playMoment(id));
  for (const k of ["hearts", "zzz", "question", "sparkles", "sweat", "anger", "blush"]) chip($("overlays"), k, () => puppet.addOverlay(k));
  $("auto").onchange = () => { puppet.autoOverlay = $("auto").checked; };
  $("puppet").addEventListener("click", (e) => {
    const part = puppet.touchAt(e.clientX, e.clientY);
    if (part && TOUCH[part]) puppet.react(part);
  });

  setInterval(status, 500);
  window.puppet = puppet;
}

main().catch((e) => { $("status").textContent = "could not load the puppet assets: " + e.message; console.error(e); });
