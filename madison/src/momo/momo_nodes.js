import * as THREE from "three";
import { addHook } from "./momo_look.js";
const V = THREE.Vector3, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = u => { u = clamp(u); return u * u * (3 - 2 * u); };

export const NODES = {
  out: 0, down: 8,
  soft: 130,
  form: 500,
  shear: 1800,
  give: .1,
  valley: .05,
  grav: .22,
  step: 1 / 240,
};
const CLOTH = {
  sdbody: { gather: 5, lift: 1, side: .004, under: .004, h: .018, attach: 2600, stretch: .06, short: .55, bend: 2400, loose: 90, tau: .0008 }, jeans: { trim: .17, over: .008, line: 1, h: .03, attach: 900, loose: 70, tau: .003 }, cc06: { h: .022, attach: 1200, loose: 150, tau: .0006 },
  mbshirt: { weave: 1, grip: .35, h: .022, attach: 2400, loose: 420, stretch: .012, short: .97, bend: 5200, tau: .002 }, egdress: { weave: 1, grip: .45, h: .022, attach: 2600, loose: 420, stretch: .012, short: .97, bend: 5200, tau: .002 },
  mscheer: { weave: .7, grip: .5, h: .022, attach: 2200, loose: 260, stretch: .02, short: .94, bend: 3600, tau: .0015 }, mbskirt: { weave: .7, grip: .6, h: .022, attach: 1800, loose: 160, stretch: .02, short: .94, bend: 2600, tau: .0015 }, oliskirt: { weave: .8, grip: .5, h: .022, attach: 2200, loose: 260, stretch: .015, short: .96, bend: 3600, tau: .0015 },
  cjcurb: { h: .012, attach: 160, loose: 120, tau: .001, rope: 1 }, default: { h: .022, attach: 1500, loose: 90, tau: .0015 },
};

export class MomoNodes {
  constructor(root, contact, wear = {}) {
    this.wear = wear;
    this.push = new V(); this._pl = new V(); this._pq = new THREE.Quaternion();
    this.root = root; this.contact = contact; this.on = true; this.items = {}; this.W = 64;
    const body = []; root.traverse(o => { if (o.isSkinnedMesh && /Momo_Body/.test(o.name) && /Legs|Arms|_Body$/.test(o.material.name)) body.push(o); });
    this.mesh = body[0]; this.tex = { value: null }; this.pl = { value: new THREE.Vector4(1, 0, 0, 0) };
    this.body = this._item("body", body, v => v.h);
    this._soft(this.body);
    this.dress();
  }

  _item(name, meshes, spacing, sew = 0, edges = false) {
    const P = [], N = [], B = [], K = [], at = [], weld = new Map(), id = [], p = new V(), nn = new V(), tris = []; let off = 0;
    for (const o of meshes) {
      const g = o.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, no = g.attributes.normal, n = si.count, ix = g.index, local = new Int32Array(n), pec = o.skeleton.bones.map(b => /^l_pectoral/.test(b.name) ? 1 : /^r_pectoral/.test(b.name) ? -1 : 0);
      for (let i = 0; i < n; i++) {
        THREE.Mesh.prototype.getVertexPosition.call(o, i, p); nn.fromBufferAttribute(no, i);
        const k = (Math.round(p.x * 5000) + 8192) * 2 ** 28 + (Math.round(p.y * 5000) + 4096) * 2 ** 14 + (Math.round(p.z * 5000) + 8192); let side = 0; for (let c = 0; c < 4; c++) side += pec[si.getComponent(i, c)] * sw.getComponent(i, c); const kk = k + (side > .002 ? "l" : side < -.002 ? "r" : ""); let w = weld.get(kk);

        if (!Number.isFinite(p.x + p.y + p.z)) throw new Error("a point without a place");
        if (w === undefined) { w = P.length / 3; weld.set(kk, w); P.push(p.x, p.y, p.z); N.push(nn.x, nn.y, nn.z); K.push(o.skeleton); B.push([0, 1, 2, 3].map(c => [si.getComponent(i, c), sw.getComponent(i, c)]).filter(x => x[1] > 0)); } else { N[3 * w] += nn.x; N[3 * w + 1] += nn.y; N[3 * w + 2] += nn.z; }
        local[i] = w;
      }
      const m = ix ? ix.count : n; for (let i = 0; i < m; i += 3) { const a = local[ix ? ix.getX(i) : i], b = local[ix ? ix.getX(i + 1) : i + 1], c = local[ix ? ix.getX(i + 2) : i + 2]; if (a !== b && b !== c && a !== c) tris.push(a, b, c); }
      at.push({ o, local }); off += n;
    }
    const n = P.length / 3, I = { sew, edges, name, meshes: at, n, P: new Float32Array(P), N: new Float32Array(N), B, K, tris };
    for (let i = 0; i < n; i++) { const l = Math.hypot(I.N[3 * i], I.N[3 * i + 1], I.N[3 * i + 2]) || 1; I.N[3 * i] /= l; I.N[3 * i + 1] /= l; I.N[3 * i + 2] /= l; }
    I.info = i => this._info(I, i); if (name === "body") this._split(I); I.h = new Float32Array(n); for (let i = 0; i < n; i++) I.h[i] = spacing(I.info(i), i, I);
    this._spread(I); return I;
  }
  _info(I, i) {
    const s = { pecL: 0, pecR: 0, gluL: 0, gluR: 0, thi: 0, shin: 0, arm: 0, fore: 0, hand: 0, foot: 0, head: 0, belly: 0, chest: 0, side: 0 };
    for (const [b, w] of I.B[i]) { const n = I.K[i].bones[b].name, L = n[0] === "l" && n[1] === "_", R = n[0] === "r" && n[1] === "_"; if (L) s.side += w; if (R) s.side -= w;
      if (/pectoral/.test(n)) s[L ? "pecL" : "pecR"] += w; else if (/glute/.test(n)) s[L ? "gluL" : "gluR"] += w; else if (/thigh/.test(n)) s.thi += w; else if (/shin/.test(n)) s.shin += w; else if (/upperarm/.test(n)) s.arm += w; else if (/forearm/.test(n)) s.fore += w; else if (/hand|carpal|thumb|index|mid|ring|pinky/.test(n) && !/toe/.test(n)) s.hand += w; else if (/foot|toe|metatarsal/.test(n)) s.foot += w; else if (/neck|head|ear|chin/.test(n)) s.head += w; else if (/spine1|spine2|pelvis|hip/.test(n)) s.belly += w; else s.chest += w; }
    s.pec = s.pecL + s.pecR; s.glu = s.gluL + s.gluR; s.h = s.pec > .04 ? .016 : s.glu > .04 ? .022 : s.hand + s.head + s.foot > .6 ? .05 : s.fore > .5 ? .035 : .028; return s;
  }
  _split(I) {
    const { P, N, n, tris } = I, sd = I.sd = new Int8Array(n), dx = new Float32Array(n), fl = []; let lo = 9, hi = -9;
    for (let i = 0; i < n; i++) { const x = P[3 * i]; if (Math.abs(x) > .06 || P[3 * i + 2] < 0) continue; const f = I.info(i), w = f.pecL - f.pecR; sd[i] = Math.abs(w) > .002 ? Math.sign(w) : Math.abs(x) < .001 && P[3 * i + 1] > 1.12 && P[3 * i + 1] < 1.37 && P[3 * i + 2] > .035 ? 2 : 0; if (sd[i] === 2) { fl.push([P[3 * i + 1], P[3 * i + 2]]); lo = Math.min(lo, P[3 * i + 1]); hi = Math.max(hi, P[3 * i + 1]); } }
    if (!fl.length) return; fl.sort((a, b) => a[0] - b[0]); const floor = y => { let k = 1; while (k < fl.length - 1 && fl[k][0] < y) k++; const [a, b] = [fl[k - 1], fl[k]], t = clamp((y - a[0]) / Math.max(1e-6, b[0] - a[0])); return a[1] + (b[1] - a[1]) * t; };
    const nb = new Map(), at = i => { if (!nb.has(i)) nb.set(i, new Set()); return nb.get(i); }; for (let i = 0; i < tris.length; i += 3) { const t = [tris[i], tris[i + 1], tris[i + 2]]; if (t.every(k => Math.abs(P[3 * k]) < .07 && P[3 * k + 2] > 0)) for (const a of t) for (const b of t) if (a !== b) at(a).add(b); }
    const want = new Float32Array(n), l = [...nb.keys()]; for (const i of l) if (Math.abs(sd[i]) === 1 && P[3 * i + 1] > lo - .004 && P[3 * i + 1] < hi + .004) want[i] = clamp((P[3 * i + 2] - floor(P[3 * i + 1])) * NODES.valley, .0002, .003);
    for (let it = 0; it < 30; it++) for (const i of l) { if (sd[i] === 2) { dx[i] = -P[3 * i]; continue; } if (Math.abs(P[3 * i]) > .05) continue; let a = 0; const s = nb.get(i); for (const j of s) a += sd[j] === 2 ? 0 : dx[j]; a /= s.size; const k = sd[i]; if (Math.abs(k) === 1 && want[i] > 0 && (P[3 * i] + a) * k < want[i]) a = k * want[i] - P[3 * i]; dx[i] = a; }
    const hit = new Uint8Array(n); for (const i of l) if (Math.abs(dx[i]) > 1e-5) { hit[i] = 1; P[3 * i] += dx[i]; for (const j of nb.get(i)) hit[j] = 1; }
    const nn = new Map(); for (let i = 0; i < tris.length; i += 3) { const a = tris[i], b = tris[i + 1], c = tris[i + 2]; if (!hit[a] && !hit[b] && !hit[c]) continue; const ux = P[3 * b] - P[3 * a], uy = P[3 * b + 1] - P[3 * a + 1], uz = P[3 * b + 2] - P[3 * a + 2], vx = P[3 * c] - P[3 * a], vy = P[3 * c + 1] - P[3 * a + 1], vz = P[3 * c + 2] - P[3 * a + 2]; for (const k of [a, b, c]) { if (!nn.has(k)) nn.set(k, [0, 0, 0]); const q = nn.get(k); q[0] += uy * vz - uz * vy; q[1] += uz * vx - ux * vz; q[2] += ux * vy - uy * vx; } }
    for (const [k, q] of nn) { const r = Math.hypot(...q); if (hit[k] && r > 0) N.set(q.map(x => x / r), 3 * k); }
    for (const { o, local } of I.meshes) { const p = o.geometry.attributes.position, q = o.geometry.attributes.normal; for (let i = 0; i < local.length; i++) { const v = local[i]; if (!hit[v]) continue; p.setX(i, p.getX(i) + dx[v]); q.setXYZ(i, N[3 * v], N[3 * v + 1], N[3 * v + 2]); } p.needsUpdate = q.needsUpdate = true; }
  }
  _spread(I) {
    const { P, n, tris } = I, cell = .02, grid = new Map(), key = (x, y, z) => (x + 512) * 1048576 + (y + 512) * 1024 + (z + 512), node = [], own = new Int32Array(n).fill(-1), dist = new Float32Array(n).fill(9);
    const c3 = i => [Math.floor(P[3 * i] / cell), Math.floor(P[3 * i + 1] / cell), Math.floor(P[3 * i + 2] / cell)];
    const ord = Array.from({ length: n }, (_, i) => i); for (let i = n - 1, s = 9; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    if (I.edges) {
      const e = new Map(), rim = new Uint8Array(n); for (let i = 0; i < tris.length; i += 3) for (let k = 0; k < 3; k++) { const a = tris[i + k], b = tris[i + (k + 1) % 3], q = a < b ? a * 1048576 + b : b * 1048576 + a; e.set(q, (e.get(q) || 0) + 1); } for (const [q, c] of e) if (c === 1) rim[Math.floor(q / 1048576)] = rim[q % 1048576] = 1;
      ord.sort((a, b) => rim[b] - rim[a]);
    }
    for (const i of ord) {
      const h = I.h[i], r = Math.ceil(h / cell), [x, y, z] = c3(i); let ok = true;
      for (let a = -r; a <= r && ok; a++) for (let b = -r; b <= r && ok; b++) for (let c = -r; c <= r && ok; c++) for (const k of grid.get(key(x + a, y + b, z + c)) || []) { const j = node[k], d = Math.hypot(P[3 * i] - P[3 * j], P[3 * i + 1] - P[3 * j + 1], P[3 * i + 2] - P[3 * j + 2]); if (d < h && I.N[3 * i] * I.N[3 * j] + I.N[3 * i + 1] * I.N[3 * j + 1] + I.N[3 * i + 2] * I.N[3 * j + 2] > -.2) { ok = false; break; } }
      if (!ok) continue; const k = key(x, y, z); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(node.length); node.push(i);
    }
    const deg = new Int32Array(n + 1); for (let i = 0; i < tris.length; i++) deg[tris[i] + 1] += 2; for (let i = 0; i < n; i++) deg[i + 1] += deg[i]; const adj = new Int32Array(deg[n]), fill = deg.slice();
    for (let i = 0; i < tris.length; i += 3) for (let e = 0; e < 3; e++) { const a = tris[i + e], b = tris[i + (e + 1) % 3], c = tris[i + (e + 2) % 3]; adj[fill[a]++] = b; adj[fill[a]++] = c; }
    const sew = new Map(); if (I.sew) {
      const comp = new Int32Array(n).fill(-1); let nc = 0; for (let i = 0; i < n; i++) if (comp[i] < 0) { const st = [i]; comp[i] = nc; while (st.length) { const a = st.pop(); for (let e = deg[a]; e < deg[a + 1]; e++) if (comp[adj[e]] < 0) { comp[adj[e]] = nc; st.push(adj[e]); } } nc++; }
      if (nc > 1) { const g = new Map(), c = I.sew; for (let i = 0; i < n; i++) { const k = key(Math.floor(P[3 * i] / c), Math.floor(P[3 * i + 1] / c), Math.floor(P[3 * i + 2] / c)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
        for (let i = 0; i < n; i++) { const x = Math.floor(P[3 * i] / c), y = Math.floor(P[3 * i + 1] / c), z = Math.floor(P[3 * i + 2] / c), best = new Map(); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let e = -1; e < 2; e++) for (const j of g.get(key(x + a, y + b, z + e)) || []) { if (comp[j] === comp[i]) continue; const d = Math.hypot(P[3 * i] - P[3 * j], P[3 * i + 1] - P[3 * j + 1], P[3 * i + 2] - P[3 * j + 2]); if (d < c && d < (best.get(comp[j]) || [9])[0]) best.set(comp[j], [d, j]); } for (const [, j] of best.values()) { if (!sew.has(i)) sew.set(i, []); sew.get(i).push(j); if (!sew.has(j)) sew.set(j, []); sew.get(j).push(i); } } }
    }
    let q = []; node.forEach((i, k) => { own[i] = k; dist[i] = 0; q.push(i); });
    while (q.length) { const nx = []; for (const i of q) { const sw = sew.get(i), e0 = deg[i + 1] - deg[i], e1 = e0 + (sw ? sw.length : 0); for (let a = 0; a < e1; a++) { const j = a < e0 ? adj[deg[i] + a] : sw[a - e0], d = dist[i] + Math.hypot(P[3 * i] - P[3 * j], P[3 * i + 1] - P[3 * j + 1], P[3 * i + 2] - P[3 * j + 2]); if (d < dist[j] - 1e-7) { dist[j] = d; own[j] = own[i]; nx.push(j); } } } q = nx; }
    const nb = node.map(() => new Set()), ct = new Map();
    for (let i = 0; i < tris.length; i += 3) { const a = own[tris[i]], b = own[tris[i + 1]], c = own[tris[i + 2]]; if (a < 0 || b < 0 || c < 0) continue; if (a !== b) { nb[a].add(b); nb[b].add(a); } if (b !== c) { nb[b].add(c); nb[c].add(b); } if (a !== c) { nb[a].add(c); nb[c].add(a); } if (a !== b && b !== c && a !== c) { const k = [a, b, c].sort((x, y) => x - y).join(); if (!ct.has(k)) ct.set(k, [a, b, c]); } }
    for (const [i, l] of sew) for (const j of l) { const a = own[i], b = own[j]; if (a >= 0 && b >= 0 && a !== b) { nb[a].add(b); nb[b].add(a); } }
    I.node = node; I.nb = nb; I.ct = [...ct.values()];
    const bi = I.bi = new Int32Array(8 * n), bw = I.bw = new Float32Array(8 * n), near = i => { const [x, y, z] = c3(i), o = []; for (let r = 1; r < 7 && o.length < 9; r++) { o.length = 0; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) o.push(...(grid.get(key(x + a, y + b, z + c)) || [])); } return o; };
    const ring = node.map((_, k) => { const s = new Set([k, ...nb[k]]); for (const j of nb[k]) for (const q of nb[j]) s.add(q); return [...s]; });
    for (let i = 0; i < n; i++) {
      const cand = own[i] >= 0 ? ring[own[i]] : near(i), l = cand.map(k => [Math.hypot(P[3 * i] - P[3 * node[k]], P[3 * i + 1] - P[3 * node[k] + 1], P[3 * i + 2] - P[3 * node[k] + 2]), k]).sort((a, b) => a[0] - b[0]);
      const R = (l.length > 8 ? l[8][0] : (l.at(-1) || [0])[0] * 1.15) + 1e-4; let s = 0; for (let c = 0; c < 8 && c < l.length; c++) { const w = (1 - (l[c][0] / R) ** 2) ** 3; bi[8 * i + c] = l[c][1]; bw[8 * i + c] = w; s += w; } for (let c = 0; c < 8; c++) bw[8 * i + c] /= s || 1;
    }
  }
  _soft(I) {
    const m = I.node.length; I.s = new Float32Array(m); I.part = new Array(m).fill(""); I.off = new Float32Array(3 * m); I.armOf = new Int8Array(m);
    const piv = this.piv = {}; for (const s of ["l", "r"]) { const b = this.root.getObjectByName(s + "_pectoral"); piv[s] = new V().setFromMatrixPosition(b.matrixWorld).applyMatrix4(this.mesh.matrixWorld.clone().invert()); }
    I.node.forEach((v, k) => {
      const f = I.info(v), nz = I.N[3 * v + 2], sd = f.side > 0 ? "L" : "R", c = [];
      c.push([sm(f.pec / .7), "bust" + (f.pecL >= f.pecR ? "L" : "R")], [.72 * sm(f.glu / .6), "seat" + (f.gluL >= f.gluR ? "L" : "R")], [.4 * sm(f.thi / .8) * (1 - sm(f.shin / .3)), "thigh" + sd], [.3 * sm((f.arm - .45) / .4), "arm" + sd], [(.34 + .06 * nz) * sm((f.belly - .3) / .5) * (nz < -.2 ? .7 : 1), "belly"], [.3 * sm((f.shin - .6) / .3) * sm(.5 - nz), "calf" + sd]);
      c.sort((a, b) => b[0] - a[0]); if (c[0][0] > .07) { I.s[k] = c[0][0]; I.part[k] = c[0][1]; }
      I.armOf[k] = f.arm + f.fore + f.hand > .4 ? (f.side > 0 ? 1 : -1) : 0;
      if (f.pec > .01) { const L = f.pecL >= f.pecR, o = piv[L ? "l" : "r"], d = new V(I.P[3 * v], I.P[3 * v + 1], I.P[3 * v + 2]).sub(o), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(NODES.down * Math.PI / 180, (L ? 1 : -1) * NODES.out * Math.PI / 180, 0, "YXZ")), e = d.clone().applyQuaternion(q).sub(d).multiplyScalar(sm(f.pec / .7)); I.off.set([e.x, e.y, e.z], 3 * k); }
    });
  }
  dress() {
    const by = {}; this.root.traverse(o => { if (!o.isSkinnedMesh || !/^Wear_/.test(o.name)) return; let v = o.visible; for (let p = o.parent; p; p = p.parent) v = v && p.visible; if (!v) return; const t = o.name.split("_")[1]; if ((this.wear[t]?.kind || "cloth") !== "cloth" && !CLOTH[t]?.rope) return; (by[t] = by[t] || []).push(o); });
    const key = Object.entries(by).map(([t, l]) => t + ":" + l.map(o => o.name + (o.morphTargetInfluences || []).map(x => +(x > .5)).join("")).join()).join("|"); if (key === this.key) return; this.key = key;
    this.cloth = Object.entries(by).map(([t, l]) => { const k = t + "|" + l.map(o => o.uuid + (o.morphTargetInfluences || []).map(x => +(x > .5)).join("")).join(), C = CLOTH[t] || CLOTH.default; if (!this.items[k]) try { const I = this._item(t, l, () => C.h, .006, !!C.weave); I.C = C; if (C.line) this._lining(I); this._onSkin(I); this.items[k] = I; } catch (e) { console.warn("Momo: " + t + " goes on without physics", e); } return this.items[k]; }).filter(Boolean);
    this._join();
  }
  forget(tag) { for (const k in this.items) if (k.startsWith(tag + "|")) delete this.items[k]; }
  _skinGrid() {
    if (this.sg) return this.sg; const I = this.body, g = new Map(), c = .02; for (let i = 0; i < I.n; i++) { const k = (Math.floor(I.P[3 * i] / c) + 512) * 1048576 + (Math.floor(I.P[3 * i + 1] / c) + 512) * 1024 + Math.floor(I.P[3 * i + 2] / c) + 512; if (!g.has(k)) g.set(k, []); g.get(k).push(i); } return this.sg = g;
  }
  _under(x, y, z) {
    const g = this._skinGrid(), I = this.body, c = .02, a = Math.floor(x / c) + 512, b = Math.floor(y / c) + 512, e = Math.floor(z / c) + 512; let best = 9, at = -1;
    for (let r = 0; r < 7; r++) { if (best < (r - 1) * c) break; for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) { if (Math.max(Math.abs(i), Math.abs(j), Math.abs(k)) !== r) continue; for (const v of g.get((a + i) * 1048576 + (b + j) * 1024 + e + k) || []) { const d = Math.hypot(I.P[3 * v] - x, I.P[3 * v + 1] - y, I.P[3 * v + 2] - z); if (d < best) { best = d; at = v; } } } }
    return [at, best];
  }
  _lining(I) {
    const S = this.body, { P } = I, c = .02, key = (x, y, z) => (Math.floor(x / c) + 512) * 1048576 + (Math.floor(y / c) + 512) * 1024 + Math.floor(z / c) + 512;
    for (const { o, local } of I.meshes) {
      const g = o.geometry, ix = g.index; if (!ix || g.userData.lined !== undefined) continue; const nt = ix.count / 3, A = new Float32Array(9 * nt), G = new Float32Array(3 * nt), O = new Float32Array(3 * nt), face = new Float32Array(nt), grid = new Map(); g.userData.lined = 0;
      for (let t = 0; t < nt; t++) {
        const v = [0, 1, 2].map(k => 3 * local[ix.getX(3 * t + k)]); v.forEach((q, k) => { for (let a = 0; a < 3; a++) A[9 * t + 3 * k + a] = P[q + a]; }); const [ax, ay, az, bx, by, bz, cx, cy, cz] = A.subarray(9 * t, 9 * t + 9), ux = bx - ax, uy = by - ay, uz = bz - az, wx = cx - ax, wy = cy - ay, wz = cz - az, n = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx], m = [(ax + bx + cx) / 3, (ay + by + cy) / 3, (az + bz + cz) / 3], [b] = this._under(...m); G.set(n, 3 * t); if (b < 0) continue;
        const l = Math.hypot(...n) || 1; face[t] = (n[0] * S.N[3 * b] + n[1] * S.N[3 * b + 1] + n[2] * S.N[3 * b + 2]) / l; for (let a = 0; a < 3; a++) O[3 * t + a] = S.N[3 * b + a];
        if (face[t] > .1) { const lo = [0, 1, 2].map(a => Math.floor(Math.min(A[9 * t + a], A[9 * t + 3 + a], A[9 * t + 6 + a]) / c)), hi = [0, 1, 2].map(a => Math.floor(Math.max(A[9 * t + a], A[9 * t + 3 + a], A[9 * t + 6 + a]) / c)); for (let x = lo[0]; x <= hi[0]; x++) for (let y = lo[1]; y <= hi[1]; y++) for (let z = lo[2]; z <= hi[2]; z++) { const k = (x + 512) * 1048576 + (y + 512) * 1024 + z + 512; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(t); } }
      }
      const edge = new Map(), rim = new Map(); for (let t = 0; t < nt; t++) if (face[t] > .1) for (let k = 0; k < 3; k++) { const x = local[ix.getX(3 * t + k)], y = local[ix.getX(3 * t + (k + 1) % 3)], e = x < y ? x * 1048576 + y : y * 1048576 + x; edge.set(e, (edge.get(e) || 0) + 1); }
      const gone = new Uint8Array(nt), up = new THREE.Ray(), p = new V(), q = new V(), r = new V(), h = new V(), o0 = new V(), BA = [[1 / 3, 1 / 3], [.9, .05], [.05, .9], [.05, .05], [.48, .48], [.48, .04], [.04, .48]], R = .005;
      const over = (t, from) => { const seen = new Set(); for (let s = 0; s < 3; s++) { o0.copy(up.origin).addScaledVector(up.direction, .006 * s); for (const j of grid.get(key(o0.x, o0.y, o0.z)) || []) { if (j === t || seen.has(j)) continue; seen.add(j); if (up.intersectTriangle(p.fromArray(A, 9 * j), q.fromArray(A, 9 * j + 3), r.fromArray(A, 9 * j + 6), false, h)) { const d = h.distanceTo(up.origin); if (d > from && d < .0135) return true; } } } return false; };
      for (const [e, q] of edge) { if (q > 1) continue; const x = 3 * Math.floor(e / 1048576), y = 3 * (e % 1048576), m = Math.ceil(Math.hypot(P[x] - P[y], P[x + 1] - P[y + 1], P[x + 2] - P[y + 2]) / .003); for (let j = 0; j <= m; j++) { const w = [0, 1, 2].map(a => P[x + a] + (P[y + a] - P[x + a]) * j / Math.max(1, m)), k = key(...w), [b] = this._under(...w); if (b >= 0) { up.origin.fromArray(w); up.direction.set(S.N[3 * b], S.N[3 * b + 1], S.N[3 * b + 2]); if (over(-1, .0012)) continue; } if (!rim.has(k)) rim.set(k, []); rim.get(k).push(w); } }
      const open = () => { const x = up.origin; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let e = -1; e < 2; e++) for (const w of rim.get(key(x.x + a * R, x.y + b * R, x.z + e * R)) || []) if (Math.hypot(w[0] - x.x, w[1] - x.y, w[2] - x.z) < R) return true; return false; };
      for (let t = 0; t < nt; t++) {
        const inner = face[t] < -.2; up.direction.set(O[3 * t], O[3 * t + 1], O[3 * t + 2]); let all = true;
        for (const [u, v] of BA) { const w = 1 - u - v; for (let a = 0; a < 3; a++) up.origin.setComponent(a, A[9 * t + a] * u + A[9 * t + 3 + a] * v + A[9 * t + 6 + a] * w); if (open()) { all = false; break; } if (inner) up.origin.addScaledVector(up.direction, -.0015); if (!over(t, inner ? 0 : .0012)) { all = false; break; } } if (all) gone[t] = 1;
      }
      const mix = new Map(); for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const v = local[ix.getX(3 * t + k)]; mix.set(v, (mix.get(v) || 0) | (face[t] > .3 ? 1 : face[t] < -.3 ? 2 : 0)); }
      const small = I.C.trim ? this._trims(I) : null, left = [], hit = new Set(), sum = new Map(); for (let t = 0; t < nt; t++) for (let k = 0; k < 3; k++) { const i = ix.getX(3 * t + k), v = local[i]; if (gone[t]) { hit.add(v); g.userData.lined++; continue; } left.push(i); if (mix.get(v) === 3) { hit.add(v); if (face[t] < 0) continue; } if (small && small[v]) hit.delete(v); let e = sum.get(v); if (!e) sum.set(v, e = [0, 0, 0]); for (let a = 0; a < 3; a++) e[a] += G[3 * t + a]; }
      if (!g.userData.lined) continue; const no = g.attributes.normal; for (let i = 0; i < local.length; i++) { const e = hit.has(local[i]) && sum.get(local[i]); if (!e) continue; const l = Math.hypot(...e); if (l > 1e-12) no.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); } no.needsUpdate = true;
      g.setIndex(left); g.userData.lined /= 3; if (g.groups.length < 2) g.clearGroups(); if (g.groups.length === 0 && Array.isArray(o.material)) g.addGroup(0, left.length, 0);
    }
  }
  _onSkin(I) {
    if (I.C.weave) { const f = I.node.map(v => { const s = I.info(v), a = s.arm + s.fore, b = s.thi; return Math.max(4 * a * (1 - a) * (1 - sm((I.P[3 * v + 1] - 1.36) / .04)), b > .98 ? 0 : 2 * b * (1 - b)); }); let g = f.map(x => sm(x / .6)); for (let t = 0; t < 2; t++) g = g.map((x, k) => { let m = x; for (const j of I.nb[k]) m = Math.max(m, g[j] * .7); return m; }); I.fold = new Float32Array(g); }
    const S = this.body, m = I.node.length; I.skin = new Int32Array(m).fill(-1); I.gap = new Float32Array(m); I.tight = new Float32Array(m);
    if (I.C.rope) {
      I.under = new Float32Array(m); const h = new Float32Array(I.n), b = new Int32Array(I.n); for (let i = 0; i < I.n; i++) { const [a] = this._under(I.P[3 * i], I.P[3 * i + 1], I.P[3 * i + 2]); b[i] = a; h[i] = a < 0 ? 9 : (I.P[3 * i] - S.P[3 * a]) * S.N[3 * a] + (I.P[3 * i + 1] - S.P[3 * a + 1]) * S.N[3 * a + 1] + (I.P[3 * i + 2] - S.P[3 * a + 2]) * S.N[3 * a + 2]; }
      I.node.forEach((v, k) => { for (let i = 0; i < I.n; i++) if (Math.hypot(I.P[3 * i] - I.P[3 * v], I.P[3 * i + 1] - I.P[3 * v + 1], I.P[3 * i + 2] - I.P[3 * v + 2]) < .01) I.under[k] = Math.max(I.under[k], Math.min(.011, h[v] - h[i])); });
    }
    I.node.forEach((v, k) => { const x = I.P[3 * v], y = I.P[3 * v + 1], z = I.P[3 * v + 2], [b, d] = this._under(x, y, z); I.gap[k] = .12; if (b < 0) return; I.skin[k] = b; I.gap[k] = Math.max((x - S.P[3 * b]) * S.N[3 * b] + (y - S.P[3 * b + 1]) * S.N[3 * b + 1] + (z - S.P[3 * b + 2]) * S.N[3 * b + 2], -.004); if (d > .03) I.gap[k] = Math.max(I.gap[k], d * .8); I.tight[k] = 1 - sm((I.gap[k] - .006) / .03); });
  }

  _join() {
    const list = [this.body, ...this.cloth]; let n = 0; for (const I of list) { I.at = n; n += I.node.length; } this.n = n; const nq = this.cloth.reduce((a, I) => a + I.skin.filter(b => b >= 0).length * (I.C.rope ? 28 : 1), 0); let all = n + nq;
    const F = k => new Float32Array(k * all); Object.assign(this, { X: F(3), Q: F(3), Y: F(3), S: F(3), T: F(3), T0: F(3), U: F(3), M: F(9), NN: F(3), im: F(1), w2: F(1), dm: F(1), mx: F(1), gr: F(1), th: F(1), of: F(3), rest: F(3), rn: F(3), sk: [], sb: new Int32Array(4 * all), sw: F(4), armOf: new Int8Array(n), beside: new Int8Array(n), kind: new Uint8Array(n), lazy: new Uint8Array(n), held: new Uint8Array(n), D0: new Float32Array(3 * n) });
    const sk = new Map(), E = [], EL = [], EK = [], ES = [], EH = [], C = []; this.vol = {}; this.pair = [];
    for (const I of list) {
      const C0 = I.C; I.node.forEach((v, k) => {
        const i = I.at + k; if (!sk.has(I.K[v])) { sk.set(I.K[v], this.sk.length); this.sk.push(I.K[v]); } const s = sk.get(I.K[v]); this.kind[i] = C0 ? 2 : I.s[k] > 0 ? 1 : 0;
        I.B[v].forEach(([b, w], c) => { this.sb[4 * i + c] = s * 1024 + b; this.sw[4 * i + c] = w; });
        for (let a = 0; a < 3; a++) { this.rest[3 * i + a] = I.P[3 * v + a]; this.rn[3 * i + a] = I.N[3 * v + a]; if (I.off) this.of[3 * i + a] = I.off[3 * k + a]; }
        if (!C0) { const s = I.s[k], bust = /bust/.test(I.part[k]); this.armOf[i] = I.armOf[k]; this.im[i] = s > 0 ? 1 : 0; this.w2[i] = NODES.soft / Math.max(.004, s * s); this.dm[i] = bust ? 6.5 : 10; this.mx[i] = bust ? .012 + .05 * s : .01 + .035 * s; this.gr[i] = bust || /seat/.test(I.part[k]) ? NODES.grav : 1; this.th[i] = .0006; }
        else { const t = I.tight[k], b = I.skin[k], f = b < 0 ? null : this.body.info(b);
          if (b >= 0) for (let a = 0; a < 3; a++) this.rn[3 * i + a] = this.body.N[3 * b + a];
          { const q = I.info(v); this.armOf[i] = q.arm + q.fore + q.hand > .4 ? (q.side > 0 ? 1 : -1) : 0; const x = this.rest[3 * i], y = this.rest[3 * i + 1]; this.beside[i] = y > 1.12 && Math.abs(x) > .095 ? Math.sign(x) : 0; }
          if (f && f.pec > .01 && (C0.gather || C0.lift || C0.side || C0.under)) { const L = this.rest[3 * i] > 0, o = this.piv[L ? "l" : "r"], d = new V(this.rest[3 * i], this.rest[3 * i + 1], this.rest[3 * i + 2]).sub(o), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-(C0.lift || 0) * Math.PI / 180, (L ? -1 : 1) * (C0.gather || 0) * Math.PI / 180, 0, "YXZ")), e = d.clone().applyQuaternion(q).sub(d).multiplyScalar(sm(f.pec / .7) * sm(Math.abs(this.rest[3 * i]) / .03));
            const nx = this.rn[3 * i], ny = this.rn[3 * i + 1], nz = this.rn[3 * i + 2], g = -sm(f.pec / .5) * ((C0.side || 0) * Math.max(0, L ? nx : -nx) + (C0.under || 0) * Math.max(0, -ny)); e.x += g * nx; e.y += g * ny; e.z += g * nz; this.of.set([e.x, e.y, e.z], 3 * i); } this.im[i] = 1; this.w2[i] = C0.loose + (C0.attach - C0.loose) * t; this.dm[i] = 7; this.mx[i] = t > .5 ? .03 : .03 + Math.min(.05, I.gap[k]); this.gr[i] = .35; this.th[i] = .001; this.lazy[i] = C0.rope ? 1 : 0; }
      });
      I.nb.forEach((s, a) => { for (const b of s) if (b > a) { const i = I.at + a, j = I.at + b; if (this.im[i] + this.im[j] === 0) continue; E.push(i, j); EL.push(Math.hypot(this.rest[3 * i] - this.rest[3 * j], this.rest[3 * i + 1] - this.rest[3 * j + 1], this.rest[3 * i + 2] - this.rest[3 * j + 2])); const fo = C0?.weave ? (I.fold[a] + I.fold[b]) / 2 : 0; EK.push(C0 ? C0.weave && fo < .3 ? 2 : 1 : 0); ES.push(C0 ? (C0.short || .8) + (.6 - (C0.short || .8)) * fo : 1 - NODES.give); EH.push(C0 ? 1 + (C0.stretch || .03) : 1 + NODES.give); } });
    }
    const skOf = k => { if (!sk.has(k)) { sk.set(k, this.sk.length); this.sk.push(k); } return sk.get(k); };
    this.E = new Int32Array(E); this.EL = new Float32Array(EL); this.L = new Float32Array(EL.length); this.EK = new Uint8Array(EK); this.ES = new Float32Array(ES); this.EH = new Float32Array(EH);
    this.form = ["bustL", "bustR", "seatL", "seatR"].map(p => { const l = []; for (let k = 0; k < this.body.node.length; k++) { if (p[0] === "b" ? this.body.part[k] === p : this.body.part[k] === p) l.push(k); } return { l: new Int32Array(l), w: new Float32Array(l.map(k => Math.min(1, this.body.s[k] / (p[0] === "b" ? 1 : .72)))) }; }).filter(f => f.l.length > 8);
    const na = [], ni = [], nk = []; this.ns = []; for (const I of list) I.nb.forEach((s, a) => { const i = I.at + a; if (this.im[i] === 0 || !s.size) return; this.ns.push(i); na.push(ni.length); for (const b of s) ni.push(I.at + b); nk.push(I.C ? (I.C.bend || 1200) : NODES.shear); }); na.push(ni.length); this.na_ = new Int32Array(na); this.ni = new Int32Array(ni); this.nk = new Float32Array(nk); this.dd = new Float32Array(3 * n);
    const B = this.body; for (const t of B.ct) for (const p of new Set(t.map(k => B.part[k]).filter(Boolean))) (this.vol[p] = this.vol[p] || { t: [] }).t.push(...t);
    for (const p in this.vol) { const v = this.vol[p], set = [...new Set(v.t)]; v.t = new Int32Array(v.t); v.n = new Int32Array(set.filter(k => B.part[k] === p)); v.rim = new Int32Array(set.filter(k => B.part[k] !== p)); if (!v.rim.length) v.rim = v.n; }
    this.tri = new Int32Array(B.ct.filter(t => t.some(k => B.s[k] > 0)).flat()); this.nsoft = []; for (let k = 0; k < B.node.length; k++) if (B.s[k] > 0) this.nsoft.push(k);
    const skinPt = (I, k, b, lim) => {
      const ids = [], ws = [], p = n + C.length, t = skOf(B.K[b]); for (let c = 0; c < 8; c++) { const w = B.bw[8 * b + c]; if (w > .01) { ids.push(B.bi[8 * b + c]); ws.push(w); } } { const sum = ws.reduce((x, y) => x + y, 0); ws.forEach((w, c) => ws[c] = w / sum); }
      for (let a = 0; a < 3; a++) { this.rest[3 * p + a] = B.P[3 * b + a]; this.rn[3 * p + a] = B.N[3 * b + a]; } B.B[b].forEach(([x, w], c) => { this.sb[4 * p + c] = t * 1024 + x; this.sw[4 * p + c] = w; });
      C.push({ i: I.at + k, ids, ws, d: I.C.tau + (I.C.rope ? I.under[k] : 0), g: I.C.rope ? 0 : (I.C.grip || .85) * I.tight[k] }); if (I.gap[k] < .012) for (const j of ids) this.th[j] = Math.max(this.th[j], .003 + I.C.tau); C.at(-1).lim = lim;
    };
    for (const I of this.cloth) I.node.forEach((v, k) => {
      const b = I.skin[k]; if (b < 0) return; if (!I.C.rope) return skinPt(I, k, b, 0);
      const near = [b]; for (let j = 0; j < B.n; j++) { if (Math.abs(B.P[3 * j + 1] - B.P[3 * b + 1]) > .035 || Math.hypot(B.P[3 * j] - B.P[3 * b], B.P[3 * j + 1] - B.P[3 * b + 1], B.P[3 * j + 2] - B.P[3 * b + 2]) > .035) continue; if (near.length < 26 && near.every(q => Math.hypot(B.P[3 * j] - B.P[3 * q], B.P[3 * j + 1] - B.P[3 * q + 1], B.P[3 * j + 2] - B.P[3 * q + 2]) > .012)) near.push(j); } for (const q of near) skinPt(I, k, q, .0085);
    });
    this.nc = C.length; this.na = n + C.length; this.cl = new Float32Array(C.map(c => c.lim * c.lim)); this.ci = new Int32Array(C.map(c => c.i)); this.cb = new Int32Array(8 * C.length).fill(-1); this.cw = new Float32Array(8 * C.length); this.cd = new Float32Array(C.map(c => c.d)); this.cg = new Float32Array(C.map(c => c.g)); C.forEach((c, q) => c.ids.forEach((j, a) => { this.cb[8 * q + a] = j; this.cw[8 * q + a] = c.ws[a]; }));
    const st = B.node.map((v, k) => [Math.abs(B.P[3 * v]) + Math.abs(B.info(v).pec - .05) * .1 + (B.N[3 * v + 2] < .3 ? 9 : 0) + (B.info(v).pec > .01 ? 0 : 1), k]).sort((a, b) => a[0] - b[0])[0][1]; this.mid = st;
    this.bust = []; for (let k = 0; k < B.node.length; k++) if (/bust/.test(B.part[k])) { const sg = B.part[k] === "bustL" ? 1 : -1; this.bust.push([k, sg, Math.min(.0004, Math.max(0, sg * B.P[3 * B.node[k]]))]); }
    this.tuck = new Float32Array(n); if (this.cloth.some(I => I.C.weave)) {
      const c = .03, key = (x, y, z) => (Math.floor(x / c) + 512) * 1048576 + (Math.floor(y / c) + 512) * 1024 + Math.floor(z / c) + 512, g = new Map(); for (const I of this.cloth) if (I.C.weave) for (let i = 0; i < I.n; i++) { const k = key(I.P[3 * i], I.P[3 * i + 1], I.P[3 * i + 2]); if (!g.has(k)) g.set(k, []); g.get(k).push(I.P[3 * i], I.P[3 * i + 1], I.P[3 * i + 2]); }
      let on = B.node.map(v => { const [x, y, z] = [B.P[3 * v], B.P[3 * v + 1], B.P[3 * v + 2]]; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const l = g.get(key(x + i * c, y + j * c, z + k * c)); if (l) for (let q = 0; q < l.length; q += 3) { const dx = l[q] - x, dy = l[q + 1] - y, dz = l[q + 2] - z; if (dx * dx + dy * dy + dz * dz < c * c && dx * B.N[3 * v] + dy * B.N[3 * v + 1] + dz * B.N[3 * v + 2] > -.004) return 1; } } return 0; });
      if (!B.edge) { const e = new Map(), T = B.tris, s = new Set(), at = []; for (let i = 0; i < T.length; i += 3) for (let k = 0; k < 3; k++) { const a = T[i + k], b = T[i + (k + 1) % 3], q = a < b ? a * 1048576 + b : b * 1048576 + a; e.set(q, (e.get(q) || 0) + 1); } for (const [q, c] of e) if (c === 1) s.add(q % 1048576); for (const v of s) at.push(B.P[3 * v], B.P[3 * v + 1], B.P[3 * v + 2]);
        B.edge = B.node.map(v => { for (let q = 0; q < at.length; q += 3) if (Math.hypot(at[q] - B.P[3 * v], at[q + 1] - B.P[3 * v + 1], at[q + 2] - B.P[3 * v + 2]) < .04) return 1; return 0; }); }
      on = on.map((x, k) => { if (B.edge[k]) return 0; for (const j of B.nb[k]) x = Math.min(x, B.edge[j] ? 0 : on[j]); return x; }); on.forEach((x, k) => { let s = x, c = 1; for (const j of B.nb[k]) { s += on[j]; c++; } this.tuck[k] = .0065 * x * s / c; });
    }
    this.weave = this.cloth.filter(I => I.C.weave).map(I => { const m = I.node.length, at = [0], to = [], r = [], w = []; I.nb.forEach((s, k) => { const i = 3 * (I.at + k); for (const b of s) { const j = 3 * (I.at + b); to.push(I.at + b); r.push(this.rest[j] - this.rest[i], this.rest[j + 1] - this.rest[i + 1], this.rest[j + 2] - this.rest[i + 2]); w.push(1); } at.push(to.length); }); return { i0: I.at, m, at: new Int32Array(at), to: new Int32Array(to), r: new Float32Array(r), k: I.C.weave, q: new Float32Array(4 * m).fill(0), hold: new Float32Array(m).map((_, k) => .02 + .16 * I.tight[k] + 2.5 * I.fold[k]) }; });
    const H = Math.ceil(n / this.W); if (this.tex.value) this.tex.value.dispose(); this.D = new Float32Array(this.W * H * 4); const tx = new THREE.DataTexture(this.D, this.W, H, THREE.RGBAFormat, THREE.FloatType); tx.needsUpdate = true; this.tex.value = tx;
    for (const I of list) for (const { o, local } of I.meshes) this._bind(I, o, local);
    { let top = -9, l = []; for (const I of this.cloth) if (I.C.over) I.node.forEach((v, k) => { if (I.skin[k] >= 0 && I.gap[k] < .04) { l.push([I.P[3 * v + 1], I.gap[k]]); top = Math.max(top, I.P[3 * v + 1]); } }); l = l.filter(x => x[0] > top - .15).map(x => x[1]).sort((a, b) => a - b); this.contact.pants = l.length ? [l[Math.floor(l.length * .6)], top] : null; }
    const by = new Map(), ck = (x, y, z) => (Math.floor(x / .025) + 512) * 1048576 + (Math.floor(y / .025) + 512) * 1024 + Math.floor(z / .025) + 512; for (const I of this.cloth) if (I.C.over) for (let i = 0; i < I.n; i++) { const k = ck(I.P[3 * i], I.P[3 * i + 1], I.P[3 * i + 2]); by.set(k, Math.max(by.get(k) || 0, I.C.over)); }
    for (const { o, local } of this.body.meshes) { const gv = o.geometry.attributes.momoGive; if (!gv) continue; const was = o.geometry.userData.giveY || (o.geometry.userData.giveY = Float32Array.from({ length: gv.count }, (_, i) => gv.getY(i))), P = this.body.P;
      for (let i = 0; i < gv.count; i++) { let m = 0; if (by.size && gv.getZ(i) === 0 && gv.getX(i) > 0) { const v = 3 * local[i]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) m = Math.max(m, by.get(ck(P[v] + a * .025, P[v + 1] + b * .025, P[v + 2] + c * .025)) || 0); } gv.setY(i, Math.max(was[i], m)); } gv.needsUpdate = true; }
    this.ready = false;
  }
  _trims(I) {
    if (I.trim) return I.trim; const { n, P, tris } = I, up = new Int32Array(n).map((_, i) => i), f = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, box = new Map(); for (let i = 0; i < tris.length; i += 3) { up[f(tris[i])] = f(tris[i + 1]); up[f(tris[i + 1])] = f(tris[i + 2]); }
    for (let i = 0; i < n; i++) { const k = f(i); if (!box.has(k)) box.set(k, [9, 9, 9, -9, -9, -9]); const b = box.get(k); for (let a = 0; a < 3; a++) { b[a] = Math.min(b[a], P[3 * i + a]); b[a + 3] = Math.max(b[a + 3], P[3 * i + a]); } }
    I.trim = new Uint8Array(n); for (let i = 0; i < n; i++) { const b = box.get(f(i)); I.trim[i] = Math.max(b[3] - b[0], b[4] - b[1], b[5] - b[2]) < (I.C.trim || .1) ? 1 : 0; } return I.trim;
  }
  _bind(I, o, local) {
    const g = o.geometry, n = local.length, a = new Float32Array(4 * n), w = new Float32Array(4 * n), pack = (A, B, i, at, J, v) => { for (let c = 0; c < 8; c++) (c < 4 ? A : B)[4 * i + (c & 3)] = at + J.bi[8 * v + c] + Math.min(.999, J.bw[8 * v + c]); }; let any = 0;
    for (let i = 0; i < n; i++) { const v = local[i]; pack(a, w, i, I.at, I, v); for (let c = 0; c < 8 && !any; c++) if (I.bw[8 * v + c] > 0 && this.im[I.at + I.bi[8 * v + c]] > 0) any = 1; }
    if (g.attributes.momoN) { g.attributes.momoN.array.set(a); g.attributes.momoN.needsUpdate = true; g.attributes.momoW.array.set(w); g.attributes.momoW.needsUpdate = true; } else { if (!any) return; g.setAttribute("momoN", new THREE.BufferAttribute(a, 4)); g.setAttribute("momoW", new THREE.BufferAttribute(w, 4)); }
    if (I.C && !I.C.rope && !g.attributes.momoB) {
      const B = this.body, b4 = new Float32Array(4 * n), c4 = new Float32Array(4 * n), al = new Float32Array(4 * n), seen = new Map();
      for (let i = 0; i < n; i++) {
        const v = local[i]; if (!seen.has(v)) { const x = I.P[3 * v], y = I.P[3 * v + 1], z = I.P[3 * v + 2], [b, d] = this._under(x, y, z); seen.set(v, b < 0 || d > .035 ? null : [b, (x - B.P[3 * b]) * B.N[3 * b] + (y - B.P[3 * b + 1]) * B.N[3 * b + 1] + (z - B.P[3 * b + 2]) * B.N[3 * b + 2]]); }
        const h = seen.get(v); if (!h) continue; pack(b4, c4, i, 0, B, h[0]); al.set([B.N[3 * h[0]], B.N[3 * h[0] + 1], B.N[3 * h[0] + 2], Math.max(0, h[1] - I.C.tau)], 4 * i); const gv = g.attributes.momoGive; if (gv && Math.abs(gv.getZ(i)) < .5) { const no = g.attributes.normal; gv.setZ(i, no.getX(i) * B.N[3 * h[0]] + no.getY(i) * B.N[3 * h[0] + 1] + no.getZ(i) * B.N[3 * h[0] + 2] < 0 ? -.25 : 0); }
      }
      g.setAttribute("momoB", new THREE.BufferAttribute(b4, 4)); g.setAttribute("momoC", new THREE.BufferAttribute(c4, 4)); g.setAttribute("momoL", new THREE.BufferAttribute(al, 4));
    }
    const rope = !!(I.C && I.C.rope), cloth = !!I.C && !rope;
    if (cloth && g.attributes.momoGive) {
      const T = this._trims(I), gv = g.attributes.momoGive; for (let i = 0; i < n; i++) if (T[local[i]]) gv.setX(i, 0); gv.needsUpdate = true;
    }
    if (!I.C && !g.attributes.momoS) { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = I.sd[local[i]]; g.setAttribute("momoS", new THREE.BufferAttribute(a, 1)); }
    for (const m of [o.material].flat()) addHook(m, cloth ? "momo-nodes-cloth" : rope ? "momo-nodes-rope" : "momo-nodes", sh => {
      sh.uniforms.momoTex = this.tex; sh.uniforms.momoP = this.pl;
      sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\nuniform highp sampler2D momoTex; attribute vec4 momoN, momoW;${ cloth ? " attribute vec4 momoB, momoC; attribute vec4 momoL;" : rope ? "" : " attribute float momoS; uniform vec4 momoP; varying float vMomoV;" }\nvec3 momoAt( float i ) { int k = int( i + 0.5 ); return texelFetch( momoTex, ivec2( k & 63, k >> 6 ), 0 ).xyz; }\nvec4 momoG( vec4 v ) { vec4 k = floor( v ), w = v - k; return vec4( momoAt( k.x ) * w.x + momoAt( k.y ) * w.y + momoAt( k.z ) * w.z + momoAt( k.w ) * w.w, w.x + w.y + w.z + w.w ); }\nvec3 momoE( vec4 a, vec4 b ) { vec4 s = momoG( a ) + momoG( b ); return s.xyz / max( s.w, 1e-4 ); }`)
        .replace("#include <skinning_vertex>", `#include <skinning_vertex>
  vec3 momoD = momoE( momoN, momoW );
  ${ cloth ? `if ( momoB.x > 0.0 ) { vec3 b = momoE( momoB, momoC ) - momoD, m = normalize( ( skinMatrix * vec4( momoL.xyz, 0.0 ) ).xyz ); momoD += m * max( 0.0, dot( b, m ) - momoL.w + 0.35 * min( momoL.w, 0.012 ) ); }   // pressed, the layers come nearer but keep their order: lining under denim` : "" }
  transformed += momoD;${ I.C ? "" : " vMomoV = 0.0; if ( momoS > 1.5 ) { vMomoV = 1.0; transformed -= momoP.xyz * ( dot( transformed, momoP.xyz ) - momoP.w ); } else if ( momoS != 0.0 ) { float d = ( dot( transformed, momoP.xyz ) - momoP.w ) * momoS, g = 0.002, w = 0.010; if ( d < g + w ) { float t = clamp( ( d - g ) / w, 0.0, 1.0 ), f = ( 3.0 - 2.0 * t ) * t * t * ( g + w ) + ( t - 1.0 ) * t * t * w; transformed += momoP.xyz * momoS * ( f - d ); } vMomoV = 1.0 - smoothstep( 0.0, 0.006, d ); }" }`);
      if (!I.C) sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vMomoV;").replace("#include <aomap_fragment>", "#include <aomap_fragment>\n reflectedLight.directSpecular *= 1.0 - 0.6 * vMomoV; reflectedLight.indirectSpecular *= 1.0 - 0.85 * vMomoV;")
        .replace("#include <opaque_fragment>", "#ifdef MOMO_DXL\n vec3 momoA = momoAlbedo;\n#else\n vec3 momoA = diffuseColor.rgb;\n#endif\noutgoingLight = mix( outgoingLight, max( outgoingLight, momoA * vec3( 0.20, 0.085, 0.06 ) ), vMomoV );\n#include <opaque_fragment>");
    });
  }

  _pose() {
    const { S, T, M, NN, rest, rn, of, sb, sw, sk } = this, n = this.na, I = this.mesh.matrixWorld.clone().invert().elements, bm = sk.map(s => { s.update(); return s.boneMatrices; });
    for (let i = 0; i < n; i++) {
      let a0 = 0, a1 = 0, a2 = 0, a4 = 0, a5 = 0, a6 = 0, a8 = 0, a9 = 0, a10 = 0, a12 = 0, a13 = 0, a14 = 0;
      for (let c = 4 * i; c < 4 * i + 4; c++) { const w = sw[c]; if (w === 0) continue; const s = sb[c], m = bm[s >> 10], o = (s & 1023) * 16; a0 += w * m[o]; a1 += w * m[o + 1]; a2 += w * m[o + 2]; a4 += w * m[o + 4]; a5 += w * m[o + 5]; a6 += w * m[o + 6]; a8 += w * m[o + 8]; a9 += w * m[o + 9]; a10 += w * m[o + 10]; a12 += w * m[o + 12]; a13 += w * m[o + 13]; a14 += w * m[o + 14]; }
      const k = 3 * i, q = 9 * i, x = rest[k], y = rest[k + 1], z = rest[k + 2], r = (a, b, c, d) => [I[0] * a + I[4] * b + I[8] * c + I[12] * d, I[1] * a + I[5] * b + I[9] * c + I[13] * d, I[2] * a + I[6] * b + I[10] * c + I[14] * d];
      const X = a0 * x + a4 * y + a8 * z + a12, Y = a1 * x + a5 * y + a9 * z + a13, Z = a2 * x + a6 * y + a10 * z + a14;
      S[k] = I[0] * X + I[4] * Y + I[8] * Z + I[12]; S[k + 1] = I[1] * X + I[5] * Y + I[9] * Z + I[13]; S[k + 2] = I[2] * X + I[6] * Y + I[10] * Z + I[14];
      for (let c = 0; c < 3; c++) { const u = c === 0 ? a0 : c === 1 ? a4 : a8, v = c === 0 ? a1 : c === 1 ? a5 : a9, t = c === 0 ? a2 : c === 1 ? a6 : a10; M[q + c] = I[0] * u + I[4] * v + I[8] * t; M[q + 3 + c] = I[1] * u + I[5] * v + I[9] * t; M[q + 6 + c] = I[2] * u + I[6] * v + I[10] * t; }
      const ox = of[k], oy = of[k + 1], oz = of[k + 2], nx = rn[k], ny = rn[k + 1], nz = rn[k + 2];
      T[k] = S[k] + M[q] * ox + M[q + 1] * oy + M[q + 2] * oz; T[k + 1] = S[k + 1] + M[q + 3] * ox + M[q + 4] * oy + M[q + 5] * oz; T[k + 2] = S[k + 2] + M[q + 6] * ox + M[q + 7] * oy + M[q + 8] * oz;
      NN[k] = M[q] * nx + M[q + 1] * ny + M[q + 2] * nz; NN[k + 1] = M[q + 3] * nx + M[q + 4] * ny + M[q + 5] * nz; NN[k + 2] = M[q + 6] * nx + M[q + 7] * ny + M[q + 8] * nz;
    }
  }
  _normals() {
    const { X, NN, tri, nsoft } = this; for (const k of nsoft) NN[3 * k] = NN[3 * k + 1] = NN[3 * k + 2] = 0; const soft = this.im;
    for (let t = 0; t < tri.length; t += 3) { const a = 3 * tri[t], b = 3 * tri[t + 1], c = 3 * tri[t + 2], ux = X[b] - X[a], uy = X[b + 1] - X[a + 1], uz = X[b + 2] - X[a + 2], vx = X[c] - X[a], vy = X[c + 1] - X[a + 1], vz = X[c + 2] - X[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const k of [a, b, c]) if (soft[k / 3] > 0) { NN[k] += x; NN[k + 1] += y; NN[k + 2] += z; } }
    for (const k of nsoft) { const l = Math.hypot(NN[3 * k], NN[3 * k + 1], NN[3 * k + 2]) || 1; NN[3 * k] /= l; NN[3 * k + 1] /= l; NN[3 * k + 2] /= l; }
  }
  _vol(v, A) { const r = v.rim; let cx = 0, cy = 0, cz = 0; for (const k of r) { cx += A[3 * k]; cy += A[3 * k + 1]; cz += A[3 * k + 2]; } cx /= r.length; cy /= r.length; cz /= r.length; v.c = [cx, cy, cz]; let V6 = 0; const t = v.t; for (let i = 0; i < t.length; i += 3) { const a = 3 * t[i], b = 3 * t[i + 1], c = 3 * t[i + 2], ax = A[a] - cx, ay = A[a + 1] - cy, az = A[a + 2] - cz, bx = A[b] - cx, by = A[b + 1] - cy, bz = A[b + 2] - cz, x = A[c] - cx, y = A[c + 1] - cy, z = A[c + 2] - cz; V6 += ax * (by * z - bz * y) + ay * (bz * x - bx * z) + az * (bx * y - by * x); } return V6; }

  update(dt) {
    if (!this.on || !this.n) return; this.root.updateMatrixWorld(true); this.contact.update();
    const { n, X, Q, Y, S, T, T0, U, M, im, w2, dm, mx, gr, th, NN, E, EL, L, EK, ES, EH, armOf, beside, kind, lazy, held } = this; T0.set(T); this._pose(); this._cut();
    let far = 0; if (this.ready) for (let i = 0; i < n; i += 7) far = Math.max(far, Math.abs(T[3 * i] - T0[3 * i]) + Math.abs(T[3 * i + 1] - T0[3 * i + 1]) + Math.abs(T[3 * i + 2] - T0[3 * i + 2])); if (!this.ready || far > .35) { X.set(T); T0.set(T); U.fill(0); this.ready = true; this.settle = 60; }
    const sub = this.settle ? 1 : Math.min(10, Math.max(2, Math.round(dt / NODES.step))), h = (this.settle ? 1 / 30 : dt) / sub, warm = this.settle ? 90 : 1; this.settle = 0; if (!(h > 1e-6)) return;
    for (let e = 0; e < L.length; e++) { const i = 3 * E[2 * e], j = 3 * E[2 * e + 1], l = Math.hypot(T[i] - T[j], T[i + 1] - T[j + 1], T[i + 2] - T[j + 2]); L[e] = EK[e] === 2 ? EL[e] + Math.max(-.1 * EL[e], Math.min(.06 * EL[e], l - EL[e])) : EK[e] ? Math.max(l, EL[e]) : l; }
    for (const p in this.vol) this.vol[p].v0 = this._vol(this.vol[p], T);
    this._normals();
    const im4 = this.im4 || (this.im4 = new THREE.Matrix4()), caps = this.contact.caps, near = []; im4.copy(this.mesh.matrixWorld).invert(); const p = new V();
    caps.forEach((c, k) => { p.copy(c.A).applyMatrix4(im4); const a = [p.x, p.y, p.z]; p.copy(c.B).applyMatrix4(im4); const b = [p.x, p.y, p.z], o = c.was || { a, b }; c.was = { a, b }; c.go = { a0: o.a, b0: o.b, a, b, step: warm > 1 ? 1 : .0015 + Math.max(Math.hypot(a[0] - o.a[0], a[1] - o.a[1], a[2] - o.a[2]), Math.hypot(b[0] - o.b[0], b[1] - o.b[1], b[2] - o.b[2])) / sub };
      const r = Math.max(c.r0, c.r1) + .05, sd = c.side === "L" ? 1 : -1, up = c.part === "upperarm", d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
      for (let i = 0; i < n; i++) { if (im[i] === 0 || armOf[i] === sd || up && beside[i] === sd) continue; const x = X[3 * i] - a[0], y = X[3 * i + 1] - a[1], z = X[3 * i + 2] - a[2], t = clamp((x * d[0] + y * d[1] + z * d[2]) / dd), q = (x - d[0] * t) ** 2 + (y - d[1] * t) ** 2 + (z - d[2] * t) ** 2; if (q < r * r) near.push(i, k); } });
    const pb = this.pecB || (this.pecB = ["l", "r"].map(s => this.root.getObjectByName(s + "_pectoral"))), pa = this._pa || (this._pa = [new V(), new V()]);
    if (pb[0] && pb[1]) {
      pa[0].setFromMatrixPosition(pb[0].matrixWorld).applyMatrix4(im4); pa[1].setFromMatrixPosition(pb[1].matrixWorld).applyMatrix4(im4);
      const nl = pa[0].distanceTo(pa[1]) || 1, ux = (pa[0].x - pa[1].x) / nl, uy = (pa[0].y - pa[1].y) / nl, uz = (pa[0].z - pa[1].z) / nl;
      const w0 = ((pa[0].x + pa[1].x) * ux + (pa[0].y + pa[1].y) * uy + (pa[0].z + pa[1].z) * uz) / 2, lo = [9, 9];
      for (const [k, sg] of this.bust) { const d = (X[3 * k] * ux + X[3 * k + 1] * uy + X[3 * k + 2] * uz - w0) * sg, j = sg > 0 ? 0 : 1; if (d < lo[j]) lo[j] = d; }
      const dw = lo[0] < 9 && lo[1] < 9 ? clamp((lo[0] - lo[1]) / 2, -.004, .004) : 0;
      this.dw = this.dw === undefined || warm > 1 ? dw : this.dw + (dw - this.dw) * (1 - Math.exp(-dt / .12));
      this.pl.value.set(ux, uy, uz, w0 + this.dw);
    } else {
      const q9 = 9 * this.mid, ex = M[q9], ey = M[q9 + 3], ez = M[q9 + 6], el = Math.hypot(ex, ey, ez) || 1, mdx = S[3 * this.mid] - this.rest[3 * this.mid] * ex, mdy = S[3 * this.mid + 1] - this.rest[3 * this.mid] * ey, mdz = S[3 * this.mid + 2] - this.rest[3 * this.mid] * ez;
      this.pl.value.set(ex / el, ey / el, ez / el, (mdx * ex + mdy * ey + mdz * ez) / el);
    }
    const pv = this.pl.value, ex = pv.x, ey = pv.y, ez = pv.z, el = 1, mdx = pv.x * pv.w, mdy = pv.y * pv.w, mdz = pv.z * pv.w;
    this.hits = near.length / 2;
    const pl = this._pl.copy(this.push).applyQuaternion(this.mesh.getWorldQuaternion(this._pq).invert()), px = pl.x, py = pl.y, pz = pl.z;
    for (let wm = 0; wm < warm; wm++) for (let s = 1; s <= sub; s++) {
      const f = warm > 1 ? 1 : s / sub, f0 = warm > 1 ? 1 : (s - 1) / sub;
      for (let i = 0; i < n; i++) {
        const k = 3 * i; if (im[i] === 0) { for (let a = 0; a < 3; a++) X[k + a] = T0[k + a] + (T[k + a] - T0[k + a]) * f; continue; }
        const q = 9 * i, G = -9.8 * gr[i], g0 = px * gr[i] - M[q + 1] * G, g1 = G + py * gr[i] - M[q + 4] * G, g2 = pz * gr[i] - M[q + 7] * G, kk = h * h * w2[i], dc = Math.exp(-dm[i] * h);
        for (let a = 0; a < 3; a++) { const t = T0[k + a] + (T[k + a] - T0[k + a]) * f, tv = warm > 1 ? 0 : (T[k + a] - T0[k + a]) / (h * sub), u = (tv + (U[k + a] - tv) * dc) * (warm > 1 ? .8 : 1) + (a === 0 ? g0 : a === 1 ? g1 : g2) * h; Q[k + a] = X[k + a]; X[k + a] = (X[k + a] + u * h + kk * t) / (1 + kk); Y[k + a] = t; }
      }
      for (let e = 0; e < L.length; e++) {
        const i = E[2 * e], j = E[2 * e + 1], a = 3 * i, b = 3 * j, x = X[b] - X[a], y = X[b + 1] - X[a + 1], z = X[b + 2] - X[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-9, sk = EK[e] === 0, L0 = L[e], lo = L0 * ES[e], hi = L0 * EH[e], d = l < lo ? l - lo : l > hi ? l - hi : 0; if (d === 0) continue; const k = sk ? .5 : .85, m = k * d / l / (im[i] + im[j]), mi = m * im[i], mj = m * im[j];
        X[a] += x * mi; X[a + 1] += y * mi; X[a + 2] += z * mi; X[b] -= x * mj; X[b + 1] -= y * mj; X[b + 2] -= z * mj;
      }
      this._hold(h * h); this._form(h * h);
      for (const p in this.vol) {
        const v = this.vol[p], d = this._vol(v, X) - v.v0, [cx, cy, cz] = v.c, t = v.t; if (Math.abs(d) < 1e-9) continue; const g = this.gv || (this.gv = new Float32Array(3 * this.body.node.length)); for (const k of v.n) g[3 * k] = g[3 * k + 1] = g[3 * k + 2] = 0;
        for (let i = 0; i < t.length; i += 3) for (let r = 0; r < 3; r++) { const a = t[i + r]; if (im[a] === 0) continue; const b = 3 * t[i + (r + 1) % 3], c = 3 * t[i + (r + 2) % 3], bx = X[b] - cx, by = X[b + 1] - cy, bz = X[b + 2] - cz, x = X[c] - cx, y = X[c + 1] - cy, z = X[c + 2] - cz; g[3 * a] += by * z - bz * y; g[3 * a + 1] += bz * x - bx * z; g[3 * a + 2] += bx * y - by * x; }
        let gg = 0; for (const k of v.n) gg += g[3 * k] ** 2 + g[3 * k + 1] ** 2 + g[3 * k + 2] ** 2; if (gg < 1e-12) continue; const l = -.6 * d / gg; for (const k of v.n) { X[3 * k] += l * g[3 * k]; X[3 * k + 1] += l * g[3 * k + 1]; X[3 * k + 2] += l * g[3 * k + 2]; }
      }
      this._touch(near, caps, f, f0);
      for (const [k, sg, d0] of this.bust) { const i = 3 * k, d = ((X[i] - mdx) * ex + (X[i + 1] - mdy) * ey + (X[i + 2] - mdz) * ez) / el * sg - d0; if (d < 0) { X[i] -= sg * d * ex / el; X[i + 1] -= sg * d * ey / el; X[i + 2] -= sg * d * ez / el; } }
      this._lie(); held.fill(0); this._touch(near, caps, f, f0, 2);
      if (warm === 1) for (let i = 0; i < n; i++) {
        if (lazy[i] === 0) continue; const k = 3 * i, px = (T[k] - T0[k]) / sub, py = (T[k + 1] - T0[k + 1]) / sub, pz = (T[k + 2] - T0[k + 2]) / sub, x = X[k] - Q[k] - px, y = X[k + 1] - Q[k + 1] - py, z = X[k + 2] - Q[k + 2] - pz, l = Math.sqrt(x * x + y * y + z * z), m = .00003 + .7 * Math.sqrt(px * px + py * py + pz * pz); if (l > m) { const r = m / l; X[k] = Q[k] + px + x * r; X[k + 1] = Q[k + 1] + py + y * r; X[k + 2] = Q[k + 2] + pz + z * r; }
      }
      for (let i = 0; i < n; i++) { if (im[i] === 0) continue; const k = 3 * i, x = X[k] - Y[k], y = X[k + 1] - Y[k + 1], z = X[k + 2] - Y[k + 2], l = Math.sqrt(x * x + y * y + z * z), m = held[i] ? .15 : mx[i]; if (l > m) { const r = (m + (l - m) * .2) / l; X[k] = Y[k] + x * r; X[k + 1] = Y[k + 1] + y * r; X[k + 2] = Y[k + 2] + z * r; } U[k] = (X[k] - Q[k]) / h; U[k + 1] = (X[k + 1] - Q[k + 1]) / h; U[k + 2] = (X[k + 2] - Q[k + 2]) / h;
        if (held[i] && warm === 1) for (let a = 0; a < 3; a++) { const v = (T[k + a] - T0[k + a]) / (h * sub); U[k + a] = v + (U[k + a] - v) * .25; }
      }
    }
    const D = this.D, D0 = this.D0, fresh = warm > 1; // (the mean of two pictures: what is caught between an arm and her never chatters; a point that got lost goes back to its place)
    for (let i = 0; i < n; i++) { const k = 3 * i, o = 4 * i, lost = !(Math.abs(X[k] - S[k]) + Math.abs(X[k + 1] - S[k + 1]) + Math.abs(X[k + 2] - S[k + 2]) < .6); if (lost) { this.lost = (this.lost || 0) + 1; for (let a = 0; a < 3; a++) { X[k + a] = T[k + a]; U[k + a] = 0; } } for (let a = 0; a < 3; a++) { const d = X[k + a] - S[k + a]; D[o + a] = fresh || lost ? d : (d + D0[k + a]) / 2; D0[k + a] = d; } const u = this.tuck[i]; if (u > 0) for (let a = 0; a < 3; a++) D[o + a] -= u * this.NN[k + a]; }
    this.tex.value.needsUpdate = true;
  }
  _cut() {
    const { T, M } = this; for (const W of this.weave || []) {
      const { i0, m, at, to, r, k, q, hold } = W, Z = W.Z || (W.Z = new Float32Array(3 * m)), R = W.R || (W.R = new Float32Array(9 * m)); Z.set(T.subarray(3 * i0, 3 * (i0 + m)));
      for (let i = 0; i < m; i++) { const a = 9 * (i0 + i), b = 9 * i; let l = Math.hypot(M[a], M[a + 3], M[a + 6]) || 1; const x0 = M[a] / l, x1 = M[a + 3] / l, x2 = M[a + 6] / l, d = x0 * M[a + 1] + x1 * M[a + 4] + x2 * M[a + 7]; let y0 = M[a + 1] - d * x0, y1 = M[a + 4] - d * x1, y2 = M[a + 7] - d * x2; l = Math.hypot(y0, y1, y2) || 1; y0 /= l; y1 /= l; y2 /= l; R[b] = x0; R[b + 3] = x1; R[b + 6] = x2; R[b + 1] = y0; R[b + 4] = y1; R[b + 7] = y2; R[b + 2] = x1 * y2 - x2 * y1; R[b + 5] = x2 * y0 - x0 * y2; R[b + 8] = x0 * y1 - x1 * y0; }
      for (let it = 0; it < 10; it++) {
        if (it % 2 === 0) for (let i = 0; i < m; i++) {
          const b = 9 * i, p = 3 * (i0 + i); let a0 = 0, a1 = 0, a2 = 0, a3 = 0, a4 = 0, a5 = 0, a6 = 0, a7 = 0, a8 = 0; for (let e = at[i]; e < at[i + 1]; e++) { const j = 3 * to[e], x = T[j] - T[p], y = T[j + 1] - T[p + 1], z = T[j + 2] - T[p + 2], u = r[3 * e], v = r[3 * e + 1], s = r[3 * e + 2]; a0 += x * u; a1 += x * v; a2 += x * s; a3 += y * u; a4 += y * v; a5 += y * s; a6 += z * u; a7 += z * v; a8 += z * s; }
          for (let n = 0; n < 2; n++) {
            const ox = R[b + 3] * a6 - R[b + 6] * a3 + R[b + 4] * a7 - R[b + 7] * a4 + R[b + 5] * a8 - R[b + 8] * a5, oy = R[b + 6] * a0 - R[b] * a6 + R[b + 7] * a1 - R[b + 1] * a7 + R[b + 8] * a2 - R[b + 2] * a8, oz = R[b] * a3 - R[b + 3] * a0 + R[b + 1] * a4 - R[b + 4] * a1 + R[b + 2] * a5 - R[b + 5] * a2, d = Math.abs(R[b] * a0 + R[b + 1] * a1 + R[b + 2] * a2 + R[b + 3] * a3 + R[b + 4] * a4 + R[b + 5] * a5 + R[b + 6] * a6 + R[b + 7] * a7 + R[b + 8] * a8) + 1e-9, wx = ox / d, wy = oy / d, wz = oz / d, w = Math.sqrt(wx * wx + wy * wy + wz * wz); if (w < 1e-6) break;
            const x = wx / w, y = wy / w, z = wz / w, c = Math.cos(w), s = Math.sin(w), t = 1 - c; for (let g = 0; g < 3; g++) { const u = R[b + g], v = R[b + 3 + g], h = R[b + 6 + g], dt = (x * u + y * v + z * h) * t; R[b + g] = u * c + (y * h - z * v) * s + x * dt; R[b + 3 + g] = v * c + (z * u - x * h) * s + y * dt; R[b + 6 + g] = h * c + (x * v - y * u) * s + z * dt; }
          }
        }
        for (let i = 0; i < m; i++) {
          const p = 3 * (i0 + i), b = 9 * i, n = at[i + 1] - at[i]; if (!n) continue; let x = 0, y = 0, z = 0; for (let e = at[i]; e < at[i + 1]; e++) { const j = 3 * to[e], c = 9 * (to[e] - i0), u = r[3 * e], v = r[3 * e + 1], s = r[3 * e + 2]; x += T[j] - .5 * ((R[b] + R[c]) * u + (R[b + 1] + R[c + 1]) * v + (R[b + 2] + R[c + 2]) * s); y += T[j + 1] - .5 * ((R[b + 3] + R[c + 3]) * u + (R[b + 4] + R[c + 4]) * v + (R[b + 5] + R[c + 5]) * s); z += T[j + 2] - .5 * ((R[b + 6] + R[c + 6]) * u + (R[b + 7] + R[c + 7]) * v + (R[b + 8] + R[c + 8]) * s); }
          const h = hold[i] + (1 - k) * .5, f = 1 / (1 + h); T[p] = (x / n + h * Z[3 * i]) * f; T[p + 1] = (y / n + h * Z[3 * i + 1]) * f; T[p + 2] = (z / n + h * Z[3 * i + 2]) * f;
        }
      }
    }
  }
  _hold(h2) {
    const { X, Y, dd, ns, na_, ni, nk, im, n } = this; for (let i = 0; i < n; i++) { const k = 3 * i; if (im[i] === 0) { dd[k] = dd[k + 1] = dd[k + 2] = 0; continue; } dd[k] = X[k] - Y[k]; dd[k + 1] = X[k + 1] - Y[k + 1]; dd[k + 2] = X[k + 2] - Y[k + 2]; }
    for (let q = 0; q < ns.length; q++) { const k = 3 * ns[q], a = na_[q], b = na_[q + 1], w = 1 - 1 / (1 + h2 * nk[q]), m = w / (b - a); let x = 0, y = 0, z = 0; for (let e = a; e < b; e++) { const j = 3 * ni[e]; x += dd[j]; y += dd[j + 1]; z += dd[j + 2]; } X[k] += x * m - w * dd[k]; X[k + 1] += y * m - w * dd[k + 1]; X[k + 2] += z * m - w * dd[k + 2]; }
  }
  _form(h2) {
    const { X, Y, form } = this, K = 1 - 1 / (1 + h2 * NODES.form);
    for (const { l, w } of form) {
      let W = 0, cx = 0, cy = 0, cz = 0; for (let q = 0; q < l.length; q++) { const k = 3 * l[q], u = w[q] * w[q]; W += u; cx += u * Y[k]; cy += u * Y[k + 1]; cz += u * Y[k + 2]; } cx /= W; cy /= W; cz /= W;
      let tx = 0, ty = 0, tz = 0, mx = 0, my = 0, mz = 0, xx = 0, yy = 0, zz = 0, xy = 0, xz = 0, yz = 0;
      for (let q = 0; q < l.length; q++) { const k = 3 * l[q], u = w[q], x = Y[k] - cx, y = Y[k + 1] - cy, z = Y[k + 2] - cz, a = (X[k] - Y[k]) * u, b = (X[k + 1] - Y[k + 1]) * u, c = (X[k + 2] - Y[k + 2]) * u, v = u * u; tx += a; ty += b; tz += c; mx += y * c - z * b; my += z * a - x * c; mz += x * b - y * a; xx += v * (y * y + z * z); yy += v * (x * x + z * z); zz += v * (x * x + y * y); xy -= v * x * y; xz -= v * x * z; yz -= v * y * z; }
      tx /= W; ty /= W; tz /= W; const A = yy * zz - yz * yz, B = xz * yz - xy * zz, C = xy * yz - xz * yy, D = xx * A + xy * B + xz * C || 1, ox = (A * mx + B * my + C * mz) / D, oy = (B * mx + (xx * zz - xz * xz) * my + (xy * xz - xx * yz) * mz) / D, oz = (C * mx + (xy * xz - xx * yz) * my + (xx * yy - xy * xy) * mz) / D;
      for (let q = 0; q < l.length; q++) { const k = 3 * l[q], u = w[q], x = Y[k] - cx, y = Y[k + 1] - cy, z = Y[k + 2] - cz; X[k] += K * (u * (tx + oy * z - oz * y) - X[k] + Y[k]); X[k + 1] += K * (u * (ty + oz * x - ox * z) - X[k + 1] + Y[k + 1]); X[k + 2] += K * (u * (tz + ox * y - oy * x) - X[k + 2] + Y[k + 2]); }
    }
  }
  _touch(near, caps, f, f0, only) {
    const { X, th, kind } = this;
    for (let q = 0; q < near.length; q += 2) {
      const i = near[q]; if (only && kind[i] !== only) continue; const c = caps[near[q + 1]], g = c.go, k = 3 * i, ax = g.a0[0] + (g.a[0] - g.a0[0]) * f, ay = g.a0[1] + (g.a[1] - g.a0[1]) * f, az = g.a0[2] + (g.a[2] - g.a0[2]) * f, dx = g.b0[0] + (g.b[0] - g.b0[0]) * f - ax, dy = g.b0[1] + (g.b[1] - g.b0[1]) * f - ay, dz = g.b0[2] + (g.b[2] - g.b0[2]) * f - az;
      let x = X[k] - ax, y = X[k + 1] - ay, z = X[k + 2] - az; const t = clamp((x * dx + y * dy + z * dz) / (dx * dx + dy * dy + dz * dz)); x -= dx * t; y -= dy * t; z -= dz * t; const l = Math.sqrt(x * x + y * y + z * z) || 1e-6, R = c.r0 + (c.r1 - c.r0) * t + th[i], d = R - l; if (d <= 0) continue; if (only) this.held[i] = 1; if (this.armOf[i]) { const m = d / l * .5; X[k] += x * m; X[k + 1] += y * m; X[k + 2] += z * m; continue; }
      const N = this.NN, w = sm(((x * N[k] + y * N[k + 1] + z * N[k + 2]) / l + .2) / .7), u = (1 - w) / l; let ux = x * u - N[k] * w, uy = y * u - N[k + 1] * w, uz = z * u - N[k + 2] * w; const ul = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1; ux /= ul; uy /= ul; uz /= ul; const q1 = x * ux + y * uy + z * uz; let m = Math.sqrt(q1 * q1 + R * R - l * l) - q1; if (kind[i] === 2) m = Math.min(m, g.step); X[k] += ux * m; X[k + 1] += uy * m; X[k + 2] += uz * m;
    }
  }
  _lie() {
    const { X, S, NN, ci, cb, cw, cd, cg, cl, im, nc, n } = this;
    for (let q = 0; q < nc; q++) {
      if (cl[q] > 0) {
        const i = 3 * ci[q], L = cl[q], e0 = ci[q]; let W = 0, H = 0, nx = 0, ny = 0, nz = 0;
        for (; q < nc && ci[q] === e0; q++) { const p = 3 * (n + q), ux = NN[p], uy = NN[p + 1], uz = NN[p + 2]; let x = X[i] - S[p], y = X[i + 1] - S[p + 1], z = X[i + 2] - S[p + 2]; for (let a = 8 * q, e = a + 8; a < e; a++) { const b = cb[a]; if (b < 0) break; if (im[b] === 0) continue; const u = cw[a], j = 3 * b; x -= u * (X[j] - S[j]); y -= u * (X[j + 1] - S[j + 1]); z -= u * (X[j + 2] - S[j + 2]); } const h = x * ux + y * uy + z * uz, r = 1 - (x * x + y * y + z * z - h * h) / (3 * L); if (r <= 0 || h < -.03) continue; const w = r * r * r; W += w; H += w * (cd[q] - h); nx += w * ux; ny += w * uy; nz += w * uz; }
        q--; if (W > 0 && H > 0) { const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1, m = H / W / l; X[i] += nx * m; X[i + 1] += ny * m; X[i + 2] += nz * m; } continue;
      }
      const i = 3 * ci[q], p = 3 * (n + q), nx = NN[p], ny = NN[p + 1], nz = NN[p + 2]; let x = S[p], y = S[p + 1], z = S[p + 2], w = 1; for (let a = 8 * q, e = a + 8; a < e; a++) { const b = cb[a]; if (b < 0) break; if (im[b] === 0) continue; const u = cw[a], j = 3 * b; x += u * (X[j] - S[j]); y += u * (X[j + 1] - S[j + 1]); z += u * (X[j + 2] - S[j + 2]); w += u * u; }
      if (cg[q] > .02 && w > 1) {
        const g = cg[q] / w, gx = (x - S[p] - X[i] + S[i]) * g, gy = (y - S[p + 1] - X[i + 1] + S[i + 1]) * g, gz = (z - S[p + 2] - X[i + 2] + S[i + 2]) * g; X[i] += gx; X[i + 1] += gy; X[i + 2] += gz; const v = w - 1; x -= gx * v; y -= gy * v; z -= gz * v;
        for (let a = 8 * q, e = a + 8; a < e; a++) { const b = cb[a]; if (b < 0) break; if (im[b] === 0) continue; const u = cw[a], j = 3 * b; X[j] -= gx * u; X[j + 1] -= gy * u; X[j + 2] -= gz * u; }
      }
      const ax = X[i] - x, ay = X[i + 1] - y, az = X[i + 2] - z, h = ax * nx + ay * ny + az * nz, d = cd[q] - h; if (d <= 0) continue; const m = d / w; X[i] += nx * m; X[i + 1] += ny * m; X[i + 2] += nz * m;
      for (let a = 8 * q, e = a + 8; a < e; a++) { const b = cb[a]; if (b < 0) break; if (im[b] === 0) continue; const u = cw[a] * m, j = 3 * b; X[j] -= nx * u; X[j + 1] -= ny * u; X[j + 2] -= nz * u; }
    }
  }
}
