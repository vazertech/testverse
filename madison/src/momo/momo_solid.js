import * as THREE from "three";
const V = THREE.Vector3, Q = THREE.Quaternion, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const SOLID = {
  gap: .0012,
  soft: .0012, brake: [.045, .011],
  stiff: 30,
  bust: .004,
  its: [5, 4],
  calm: [1, 1], free: [.16, .12],
  go: .8,
  cost: { move: .3, turn: .0016, swing: .006, bend: .0006, curl: .0005, spread: .0016 },
};
const TUBE = [20, 16, -.2, 1.5];
const FING = ["index", "mid", "ring", "pinky"], NV = 22, FAR = 9;
const unb = async s => new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(s), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());

export class MomoSolid {
  static async open(bytes) {
    const J = JSON.parse(new TextDecoder().decode(bytes)), raw = await unb(J.d), w = await unb(J.w), [nx, ny, nz] = J.n, n = nx * ny * nz, D = new Int16Array(n);
    for (let i = 0; i < n; i += nx) { let a = 0, b = 0; for (let x = 0; x < nx; x++) { const k = i + x, e = (raw[k] | raw[n + k] << 8) << 16 >> 16, v = e + (x > 1 ? 2 * a - b : 0); D[k] = v; b = a; a = v; } }
    return { ...J, d: null, D, w };
  }

  constructor(map, moves, root) {
    Object.assign(this, { S: SOLID, J: map, D: map.D, G: map.D.slice(), m: moves, root, on: true, extra: { L: [], R: [] }, tubes: { L: [], R: [] }, back: { f: -1, j: 0 }, slack: 0, slip: 0, slipT: 9, tick: 0, met: false, zero: new Float64Array(NV) });
    const B = moves.B; this.bones = map.b.map(n => B[n]); this.A = new Float32Array(12 * this.bones.length); this.A2 = this.A.slice();
    this._feet(); this.arm = {};
    for (const s of ["L", "R"]) this.arm[s] = this._arm(s);
    this.JJ = new Float64Array(NV * NV); this.g = new Float64Array(NV); this.row = new Float64Array(NV); this.q = new Float32Array(3); this.o = new Float32Array(4); this.wt = new Float32Array(13);
  }

  _feet() {
    const { D, J } = this, [nx, ny, nz] = J.n, nxy = nx * ny, F = this.foot = new Uint16Array(D.length), id = new Map(), P = this.patch = [null];
    for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
      const i = x + nx * y + nxy * z, d = D[i]; if (d < -200 || d > 900) continue;
      let gx = D[i + 1] - D[i - 1], gy = D[i + nx] - D[i - nx], gz = D[i + nxy] - D[i - nxy]; const l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1, s = d * J.u / J.h / l; gx = x - gx * s; gy = y - gy * s; gz = z - gz * s;
      F[i] = this._patch(id, P, gx * .75, gy * .75, gz * .75);
    }
    this.pid = id; this.near = P.map(p => { const l = []; if (p) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const k = id.get(p[0] + a + 512 * (p[1] + b + 512 * (p[2] + c))); if (k && (a || b || c)) l.push(k, .008 * Math.hypot(a, b, c)); } return l; });
  }
  _patch(id, P, x, y, z) { const a = Math.round(x), b = Math.round(y), c = Math.round(z), k = a + 512 * (b + 512 * c); let i = id.get(k); if (i === undefined) { i = P.length; id.set(k, i); P.push([a, b, c]); } return i; }
  _at(G, x, y, z, out) {
    const J = this.J, [nx, ny, nz] = J.n, h = J.h; x = (x - J.o[0]) / h; y = (y - J.o[1]) / h; z = (z - J.o[2]) / h;
    if (!(x > 0 && y > 0 && z > 0 && x < nx - 1.001 && y < ny - 1.001 && z < nz - 1.001)) return FAR;
    const i = x | 0, j = y | 0, k = z | 0, u = x - i, v = y - j, w = z - k, a = i + nx * (j + ny * k), b = a + nx, c = a + nx * ny, d = c + nx, g = G;
    const x0 = g[a] + (g[a + 1] - g[a]) * u, x1 = g[b] + (g[b + 1] - g[b]) * u, x2 = g[c] + (g[c + 1] - g[c]) * u, x3 = g[d] + (g[d + 1] - g[d]) * u, y0 = x0 + (x1 - x0) * v, y1 = x2 + (x3 - x2) * v;
    if (out) {
      const dx = ((g[a + 1] - g[a]) * (1 - v) + (g[b + 1] - g[b]) * v) * (1 - w) + ((g[c + 1] - g[c]) * (1 - v) + (g[d + 1] - g[d]) * v) * w, dy = (x1 - x0) * (1 - w) + (x3 - x2) * w, dz = y1 - y0, l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      out[0] = dx / l; out[1] = dy / l; out[2] = dz / l;
    }
    return (y0 + (y1 - y0) * w) * J.u;
  }
  _joints(x, y, z, out, at) {
    const J = this.J, [nx, ny, nz] = J.wn, h = 3 * J.h, n = nx * ny * nz, W = J.w; x = clamp((x - J.o[0]) / h, 0, nx - 1.001); y = clamp((y - J.o[1]) / h, 0, ny - 1.001); z = clamp((z - J.o[2]) / h, 0, nz - 1.001);
    const i = x | 0, j = y | 0, k = z | 0, u = x - i, v = y - j, w = z - k, a = i + nx * (j + ny * k), c = a + nx * ny, w0 = (1 - u) * (1 - v) * (1 - w), w1 = u * (1 - v) * (1 - w), w2 = (1 - u) * v * (1 - w), w3 = u * v * (1 - w), w4 = (1 - u) * (1 - v) * w, w5 = u * (1 - v) * w, w6 = (1 - u) * v * w, w7 = u * v * w;
    let sum = 0; for (let b = 0; b < 13; b++) { const o = b * n; let t = W[o + a] * w0 + W[o + a + 1] * w1 + W[o + a + nx] * w2 + W[o + a + nx + 1] * w3 + W[o + c] * w4 + W[o + c + 1] * w5 + W[o + c + nx] * w6 + W[o + c + nx + 1] * w7; if (b < 12) { if (t < 4) t = 0; sum += t; } else t /= 255; out[at + b] = t; }
    for (let b = 0; b < 12; b++) out[at + b] /= sum || 1;
  }
  dress(wr) {
    this.root.updateMatrixWorld(true);
    const H = new Float32Array(this.patch.length), p = new V(), inv = this.root.matrixWorld.clone().invert(), m = new THREE.Matrix4(), J = this.J, ex = { L: [], R: [] }, out = [0, 0, 0], tb = { L: [[], [], []], R: [[], [], []] }; this.extra = { L: [], R: [] };
    for (const t of wr.worn()) { const P = wr.got[t]; if (!P) continue; const hard = wr.W.items[t].kind === "rigid";
      for (const o of Object.values(P.meshes).flat()) { if (!o.visible) continue;
        const g = o.geometry, po = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, st = Math.max(1, Math.floor(po.count / 9000));
        m.multiplyMatrices(inv, o.matrixWorld); const on = o.isSkinnedMesh ? o.skeleton.bones.map(b => b.name) : null;
        if (!hard && on && g.attributes.momoGive && !g.userData.offGive) {
          g.userData.offGive = true; const gv = g.attributes.momoGive; for (let i = 0; i < po.count; i++) { if (gv.getZ(i) > .5 || gv.getZ(i) < -.5 || !gv.getX(i)) continue; p.fromBufferAttribute(po, i).applyMatrix4(m); const d = this._at(this.D, p.x, p.y, p.z, out), t = clamp((d - .012) / .014); if (t > 0) gv.setX(i, gv.getX(i) * (1 - t * t * (3 - 2 * t))); } gv.needsUpdate = true;
        }
        for (let i = 0; i < po.count; i += st) {
          p.fromBufferAttribute(po, i).applyMatrix4(m); let bn = "";
          if (on) { let w = 0, k = 0; for (let c = 0; c < 4; c++) if (sw.getComponent(i, c) > w) { w = sw.getComponent(i, c); k = si.getComponent(i, c); } bn = on[k]; }
          if (/^[lr]_(forearm|hand|.*carpal|thumb|index|mid|ring|pinky)/.test(bn) && !/toe/.test(bn)) { const s = bn[0] === "l" ? "L" : "R"; if (hard && this.m.B[bn]) ex[s].push([p.clone(), this.m.B[bn]]); if (!/thumb|\d$/.test(bn.replace(/twist\d/, ""))) tb[s][/forearm/.test(bn) ? 0 : 1].push(p.clone()); continue; }
          if (/^[lr]_upperarm/.test(bn)) { tb[bn[0] === "l" ? "L" : "R"][2].push(p.clone()); continue; }
          const d = this._at(this.D, p.x, p.y, p.z, out); if (d < -.004 || d > .088) continue;
          const k = this.pid.get(Math.round((p.x - d * out[0] - J.o[0]) / J.h * .75) + 512 * (Math.round((p.y - d * out[1] - J.o[1]) / J.h * .75) + 512 * Math.round((p.z - d * out[2] - J.o[2]) / J.h * .75))); if (k) H[k] = Math.max(H[k], d + (hard ? .001 : .0006));
        } } }
    for (let r = 0; r < 5; r++) { const A = H.slice(); for (let k = 1; k < H.length; k++) { const l = this.near[k]; let h = H[k]; for (let i = 0; i < l.length; i += 2) { const v = A[l[i]] - .6 * l[i + 1]; if (v > h) h = v; } H[k] = h; } }
    const { D, G, foot } = this, u = 1 / J.u; for (let i = 0; i < D.length; i++) { const f = foot[i]; G[i] = f && H[f] > 0 ? D[i] - H[f] * u : D[i]; }
    for (const s of ["L", "R"]) { this.extra[s] = this._pick(ex[s], 44).map(([p, b]) => this._point(s, p, b)); const b = n => this.m.B[(s === "L" ? "l_" : "r_") + n]; this.tubes[s] = [this._tube(0, b("forearmtwist2") || b("forearm"), b("forearm").P, b("hand").P, tb[s][0]), this._tube(1, b("hand"), b("hand").P, b("mid1").P, tb[s][1]), this._tube(2, b("upperarm"), b("upperarm").P, b("forearm").P, tb[s][2])].filter(Boolean); }
    for (const s of ["L", "R"]) { const A = this.arm[s]; A.pts = [...A.skin, ...this.extra[s]]; A.w = new Float32Array(13 * A.pts.length); A.fresh = true; }
  }

  _tube(part, b, A, E, pts) {
    if (pts.length < 12) return null; const NT = TUBE[0], NA = TUBE[1], d = E.clone().sub(A), L = d.length(); d.divideScalar(L); const u = new V(0, 0, 1).addScaledVector(d, -d.z).normalize(), v = new V().crossVectors(d, u), a = new V(); let R = new Float32Array(NT * NA);
    for (const p of pts) { a.copy(p).sub(A); const t = a.dot(d) / L; a.addScaledVector(d, -t * L); const r = a.length(), i = Math.round((t - TUBE[2]) / TUBE[3] * (NT - 1)), j = Math.round(Math.atan2(a.dot(v), a.dot(u)) / (2 * Math.PI) * NA + NA) % NA; if (i < 0 || i >= NT || r > .09) continue; R[i * NA + j] = Math.max(R[i * NA + j], r); }
    for (let k = 0; k < 2; k++) { const O = R.slice(); for (let i = 0; i < NT; i++) for (let j = 0; j < NA; j++) { if (O[i * NA + j]) continue; const at = (x, y) => (x < 0 || x >= NT ? 0 : O[x * NA + (y + NA) % NA]), l = at(i, j - 1) || at(i, j - 2), r = at(i, j + 1) || at(i, j + 2); R[i * NA + j] = Math.max(Math.min(l, r), Math.min(at(i - 1, j), at(i + 1, j))); } }
    { const O = R.slice(), st = L * TUBE[3] / (NT - 1); for (let i = 0; i < NT; i++) for (let j = 0; j < NA; j++) { const at = x => (x < 0 || x >= NT ? 0 : O[x * NA + j]); R[i * NA + j] = Math.max(O[i * NA + j], at(i - 1) - 1.2 * st, at(i + 1) - 1.2 * st); } }
    const q = b.R.clone().invert(), o = x => x.clone().applyQuaternion(q); return { part, b, a: A.clone().sub(b.P).applyQuaternion(q), d: o(d), u: o(u), v: o(v), L, R, A: new V(), D: new V(), U: new V(), W: new V() };
  }

  _pick(l, n) { if (l.length <= n) return l; const o = [l[0]], d = new Float32Array(l.length).fill(9); while (o.length < n) { const p = o.at(-1)[0]; let b = 0; for (let i = 0; i < l.length; i++) { d[i] = Math.min(d[i], l[i][0].distanceToSquared(p)); if (d[i] > d[b]) b = i; } o.push(l[b]); } return o; }
  _point(side, p, b) {
    const s = side === "L" ? "l" : "r", B = this.m.B, m = /_(index|mid|ring|pinky|thumb)(\d)$/.exec(b.n), F = B[s + "_forearm"], H = B[s + "_hand"], d = H.P.clone().sub(F.P);
    return { b, l: p.clone().sub(b.P).applyQuaternion(b.R.clone().invert()), f: m ? (m[1] === "thumb" ? 4 : FING.indexOf(m[1])) : -1, j: m ? +m[2] : 0, t: /forearm/.test(b.n) ? clamp(p.clone().sub(F.P).dot(d) / d.lengthSq(), 0, 1) : 1, fore: /forearm/.test(b.n), p: new V(), d: 0 };
  }
  costs() { const C = SOLID.cost, o = new Float64Array(NV); for (let i = 0; i < NV; i++) o[i] = i < 3 ? C.move : i < 6 ? C.turn : i < 7 ? C.swing : i < 19 ? [C.bend, C.curl, C.spread][(i - 7) % 3] : C.curl; return o; }
  _arm(side) {
    const s = side === "L" ? "l" : "r", B = this.m.B, hand = [], fore = [], nail = [], p = new V(), inv = this.root.matrixWorld.clone().invert(), m = new THREE.Matrix4();
    this.root.traverse(o => {
      if (!o.isSkinnedMesh || !/Momo_Body/.test(o.name) || !/Arms|Fingernails/.test([o.material].flat()[0].name)) return; const g = o.geometry, po = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, n = o.skeleton.bones.map(b => b.name), nl = /nail/.test([o.material].flat()[0].name); m.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i < po.count; i += 2) { let w = 0, k = 0; for (let c = 0; c < 4; c++) if (sw.getComponent(i, c) > w) { w = sw.getComponent(i, c); k = si.getComponent(i, c); } const x = n[k]; if (x[0] !== s || x[1] !== "_" || /toe|upperarm|shoulder/.test(x)) continue; const b = B[x]; if (!b) continue; p.fromBufferAttribute(po, i).applyMatrix4(m); (nl ? nail : /forearm/.test(x) ? fore : hand).push([p.clone(), b]); }
    });
    const skin = [...this._pick(hand, 190), ...this._pick(nail, 20), ...this._pick(fore, 40)].map(([p, b]) => this._point(side, p, b));
    const at = n => B[s + "_" + n].P, np = new V().crossVectors(at("mid1").clone().sub(at("hand")), at("index1").clone().sub(at("pinky1"))).normalize(); if (s === "r") np.negate();
    const loc = (b, a) => a.clone().applyQuaternion(b.R.clone().invert()), J = [];
    for (const f of FING) { const b = [1, 2, 3].map(i => B[`${s}_${f}${i}`]), d = i => b[i + 1 > 2 ? 2 : i + 1].P.clone().sub(b[i + 1 > 2 ? 1 : i].P).normalize(), ax = i => new V().crossVectors(np, d(i)).normalize(); J.push([[b[0], loc(b[0], ax(0)), 1]], [[b[1], loc(b[1], ax(1)), 1], [b[2], loc(b[2], ax(2)), .7]], [[b[0], loc(b[0], np), 1]]); }
    { const b = [1, 2, 3].map(i => B[`${s}_thumb${i}`]), d0 = b[1].P.clone().sub(b[0].P).normalize(), d1 = b[2].P.clone().sub(b[1].P).normalize(), c = at("ring1").clone().sub(b[1].P), cp = c.clone().addScaledVector(d1, -c.dot(d1)).normalize(), a1 = new V().crossVectors(d1, cp).negate(), u = new V().crossVectors(d0, cp).normalize(), w = new V().crossVectors(d0, u).normalize(); J.push([[b[0], loc(b[0], u), 1]], [[b[0], loc(b[0], w), 1]], [[b[1], loc(b[1], a1), 1], [b[2], loc(b[2], a1), .8]]); }
    const cost = this.costs();
    const chain = this.m.order.map(n => B[n]).filter(x => x.side === side && (x.part === "arm" || x.part === "fingers"));
    return { side, s, skin, pts: skin, J, cost, chain, q0: chain.map(() => new Q()), x: new Float64Array(NV), xp: new Float64Array(NV), x0: new Float64Array(NV), on: 0, lo: new Float64Array(NV).fill(-9), hi: new Float64Array(NV).fill(9), w: new Float32Array(13 * skin.length), U: B[s + "_upperarm"], F: B[s + "_forearm"], H: B[s + "_hand"], h0: new V(), hw0: new Q(), fresh: true, r0: new Q(), deep: 0, left: 0, k: .0012, hl: new V(), hk: new V(), ax: J.map(l => l.map(() => new V())) };
  }
  _put(A, x) {
    const M = this.m, B = M.B; for (let i = 0; i < A.chain.length; i++) { const b = A.chain[i]; b.q.copy(A.q0[i]); M._fk(b, B[b.par]); }
    const t = Math.hypot(x[0], x[1], x[2]), r = Math.hypot(x[3], x[4], x[5]);
    if (t > 1e-6 || r > 1e-5) M._reach(A.side, { to: new V(A.h0.x + x[0], A.h0.y + x[1], A.h0.z + x[2]), hw: r > 1e-5 ? new Q().setFromAxisAngle(new V(x[3] / r, x[4] / r, x[5] / r), r).multiply(A.hw0) : A.hw0.clone(), w: 1 }, 1);
    if (Math.abs(x[6]) > 1e-5) M._swing(A.s, x[6]);
    let any = false; for (let k = 0; k < 15; k++) { const v = x[7 + k]; if (Math.abs(v) < 1e-5) continue; any = true; for (const [b, a, f] of A.J[k]) b.q.multiply(this.tq.setFromAxisAngle(a, v * f)); }
    if (any) for (const b of A.chain) if (b.part === "fingers") M._fk(b, B[b.par]);
  }
  _limits(A) {
    for (let k = 0; k < 15; k++) { let lo = -9, hi = 9; for (const [b, a, f] of A.J[k]) { const q = this.tq.copy(b.rest).invert().multiply(b.q), now = 2 * Math.atan2((q.x * a.x + q.y * a.y + q.z * a.z) * Math.sign(q.w || 1), Math.abs(q.w)), kind = k < 12 ? k % 3 : 2 + (k - 12), [l, h] = kind === 0 ? [-1.5, .42] : kind === 1 ? [-1.75, .12] : kind === 2 ? (k < 12 ? [-.3, .3] : [-.6, .6]) : kind === 3 ? [-.6, .6] : [-1.1, .3]; lo = Math.max(lo, Math.min(0, l - now) / f); hi = Math.min(hi, Math.max(0, h - now) / f); } A.lo[7 + k] = lo; A.hi[7 + k] = hi; }
    A.lo[6] = -.7; A.hi[6] = .7; for (let i = 0; i < 3; i++) { A.lo[i] = -.25; A.hi[i] = .25; A.lo[3 + i] = -.8; A.hi[3 + i] = .8; }
  }
  _frames() {
    const A = this.A, q = this.tq || (this.tq = new Q()), v = this.tv || (this.tv = new V()), m = this.tm || (this.tm = new THREE.Matrix4());
    this.bones.forEach((b, i) => { q.copy(b.R).multiply(v && this.tq2 ? this.tq2.copy(b.w).invert() : (this.tq2 = new Q()).copy(b.w).invert()); m.makeRotationFromQuaternion(q); const e = m.elements, o = 12 * i; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) A[o + 3 * r + c] = e[r + 4 * c]; v.copy(b.p).applyQuaternion(q); A[o + 9] = b.P.x - v.x; A[o + 10] = b.P.y - v.y; A[o + 11] = b.P.z - v.z; });
  }
  _look(p, w, at) {
    const A = this.A, q = this.q, o = this.o; let x = 0, y = 0, z = 0; for (let b = 0; b < 12; b++) { const k = w[at + b]; if (k < .01) continue; const e = 12 * b; x += k * (A[e] * p.x + A[e + 1] * p.y + A[e + 2] * p.z + A[e + 9]); y += k * (A[e + 3] * p.x + A[e + 4] * p.y + A[e + 5] * p.z + A[e + 10]); z += k * (A[e + 6] * p.x + A[e + 7] * p.y + A[e + 8] * p.z + A[e + 11]); }
    q[0] = x; q[1] = y; q[2] = z; const d = this._at(this.G, x, y, z, o); if (d > .05) return d;
    const a = o[0], b = o[1], c = o[2]; let X = 0, Y = 0, Z = 0; for (let i = 0; i < 12; i++) { const k = w[at + i]; if (k < .01) continue; const e = 12 * i; X += k * (A[e] * a + A[e + 3] * b + A[e + 6] * c); Y += k * (A[e + 1] * a + A[e + 4] * b + A[e + 7] * c); Z += k * (A[e + 2] * a + A[e + 5] * b + A[e + 8] * c); }
    const l = Math.sqrt(X * X + Y * Y + Z * Z) || 1; o[0] = X / l; o[1] = Y / l; o[2] = Z / l; return d;
  }
  _caps(side) {
    const M = this.m, B = M.B, C = this.caps || (this.caps = { L: [], R: [] }); if (!C.L.length) for (const x of M.contact.caps) { const b = B[x.b.name]; if (!b) continue; const i = b.R.clone().invert(), a = x.lo.clone().sub(b.P).applyQuaternion(i), e = x.hi.clone().sub(b.P).applyQuaternion(i); C[x.side].push({ b, a, e, r0: x.r0, r1: x.r1, A: new V(), E: new V(), part: x.part }); if (x.part === "ring1") { const y = B[x.b.name.replace("ring", "pinky")], z = B[x.b.name.replace("ring1", "pinky3")]; if (y && z) { const iy = y.R.clone().invert(); C[x.side].push({ b: y, a: new V(), e: z.P.clone().lerp(y.P, -.35).sub(y.P).applyQuaternion(iy), r0: x.r0 * .9, r1: x.r1 * .88, A: new V(), E: new V(), part: "pinky1" }); } } }
    const l = C[side]; for (const c of l) { c.A.copy(c.a).applyQuaternion(c.b.w).add(c.b.p); c.E.copy(c.e).applyQuaternion(c.b.w).add(c.b.p); } return l;
  }

  _tubes(side) { for (const T of this.tubes[side]) { T.A.copy(T.a).applyQuaternion(T.b.w).add(T.b.p); T.D.copy(T.d).applyQuaternion(T.b.w); T.U.copy(T.u).applyQuaternion(T.b.w); T.W.copy(T.v).applyQuaternion(T.b.w); } }
  _hits(p, caps, tubes, k, hit, gap = SOLID.gap - this.slack) {
    for (const C of caps) { const dx = C.E.x - C.A.x, dy = C.E.y - C.A.y, dz = C.E.z - C.A.z, ex = p.x - C.A.x, ey = p.y - C.A.y, ez = p.z - C.A.z, t = clamp((ex * dx + ey * dy + ez * dz) / (dx * dx + dy * dy + dz * dz)), nx = ex - dx * t, ny = ey - dy * t, nz = ez - dz * t, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1e-5, c = C.r0 + (C.r1 - C.r0) * t + gap - l; if (c > -k) hit(nx / l, ny / l, nz / l, c, C.part === "forearm" ? 0 : C.part === "hand" ? 1 : 2, t); }
    for (const T of tubes) {
      const x = p.x - T.A.x, y = p.y - T.A.y, z = p.z - T.A.z, h = x * T.D.x + y * T.D.y + z * T.D.z, t = (h / T.L - TUBE[2]) / TUBE[3] * (TUBE[0] - 1); if (!(t > 0 && t < TUBE[0] - 1.001)) continue; const nx = x - T.D.x * h, ny = y - T.D.y * h, nz = z - T.D.z * h, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1e-5; if (l > .1) continue;
      const g = (Math.atan2(nx * T.W.x + ny * T.W.y + nz * T.W.z, nx * T.U.x + ny * T.U.y + nz * T.U.z) / (2 * Math.PI) + 1) * TUBE[1], i = t | 0, f = t - i, j = g | 0, e = g - j, at = (a, b) => T.R[a * TUBE[1] + b % TUBE[1]], R = (at(i, j) * (1 - e) + at(i, j + 1) * e) * (1 - f) + (at(i + 1, j) * (1 - e) + at(i + 1, j + 1) * e) * f; if (R < .012) continue;
      const c = R + gap - l; if (c > -k) hit(nx / l, ny / l, nz / l, c, T.part, clamp(h / T.L));
    }
  }

  solve(dt, E) {
    if (!this.on) return; const M = this.m, B = M.B; this.tq ||= new Q(); this._frames(); const pal = E.palms ? clamp(E.palms[0]) : 0;
    for (const s of ["L", "R"]) {
      const A = this.arm[s]; A.chain.forEach((b, i) => A.q0[i].copy(b.q)); A.h0.copy(A.H.p); A.hw0.copy(A.H.w); this._limits(A);
      { const v = this.tv.copy(A.h0).sub(B.spine4.p).applyQuaternion(this.tq.copy(B.spine4.w).invert()), sp = A.fresh ? 0 : v.distanceTo(A.hl) / Math.max(dt, .004), k = clamp(sp * SOLID.brake[0], SOLID.soft, SOLID.brake[1]); A.hl.copy(v); A.k += (k - A.k) * (1 - Math.exp(-dt / (k > A.k ? .03 : .14))); }
      const hd = E.touch[s].some(x => x[1] > .5 && x[0].anchor === "head"), an = hd ? B.head : B.spine4, r = an.w; if (A.an === an) { const d = this.tq.copy(A.r0).invert().premultiply(r), v = this.tv; for (const k of [0, 3]) { v.set(A.x[k], A.x[k + 1], A.x[k + 2]).applyQuaternion(d); A.x[k] = v.x; A.x[k + 1] = v.y; A.x[k + 2] = v.z; v.set(A.x0[k], A.x0[k + 1], A.x0[k + 2]).applyQuaternion(d); A.x0[k] = v.x; A.x0[k + 1] = v.y; A.x0[k + 2] = v.z; } } A.an = an; A.r0.copy(r); for (let i = 0; i < NV; i++) { const v = A.x[i] - A.x0[i]; A.xp[i] = A.x[i] + (A.fresh ? 0 : v * SOLID.go * A.on); } A.x0.set(A.x); A.on += ((A.touch ? 1 : 0) - A.on) * (1 - Math.exp(-dt / (A.touch ? .02 : .12))); A.touch = false;
    }
    this._astray(dt, pal);
    for (let round = 0; round < 2; round++) for (const s of ["L", "R"]) this._side(this.arm[s], this.arm[s === "L" ? "R" : "L"], dt, pal, round);
    if (pal > 0) {
      const L = this.arm.L, R = this.arm.R, own = this.tq.copy(B.spine4.w).multiply(this.tq2.copy(B.spine4.R).invert()).clone(), io = own.clone().invert(), l = new V(...L.x.slice(0, 3)).applyQuaternion(io), r = new V(...R.x.slice(0, 3)).applyQuaternion(io), y = Math.abs(l.y) > Math.abs(r.y) ? l.y : r.y, z = Math.abs(l.z) > Math.abs(r.z) ? l.z : r.z;
      l.lerp(new V(0, y, z), pal).applyQuaternion(own); r.lerp(new V(0, y, z), pal).applyQuaternion(own); L.x.set([l.x, l.y, l.z]); R.x.set([r.x, r.y, r.z]); this._put(L, L.x); this._put(R, R.x);
    }
  }
  _astray(dt, pal) {
    const met = this.met; this.met = false; this.slipT += dt; if (this.slip) { const L = this.arm.L, R = this.arm.R, m = this._off(L) + this._off(R); this.slack = Math.min(.035, this.slack + dt * .035 / .1); if (this.slack >= .035 && (m < this.slip || this.slipT > .4)) { this.slip = 0; this.slipT = 0; } return; }
    this.slack = Math.max(0, this.slack - dt * .035 / .35); if (!met || pal > .1 || this.slack > 0 || this.slipT < .5) return; const L = this.arm.L, R = this.arm.R, m = this._off(L) + this._off(R); if (m < .03 || (this.tick = (this.tick + 1) % 3)) return;
    this._put(L, this.zero); this._put(R, this.zero); let pd = 0, bd = 0; for (const [A, O] of [[L, R], [R, L]]) { const caps = this._caps(O.side); this._tubes(O.side); for (let i = 0; i < A.pts.length; i++) { const p = A.pts[i]; p.p.copy(p.l).applyQuaternion(p.b.w).add(p.b.p); this._hits(p.p, caps, this.tubes[O.side], 0, (x, y, z, c) => { if (c > pd) pd = c; }); bd = Math.max(bd, SOLID.gap - SOLID.bust * A.w[13 * i + 12] - this._look(p.p, A.w, 13 * i)); } }
    this._put(L, L.x); this._put(R, R.x); if (m > .022 + 2 * pd + 3 * bd) { this.slip = .012 + 3 * bd; this.slipT = 0; }
  }
  _off(A) { const x = A.x; return Math.hypot(x[0], x[1], x[2]) + .06 * Math.hypot(x[3], x[4], x[5]); }
  _side(A, O, dt, pal, round) {
    const { JJ, g, row, o } = this, x = A.x, P = A.pts, S = SOLID, tp = this.tp || (this.tp = new V()), ax = new V(), caps = this._caps(O.side), tubes = this.tubes[O.side], other = 1 - clamp((pal - .8) / .2), U = A.U, F = A.F, H = A.H;
    this._tubes(O.side); const back = this.back, near = Math.min(O.H.p.distanceTo(H.p), O.H.p.distanceTo(F.p), O.F.p.distanceTo(H.p), tp.copy(F.p).add(H.p).distanceTo(this.tv.copy(O.F.p).add(O.H.p)) / 2) < .24;
    if (near) for (const q of O.pts) q.p.copy(q.l).applyQuaternion(q.b.w).add(q.b.p);
    const on = this.slip ? 0 : A.on, tauM = (S.free[0] + (S.calm[0] - S.free[0]) * on) / dt, tauF = (S.free[1] + (S.calm[1] - S.free[1]) * on) / dt, its = S.its[round];
    for (let it = 0; it < its; it++) {
      this._put(A, x); JJ.fill(0); g.fill(0); let act = 0, deep = 0;
      ax.subVectors(H.p, U.p).normalize(); for (let k = 0; k < 15; k++) for (let i = 0; i < A.J[k].length; i++) A.ax[k][i].copy(A.J[k][i][1]).applyQuaternion(A.J[k][i][0].w);
      const add = (p, nx, ny, nz, c, share) => {
        const k = A.k, r = c > k ? c : (c + k) * (c + k) / (4 * k), f = c > k ? 1 : (c + k) / (2 * k); if (c > deep) deep = c; act++; row.fill(0); const w = share * f * S.stiff, t = p.t, px = p.p.x - H.p.x, py = p.p.y - H.p.y, pz = p.p.z - H.p.z;
        row[0] = nx * t; row[1] = ny * t; row[2] = nz * t; if (p.fore) { const ux = p.p.x - U.p.x, uy = p.p.y - U.p.y, uz = p.p.z - U.p.z; row[6] = (ax.y * uz - ax.z * uy) * nx + (ax.z * ux - ax.x * uz) * ny + (ax.x * uy - ax.y * ux) * nz; }
        else { row[3] = py * nz - pz * ny; row[4] = pz * nx - px * nz; row[5] = px * ny - py * nx;
          if (p.f >= 0) for (let q = 0; q < 3; q++) { const i = p.f * 3 + q, l = A.J[i]; let s = 0; for (let e = 0; e < l.length; e++) { const b = l[e][0]; if (+b.n.at(-1) > p.j) continue; const a = A.ax[i][e], vx = p.p.x - b.p.x, vy = p.p.y - b.p.y, vz = p.p.z - b.p.z; s += l[e][2] * ((a.y * vz - a.z * vy) * nx + (a.z * vx - a.x * vz) * ny + (a.x * vy - a.y * vx) * nz); } row[7 + i] = s; } }
        for (let i = 0; i < NV; i++) { const a = row[i]; if (a === 0) continue; g[i] += w * a * r; for (let j = 0; j <= i; j++) JJ[i * NV + j] += w * a * row[j]; }
      };
      for (let i = 0; i < P.length; i++) {
        const p = P[i], at = 13 * i; p.p.copy(p.l).applyQuaternion(p.b.w).add(p.b.p); if (A.fresh) { this._joints(p.p.x, p.p.y, p.p.z, A.w, at); this._look(p.p, A.w, at); this._joints(this.q[0], this.q[1], this.q[2], A.w, at); }
        const d = this._look(p.p, A.w, at); if (it === 0 && round === 0) this._joints(this.q[0], this.q[1], this.q[2], A.w, at); p.d = d;
        const c = S.gap - S.bust * A.w[at + 12] - d; if (c > -A.k) add(p, o[0], o[1], o[2], c, 1);
        const oth = p.f === 4 ? 1 : other; if (oth > 0) this._hits(p.p, caps, tubes, A.k, (nx, ny, nz, c) => { this.met = true; add(p, nx, ny, nz, c, .55 * oth); });
      }
      if (near && other > 0 && this.tubes[A.side].length) {
        this._tubes(A.side);
        for (const q of O.pts) if (q.f !== 4) this._hits(q.p, [], this.tubes[A.side], A.k, (nx, ny, nz, c, part, t) => { if (part === 2) return; back.p = q.p; back.fore = part === 0; back.t = part === 0 ? t : 1; add(back, -nx, -ny, -nz, c, .55 * other); });
      }
      A.fresh = false; A.deep = deep; if (act) A.touch = true; let free = true; for (let i = 0; i < NV; i++) if (Math.abs(x[i]) > 1e-5) free = false; if (!act && free) { A.left = 0; return; }
      let top = 0; const fix = 1 + 400 * pal;
      for (let i = 0; i < NV; i++) { const l = A.cost[i] * (i > 2 && i !== 6 && i < 19 ? fix : 1), m = l * (i < 7 ? tauM : tauF); g[i] += -l * x[i] - m * (x[i] - A.xp[i]); JJ[i * NV + i] += l + m + 1e-9; if ((x[i] >= A.hi[i] - 1e-6 && g[i] > 0) || (x[i] <= A.lo[i] + 1e-6 && g[i] < 0)) { for (let j = 0; j < NV; j++) { if (j < i) JJ[i * NV + j] = 0; else if (j > i) JJ[j * NV + i] = 0; } JJ[i * NV + i] = 1; g[i] = 0; } }
      for (let i = 0; i < NV; i++) for (let j = 0; j <= i; j++) { let s = JJ[i * NV + j]; for (let k = 0; k < j; k++) s -= JJ[i * NV + k] * JJ[j * NV + k]; if (i === j) JJ[i * NV + i] = Math.sqrt(Math.max(s, 1e-12)); else JJ[i * NV + j] = s / JJ[j * NV + j]; }
      for (let i = 0; i < NV; i++) { let s = g[i]; for (let k = 0; k < i; k++) s -= JJ[i * NV + k] * g[k]; g[i] = s / JJ[i * NV + i]; } for (let i = NV - 1; i >= 0; i--) { let s = g[i]; for (let k = i + 1; k < NV; k++) s -= JJ[k * NV + i] * g[k]; g[i] = s / JJ[i * NV + i]; }
      const st = Math.min(1, .05 / (Math.hypot(g[0], g[1], g[2]) || 1), .4 / (Math.hypot(g[3], g[4], g[5]) || 1)); for (let i = 0; i < NV; i++) { let d = g[i] * st; if (i > 6) d = clamp(d, -.4, .4); const v = clamp(x[i] + d, A.lo[i], A.hi[i]); top = Math.max(top, Math.abs(v - x[i]) * (i < 3 ? 1 : .06)); x[i] = v; }
      if (!act) for (let i = 0; i < NV; i++) if (Math.abs(x[i]) < 2e-5) x[i] = 0; if (top < .00008) break;
    }
    this._put(A, x); A.left = A.deep;
  }
}
