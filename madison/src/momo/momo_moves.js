import * as THREE from "three";
import { settlePose } from "./pose_support.js";
import { LimbContacts } from "./momo_limbs.js";

const DEG = Math.PI / 180, Q = THREE.Quaternion, V = THREE.Vector3;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smoother = u => { u = clamp(u); return clamp(u * u * u * (u * (6 * u - 15) + 10)); };
const soft = u => { const s = smoother(u); return 1 - Math.pow(1 - s, 1.25); };
const bump = u => (u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u) ** 2);
const drift = (t, s, f = 1) => (Math.sin(t * .61 * f + s * 1.7) + .6 * Math.sin(t * 1.13 * f + s * 3.1) + .35 * Math.sin(t * 2.03 * f + s * 5.3)) / 1.95;

const PARTS = [
  [/^(hip|pelvis)$/, "hips", 0], [/^spine1/, "torso", .02], [/^spine2/, "torso", .04], [/^spine3/, "torso", .06], [/^spine4/, "torso", .08],
  [/^neck/, "head", .08], [/^head$/, "head", .1], [/_shoulder$/, "arm", .05], [/_upperarm/, "arm", .07], [/_forearm/, "arm", .12],
  [/_hand$/, "arm", .18], [/metacarpal|thumb|index|mid|ring|pinky/, "fingers", .22],
];
const LAG = .24, LEAD = { clasp: "R", cross: "R" };
const swapSide = n => (/^[lr]_/.test(n) ? (n[0] === "l" ? "r" : "l") + n.slice(1) : n);

export class MomoMoves {
  constructor(root, data, { face = null, skeleton = null, contact = null, seed = 7 } = {}) {
    this.limbs = new LimbContacts();
    this.root = root; this.D = data; this.face = face; this.give = contact ? .006 : 0; this.bust = contact && contact.surface(); this.contact = contact; this.thick = contact && contact.caps.filter(c => c.side === "L");
    if (!skeleton) root.traverse(o => { if (!skeleton && o.isSkinnedMesh && /Body/.test(o.name)) skeleton = o.skeleton; });
    const by = {}; for (const b of skeleton.bones) by[b.name] = b;
    const names = Object.keys(data.rest).filter(n => by[n]);
    const legs = ["l_thigh", "l_shin", "l_foot", "r_thigh", "r_shin", "r_foot"].filter(n => by[n]);
    const depth = b => { let d = 0; while (b.parent) { b = b.parent; d++; } return d; };
    this.order = [...names, ...legs].sort((a, b) => depth(by[a]) - depth(by[b]));
    this.legNames = this.order.filter(n => n === "hip" || n === "pelvis" || legs.includes(n));
    this.B = {};
    for (const n of this.order) {
      const b = by[n], p = PARTS.find(r => r[0].test(n)) || [0, "leg", 0];
      this.B[n] = { n, b, par: b.parent.name, part: p[1], lag: p[2], side: /^l_/.test(n) ? "L" : /^r_/.test(n) ? "R" : "",
                    rest: data.rest[n] ? new Q(...data.rest[n]).normalize() : b.quaternion.clone(), t: b.position.clone(), q: new Q(), w: new Q(), p: new V(), R: new Q(), P: new V() };
    }
    this.poses = {};
    for (const [k, p] of Object.entries(data.poses)) { const o = {}; for (const n of names) o[n] = new Q(...p[n]).normalize(); this.poses[k] = o; }
    for (const n of this.order) { const x = this.B[n], u = this.B[x.par]; x.q.copy(x.rest); this._fk(x, u); x.R.copy(x.w); x.P.copy(x.p); }
    this.leg = {};
    for (const s of ["l", "r"]) {
      const h = this.B[s + "_thigh"].P, k = this.B[s + "_shin"].P, a = this.B[s + "_foot"].P;
      const L = { a: h.distanceTo(k), b: k.distanceTo(a), foot: a.clone(), reach: h.distanceTo(a) * .9995 };
      L.f0 = this._legFrames(h, a, new V(0, 0, 1), L); this.leg[s] = L;
    }
    if (contact) { this.skinH = {}; for (const s of ["l", "r"]) this.skinH[s] = contact.hand(s).map(([p, b]) => { if (!this.B[b]) { const m = /^[lr]_(index|mid|ring|pinky)(metacarpal|\d)/.exec(b), k = m && s + "_" + m[1] + m[2]; b = this.B[k] ? k : s + "_hand"; } return [p, b]; }); }
    this.hipY = this.B.hip.P.y; this.rel = {}; this._torso();
    this.rnd = (() => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();
    this.t = 0; this.eye = null; this.shoes = {}; this.auto = true; this.energy = 1; this.mood = "soft"; this.extraFace = {}; this.extraTurn = {}; this.look = [0, 0]; this.talk = 0;
    this.em = null; this.queue = []; this.w = {}; this.blinkAt = 1.4; this.blinkT = -1;
    this.gz = { yaw: 0, pitch: 0, ty: 0, tp: 0, next: 4, hy: 0, hp: 0, vy: 0, vp: 0, k: 1 };
    this.lookNow = 1; this.offNow = [0, 0];
    this.st = null; this._setStance("easy", false, 0);
    this.nextStance = 16; this.nextFidget = 11;
  }

  _torso() {
    const Y0 = .8, DY = .02, NY = 30, NA = 36, r = new Float32Array(NY * NA), zmin = new Float32Array(NY).fill(9), zmax = new Float32Array(NY).fill(-9), pts = [], v = new V();
    this.root.updateMatrixWorld(true); const inv = this.root.matrixWorld.clone().invert(), m = new THREE.Matrix4();
    this.root.traverse(o => {
      if (!o.isSkinnedMesh || !/Body/.test(o.name)) return;
      const arm = o.skeleton.bones.map(b => /shoulder|arm|hand|carpal|thumb|index|mid|ring|pinky|neck|head|shin|foot|toe/.test(b.name)), si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight;
      m.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < si.count; i++) {
        let a = 0; for (let c = 0; c < 4; c++) if (arm[si.getComponent(i, c)]) a += sw.getComponent(i, c);
        if (a > .45) continue;
        o.getVertexPosition(i, v); v.applyMatrix4(m); const k = Math.floor((v.y - Y0) / DY); if (k < 0 || k >= NY) continue;
        pts.push([k, v.x, v.z]); zmin[k] = Math.min(zmin[k], v.z); zmax[k] = Math.max(zmax[k], v.z);
      }
    });
    const cz = Array.from(zmin, (a, k) => (a < 9 ? (a + zmax[k]) / 2 : 0));
    for (const [k, x, z] of pts) { const a = Math.atan2(x, z - cz[k]), j = ((Math.round(a / (2 * Math.PI) * NA) % NA) + NA) % NA, q = k * NA + j; r[q] = Math.max(r[q], Math.hypot(x, z - cz[k])); }
    for (let n = 0; n < 4; n++) for (let q = 0; q < r.length; q++) if (!r[q]) { const k = Math.floor(q / NA), j = q % NA, b = [r[k * NA + (j + 1) % NA], r[k * NA + (j + NA - 1) % NA]].filter(Boolean); if (b.length) r[q] = b.reduce((a, c) => a + c) / b.length; }
    this.tor = { Y0, DY, NY, NA, r, cz, top: 1.38 };
  }
  _round(y, ang) {
    const T = this.tor, fy = clamp((y - T.Y0) / T.DY - .5, 0, T.NY - 1.001), k = Math.floor(fy), ky = fy - k, fa = (((ang / (2 * Math.PI)) * T.NA) % T.NA + T.NA) % T.NA, j = Math.floor(fa), ka = fa - j, at = (a, c) => T.r[a * T.NA + (c % T.NA)];
    return [(at(k, j) * (1 - ka) + at(k, j + 1) * ka) * (1 - ky) + (at(k + 1, j) * (1 - ka) + at(k + 1, j + 1) * ka) * ky, T.cz[k] * (1 - ky) + T.cz[k + 1] * ky];
  }
  _around(way, side, s) {
    const c = this.B.spine4, y = way.a[2] + (way.e[2] - way.a[2]) * s, an = way.a[0] + (way.e[0] - way.a[0]) * s, [R, cz] = this._round(y, an), keep = .055 * bump(s * .5 + .0) + .03 * s;
    const r = Math.max(way.a[1] + (way.e[1] - way.a[1]) * s, (R + .03 + keep) * Math.min(1, s * 6));
    const own = c.w.clone().multiply(c.R.clone().invert()), p = new V(Math.sin(an) * r, y, Math.cos(an) * r + cz).sub(c.P).applyQuaternion(own).add(c.p);
    return { p, q: own.multiply(new Q().setFromAxisAngle(new V(0, 1, 0), an - way.a[0])).multiply(c.R).multiply(way.q) };
  }
  _turn(a, b, f, sg) {
    const d = b.clone().multiply(a.clone().invert()); if (d.w < 0) d.set(-d.x, -d.y, -d.z, -d.w); if (d.w < .8 && d.y * sg < 0) d.set(-d.x, -d.y, -d.z, -d.w);
    const ax = new V(d.x, d.y, d.z), n = ax.length(); if (n < 1e-5 || f <= 0) return a.clone();
    return new Q().setFromAxisAngle(ax.divideScalar(n), 2 * Math.atan2(n, d.w) * f).multiply(a);
  }
  _way(pose, side, mirror) {
    const c = this.B.spine4, at = (p, m) => { const v = this._touch(p, side, "spine4", m).p.clone().applyQuaternion(c.R).add(c.P), cz = this._round(v.y, 0)[1]; let a = Math.atan2(v.x, v.z - cz); if (side === "R" && a > Math.PI / 2) a -= 2 * Math.PI; if (side === "L" && a < -Math.PI / 2) a += 2 * Math.PI; return [a, Math.hypot(v.x, v.z - cz), v.y]; };
    return { a: at(pose, mirror), e: at("easy", false), q: this._touch(pose, side, "spine4", mirror).q.clone() };
  }
  _inside(p, rad, out) {
    const T = this.tor; let dep = 0, ws = 0; out.set(0, 0, 0);
    for (const [n, lo, hi] of [["spine4", 1.2, 9], ["spine2", 1.06, 1.2], ["pelvis", -9, 1.06]]) {
      const b = this.B[n], q = p.clone().sub(b.p).applyQuaternion(b.w.clone().invert()).applyQuaternion(b.R).add(b.P);
      const w = clamp((q.y - lo) / .05 + .5) * clamp((hi - q.y) / .05 + .5); if (w <= 0) continue; ws += w;
      const fy = clamp((q.y - T.Y0) / T.DY - .5, 0, T.NY - 1.001), k = Math.floor(fy), ky = fy - k, cz = T.cz[k] * (1 - ky) + T.cz[k + 1] * ky, dx = q.x, dz = q.z - cz;
      const fa = ((Math.atan2(dx, dz) / (2 * Math.PI) * T.NA) + T.NA) % T.NA, j = Math.floor(fa), ka = fa - j, at = (a, c) => T.r[a * T.NA + (c % T.NA)];
      const R = (at(k, j) * (1 - ka) + at(k, j + 1) * ka) * (1 - ky) + (at(k + 1, j) * (1 - ka) + at(k + 1, j + 1) * ka) * ky, rho = Math.hypot(dx, dz) || 1e-4;
      const d = (R + rad - rho) * clamp((T.top - q.y) / .06) * clamp((q.y - T.Y0) / .04); if (d <= 0) continue;
      dep += d * w; out.addScaledVector(new V(dx / rho, 0, dz / rho).applyQuaternion(b.R.clone().invert()).applyQuaternion(b.w), d * w);
    }
    if (ws > 0) { dep /= ws; out.divideScalar(ws); } return dep;
  }
  _swing(s, ang) {
    const U = this.B[s + "_upperarm"], F = this.B[s + "_forearm"], H = this.B[s + "_hand"], R = new Q().setFromAxisAngle(H.p.clone().sub(U.p).normalize(), ang), hw = H.w.clone();
    const fw = R.clone().multiply(F.w); U.q.copy(this.B[U.par].w.clone().invert().multiply(R.multiply(U.w))); let on = false;
    for (const n of this.order) { const x = this.B[n]; if (x === U) on = true; if (!on || x.side !== U.side || (x.part !== "arm" && x.part !== "fingers")) continue;
      if (x === F) x.q.copy(this.B[x.par].w.clone().invert().multiply(fw)); if (x === H) x.q.copy(this.B[x.par].w.clone().invert().multiply(hw)); this._fk(x, this.B[x.par]); }
  }
  _skirt(side) {
    const s = side === "L" ? "l" : "r", B = this.B, H = B[s + "_hand"], K = B[s + "_mid1"], E = B[s + "_mid3"], F = B[s + "_forearm"], o = new V(), p = new V(), rest = new V();
    const PT = [[H, K, 0, .022], [H, K, 1, .016], [E, E, 0, .01], [F, H, .7, .026], [F, H, .4, .03]], v = new V(), pe = B.pelvis, pq = pe.w.clone().multiply(pe.R.clone().invert()).invert(), pants = (this.contact && this.contact.pants) || [0, 0];
    for (let i = 0; i < 4; i++) {
      let top = 0, sum = 0; v.set(0, 0, 0);
      for (const [x, y, t, R] of PT) { p.lerpVectors(x.p, y.p, t); const py = pants[0] && rest.copy(p).sub(pe.p).applyQuaternion(pq).y + pe.P.y, R1 = R + pants[0] * clamp((pants[1] + .01 - py) / .03), d = this._inside(p, R1 + .012, o) - .012; if (o.lengthSq() < 1e-10) continue; const u = d - .004, k = .006, q = u <= -k ? 0 : u >= k ? u : (u + k) * (u + k) / (4 * k); if (q <= 0) continue; o.normalize(); v.addScaledVector(o, q * q); sum += q * q; top = Math.max(top, q); }
      if (top < .0005) break; v.divideScalar(sum); v.normalize().multiplyScalar(top); this._reach(side, { to: H.p.clone().add(v), hw: H.w.clone(), w: 1 }, 1);
    }
  }
  _clear(side, hold = 0) {
    const s = side === "L" ? "l" : "r", B = this.B, U = B[s + "_upperarm"], H = B[s + "_hand"], F = B[s + "_forearm"], K = B[s + "_mid1"], E = B[s + "_mid3"], o = new V(), p = new V(), ax = new V(), rad = new V(), tan = new V();
    const c = B.spine4, own = c.w.clone().multiply(c.R.clone().invert()), st = (this.off || (this.off = { L: { p: new V(), a: 0 }, R: { p: new V(), a: 0 } }))[side], h0 = H.p.clone();
    const mine = this.order.map(n => B[n]).filter(x => x.side === side && (x.part === "arm" || x.part === "fingers")), q0 = mine.map(x => x.q.clone());
    const put = (v, a) => { mine.forEach((x, i) => { x.q.copy(q0[i]); this._fk(x, B[x.par]); }); if (v.lengthSq() > 1e-9) this._reach(side, { to: h0.clone().add(v), w: 1 }, 1); if (Math.abs(a) > 1e-4) this._swing(s, a); };
    const v = st.p.clone().applyQuaternion(own), g = this.give; let a = st.a, worst = 0;
    const ARM = [[U, F, .5, .041, .5], [U, F, .72, .04, .72], [U, F, .92, .038, .92], [F, H, .12, .038, .88], [F, H, .3, .036, .7], [F, H, .5, .032, .5], [F, H, .72, .027, .28]], HAND = [[H, K, 0, .024], [H, K, 1, .018], [E, E, 0, .012]];
    const bu = this.bust, near = bu && bu.c && bu.c.distanceTo(F.p) < .42;
    const line = (x, y, a, b, r0, r1, k0, k1, lim) => ({ x, y, a, b, r0, r1, k0, k1, lim }), T = this.thick;
    const PRESS = near ? [line(U, F, .34, 1, T[0].r0, T[0].r1, .34, 1, g), line(F, H, 0, .5, T[1].r0, T[1].r1, 1, .5, g), line(F, H, .5, 1, T[2].r0, T[2].r1, .5, 0, g), line(H, K, 0, 1, .017, .0125, 0, 0, .002), line(K, E, 0, 1, .0095, .006, 0, 0, .001)] : [];
    v.multiplyScalar(.5); a *= .5;
    for (let i = 0; i < 6; i++) {
      put(v, a); worst = 0;
      ax.subVectors(H.p, U.p).normalize(); rad.subVectors(F.p, U.p); rad.addScaledVector(ax, -rad.dot(ax)); const r = rad.length(); tan.crossVectors(ax, rad).divideScalar(r || 1);
      let num = 0, den = 0, sum = 0; const w = new V();
      for (const [x, y, t, R, k] of ARM) { const d = this._inside(p.lerpVectors(x.p, y.p, t), R, o) - g; if (d > 0) { worst = Math.max(worst, d); num += d * d * o.dot(tan) * k; den += d * k * k; w.addScaledVector(o, d * d * (2 - k)); sum += d; } }
      for (const [x, y, t, R] of HAND) { const d = this._inside(p.lerpVectors(x.p, y.p, t), R, o); if (d > 0) { worst = Math.max(worst, d); w.addScaledVector(o, d * d); sum += d; } }
      for (const L of PRESS) {
        const A = L.x.p, dx = L.y.p.x - A.x, dy = L.y.p.y - A.y, dz = L.y.p.z - A.z, q = dx * dx + dy * dy + dz * dz; let deep = 0, kk = 0, ww = 0; o.set(0, 0, 0);
        for (const b of bu.pts) { const ex = b.w.x - A.x, ey = b.w.y - A.y, ez = b.w.z - A.z, t = clamp((ex * dx + ey * dy + ez * dz) / q, L.a, L.b), h = (t - L.a) / (L.b - L.a), fx = ex - dx * t, fy = ey - dy * t, fz = ez - dz * t, d = L.r0 + (L.r1 - L.r0) * h - Math.sqrt(fx * fx + fy * fy + fz * fz) - L.lim; if (d <= 0) continue; deep = Math.max(deep, d); o.addScaledVector(b.m, d * d); kk += d * d * (L.k0 + (L.k1 - L.k0) * h); ww += d * d; }
        if (!deep) continue; o.normalize(); kk /= ww; worst = Math.max(worst, deep); num += deep * deep * o.dot(tan) * kk; den += deep * kk * kk; w.addScaledVector(o, deep * deep * (2 - kk)); sum += deep;
      }
      if (worst < .0008) break;
      if (r > .05 && den > 0) a = clamp(a + clamp(num / den / r * 1.3, -.25, .25), -.85, .85);
      if (sum > 0) v.addScaledVector(w, (i < 2 && r > .05 ? .5 : 1.1) * (1 - hold) / sum);
    }
    v.applyQuaternion(own.clone().invert());
    const k = 1 - Math.exp(-this.dt / .07); st.p.add(v.sub(st.p).multiplyScalar(k).clampLength(0, .9 * this.dt)); st.a += clamp((a - st.a) * k, -4 * this.dt, 4 * this.dt);
    put(st.p.clone().applyQuaternion(own), st.a);
  }

  _apart() {
    const B = this.B; if (!this.contact) return; const C = this.arms || (this.arms = this.contact.caps.filter(x => B[x.b.name]).map(x => { const b = B[x.b.name], i = b.R.clone().invert(); return { n: x.b.name, side: x.side, r0: x.r0, r1: x.r1, a: x.lo.clone().sub(b.P).applyQuaternion(i), e: x.hi.clone().sub(b.P).applyQuaternion(i), A: new V(), E: new V() }; })), c = B.spine4, own = c.w.clone().multiply(c.R.clone().invert()), io = own.clone().invert(), st = this.gone || (this.gone = { L: new V(), R: new V() }), v = { L: st.L.clone().applyQuaternion(own).multiplyScalar(.6), R: st.R.clone().applyQuaternion(own).multiplyScalar(.6) };
    const D = {}; for (const s of ["L", "R"]) { const k = s === "L" ? "l" : "r"; D[s] = { h: B[k + "_hand"].p.clone(), m: this.order.map(n => B[n]).filter(x => x.side === s && (x.part === "arm" || x.part === "fingers")) }; D[s].q = D[s].m.map(x => x.q.clone()); }
    const put = (s, o) => { const d = D[s]; d.m.forEach((x, i) => { x.q.copy(d.q[i]); this._fk(x, B[x.par]); }); if (o.lengthSq() > 1e-9) this._reach(s, { to: d.h.clone().add(o), w: 1 }, 1); };
    const d1 = new V(), d2 = new V(), r = new V(), n = new V();
    for (let it = 0; it < 6; it++) {
      put("L", v.L); put("R", v.R); for (const x of C) { const b = B[x.n]; x.A.copy(x.a).applyQuaternion(b.w).add(b.p); x.E.copy(x.e).applyQuaternion(b.w).add(b.p); }
      let worst = 0; const mv = { L: new V(), R: new V() }, sum = { L: 0, R: 0 };
      for (const x of C) if (x.side === "L") for (const y of C) if (y.side === "R") {
        d1.subVectors(x.E, x.A); d2.subVectors(y.E, y.A); r.subVectors(x.A, y.A); const a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r), cc = d1.dot(r), b = d1.dot(d2), den = a * e - b * b; let s = den > 1e-12 ? clamp((b * f - cc * e) / den) : 0, t = (b * s + f) / e; if (t < 0) { t = 0; s = clamp(-cc / a); } else if (t > 1) { t = 1; s = clamp((b - cc) / a); }
        n.copy(r).addScaledVector(d1, s).addScaledVector(d2, -t); const l = n.length(), dep = x.r0 + (x.r1 - x.r0) * s + y.r0 + (y.r1 - y.r0) * t - l - .004; if (dep <= 0) continue; worst = Math.max(worst, dep); n.divideScalar(l || 1);
        const fx = x.n.includes("upper") ? 0 : 1, fy = y.n.includes("upper") ? 0 : 1; if (!fx && !fy) continue; const px = x.A.clone().addScaledVector(d1, s).sub(c.p).applyQuaternion(io), py = y.A.clone().addScaledVector(d2, t).sub(c.p).applyQuaternion(io), ox = n.clone().applyQuaternion(io).dot(new V(px.x * .3, 0, px.z).normalize()), w = fx && fy ? clamp(.5 + .6 * ox, .15, .85) : fx;
        mv.L.addScaledVector(n, dep * dep * w); sum.L += dep; mv.R.addScaledVector(n, -dep * dep * (1 - w)); sum.R += dep;
      }
      if (worst < .0008) break; for (const s of ["L", "R"]) if (sum[s] > 0) v[s].addScaledVector(mv[s], 1.15 / sum[s]);
    }
    const k = 1 - Math.exp(-this.dt / .07); for (const s of ["L", "R"]) { st[s].add(v[s].applyQuaternion(io).sub(st[s]).multiplyScalar(k).clampLength(0, .6 * this.dt)); put(s, st[s].clone().applyQuaternion(own)); }
  }

  _palm(s) {
    const B = this.B, H = B[s + "_hand"], iq = H.w.clone().invert(), at = x => x.p.clone().sub(H.p).applyQuaternion(iq), m1 = at(B[s + "_mid1"]), ac = at(B[s + "_index1"]).sub(at(B[s + "_pinky1"])).normalize();
    const n = new V().crossVectors(m1, ac).normalize(); if (s === "r") n.negate();
    const P = this.skinH[s], pts = P.map(([p, b]) => { const x = B[b]; return [p.clone().sub(x.P).applyQuaternion(x.R.clone().invert()).applyQuaternion(x.w).add(x.p).sub(H.p).applyQuaternion(iq), b]; });
    const f = m1.clone().normalize(), L = m1.length(), n0 = n.clone(), w = new V().crossVectors(f, n), heel = [], tips = [], first = [], last = [], flat = [];
    for (const [p, b] of pts) { const u = p.dot(f) / L; if (u < .12) continue; flat.push([p, b]); if (u < .5 && /hand|meta/.test(b)) heel.push(p); if (/(mid|ring)3$/.test(b)) tips.push(p); if (/index[12]$/.test(b)) first.push(p); if (/(ring|pinky)[12]$/.test(b)) last.push(p); }
    for (const [l, re] of [[heel, /hand|meta/], [tips, /(mid|ring)3$/], [first, /index[12]$/], [last, /(ring|pinky)[12]$/]]) if (!l.length) for (const [p, b] of pts) if (re.test(b)) l.push(p);
    if (!flat.length) flat.push(...pts);
    const top = l => l.reduce((x, p) => (p.dot(n) > x.dot(n) ? p : x));
    for (let i = 0; i < 3; i++) for (const [a, b, ax] of [[heel, tips, f], [first, last, w]]) {
      const d = top(b).clone().sub(top(a)), al = d.dot(ax); if (Math.abs(al) < .01) continue; n.addScaledVector(ax, -clamp(d.dot(n) / al, -.3, .3)).normalize();
    }
    const n1 = n.clone(), turn = n1.angleTo(n0); if (turn > .5) n.copy(n0).lerp(n1, .5 / turn).normalize();
    const c = top(heel).clone().lerp(top(tips), .5); let hi = Math.max(...flat.map(([p]) => p.dot(n)));
    if (this.solid) for (const p of this.solid.arm[s === "l" ? "L" : "R"].skin) if (!p.fore && p.f !== 4) hi = Math.max(hi, p.l.clone().applyQuaternion(p.b.w).add(p.b.p).sub(H.p).applyQuaternion(iq).dot(n) - .0008);

    c.addScaledVector(w, (m1.dot(w) * .5 - c.dot(w)));
    c.addScaledVector(n, hi - c.dot(n));
    f.addScaledVector(n, -f.dot(n)).normalize(); return { n, f, c, gaps: flat.map(([p, b]) => [hi - p.dot(n), b]) };
  }
  _palms(w, gap, twist = 0) {
    const B = this.B, c = B.spine4, own = c.w.clone().multiply(c.R.clone().invert()), io = own.clone().invert(), D = {};
    for (const n of this.order) { const x = B[n]; if (x.side !== "L" || x.part !== "fingers") continue; const q = B[swapSide(n)].q; x.q.slerp(new Q(q.x, -q.y, -q.z, q.w), w); this._fk(x, B[x.par]); }
    for (const s of ["l", "r"]) { const P = this._palm(s), H = B[s + "_hand"]; D[s] = { P, H, c: P.c.clone().applyQuaternion(H.w).add(H.p).sub(c.p).applyQuaternion(io), f: P.f.clone().applyQuaternion(H.w).applyQuaternion(io) }; }
    const C = D.l.c.clone().add(D.r.c).multiplyScalar(.5), f = D.l.f.clone().add(D.r.f); f.x = 0; f.normalize();
    for (const [s, sg] of [["l", 1], ["r", -1]]) {
      const d = D[s], n = new V(-sg, 0, 0), g = f.clone().applyAxisAngle(new V(1, 0, 0), sg * twist * DEG / 2), base = (n, f) => new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(n, f, new V().crossVectors(n, f)));
      const hw = own.clone().multiply(base(n, g)).multiply(base(d.P.n, d.P.f).invert()), to = new V(sg * (gap / 2 - .0012), C.y, C.z).applyQuaternion(own).add(c.p).sub(d.P.c.clone().applyQuaternion(hw));
      this._reach(s === "l" ? "L" : "R", { to: d.H.p.clone().lerp(to, w), hw: d.H.w.clone().slerp(hw, w), w: 1 }, 1);
    }
  }

  play(name, { mirror = false, size = 1 } = {}) {
    if (!this.D.emotes[name]) return false;
    const e = this.D.emotes[name], S = this.st;
    if (!e.library && S && !this.em && S.to.far.length === 1 && !(e.use.L && e.use.R)) { const own = e.use.R ? "R" : "L", used = mirror ? (own === "L" ? "R" : "L") : own; if (S.to.far[0] === used) mirror = !mirror; }
    const fromLegs = this.em && (this.em.e.lower || this.em.fromLegs) ? this._captureLegs() : null;
    const snap = this.em ? this._snap() : null, high = this.em && this.em.name === "stretch" ? this.B.head.p.y + .1 : 99; if (snap) snap.over = { L: this.B.l_hand.p.y > high, R: this.B.r_hand.p.y > high };
    this.em = { name, fromLegs, e: this.D.emotes[name], mirror, size, t: 0, snap, dur: Math.max(this.D.emotes[name].keys.at(-1).t, snap ? 1.15 : 0) };
    this.nextFidget = this.t + this.em.dur + 8 + 8 * this.rnd(); this.nextStance = Math.max(this.nextStance, this.t + this.em.dur + 5);
    return true;
  }
  stance(name, { mirror = false, time = 2.3 } = {}) { if (this.D.stances[name]) this._setStance(name, mirror, time); }
  _far(E) { const S = this.st, D = this.D.stances[S.name], f = [...Object.keys(D.touch || {}), ...(D.far || [])].map(s => (S.mirror ? (s === "L" ? "R" : "L") : s)); return f.some(s => E.e.use[E.mirror ? (s === "L" ? "R" : "L") : s] && !(E.snap && E.snap.arm[s] > .5)); }
  get busy() { return !!this.em; }
  ease() { if (this.em && this.em.name !== "_rest") { this.D.emotes._rest ||= { use: {}, keys: [{ t: 1.05, p: null }], face: [], look: [] }; this.play("_rest"); } }
  release() { for (const n of this.order) if (!/foot$/.test(n)) this.B[n].b.quaternion.copy(this.B[n].rest); this.B.hip.b.position.copy(this.B.hip.P); if (this.face) this.face.set({}).gaze(0, 0); }

  _touch(pose, side, anchor, mirror) {
    const key = [pose, side, anchor, mirror].join(), c = this.rel[key]; if (c) return c;
    const P = this.poses[pose]; for (const n of this.order) { const x = this.B[n]; if (x.part === "leg") continue; x.q.copy(P[n] ? this._pose(P, n, mirror) : x.rest); if (n === "hip") x.t.copy(x.P); this._fk(x, this.B[x.par]); }
    const a = this.B[anchor], h = this.B[(side === "L" ? "l" : "r") + "_hand"], iw = a.w.clone().invert();
    const ch = this.B.spine4, ic = ch.w.clone().invert();
    return this.rel[key] = { anchor, p: h.p.clone().sub(a.p).applyQuaternion(iw), q: iw.multiply(h.w), cq: ic.multiply(h.w) };
  }
  _touches(t, pose, mirror) { const o = {}; for (const [s, an] of Object.entries(t || {})) { const k = mirror ? (s === "L" ? "R" : "L") : s; o[k] = this._touch(pose, k, an, mirror); } return o; }
  _reach(side, c, w) {
    const s = side === "L" ? "l" : "r", U = this.B[s + "_upperarm"], F = this.B[s + "_forearm"], H = this.B[s + "_hand"], A = this.B[c.anchor];
    const T = c.to || H.p.clone().lerp(c.p.clone().applyQuaternion(A.w).add(A.p), w); let hw = c.hw || H.w.clone();
    if (A) {
      const want = A.w.clone().multiply(c.q), fix = want.clone().multiply(this.B.spine4.w.clone().multiply(c.cq).invert());
      hw = new Q().slerp(fix, w).multiply(H.w).slerp(want, smoother((w - .8) / .2));
    }
    const se = F.p.clone().sub(U.p), eh = H.p.clone().sub(F.p), a = se.length(), b = eh.length(), d = clamp(T.distanceTo(U.p), Math.abs(a - b) + .01, (a + b) * .999);
    const n = se.clone().cross(eh).normalize(), now = se.angleTo(eh), to = Math.PI - Math.acos(clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
    const R1 = new Q().setFromAxisAngle(n, to - now), h1 = eh.applyQuaternion(R1).add(F.p).sub(U.p).normalize(), R2 = new Q().setFromUnitVectors(h1, T.sub(U.p).normalize());
    F.q.copy(U.w.clone().invert().multiply(R1).multiply(F.w)); U.q.copy(this.B[U.par].w.clone().invert().multiply(R2).multiply(U.w));
    let seen = false;
    for (const n of this.order) { const x = this.B[n]; if (x.side !== side || (x.part !== "arm" && x.part !== "fingers") || x === this.B[s + "_shoulder"]) continue;
      if (x === H) x.q.copy(this.B[x.par].w.clone().invert().multiply(hw)); this._fk(x, this.B[x.par]); seen = true; }
    return seen;
  }

  _setStance(name, mirror, time) {
    this.then = null; if (time && this.st && LEAD[name] && LEAD[this.st.name] && this.st.name !== name) { this.then = { name, mirror, time }; name = "easy"; mirror = false; time *= .8; }
    const S = this.D.stances[name], P = this.poses[S.p], to = { q: {}, feet: {}, hips: mirror ? [-S.hips[0], S.hips[1]] : [...S.hips], add: this._add(S.add, mirror), touch: this._touches(S.touch, S.p, mirror), far: (S.far || []).map(a => (mirror ? (a === "L" ? "R" : "L") : a)) };
    for (const n in P) {
      const x = this.B[n], q = this._pose(P, n, mirror).clone();
      if ((x.part === "hips" || x.part === "torso" || x.part === "head") && S.torso < 1) q.copy(x.rest.clone().slerp(q, S.torso));
      to.q[n] = q;
    }
    for (const s of ["l", "r"]) { const f = S.feet[mirror ? (s === "l" ? "r" : "l") : s]; to.feet[s] = mirror ? [-f[0], f[1], -f[2]] : [...f]; }
    to.front = !!S.front; to.way = {}; for (const a of to.far) to.way[a] = this._way(S.p, a, mirror);
    const from = this.st ? this._stanceNow() : to;
    if (this.st) for (const s of ["l", "r"]) {
      const a = from.feet[s], b = to.feet[s];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .018 && Math.abs(a[2] - b[2]) < 5) to.feet[s] = [...a];
    }
    const dist = s => Math.hypot(from.feet[s][0] - to.feet[s][0], from.feet[s][1] - to.feet[s][1]) + Math.abs(from.feet[s][2] - to.feet[s][2]) * .002;
    const free = from.hips[0] - (from.feet.l[0] + from.feet.r[0]) / 2 > 0 ? "r" : "l", steps = {};
    const mv = [free, free === "l" ? "r" : "l"].filter(s => dist(s) > .001);
    mv.forEach((s, i) => { steps[s] = mv.length === 1 ? [.22, .66] : [.1 + .42 * i, .5 + .42 * i]; });
    const top = (n, m) => { const a = LEAD[n]; return a && (m ? (a === "L" ? "R" : "L") : a); }, inn = top(name, mirror), off = this.st && top(this.st.name, this.st.mirror), late = inn ? (inn === "L" ? "R" : "L") : off || "";
    this.st = { name, mirror, from, to, t: time ? 0 : 1, T: time || 1, steps, late, turn: !!(inn || off) };
    if (time) this.nextStance = this.t + 15 + 13 * this.rnd();
  }
  _stanceNow() {
    const S = this.st, u = clamp(S.t / S.T), o = { q: {}, feet: {}, hips: [0, 0], add: {}, touch: {}, front: u < .5 ? S.from.front : S.to.front, far: u < .5 ? S.from.far : S.to.far, way: u < .5 ? S.from.way : S.to.way, out: { L: null, R: null }, lift: { l: 0, r: 0 }, pitch: { l: 0, r: 0 } };
    for (const n in S.to.q) { const x = this.B[n]; const v = S.turn && x.part === "arm" ? clamp((u - (x.side === S.late ? .26 : 0)) / .74) : u, e = soft((v - x.lag) / (1 - LAG)); o.q[n] = x.part === "arm" && S.from.far.includes(x.side) !== S.to.far.includes(x.side) ? this._drop(S.from.q[n], this.poses.easy[n], S.to.q[n], e) : x.part === "arm" && S.from.front !== S.to.front && (S.from.touch[x.side] || S.to.touch[x.side]) ? this._drop(S.from.q[n], this._pose(this.poses.via, n, x.side === "L"), S.to.q[n], e) : S.from.q[n].clone().slerp(S.to.q[n], e); }
    { const h = soft((u - .18) / (1 - LAG)), list = [];
      for (const [k, c] of Object.entries(S.from.touch)) { const c0 = c.w === undefined ? 1 : c.w; if (c0 * (1 - h) > .001) list.push([k, c, c0 * (1 - h)]); }
      for (const [k, c] of Object.entries(S.to.touch)) if (h > .001) list.push([k, c, h]);
      o.list = list; for (const [k, c, w] of list) if (!o.touch[k] || w > o.touch[k].w) o.touch[k] = { ...c, w }; }
    for (const a of ["L", "R"]) if (S.from.far.includes(a) !== S.to.far.includes(a)) { const e = soft((u - .12) / (1 - LAG)), f = S.from.far.includes(a); o.out[a] = [(f ? S.from : S.to).way[a], f ? e : 1 - e]; }
    const e = smoother(u);
    for (const n of new Set([...Object.keys(S.from.add), ...Object.keys(S.to.add)])) { const a = S.from.add[n] || [0, 0, 0], b = S.to.add[n] || [0, 0, 0]; o.add[n] = a.map((v, i) => v + (b[i] - v) * e); }
    o.hips = S.from.hips.map((v, i) => v + (S.to.hips[i] - v) * e);
    for (const s of ["l", "r"]) {
      const w = S.steps[s], a = S.from.feet[s], b = S.to.feet[s];
      if (!w) { o.feet[s] = [...b]; continue; }
      const k = clamp((u - w[0]) / (w[1] - w[0])), m = smoother(k), far = Math.hypot(a[0] - b[0], a[1] - b[1]);
      o.feet[s] = a.map((v, i) => v + (b[i] - v) * m);
      o.lift[s] = bump(k) * clamp(.014 + far * .16, 0, .035); o.pitch[s] = 11 * Math.sin(Math.PI * Math.min(1, k * 1.15)) * (k < .87 ? 1 : 0) * bump(Math.min(1, k * 1.15));
      o.hips[0] += (s === "l" ? -1 : 1) * .022 * bump((u - w[0] + .12) / (w[1] - w[0] + .2));
    }
    return o;
  }

  _drop(a, h, c, s) { const l = (p, q) => p.clone().slerp(q, s), x = l(a, h), y = l(h, c); return l(l(x, h), l(h, y)); }

  _captureLegs() {
    return { support: this.poseSupport, q: Object.fromEntries(this.legNames.map(n => [n, this.B[n].q.clone()])) };
  }

  _ground(E) {
    const B = this.B, K = E.e.keys, first = K[0], out = first.t + (first.hold || 0);
    const arriving = E.t < first.t, from = arriving && E.fromLegs;
    const u = smoother(E.t / first.t), v = 1 - smoother((E.t - out) / Math.max(.01, E.dur - out));
    const w = E.e.lower ? u * v * E.e.amount : 0;
    const mix = from ? 1 - u : 0;
    if (!(w || mix)) return;
    const destination = E.e.posture;
    for (const n of this.legNames) {
      const x = B[n];
      if (w) {
        let target = E.e.lower[n];
        const shoe = this.shoes?.[n];
        if (shoe) target = target.clone().multiply(new Q(...shoe));
        x.q.slerp(target, from ? E.e.amount : w);
      }
      if (from) x.q.slerp(from.q[n], mix);
      this._fk(x, B[x.par]);
    }
    const prior = from?.support;
    return {
      weight: clamp(w + mix * (prior?.weight || 0)),
      seated: clamp((destination === "sitting" ? w : 0) + mix * (prior?.seated || 0)),
      lying: clamp((destination === "lying" ? w : 0) + mix * (prior?.lying || 0)),
    };
  }

  installLibraryClip(clip) {
    const { id, q, label, duration, enter, parts, strength, contactMM } = clip || {};
    if (!/^[a-f0-9]{16}$/.test(id) || !q || typeof label !== "string" || !label.trim() ||
        !Number.isFinite(duration) || duration < 1 || duration > 15 || !Number.isFinite(enter) || enter <= 0 || enter * 2 >= duration ||
        !Number.isFinite(strength) || strength < .1 || strength > 1 || !Array.isArray(parts) || !parts.length ||
        parts.some(p => !["L", "R", "head", "torso"].includes(p))) return null;
    const pose = {};
    for (const n of Object.keys(this.D.rest)) {
      const v = q[n];
      if (!Array.isArray(v) || v.length !== 4 || !v.every(Number.isFinite) || Math.abs(Math.hypot(...v) - 1) > .002) return null;
      pose[n] = new Q(...v).normalize();
    }
    if (!["standing","sitting","lying"].includes(clip.posture) || !clip.lower) return null;
    let lower = null;
    if (clip.lower != null) {
      lower = {};
      if (this.legNames.length !== 8) return null;
      for (const n of this.legNames) {
        const v = clip.lower[n];
        if (!Array.isArray(v) || v.length !== 4 || !v.every(Number.isFinite) || Math.abs(Math.hypot(...v) - 1) > .002) return null;
        const a = lower[n] = new Q(...v).normalize();
        const rest = this.B[n].rest;
        if (n === "hip") {
          const up = new V(0, 1, 0).applyQuaternion(a.clone().multiply(rest.clone().invert()));
          if (up.y < Math.cos(clip.posture === "lying" ? 2.30 : clip.posture === "sitting" ? 1.30 : .85)) return null;
        } else if (a.angleTo(rest) > (n === "pelvis" ? .65 : n.endsWith("thigh") ? 2.49 : n.endsWith("shin") ? 2.75 : 1.50)) return null;
      }
    }
    const authored = clip.channels || Object.keys(pose).filter(n => pose[n].angleTo(this.B[n].rest) > .055);
    if (!Array.isArray(authored) || authored.some(n => !Object.hasOwn(pose, n))) return null;
    const channels = new Set(authored);
    if (!authored.some(n => /shoulder|upperarm|forearm/.test(n))) return null;
    for (const side of ["l","r"]) {
      if (!["thigh","shin"].some(j => {
        const n = side + "_" + j;
        return lower[n].angleTo(this.B[n].rest) > .05;
      })) return null;
    }
    const key = "library_" + id, p = "x_" + key;
    const e = { library: true, channels, lower, posture: clip.posture, amount: 1, label: label.slice(0, 150), use: Object.fromEntries(parts.map(part => [part, clip.posture === "standing" ? strength : 1])),
      keys: [{ p, t: enter, hold: duration - 2 * enter }, { p: null, t: duration }], face: [], look: [[0, clip.posture === "standing" ? .5 : 0, 0, 0]] };
    if (Array.isArray(contactMM)) e.contactMM = contactMM;
    const expired = this.libraryPrevious;
    this.libraryPrevious = this.libraryKey;
    this.poses[p] = pose;
    this.D.emotes[key] = e;
    this.libraryKey = key;
    if (expired && expired !== key && expired !== this.libraryPrevious) {
      delete this.poses["x_" + expired];
      delete this.D.emotes[expired];
    }
    return key;
  }

  _pose(P, n, mirror) { if (!mirror) return P[n]; const q = P[swapSide(n)]; return new Q(q.x, -q.y, -q.z, q.w); }
  _add(a, mirror) { const o = {}; for (const [n, v] of Object.entries(a || {})) o[mirror ? swapSide(n) : n] = mirror ? [v[0], -v[1], -v[2]] : v; return o; }
  _target(ref, x, mirror) {
    if (ref && !Array.isArray(ref) && typeof ref === "object") ref = x.part === "fingers" ? ref.fingers : ref.arm;
    if (!ref) return null;
    if (Array.isArray(ref)) return this._pose(this.poses[ref[0]], x.n, mirror).clone().slerp(this._pose(this.poses[ref[1]], x.n, mirror), ref[2]);
    return this._pose(this.poses[ref], x.n, mirror);
  }
  _emoteAt(base) {
    const E = this.em, e = E.e, K = e.keys, t = E.t, q = {}, add = {}; let dip = 0;
    const use = p => (e.use[E.mirror && p === "L" ? "R" : E.mirror && p === "R" ? "L" : p] || 0) * E.size;
    const ld = LEAD[E.name], upper = ld && (E.mirror ? (ld === "L" ? "R" : "L") : ld);
    const seg = (lag, arm) => {
      let a = null, t0 = 0;
      for (const k of K) {
        const d = k.t - t0, m = Math.min(d, .9), tw = upper && arm && !(a && a.p && k.p) ? .3 : 0, late = (lag + ((arm === upper) === !k.p ? tw : 0)) * m;
        const u = (t - t0 - late) / Math.max(.05, d - (LAG + tw) * m);
        if (u < 1) return [a, k, Math.max(0, u)];
        a = k; t0 = k.t + (k.hold || 0);
      }
      return [K.at(-1), K.at(-1), 1];
    };
    const S = {}, idle = { L: !!E.snap && !use("L"), R: !!E.snap && !use("R") }, home = lag => soft((t / 1.15 - lag) / (1 - LAG));
    for (const n in base.q) {
      const x = this.B[n]; if (idle[x.side] && (x.part === "arm" || x.part === "fingers")) { q[n] = x.part === "arm" && base.far.includes(x.side) && E.snap.arm[x.side] > .5 ? this._drop(E.snap.q[n], this.poses.easy[n], base.q[n], home(x.lag)) : E.snap.q[n].clone().slerp(base.q[n], home(x.lag)); S[x.lag] = S[x.lag] || seg(x.lag); continue; }
      const ar = upper && x.part === "arm" ? x.side : "", sg = S[ar + x.lag] || (S[ar + x.lag] = seg(x.lag, ar)), [ka, kb, u] = sg;
      const w = x.part === "arm" || x.part === "fingers" ? use(x.side) : x.part === "torso" ? use("torso") : x.part === "head" ? use("head") : 0;
      const at = k => {
        const b = base.q[n];
        if (!k) return E.snap ? E.snap.q[n] : b;
        if (e.library && !e.channels.has(n)) return b;
        const p = w ? this._target(k.p, x, E.mirror) : null;
        if (!p) return b;
        if (e.library || x.part === "arm" || x.part === "fingers") return w >= 1 ? p : b.clone().slerp(p, w);
        return b.clone().multiply(new Q().slerp(x.rest.clone().invert().multiply(p), w));
      };
      let s = soft(u); if (kb.over && x.part === "arm") s += kb.over * bump(clamp((u - .6) / .4)) * 1.2;
      const A = at(ka), C = at(kb);
      const limb = x.part === "arm" || x.part === "fingers", on = k => !!(k ? k.p : E.snap ? E.snap.arm[x.side] > .5 : false);
      if (A === C) q[n] = A.clone();
      else if (!e.library && limb && x.part === "arm" && w && (on(ka) !== on(kb) || !ka && kb.p && E.snap && E.snap.over[x.side])) {
        const v = this._pose(this.poses.via, n, x.side === "L"), S2 = clamp(s);
        let a = A, c = C;
        if (base.far.includes(x.side)) { const h = this.poses.easy[n]; if (on(kb)) a = A.clone().slerp(h, smoother(S2 * 2.2)); else c = C.clone().slerp(h, smoother((1 - S2) * 2.2)); }
        q[n] = a.clone().slerp(v, S2).slerp(v.clone().slerp(c, S2), S2); if (s > 1) q[n].slerp(new Q().slerpQuaternions(A, C, s), 1);
      } else q[n] = new Q().slerpQuaternions(A, C, s);
    }
    const names = new Set(); for (const k of K) for (const n in k.add || {}) names.add(n);
    for (const n of names) {
      const m = E.mirror ? swapSide(n) : n, x = this.B[m]; if (!x) continue;
      const [ka, kb, u] = S[x.lag] || seg(x.lag), s = soft(u), a = (ka && ka.add && ka.add[n]) || [0, 0, 0], b = (kb.add && kb.add[n]) || [0, 0, 0];
      const v = a.map((c, i) => c + (b[i] - c) * s); add[m] = E.mirror ? [v[0], -v[1], -v[2]] : v;
    }
    if (E.snap) for (const n in E.snap.add) { const [ka, , u] = seg(this.B[n].lag); if (!ka) { const k = 1 - soft(u), v = add[n] || [0, 0, 0]; add[n] = v.map((c, i) => c + E.snap.add[n][i] * k); } }
    const arm = {}, touch = {}, arc = { L: 0, R: 0 }, out = { L: null, R: null }, tk = this._mirTouch(E);
    for (const sd of ["L", "R"]) {
      const [ka, kb, u] = seg(.18), s = soft(u), on = k => (k ? (k.p ? use(sd) : 0) : E.snap ? E.snap.arm[sd] : 0);
      const so = E.snap && E.snap.out[sd];
      if (idle[sd]) { const h = home(.18); arm[sd] = E.snap.arm[sd] * (1 - h); arc[sd] = E.snap.arm[sd] * bump(h); if (so) out[sd] = [so[0], so[1] * (1 - h)]; else if (base.far.includes(sd) && E.snap.arm[sd] > .5) out[sd] = [base.way[sd], 1 - h]; touch[sd] = (E.snap.touch[sd] || []).map(([c, w]) => [c, w * (1 - h)]).filter(x => x[1] > .001); continue; }
      arm[sd] = on(ka) * (1 - s) + on(kb) * s;
      arc[sd] = (!ka && kb.p && E.snap && E.snap.over[sd] ? 1 : Math.abs(on(ka) - on(kb))) * bump(s);
      if (e.library) arc[sd] = 0;
      if (arc[sd] && base.far.includes(sd) && !(E.snap && !ka && E.snap.arm[sd] > .02)) out[sd] = [base.way[sd], on(kb) > on(ka) ? s : 1 - s];
      else if (so && !ka) out[sd] = [so[0], on(kb) ? so[1] + (1 - so[1]) * s : so[1] * (1 - s)];
      const tc = k => (k && k.p && !k.free && tk[sd] ? 1 : 0), w = tc(ka) * (1 - s) + tc(kb) * s;
      if (w > .001) touch[sd] = [[tk[sd], w]]; else touch[sd] = [];
      if (!ka && E.snap && E.snap.touch[sd]) for (const [c, w0] of E.snap.touch[sd]) if (w0 * (1 - s) > .001) touch[sd].unshift([c, w0 * (1 - s)]);
    }
    let palms = null;
    if (this.contact) { const [ka, kb, u] = seg(.18), has = k => !!k && k.palms !== undefined, a = has(ka), b = has(kb); if (a || b) { const g1 = b ? kb.palms : ka.palms + .12, g0 = a ? ka.palms : kb.palms + .12; palms = [(a ? 1 : 0) + ((b ? 1 : 0) - (a ? 1 : 0)) * soft(u), g0 + (g1 - g0) * (g1 < g0 && a ? Math.pow(u, 1.7) : soft(u)), e.twist || 0]; } }
    { const [ka, kb, u] = seg(0), s = smoother(u); dip = ((ka && ka.dip) || 0) * (1 - s) + (kb.dip || 0) * s; }
    if (e.shake) {
      const [t0, t1, hz, deg] = e.shake, k = clamp((t - t0) / .25) * clamp((t1 - t) / .9), s = Math.sin(2 * Math.PI * hz * (t - t0)) * k * deg;
      const plus = (n, i, v) => { const a = [...(add[n] || [0, 0, 0])]; a[i] += v; add[n] = a; };
      plus("spine3", 0, s * .8); plus("neck1", 0, -s * .5); plus("l_shoulder", 2, s); plus("r_shoulder", 2, -s); dip += .0025 * Math.abs(s);
    }
    return { q, add, dip, arm, touch, arc, out, palms };
  }
  _mirTouch(E) { return E.tk || (E.tk = E.e.touch ? this._touches(E.e.touch, E.e.touchPose || E.e.keys[0].p, E.mirror) : {}); }
  _even(dt, at) {
    const A = this.was || (this.was = {}), W = A[at] || (A[at] = {}), far = dt > .09, hand = at === "hand", T = hand ? .16 : .4, lim = Math.max(dt, 1 / 60) * 60 * (hand ? 38 : 21) * Math.PI / 180, r = this._er || (this._er = new Q()); let any = false;
    for (const n of this.order) {
      const x = this.B[n]; if (x.part !== "arm") continue; const q = x.q; let w = W[n]; if (!w) { W[n] = { raw: q.clone(), out: q.clone(), res: new Q(), t: 9 }; continue; }
      const a = 2 * Math.acos(Math.min(1, Math.abs(q.dot(w.raw)))); w.raw.copy(q); w.t += dt; if (far) w.t = 9; else if (a > lim) { w.res.copy(w.out).multiply(r.copy(q).invert()); w.t = 0; }
      if (w.t < T) { r.identity().slerp(w.res, 1 - smoother(w.t / T)); q.premultiply(r); any = true; } w.out.copy(q);
    }
    if (any) for (const n of this.order) { const x = this.B[n]; if (x.part === "arm" || x.part === "fingers") this._fk(x, this.B[x.par]); }
  }
  _snap() { const b = this._stanceNow(), e = this._emoteAt(b); return { q: e.q, add: e.add, arm: e.arm, touch: e.touch, out: e.out }; }
  _track(list, t, cur) { let o = cur; for (const k of list || []) if (t >= k[0]) o = k; return o; }

  _fk(x, u) { x.q.normalize(); if (u) { x.w.copy(u.w).multiply(x.q); x.p.copy(x.t).applyQuaternion(u.w).add(u.p); } else { x.w.copy(x.q); x.p.copy(x.t); } x.w.normalize(); }
  _frame(d, n, out) { const z = new V().crossVectors(d, n).normalize(), y = new V().crossVectors(z, d); return out.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d, y, z)); }
  _legFrames(h, a, pole, L) {
    const dir = a.clone().sub(h), d = Math.min(dir.length(), (L.a + L.b) * .99999); dir.normalize();
    const c = clamp((L.a * L.a + d * d - L.b * L.b) / (2 * L.a * d), -1, 1), s = Math.sqrt(1 - c * c);
    const out = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize(), n = new V().crossVectors(out, dir).normalize();
    const k = h.clone().addScaledVector(dir, L.a * c).addScaledVector(out, L.a * s);
    return { t: this._frame(k.clone().sub(h).normalize(), n, new Q()), s: this._frame(a.clone().sub(k).normalize(), n, new Q()) };
  }

  get paused() { return !!(this.em?.manual && this.em.paused); }
  update(dt) {
    if (this.paused) return;
    this.dt = dt;
    this.t += dt;
    if (this.then && this.st.t > this.st.T * .8) { const n = this.then; this._setStance(n.name, n.mirror, n.time); } const t = this.t, S = this.st; S.t += dt;
    if (this.em) {
      const E = this.em, K = E.e.keys, far = this._far(E), edge = K.length > 1 && (E.t < K[0].t || E.t > K.at(-2).t + (K.at(-2).hold || 0));
      E.t += dt * (!E.e.library && far && edge ? (S.to.far.length ? .55 : .7) : 1);
      if (E.held) E.t = Math.min(E.t, K[0].t + (K[0].hold || 0) * .5);
      if (E.t >= E.dur) {
        if (E.loop && E.manual && E.e.library) {
          E.t %= E.dur;
          E.snap = E.fromLegs = null;
          E.dur = K.at(-1).t;
        } else this.em = null;
      }
    }
    if (this.auto && !this.em) {
      if (t > this.nextStance) {
        const all = Object.keys(this.D.stances).filter(k => k !== S.name); let k = all[Math.floor(this.rnd() * all.length)];
        if (this.rnd() < .35) k = "easy"; if (k === S.name) k = "hip";
        this._setStance(k, this.rnd() < .35, 2.1 + .6 * this.rnd());
      } else if (t > this.nextFidget && S.t > S.T + 1) { const f = ["hair", "shift", "shift"][Math.floor(this.rnd() * 3)]; if (f === "hair") this.play("hair"); else { this.shiftT = t; this.shiftS = this.rnd() < .5 ? -1 : 1; } this.nextFidget = t + 14 + 14 * this.rnd(); }
    }
    const base = this._stanceNow(), E = this.em ? this._emoteAt(base) : { q: base.q, add: {}, dip: 0, arm: { L: 0, R: 0 }, touch: { L: [], R: [] }, arc: { L: 0, R: 0 }, out: { L: null, R: null } }, B = this.B, k = this.energy;
    const add = {}; const plus = (n, x, y, z) => { const a = add[n] || (add[n] = [0, 0, 0]); a[0] += x; a[1] += y; a[2] += z; };
    const late = {};
    for (const [n, v] of Object.entries(base.add)) plus(n, ...v.map(c => c * (1 - (B[n].part === "arm" ? E.arm[B[n].side] : 0))));
    for (const [n, v] of Object.entries(E.add)) if (B[n].part === "head") late[n] = v; else plus(n, ...v);
    for (const [n, v] of Object.entries(this.extraTurn)) if (!B[n]) continue; else if (B[n].part === "head") late[n] = late[n] ? late[n].map((c, i) => c + v[i]) : v; else plus(n, ...v);
    const ph = (t * 14 / 60) % 1, br = (ph < .4 ? smoother(ph / .4) : 1 - smoother((ph - .4) / .6)) * k;
    plus("spine2", -.35 * br, 0, 0); plus("spine3", -.75 * br, 0, 0); plus("spine4", -.7 * br, 0, 0); plus("neck1", .9 * br, 0, 0); plus("head", .75 * br, 0, 0);
    plus("l_shoulder", 0, 0, .9 * br); plus("r_shoulder", 0, 0, -.9 * br); plus("l_upperarm", 0, 0, -.7 * br); plus("r_upperarm", 0, 0, .7 * br);
    const sx = drift(t, 1, .55) * k, sz = drift(t, 2, .5) * k;
    let hx = base.hips[0] + .007 * sx, hz = base.hips[1] + .004 * sz;
    if (this.shiftT) { const u = (t - this.shiftT) / 3.6; if (u >= 1) this.shiftT = 0; else { const b = smoother(u / .35) * (1 - smoother((u - .6) / .4)); hx += .018 * b * this.shiftS; plus("hip", 0, 0, -1.6 * b * this.shiftS); plus("spine2", 0, 0, 2 * b * this.shiftS); } }
    plus("hip", 0, .8 * drift(t, 3, .4) * k, -.5 * sx); plus("spine2", .4 * drift(t, 4, .6) * k, 0, .45 * sx); plus("spine4", 0, -.7 * drift(t, 3, .4) * k, .3 * drift(t, 5, .5) * k);
    plus("neck2", .5 * drift(t, 6, .9) * k, .9 * drift(t, 7, .7) * k, .5 * drift(t, 8, .6) * k); plus("head", .6 * drift(t, 9, .8) * k, 1.0 * drift(t, 10, .75) * k, .8 * drift(t, 11, .55) * k);
    for (const s of ["l", "r"]) { const d = s === "l" ? 1 : -1; plus(s + "_forearm", .7 * drift(t, 12 + d, .6) * k, 0, .4 * drift(t, 15 + d, .5) * k); plus(s + "_hand", .9 * drift(t, 18 + d, .8) * k, 0, .6 * drift(t, 21 + d, .7) * k); }

    const hip = B.hip, turnOf = n => { const a = add[n]; return a ? new Q().setFromEuler(new THREE.Euler(a[0] * DEG, a[1] * DEG, a[2] * DEG, "YXZ")) : null; };
    const step = x => {
      const u = B[x.par], R = turnOf(x.n);
      x.q.copy(E.q[x.n] || x.rest);
      if (R) { const pw = u ? u.w : new Q(), w = R.multiply(pw.clone().multiply(x.q)); x.q.copy(pw.clone().invert().multiply(w)); }
      this._fk(x, u);
    };
    const feet = {};
    for (const s of ["l", "r"]) { const f = base.feet[s], sh = (this.shoes || {})[s + "_foot"]; feet[s] = { a: new V(f[0], this.leg[s].foot.y + base.lift[s], this.leg[s].foot.z + f[1]), yaw: f[2] * DEG, pitch: base.pitch[s] * DEG, sh }; }
    hip.t.set(hx, this.hipY, hz); step(hip); step(B.pelvis);
    let top = [];
    for (const s of ["l", "r"]) {
      const th = B[s + "_thigh"]; th.p.copy(th.t).applyQuaternion(B.pelvis.w).add(B.pelvis.p);
      const f = feet[s].a, dx = th.p.x - f.x, dz = th.p.z - f.z, m = this.leg[s].reach;
      top.push(f.y - base.lift[s] + Math.sqrt(Math.max(.2, m * m - dx * dx - dz * dz)) - (th.p.y - this.hipY));
    }
    const kk = .008, hh = clamp(.5 + .5 * (top[1] - top[0]) / kk), low = top[1] + (top[0] - top[1]) * hh - kk * hh * (1 - hh);
    hip.t.y = low - .001 - E.dip; this._fk(hip, null); this._fk(B.pelvis, hip);

    const kneeBias = this.clear === false ? 0 : this.limbs.knees(B, dt);
    const pf = new V(0, 0, 1).applyQuaternion(hip.w.clone().multiply(hip.R.clone().invert())), py = Math.atan2(pf.x, pf.z);
    for (const s of ["l", "r"]) {
      const th = B[s + "_thigh"], sn = B[s + "_shin"], ft = B[s + "_foot"], L = this.leg[s], f = feet[s], yw = py * .45 + f.yaw * .55;
      const pole = new V(Math.sin(yw) + (s === "l" ? kneeBias : -kneeBias), 0, Math.cos(yw)), aim = f.a.clone(); th.p.copy(th.t).applyQuaternion(B.pelvis.w).add(B.pelvis.p);
      for (let i = 0; i < 3; i++) {
        const F = this._legFrames(th.p, aim, pole, L);
        th.w.copy(F.t).multiply(L.f0.t.clone().invert()).multiply(th.R); sn.p.copy(sn.t).applyQuaternion(th.w).add(th.p);
        sn.w.copy(F.s).multiply(L.f0.s.clone().invert()).multiply(sn.R); ft.p.copy(ft.t).applyQuaternion(sn.w).add(sn.p);
        aim.add(f.a).sub(ft.p);
      }
      const pw = B[th.par].w; th.q.copy(pw.clone().invert().multiply(th.w)); sn.q.copy(th.w.clone().invert().multiply(sn.w));
      ft.w.setFromEuler(new THREE.Euler(f.pitch, f.yaw, 0, "YXZ")).multiply(ft.R); if (f.sh) ft.w.multiply(new Q(...f.sh));
      ft.q.copy(sn.w.clone().invert().multiply(ft.w)).normalize(); th.q.normalize(); sn.q.normalize();
    }

    const support = this.em && (this.em.e.lower || this.em.fromLegs) ? this._ground(this.em) : null;
    const g = this.gz, em = this.em, lk = em ? this._track(em.e.look, em.t, [0, 1, 0, 0]) : [0, 1, 0, 0], mir = em && em.mirror ? -1 : 1;
    const ease = (a, b, tau) => a + (b - a) * (1 - Math.exp(-dt / tau));
    if (!em && t > g.next) {
      if (g.away) { g.away = 0; g.ty = g.tp = 0; g.next = t + 3.5 + 5 * this.rnd(); }
      else { g.away = 1; g.ty = (this.rnd() < .5 ? -1 : 1) * (10 + 14 * this.rnd()); g.tp = -9 + 14 * this.rnd(); g.next = t + .7 + 1.3 * this.rnd(); }
      if (this.rnd() < .6) this._blink();
    } else if (em) { g.away = 0; g.ty = g.tp = 0; g.next = t + 2.5 + 3 * this.rnd(); }
    this.lookNow = ease(this.lookNow, lk[1], .22);
    const oy = g.ty + lk[2] * mir + this.look[0], op = g.tp + lk[3] + this.look[1];
    for (const x of this.order.map(n => B[n])) if (x.part === "torso") step(x);
    const neck = ["neck1", "neck2", "head"].map(n => B[n]), face = B.head;
    for (const x of neck) step(x);
    let ty = 0, tp = 0;
    if (this.eye) {
      const e = this.root.worldToLocal(this.eye.clone()), h = face.p.clone().add(new V(0, .075, .08).applyQuaternion(face.w)), d = e.sub(h);
      ty = clamp(Math.atan2(d.x, d.z) / DEG, -70, 70); tp = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)) / DEG, -35, 35);
    }
    const fw = new V(0, 0, 1).applyQuaternion(face.w.clone().multiply(face.R.clone().invert()));
    const hy = Math.atan2(fw.x, fw.z) / DEG, hp = Math.asin(clamp(fw.y, -1, 1)) / DEG;
    const wy = clamp((ty + g.ty * .45 - hy) * .72, -38, 38) * this.lookNow, wp = clamp((tp + g.tp * .4 - hp) * .6, -16, 16) * this.lookNow;
    const sp = (v, to, vel, w) => { const a = w * w * (to - v) - 2 * w * vel; return [v + (vel + a * dt) * dt, vel + a * dt]; };
    [g.hy, g.vy] = sp(g.hy, wy, g.vy, 6.5); [g.hp, g.vp] = sp(g.hp, wp, g.vp, 6.5);
    neck.forEach((x, i) => { const s = [.22, .26, .52][i]; plus(x.n, -g.hp * s, g.hy * s, g.hy * s * -.06); if (late[x.n]) plus(x.n, ...late[x.n]); step(x); });
    const hf = new V(0, 0, 1).applyQuaternion(face.w.clone().multiply(face.R.clone().invert())), iq = face.w.clone().multiply(face.R.clone().invert()).invert();
    const wantY = (ty * this.lookNow + (1 - this.lookNow) * Math.atan2(hf.x, hf.z) / DEG + oy) * DEG, wantP = (tp * this.lookNow + (1 - this.lookNow) * Math.asin(clamp(hf.y, -1, 1)) / DEG + op) * DEG;
    const gd = new V(Math.sin(wantY) * Math.cos(wantP), Math.sin(wantP), Math.cos(wantY) * Math.cos(wantP)).applyQuaternion(iq);
    const ey = clamp(Math.atan2(gd.x, gd.z) / DEG, -24, 24), ep = clamp(Math.asin(clamp(gd.y, -1, 1)) / DEG, -16, 13);
    g.yaw = ease(g.yaw, ey, .035); g.pitch = ease(g.pitch, ep, .035);

    for (const x of this.order.map(n => B[n])) if (x.part === "arm" || x.part === "fingers") step(x);
    for (const k of ["L", "R"]) {
      const go = E.arc[k], o = E.out[k] || base.out[k]; if (go < .002 && !o) continue;
      const H = B[(k === "L" ? "l" : "r") + "_hand"], c = B.spine4, sg = k === "L" ? 1 : -1, f = new V(H.p.x - c.p.x, 0, H.p.z - c.p.z).length();
      const near = clamp((.34 - f) / .16), by = new V(sg * .04, -.02, .12).multiplyScalar(go * near);
      this._reach(k, { to: H.p.clone().add(by.applyQuaternion(c.R.clone().invert()).applyQuaternion(c.w)), w: 1 }, 1);
      if (o && o[0] && o[1] > 0 && o[1] < .8) {
        const w = this._around(o[0], k, smoother(o[1] * 1.9)), f = 1 - smoother((o[1] - .45) / .35);
        this._reach(k, { to: H.p.clone().lerp(w.p, f), hw: this._turn(H.w, w.q, 1 - smoother((o[1] - .12) / .5), Math.sign(o[0].e[0] - o[0].a[0])), w: 1 }, 1);
      }
    }
    for (const [k, c, w] of base.list) if (w * (1 - E.arm[k]) > .002) this._reach(k, c, w * (1 - E.arm[k]));
    for (const k of ["L", "R"]) for (const [c, w] of E.touch[k]) this._reach(k, c, w);
    if (E.palms && E.palms[0] > .002) this._palms(...E.palms);
    if (this.bust) { const u = B[this.bust.par], tw = u.w.clone().multiply(u.R.clone().invert()), c = this.bust.c || (this.bust.c = new V()); c.set(0, 0, 0); for (const b of this.bust.pts) { b.w.copy(b.p).sub(u.P).applyQuaternion(tw).add(u.p); b.m.copy(b.n).applyQuaternion(tw); c.add(b.w); } c.divideScalar(this.bust.pts.length); }
    if (this.clear !== false) for (const k of ["L", "R"]) this._skirt(k);
    if (this.clear !== false) for (const k of ["L", "R"]) this._clear(k, Math.max(0, ...E.touch[k].map(x => x[1]), ...base.list.filter(x => x[0] === k).map(x => x[2] * (1 - E.arm[k]))));
    if (this.clear !== false && !(E.palms && E.palms[0] > .5)) this._apart();
    if (E.palms && E.palms[0] > .002) this._palms(...E.palms);
    if (this.clear !== false && E.palms && E.palms[0] > .002 && E.palms[0] < .97) for (const k of ["L", "R"]) this._skirt(k);
    this._even(dt, "pose");
    if (this.clear !== false) this.limbs.solve(this, dt, !!(E.palms && E.palms[0] > .002));
    if (this.solid) { this.solid.solve(dt, E); this._even(dt, "hand"); }
    this.poseSupport = support ? settlePose(this, support.weight, support.seated, support.lying) : null;
    for (const n of this.order) B[n].b.quaternion.copy(B[n].q);
    hip.b.position.copy(hip.t);

    if (this.face) {
      const fk = em ? this._track(em.e.face, em.t, null) : null; let want = fk ? fk[1] : this.D.faces[this.mood] || {};
      if (em && em.mirror) { const o = {}; for (const [n, v] of Object.entries(want)) o[n.endsWith("Left") ? n.slice(0, -4) + "Right" : n.endsWith("Right") ? n.slice(0, -5) + "Left" : n] = v; want = o; }
      for (const n of new Set([...Object.keys(this.w), ...Object.keys(want)])) { const to = want[n] || 0, quick = n.startsWith("eyeBlink"); this.w[n] = ease(this.w[n] || 0, to, quick ? .045 : em ? .11 : .28); if (!to && this.w[n] < .002) delete this.w[n]; }
      if (t > this.blinkAt) this._blink();
      const out = { ...this.w }; if (this.talk > 0) for (const n in out) if (/^(jaw|mouth(Upper|Lower|Pucker|Funnel|Shrug|Press|Roll|Close))/.test(n)) out[n] *= 1 - this.talk; for (const [n, v] of Object.entries(this.extraFace)) out[n] = clamp((out[n] || 0) + v);
      if (this.blinkT >= 0) { const b = t - this.blinkT, v = b < .075 ? smoother(b / .075) : b < .11 ? 1 : 1 - smoother((b - .11) / .17); if (b > .28) this.blinkT = -1; else for (const n of ["eyeBlinkLeft", "eyeBlinkRight"]) out[n] = Math.max(out[n] || 0, v); }
      this.face.set(out).gaze(g.yaw, g.pitch);
    }
  }
  _blink() { if (this.blinkT < 0) this.blinkT = this.t; this.blinkAt = this.t + (this.rnd() < .14 ? .35 : 2 + 3.6 * this.rnd()); }
}
