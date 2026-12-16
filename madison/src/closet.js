const DEG = Math.PI / 180;
const CLOSE = { shoes: { V: .62, floor: .07, W: .74, t: .35 }, anklets: { V: .46, floor: .07, W: .66, t: .35 }, necklace: { V: .5, top: -.38, W: .38 }, earrings: { V: .34, top: -.19, W: .32, t: .75 }, head: { V: .36, top: -.15, W: .34 },
  bracelet: { V: .58, top: -.66, W: .56 }, nails: { V: .50, top: -.66, W: .5 } };
const HANDS = { bracelet: 1, nails: 1 };
const SHORT = new Set(["b", "c", "d", "e"]);
const LIKES = { outfit: ["down", "peace", "hair"], shoes: ["down"], necklace: ["touched"], earrings: ["hair"], bracelet: [], head: ["cheeks", "hair"], anklets: ["down"], nails: [] };

export class Closet {
  constructor(momo, K) { this.m = momo; this.K = K; this.slots = (momo.cfg.wardrobe.closet || []).map(s => (s.key === "nails" ? { ...s, options: s.options.filter(o => o.key !== "natural") } : s)); this.choice = { ...momo.wr.choice }; this.tab = "outfit"; this.busy = null; this.old = []; this.seq = 0; this.open = false; this.why = ""; }
  static last(K, W) {
    let c = {}; try { c = JSON.parse(K.get("kosmos.momo.wear") || "{}") || {}; } catch (_) {}
    const o = { ...W.default }; for (const s of W.closet || []) if (s.options.some(x => x.key === c[s.key]) || (c[s.key] === "none" && s.key !== "outfit")) o[s.key] = c[s.key];
    if (SHORT.has(o.outfit)) o.inner = W.default.inner; return o;
  }
  state() { return { open: this.open, bare: !!this.bare, tab: this.tab, busy: this.busy, why: this.why, slots: this.slots, choice: Object.fromEntries(this.slots.map(s => [s.key, s.options.some(o => o.key === this.choice[s.key]) ? this.choice[s.key] : "none"])) }; }

  enter(low) {
    const m = this.m; this.open = true; this.bare = false; this.why = ""; m.stage.enter(low); m.moves.ease(); this.go(this.tab = "outfit");
    if (!this.sent) { this.sent = true; m.file("momo-thumbs.json").then(b => this.K.post?.({ thumbs: JSON.parse(new TextDecoder().decode(b)) })).catch(() => { this.sent = false; }); }
  }
  clear(on = !this.bare) { this.bare = on; this.K.tell?.(); }
  leave() { if (!this.open) return; this.open = this.bare = false; this.m.stage.leave(); if (this.m.moves.st?.name === "clasp") this.m.moves.stance("easy", { time: 1.8 }); this.free(1); this.K.tell?.(); }
  go(tab) {
    const c = CLOSE[tab], m = this.m, top = m.box.top; this.tab = tab; this.why = "";
    m.stage.toward(c ? { V: c.V, W: c.W, y: c.floor ? null : top + c.top, floor: c.floor, t: c.t || 0 } : null); if (!c) m.stage.v.t = Math.PI * 2 * Math.round(m.stage.v.t / (Math.PI * 2));
    m.moves.stance(HANDS[tab] ? "clasp" : "easy", { time: 1.6 }); this.K.tell?.();
  }
  async wear(part, key) {
    const s = this.slots.find(x => x.key === part); if (!s) return;
    if (key !== "none" && !s.options.some(o => o.key === key)) return;
    if (key === "none" && part === "outfit") return;
    if (key === "none" && part === "inner" && SHORT.has(this.choice.outfit)) { this.why = "Stays on under a skirt"; return this.K.tell?.(); }
    const next = { ...this.choice, [part]: key };
    if (part === "anklets" && key !== "none") next.shoes = "none";
    if (part === "shoes" && key !== "none") next.anklets = "none";
    await this.put(next, part, key);
  }
  async put(next, part, key) {
    const m = this.m, wr = m.wr, run = ++this.seq, was = { ...this.choice }; if (SHORT.has(next.outfit)) next.inner = this.m.cfg.wardrobe.default.inner; this.choice = next; this.busy = part + "." + key; this.why = ""; this.K.tell?.();
    try {
      await Promise.all(wr.worn({ ...wr.choice, ...next }).map(t => wr.load(t))); if (run !== this.seq || m.wr !== wr) return;
      await wr.wear(next); m.contact.dress(); m.nodes.dress(); m.shine = performance.now(); m.settle?.();
      this.K.set("kosmos.momo.wear", JSON.stringify(Object.fromEntries(this.slots.map(s => [s.key, next[s.key] || "none"]))));
      const act = (LIKES[part] || []).filter(n => m.talk.ok(n, performance.now(), 9)); m.feel.accent("smile", 1, performance.now() + 250); if (key !== "none" && act.length && !m.moves.busy) setTimeout(() => { if (run === this.seq && m.ready) m.talk.play(m.moves, act[Math.floor(Math.random() * act.length)], performance.now()); }, 350);
      this.old = [...Object.keys(wr.got).filter(t => wr.worn().includes(t)), ...this.old].filter((t, i, a) => a.indexOf(t) === i); this.free(3);
    } catch (e) { console.warn("Momo: wardrobe", e); if (run === this.seq) { this.choice = was; this.why = "That one didn't load. Is Moo on?"; } }
    if (run === this.seq) { this.busy = null; this.K.tell?.(); }
  }
  free(n) { const on = this.m.wr.worn(), off = this.old.filter(t => !on.includes(t)); for (const t of off.slice(n)) this.m.wr.drop(t); this.old = this.old.filter(t => this.m.wr.got[t]); }
  shuffle() {
    const r = a => a[Math.floor(Math.random() * a.length)], S = k => (this.slots.find(s => s.key === k)?.options || []).map(o => o.key), next = { ...this.choice }, desi = Math.random() < .25;
    next.outfit = r(S("outfit").filter(k => k !== this.choice.outfit)); next.nails = r([...S("nails"), "none"]);
    for (const k of ["necklace", "earrings", "bracelet", "head", "anklets"]) { const o = S(k), west = o.filter(x => !["indian", "tikka", "nath", "jhumar", "tikka_nath", "all"].includes(x)); next[k] = desi ? (k === "head" ? "tikka" : o.includes("indian") ? "indian" : "none") : west.length && Math.random() < .7 ? r(west) : "none"; }
    next.shoes = desi ? "none" : r(S("shoes")); this.go("outfit"); return this.put(next, "outfit", next.outfit);
  }
  reset() { this.go("outfit"); return this.put({ ...this.m.cfg.wardrobe.default }, "outfit", this.m.cfg.wardrobe.default.outfit); }
  tick() {}
}
