import { Makeup } from "./makeup.js";

const CLOSE = { makeup: { V: .34, top: -.16, W: .30 }, tops: { V: .92, top: -.42, W: .78 }, bottoms: { V: 1.24, floor: .05, W: .84 }, feet: { V: .62, floor: .07, W: .74, t: .35 }, necklace: { V: .5, top: -.38, W: .38 }, earrings: { V: .34, top: -.19, W: .32, t: .75 }, head: { V: .36, top: -.15, W: .34 },
  bracelet: { V: .58, top: -.66, W: .56 }, nails: { V: .50, top: -.66, W: .5 } };
const HANDS = { bracelet: 1, nails: 1 };
const BODY = ["top", "over", "low", "belt"];
const PLAIN = { top: ["redtop", "croptop"], low: ["jeans", "pants"], off: [["croptop", "jeans"], ["croptop", "pants"], ["redtop", "pants"]] };
const LIKES = { sets: ["down", "peace", "hair"], tops: ["down", "peace"], bottoms: ["down"], feet: ["down"], necklace: ["touched"], earrings: ["hair"], head: ["cheeks", "hair"] };
const pick = a => a[Math.floor(Math.random() * a.length)];

export class Closet {
  constructor(momo, K) { Object.assign(this, { m: momo, K, makeup: Makeup.forBody(momo, K), shelves: [], P: null, on: new Set(), nails: momo.wr.choice.nails || "none", tab: "sets", busy: null, old: [], seq: 0, acting: null, open: false, why: "", top: "redtop", low: "jeans" }); }
  static last(K, W) {
    let c = {}; try { c = JSON.parse(K.get("kosmos.momo.wear") || "{}") || {}; } catch (_) {}
    const nails = W.nails?.[c.nails] ? c.nails : "none";
    if (Array.isArray(c.items)) {
      const items = c.items.filter(t => Object.hasOwn(W.items, t));
      const hide = Array.isArray(c.hide) ? c.hide : [];
      if (items.length || c.items.length === 0) return { items, hide, nails };
    }
    const o = { ...W.default }, items = []; if (!c.items) for (const s of W.slots) if (s.options.some(x => x.key === c[s.key]) && !(c[s.key] === "none" && s.key === "outfit")) o[s.key] = c[s.key];
    if (!["a", "a2"].includes(o.outfit)) o.inner = W.default.inner;
    for (const s of W.slots) for (const t of s.options.find(x => x.key === o[s.key])?.items || []) if (W.items[t] && !items.includes(t)) items.push(t);
    return { items, hide: [], nails };
  }
  async learn() {
    if (this.P) return; const d = JSON.parse(new TextDecoder().decode(await this.m.file("momo-pieces.json"))), W = this.m.cfg.wardrobe; if (this.P) return;
    this.shelves = d.shelves.filter(s => s.key !== "makeup").map(s => ({ ...s, options: s.options.filter(o => !o.items || o.items.every(t => W.items[t])) })); this.P = new Map(this.shelves.filter(s => s.key !== "sets" && s.key !== "nails").flatMap(s => s.options.map(o => [o.key, o])));
    this.K.post?.({ thumbs: d.thumbs }); const c = this.m.wr.choice, items = this.m.wr.worn(), hide = c.items && c.hide || [];
    this.on = new Set([...this.P.values()].filter(p => p.items.every(t => items.includes(t)) && !hide.includes(p.mesh)).map(p => p.key)); this.keep();
  }
  keep() { for (const k of this.on) { const h = this.P.get(k).has || []; if (h.includes("top") && !h.includes("low")) this.top = k; if (h.includes("low") && !h.includes("top")) this.low = k; } if (!this.worn({ key: "sets", options: this.shelves.find(s => s.key === "sets")?.options || [] }).length) this.mix = this.body(this.on); }
  body(on) { return [...on].filter(k => this.P.get(k).at.some(a => BODY.includes(a))); }
  worn(s) { if (s.key === "nails") return [this.nails]; if (s.key !== "sets") return s.options.filter(o => this.on.has(o.key)).map(o => o.key); const b = this.body(this.on).sort().join(); return s.options.filter(o => [...o.on].sort().join() === b).map(o => o.key); }
  state() {
    const slots = this.shelves.map(s => ({ key: s.key, name: s.name, need: false, on: this.worn(s), options: s.options.map(o => ({ key: o.key, name: o.name, color: o.color })) })), E = this.emotes();
    if (this.makeup) slots.push(this.makeup.shelf());
    if (this.m.moves?.D?.emotes) slots.push({ key: "emotes", name: "Poses", need: false, on: this.acting ? [this.acting] : [], options: E });
    const face = this.tab === "makeup" && this.makeup;
    const busy = face ? (face.busy ? "makeup." + face.busy : null) : this.busy;
    return { fit: this.m.wr?.fitStatus || "", held: !!this.m.moves?.em?.held, open: this.open, bare: !!this.bare, tab: this.tab, busy, why: face ? face.why : this.why, slots };
  }
  emotes() {
    const move = this.m.moves?.em;
    return move?.manual && move.e?.lower ? [{key:move.name, name:move.e.label}] : [];
  }
  library(clip) {
    if (!this.open || this.tab !== "emotes" || !this.m.ready) return;
    const key = this.m.moves?.installLibraryClip(clip);
    if (!key) { this.why = "This clip needs a newer rig."; this.K.tell?.(); return; }
    this.why = "";
    return this.act(key, clip.mode || (clip.hold ? "hold" : "once"));
  }
  playback(mode) {
    const E = this.m.moves?.em;
    if (!E?.manual || !E.e.library || !this.open || this.tab !== "emotes") return;
    E.loop = mode === "repeat";
    E.held = mode === "hold";
    if (E.held && E.t > E.e.keys[0].t + E.e.keys[0].hold) {
      return this.act(E.name, "hold");
    }
    this.K.tell?.();
  }
  release() {
    const M = this.m.moves;
    if (M?.em?.manual) {
      M.em.loop = M.em.held = false;
      M.ease();
      this.acting = null;
      this.K.tell?.();
    }
  }
  act(key, mode = "once") {
    const m = this.m; if (!m.ready || !m.moves?.D?.emotes?.[key]?.lower || key !== m.moves.libraryKey) return;
    if (this.tab !== "emotes") this.go("emotes");
    if (!m.talk.play(m.moves, key, performance.now(), { mirror: false }) || m.moves.em?.name !== key) return false;
    m.moves.em.manual = true;
    this.acting = key;
    this.playback(mode);
    return key;
  }

  enter(low) {
    const m = this.m; this.open = true; this.bare = false; this.why = ""; m.stage.enter(low); m.moves.ease(); this.go(this.tab = "sets");
    this.learn().catch(e => { console.warn("Momo: wardrobe", e); this.why = "Her clothes didn't load. Is Moo on?"; }).then(() => this.K.tell?.());
  }
  clear(on = !this.bare) { this.bare = on; this.K.tell?.(); }
  leave() { if (!this.open) return; this.release(); this.open = this.bare = false; this.m.stage.leave(); if (this.m.moves.st?.name === "clasp") this.m.moves.stance("easy", { time: 1.8 }); this.free(2); this.K.tell?.(); }
  go(tab) {
    if (tab !== "emotes") this.release();
    const c = CLOSE[tab], m = this.m, top = m.box.top + m.wr.lift; this.tab = tab; this.why = "";
    m.stage.toward(c ? { V: c.V, W: c.W, y: c.floor ? null : top + c.top, floor: c.floor, t: c.t || 0 } : null); if (!c) m.stage.v.t = Math.PI * 2 * Math.round(m.stage.v.t / (Math.PI * 2));
    m.moves.stance(HANDS[tab] ? "clasp" : "easy", { time: 1.6 }); this.K.tell?.();
  }

  has(on, what) { return [...on].some(k => this.P.get(k).has?.includes(what)); }
  add(on, key) { const p = this.P.get(key); for (const k of on) if (k !== key && this.P.get(k).at.some(a => p.at.includes(a))) on.delete(k); on.add(key); return on; }
  whole(on, gone = []) { for (const w of ["top", "low"]) if (!this.has(on, w)) this.add(on, gone.includes(this[w]) ? PLAIN[w].find(k => !gone.includes(k)) : this[w]); if (!this.has(on, "legs")) on.add("inner"); return on; }
  no(why) { this.why = why; this.K.tell?.(); }
  async wear(part, key) {
    if (part === "makeup") return this.makeup?.pick(key);
    const s = this.shelves.find(x => x.key === part), o = s?.options.find(x => x.key === key); if (!s || (!o && key !== "none")) return; let on = new Set(this.on), nails = this.nails;
    if (part === "nails") nails = key === nails ? "none" : key;
    else if (part === "sets") {
      const lit = this.worn(s);
      if (!o && !lit.length) return;

      for (const k of this.body(on)) on.delete(k);
      if (o && !lit.includes(key)) {
        for (const k of o.on) this.add(on, k);
      }
    } else if (o && !on.has(key)) {
      this.add(on, key);
    } else {
      for (const piece of o ? [o] : s.options) on.delete(piece.key);
    }
    await this.put(on, nails, part, key);
  }
  build(on, nails) { const P = [...on].map(k => this.P.get(k)), items = [...new Set(P.flatMap(p => p.items))]; return { items, hide: [...this.P.values()].filter(p => p.mesh && !on.has(p.key) && items.includes(p.items[0])).map(p => p.mesh), nails }; }
  async put(on, nails = this.nails, part = "", key = "") {
    const m = this.m, wr = m.wr, run = ++this.seq, was = [this.on, this.nails], more = [...on].some(k => !this.on.has(k)), next = this.build(on, nails); this.on = on; this.nails = nails; this.busy = part + "." + key; this.why = ""; this.K.tell?.();
    try {
      await Promise.all(next.items.map(t => wr.load(t))); if (run !== this.seq || m.wr !== wr) return;
      await wr.wear(next); m.contact.dress(); m.nodes.dress(); m.moves.solid?.dress(wr); m.shine = performance.now(); m.settle?.(); this.keep();
      this.K.set("kosmos.momo.wear", JSON.stringify(next));
      const act = (LIKES[part] || []).filter(n => m.talk.ok(n, performance.now(), 9)); m.feel.accent("smile", 1, performance.now() + 250); if (more && act.length && !m.moves.busy) setTimeout(() => { if (run === this.seq && m.ready) m.talk.play(m.moves, pick(act), performance.now()); }, 350);
      this.old = [...wr.worn(), ...this.old].filter((t, i, a) => a.indexOf(t) === i); this.free(6);
    } catch (e) { console.warn("Momo: wardrobe", e); if (run === this.seq) { [this.on, this.nails] = was; this.why = "That one didn't load. Is Moo on?"; } }
    if (run === this.seq) { this.busy = null; this.K.tell?.(); }
  }
  free(n) { const wr = this.m.wr, on = wr.worn(), off = this.old.filter(t => !on.includes(t) && t !== "jeans"); for (const t of off.slice(n)) { wr.drop(t); this.m.nodes.forget(t); } this.old = this.old.filter(t => wr.got[t]); }
  shuffle() {
    if (!this.P) return; const S = k => this.shelves.find(s => s.key === k)?.options || [], on = new Set(), desi = Math.random() < .25, some = (k, f, p = .7) => { const o = S(k).filter(f); if (o.length && Math.random() < p) this.add(on, pick(o).key); };
    if (Math.random() < .5) for (const k of pick(S("sets").filter(o => !this.worn({ key: "sets", options: S("sets") }).includes(o.key))).on) this.add(on, k); else { some("tops", () => true, 1); if (!this.has(on, "low")) some("bottoms", o => o.has?.includes("low"), 1); }
    on.add("inner"); const pairs = k => { for (const o of S(k)) if (o.desi) on.add(o.key); };
    if (desi) { pairs("necklace"); pairs("earrings"); pairs("bracelet"); on.add("tikka"); for (const o of S("feet")) if (o.desi) on.add(o.key); } else { some("necklace", o => !o.desi); some("earrings", o => !o.desi, .85); some("bracelet", o => !o.desi); some("feet", o => o.at.includes("footL") && !o.desi, 1); }
    for (const k of on) if (!this.P.has(k)) on.delete(k); this.go("sets"); return this.put(this.whole(on), pick([...S("nails").map(o => o.key), "none"]), "sets", "");
  }
  reset() { if (!this.P) return; const W = this.m.cfg.wardrobe, items = W.slots.flatMap(s => s.options.find(o => o.key === W.default[s.key])?.items || []); this.go("sets"); return this.put(new Set([...this.P.values()].filter(p => p.items.every(t => items.includes(t))).map(p => p.key)), "none", "sets", ""); }
  tick() {
    if (this.acting && this.m.moves?.em?.name !== this.acting) {
      this.acting = null;
      this.K.tell?.();
    }
  }
}
