import { clamp, smooth } from "./feel.js";

const TAU = Math.PI * 2, wrapPi = a => a - TAU * Math.round(a / TAU);
export const VIEWS = { face: { V: .66, top: .075 }, waist: { V: 1.16, top: .10 }, full: { V: 0, top: 0 } };

export class Stage {
  constructor(K) { this.K = K; this.v = this.read(); this.s = null; this.pts = new Map(); this.spin = 0; this.room = null; this.taps = []; }
  read() {
    let v = {}; try { v = JSON.parse(this.K.get("kosmos.momo.view") || "{}") || {}; } catch (_) {}
    const n = (x, a, b, d = 0) => (Number.isFinite(x) ? clamp(x, a, b) : d);
    const z = n(v.z, .2, 6, 1), k = Math.max(0, 1 - 1 / z);
    return { m: VIEWS[v.m] ? v.m : "waist", z, x: n(v.x, -.3 * k, .3 * k), y: n(v.y, -1.2 * k, 1.2 * k), t: n(v.t, -Math.PI, Math.PI) };
  }
  keep() { clearTimeout(this.saving); this.saving = setTimeout(() => { if (!this.room) this.K.set("kosmos.momo.view", JSON.stringify({ ...this.v, t: wrapPi(this.v.t) })); this.K.tell?.(); }, 400); }
  pick(m) { if (!VIEWS[m]) return; this.spin = 0; this.v = { m, z: 1, x: 0, y: 0, t: TAU * Math.round(this.v.t / TAU) }; this.keep(); }
  reset() { this.pick(this.v.m); }
  enter(low = .36) { if (!this.room) this.room = { back: { ...this.v }, low, at: null }; this.v = { m: "room", z: 1, x: 0, y: 0, t: TAU * Math.round(this.v.t / TAU) }; this.spin = 0; }
  leave() { if (!this.room) return; const b = this.room.back; this.room = null; this.spin = 0; this.v = { ...b, t: b.t + TAU * Math.round((this.v.t - b.t) / TAU) }; }
  toward(at) { if (this.room) { this.room.at = at; Object.assign(this.v, { z: 1, x: 0, y: 0 }); if (at && at.t !== undefined) this.v.t = at.t + TAU * Math.round((this.v.t - at.t) / TAU); this.spin = 0; } }

  base(top, asp) {
    if (this.v.m === "room") {
      const a = this.room?.at, low = this.room?.low || 0, all = Math.max(top + .17, .95 / asp * (1 - low)), V0 = a ? Math.max(a.V, a.W / asp * (1 - low)) : all, V = V0 / (1 - low);
      return [V, (a ? a.floor ? V0 / 2 - a.floor : a.y : top / 2 + .03) - V * low / 2];
    }
    const F = VIEWS[this.v.m] || VIEWS.waist;
    if (this.v.m === "full") { const V = this.fullHeight(top, asp); return [V, V * .474]; }
    const V = Math.max(F.V, F.V * .46 / asp * .9); return [V, top + F.top - V / 2];
  }
  fullHeight(top, asp) { return Math.max(top * 1.09, .78 / asp); }
  far(top, asp) {
    if (this.room) return this.room.pose ? Math.max(3, this.now?.V || 0, 3.1 / asp) : 2.9;
    return this.v.m === "full" ? this.fullHeight(top, asp) : Math.max(top * .82, .61 / asp);
  }
  frame(cam, head, top, dt, now = false) {
    const asp = cam.aspect || .46, v = this.v, held = this.pts.size > 0, [V0, cy0] = this.base(top, asp);
    if (!held && Math.abs(this.spin) > .02) { v.t += this.spin * dt; this.spin *= Math.exp(-dt / .45); if (Math.abs(this.spin) <= .02) this.keep(); }
    const far = this.far(top, asp);
    if (!this.room) v.z = Math.max(v.z, V0 / far);
    const V = V0 / v.z, up = smooth((1.3 - V) / .7);
    const wide = !this.room && far > V0 ? clamp((V - V0) / (far - V0), 0, 1) : 0;
    const cy = cy0 + v.y + wide * (top - .414 * far - cy0);
    const to = { V, px: v.x, cy, t: v.t, far: this.room ? far : this.fullHeight(top, asp), cz: 0, pitch: Math.atan(.02) };
    const pose = this.room?.pose, mix = pose?.weight || 0;
    let focus = head.x * (.35 + .5 * up);
    if (mix > 0) {
      const a = poseFrame(pose, v.t, asp, this.room.low, cam.fov);
      focus += (a.x - focus) * mix;
      to.cy += (a.y + v.y - to.cy) * mix;
      to.cz = a.z * mix;
      to.pitch += (a.pitch - to.pitch) * mix;
      to.V += (a.V / v.z - to.V) * mix;
      to.far = Math.max(to.far, to.V);
    }
    const s = this.s || (this.s = { x: head.x * .6, ...to }), k = now ? 1 : 1 - Math.exp(-dt / (held ? .045 : .16));
    s.x += (focus - s.x) * (now || mix > 0 ? k : 1 - Math.exp(-dt / .9));
    for (const n in to) s[n] += (to[n] - s[n]) * k;
    const D = s.V / 2 / Math.tan(cam.fov * Math.PI / 360), c = Math.cos(s.t), q = Math.sin(s.t), x = s.x + c * s.px, z = s.cz - q * s.px;
    cam.position.set(x + q * D, s.cy + D * Math.tan(s.pitch), z + c * D); cam.lookAt(x, s.cy, z);
    this.now = { V: s.V, asp, t: wrapPi(s.t), D, px: s.px + c * s.x, cy: s.cy, far: s.far };
  }
  hold(top) {
    const v = this.v, asp = this.now?.asp || .46, [V0, cy0] = this.base(top, asp);
    v.z = clamp(v.z, V0 / this.far(top, asp), V0 / .24); const V = V0 / v.z, w = Math.max(.12, .30 - V * asp * .12);
    v.x = clamp(v.x, -w, w); v.y = clamp(cy0 + v.y, Math.min(.35, cy0), Math.max(top - .03, cy0)) - cy0;
    if (!this.room) { const k = Math.max(0, V0 - V) / 2; v.x = clamp(v.x, -k * asp, k * asp); v.y = clamp(v.y, -k, k); }
  }

  bind({ on, top, tap, twice, down }) {
    const px = () => (this.now ? this.now.V / innerHeight : .001), P = this.pts;
    const two = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
    const mine = e => e.isTrusted !== false && on(e), stop = e => { e.stopImmediatePropagation(); e.preventDefault(); };
    addEventListener("pointerdown", e => {
      if (!mine(e) || (e.button !== undefined && e.button > 0)) return; stop(e);
      if (P.size >= 2) return;
      down?.(); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.spin = 0;
      if (P.size === 1) this.one = { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp || performance.now(), moved: false, vx: 0, t: performance.now() };
      else { this.g = { ...two(), turn: 0, slide: 0, mode: "" }; if (this.one) this.one.moved = true; }
    }, true);
    addEventListener("pointermove", e => {
      const p = P.get(e.pointerId); if (!p) return; stop(e);
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; const v = this.v, m = px(), H = top();
      if (P.size === 1) {
        const o = this.one; if (!o || o.id !== e.pointerId) return;
        if (!o.moved) { if (Math.hypot(p.x - o.x, p.y - o.y) < 9) return; o.moved = true; return; }
        const t = performance.now(), dt = Math.max(4, t - o.t); o.t = t; v.t -= dx * .0105; o.vx += (-dx * .0105 / dt * 1000 - o.vx) * .4;
        if (this.room) { v.y += dy * m; this.hold(H); }
        return;
      }
      const g = this.g, n = two(); if (!g) return;
      const z0 = v.z, call = !this.room, turn = call ? 0 : wrapPi(n.a - g.a), r = n.d / g.d, mx = call ? 0 : n.x - g.x, my = call ? 0 : n.y - g.y; g.turn += turn; g.slide += mx; g.grow = (g.grow || 1) * r;
      if (!g.mode && (Math.abs(g.turn) > .14 || Math.abs(g.slide) > 26)) g.mode = Math.abs(Math.log(g.grow)) > .16 ? "zoom" : "turn";
      else if (!g.mode && Math.abs(Math.log(g.grow)) > .10) g.mode = "zoom";
      v.z *= r; this.hold(H); const V1 = m * innerHeight, V2 = V1 * z0 / v.z, k = (V1 - V2) / innerHeight;
      if (g.mode !== "turn") { v.x += (n.x - innerWidth / 2) * k - mx * m; v.y += -(n.y - innerHeight / 2) * k + my * m; }
      else { v.t += -turn * 1.15 - mx * .0075; v.y += my * m; }
      this.hold(H); Object.assign(g, n);
    }, true);
    const end = e => {
      if (!P.delete(e.pointerId)) return; stop(e);
      const o = this.one;
      if (!P.size) {
        if (o && !o.moved && e.type === "pointerup") {
          const t = e.timeStamp || performance.now(), l = this.last, gap = this.room ? 300 : 320; this.last = { t, x: e.clientX, y: e.clientY };
          if (l && t - l.t < gap && Math.hypot(l.x - e.clientX, l.y - e.clientY) < 40) { this.last = null; clearTimeout(this.wait); twice(); }
          else { clearTimeout(this.wait); const x = e.clientX, y = e.clientY, long = t - o.at > 600; this.wait = setTimeout(() => tap(x, y, long), gap + 10); }
        } else if (o && Math.abs(o.vx) > .6 && performance.now() - o.t < 60) this.spin = clamp(o.vx, -9, 9);
        this.one = this.g = null; this.keep();
      } else { this.g = null; const [id, q] = [...P.entries()][0]; this.one = { id, x: q.x, y: q.y, at: 0, moved: true, vx: 0, t: performance.now() }; }
    };
    for (const t of ["pointerup", "pointercancel"]) addEventListener(t, end, true);
    for (const t of ["blur", "pagehide"]) addEventListener(t, () => { P.clear(); this.one = this.g = null; });
  }
}

export function poseFrame(pose, angle, aspect, low, fov) {
  const pitch = .02 + pose.seated * .18 + pose.lying * .61;
  const c = Math.cos(angle), s = Math.sin(angle), cp = Math.cos(pitch), sp = Math.sin(pitch);
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const p of pose.points) {
    const x = c * p.x - s * p.z, z = s * p.x + c * p.z;
    const y = cp * p.y - sp * z, depth = cp * z + sp * p.y;
    const r = p.r + .035;
    x0 = Math.min(x0, x-r); x1 = Math.max(x1, x+r);
    y0 = Math.min(y0, y-r); y1 = Math.max(y1, y+r);
    z0 = Math.min(z0, depth-r); z1 = Math.max(z1, depth+r);
  }
  const high = .165, free = Math.max(.32,1 - high - low);
  const V = Math.max((x1-x0) / (aspect * .91), (y1-y0) / free) + (z1-z0) * Math.tan(fov * Math.PI / 360);
  const x = (x0+x1)/2, y = (y0+y1)/2 - (low-high)*V/2, z = (z0+z1)/2;
  const depth = cp*z - sp*y;
  return { V, x:c*x+s*depth, y:cp*y+sp*z, z:-s*x+c*depth, pitch };
}
