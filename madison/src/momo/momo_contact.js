import * as THREE from "three";
import { addHook } from "./momo_look.js";
const V = THREE.Vector3;
const SEG = [
  ["upperarm", .17, "forearm", 0, 1, /_upperarm/], ["forearm", 0, "hand", .5, 1, /_forearm/], ["forearm", .5, "hand", 0, 1, /_forearm/],
  ["hand", .12, "index1", 0, 1, /_hand|index_meta|mid_meta/], ["hand", .12, "pinky1", 0, 1, /_hand|ring_meta|pinky_meta/],
  ["index1", 0, "index3", 0, 1.35, /_index/], ["mid1", 0, "mid3", 0, 1.35, /_mid\d/], ["ring1", 0, "ring3", 0, 1.35, /_ring\d/], ["thumb1", .3, "thumb3", 0, 1.35, /_thumb/],
];

export class MomoContact {
  constructor(root) {
    this.root = root; root.updateMatrixWorld(true);
    let sk = null; const body = []; root.traverse(o => { if (o.isSkinnedMesh && /Momo_Body/.test(o.name)) { body.push(o); sk = sk || o.skeleton; } });
    const by = {}; for (const b of sk.bones) by[b.name] = b;
    this.caps = [];
    const inv = root.matrixWorld.clone().invert(), at = n => new V().setFromMatrixPosition(by[n].matrixWorld).applyMatrix4(inv);
    for (const s of ["l", "r"]) for (const [a, u, b, , e, re] of SEG) {
      const A = by[s + "_" + a], B = by[s + "_" + b]; if (!A || !B) continue;
      const pa = at(s + "_" + a), pb = at(s + "_" + b), mid = a === "forearm", lo = pa.clone().lerp(pb, mid ? u : u), hi = pa.clone().lerp(pb, mid && !u ? .5 : e);
      const frame = new THREE.Matrix4().copy(A.matrixWorld).invert().multiply(root.matrixWorld);
      this.caps.push({ side: s === "l" ? "L" : "R", part: a, re, pre: s + "_", b: A, a: lo.clone().applyMatrix4(frame), e: hi.clone().applyMatrix4(frame), lo, hi, r0: 0, r1: 0, A: new V(), B: new V(), ds: [[], []] });
    }
    const p = new V(), d = new V(), q = new V();
    for (const o of body) {
      const n = o.skeleton.bones.map(b => b.name), si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight, m = inv.clone().multiply(o.matrixWorld);
      for (let i = 0; i < si.count; i++) {
        let w = 0, k = 0; for (let c = 0; c < 4; c++) if (sw.getComponent(i, c) > w) { w = sw.getComponent(i, c); k = si.getComponent(i, c); }
        const bn = n[k]; if (!/^[lr]_/.test(bn)) continue; let got = false;
        for (const c of this.caps) {
          if (!bn.startsWith(c.pre) || !c.re.test(bn)) continue;
          if (!got) { o.getVertexPosition(i, p); p.applyMatrix4(m); got = true; }
          d.subVectors(c.hi, c.lo); const t = q.subVectors(p, c.lo).dot(d) / d.lengthSq(); if (t < -.02 || t > 1.02) continue;
          q.copy(c.lo).addScaledVector(d, t).sub(p); if (t < .35) c.ds[0].push(q.length()); if (t > .65) c.ds[1].push(q.length());
        }
      }
    }
    const med = (a, f) => { a.sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) * f)] : .01; };
    for (const c of this.caps) { const flat = c.part === "hand"; c.r0 = flat ? .0135 : med(c.ds[0], .6); c.r1 = flat ? .0125 : med(c.ds[1], .6); delete c.ds; }
    this.u = { momoCapA: { value: this.caps.map(() => new THREE.Vector4()) }, momoCapB: { value: this.caps.map(() => new THREE.Vector4()) } };
    this.mesh = body[0]; this.dress(); this.update();
  }
  dress() {
    const N = this.caps.length;
    this.root.traverse(o => {
      if (!o.isSkinnedMesh || o.geometry.attributes.momoGive) return;
      const n = o.skeleton.bones.map(b => b.name), arm = n.map(x => (/^[lr]_(upperarm|forearm|hand|thumb|index|mid|ring|pinky)/.test(x) && !/toe/.test(x) ? (x[0] === "l" ? 1 : -1) : 0)), not = n.map(x => /shoulder|neck|head|ear|chin|jaw|lip|eye|brow|cheek|nos/.test(x));
      const g = o.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, a = new Float32Array(si.count * 3), skin = /Momo_Body/.test(o.name); if (/Hair|Scalp|Brow|Lash|Eye|Mouth/.test(o.name)) return; let any = 0;
      for (let i = 0; i < si.count; i++) { let l = 0, r = 0; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c), k = si.getComponent(i, c); l += w * arm[k]; if (not[k]) r += w; }
        const own = Math.abs(l), side = own > .5 ? Math.sign(l) : 0, y = side ? 1 : Math.max(0, 1 - (r + own) / .5); a[3 * i] = y * y * (3 - 2 * y); a[3 * i + 1] = skin && !side ? MomoContact.SKIN : 0; a[3 * i + 2] = side; if (a[3 * i] > 0) any++; }
      if (!any) return; g.setAttribute("momoGive", new THREE.BufferAttribute(a, 3));
      for (const m of [o.material].flat()) addHook(m, "momo-give", sh => {
        sh.uniforms.momoCapA = this.u.momoCapA; sh.uniforms.momoCapB = this.u.momoCapB;
        sh.vertexShader = sh.vertexShader.replace("#include <common>", `#include <common>\nattribute vec3 momoGive; uniform vec4 momoCapA[${N}], momoCapB[${N}]; varying float vPress;`)
          .replace("#include <skinning_vertex>", `#include <skinning_vertex>
  vPress = 0.0;
  if ( momoGive.x > 0.0 ) for ( int i = 0; i < ${N}; i ++ ) {
    if ( momoGive.z * ( i < ${N / 2} ? 1.0 : - 1.0 ) > 0.5 ) continue;
    vec3 d = momoCapB[ i ].xyz - momoCapA[ i ].xyz, n = transformed - momoCapA[ i ].xyz; float t = clamp( dot( n, d ) / dot( d, d ), 0.0, 1.0 ); n -= d * t; float l = length( n );
    float x = mix( momoCapA[ i ].w, momoCapB[ i ].w, t ) + momoGive.y - l, m = ${MomoContact.M.toFixed(4)};
    vPress = max( vPress, momoGive.x * smoothstep( -0.03, 0.002, x ) );
    if ( x > - m ) {
      x = x > m ? x : ( x + m ) * ( x + m ) / ( 4.0 * m ); n /= max( l, 1e-4 );
      if ( abs( momoGive.z ) > 0.5 ) transformed += n * x * momoGive.x * 0.5;
      else { vec3 o = normalize( objectNormal ) * ( momoGive.z < 0.0 ? - 1.0 : 1.0 ), u = normalize( mix( n, - o, smoothstep( -0.2, 0.5, dot( n, o ) ) ) ); float q = dot( n, u ) * l; transformed += u * ( sqrt( q * q + x * ( 2.0 * l + x ) ) - q ) * momoGive.x; }
    }
  }`);
        sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vPress;").replace("#include <opaque_fragment>", "outgoingLight *= 1.0 - 0.38 * vPress * vPress;\n#include <opaque_fragment>");
      });
    });
  }
  give(p, g, N0) { if (!(g[0] > 0)) return; const A = this.u.momoCapA.value, B = this.u.momoCapB.value, m = MomoContact.M, N = A.length; for (let i = 0; i < N; i++) { if (g[2] * (i < N / 2 ? 1 : -1) > .5) continue; const a = A[i], b = B[i], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z; let x = p.x - a.x, y = p.y - a.y, z = p.z - a.z; const t = Math.min(1, Math.max(0, (x * dx + y * dy + z * dz) / (dx * dx + dy * dy + dz * dz))); x -= dx * t; y -= dy * t; z -= dz * t; const l = Math.hypot(x, y, z), d = a.w + (b.w - a.w) * t + g[1] - l; if (d > -m) { const e = d > m ? d : (d + m) ** 2 / (4 * m); if (Math.abs(g[2]) > .5 || !N0) { const k = e * g[0] * .5 / Math.max(l, 1e-4); p.x += x * k; p.y += y * k; p.z += z * k; continue; }
      const f = MomoContact.n.set(x, y, z).divideScalar(Math.max(l, 1e-4)), w = Math.min(1, Math.max(0, (f.dot(N0) + .2) / .7)), u = f.multiplyScalar(1 - w * w * (3 - 2 * w)).addScaledVector(N0, -w * w * (3 - 2 * w)).normalize(), q = u.x * x + u.y * y + u.z * z; p.addScaledVector(u, (Math.sqrt(q * q + e * (2 * l + e)) - q) * g[0]); } } }
  dent(p, skin) {
    const n = new V(), d = new V(), k = this.s.y, m = MomoContact.M * k;
    for (const c of this.caps) { d.subVectors(c.B, c.A); const t = Math.min(1, Math.max(0, n.subVectors(p, c.A).dot(d) / d.lengthSq())); n.addScaledVector(d, -t); const l = n.length(), x = c.R0 + (c.R1 - c.R0) * t + (skin ? MomoContact.SKIN * k : 0) - l; if (x > -m) p.addScaledVector(n, (x > m ? x : (x + m) ** 2 / (4 * m)) / Math.max(l, 1e-4)); }
  }
  points(bone, n = 70) {
    const out = [], p = new V(), inv = bone.matrixWorld.clone().invert();
    this.root.traverse(o => { if (!o.isSkinnedMesh || !/Momo_Body/.test(o.name)) return; const k = o.skeleton.bones.map(b => b.name === bone.name), si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight;
      for (let i = 0; i < si.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (k[si.getComponent(i, c)]) w += sw.getComponent(i, c); if (w > .45) { o.getVertexPosition(i, p); out.push(p.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv)); } } });
    const st = Math.max(1, out.length / n), a = []; for (let i = 0; i < out.length; i += st) a.push(out[Math.floor(i)]); return a;
  }
  surface(n = 150) {
    const out = [], p = new V(), q = new V(), inv = this.root.matrixWorld.clone().invert(); let par = null;
    this.root.traverse(o => { if (!o.isSkinnedMesh || !/Momo_Body/.test(o.name)) return; const B = o.skeleton.bones, si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight, no = o.geometry.attributes.normal, k = B.map(b => /pectoral/.test(b.name)); if (!par) { const b = B.find(b => /pectoral$/.test(b.name)); par = b && b.parent.name; }
      for (let i = 0; i < si.count; i++) { let w = 0; for (let c = 0; c < 4; c++) if (k[si.getComponent(i, c)]) w += sw.getComponent(i, c); if (w > .12) { o.getVertexPosition(i, p); q.fromBufferAttribute(no, i); out.push([p.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv), q.clone().transformDirection(o.matrixWorld).transformDirection(inv)]); } } });
    const pick = [out[0]], dist = out.map(() => 9); while (pick.length < n) { const l = pick.at(-1)[0]; let b = 0; out.forEach((x, i) => { dist[i] = Math.min(dist[i], x[0].distanceToSquared(l)); if (dist[i] > dist[b]) b = i; }); pick.push(out[b]); }
    return { par, pts: pick.map(([a, b]) => ({ p: a, n: b, w: new V(), m: new V() })) };
  }
  hand(s, n = 900) {
    const out = [], p = new V(), inv = this.root.matrixWorld.clone().invert(), re = new RegExp("^" + s + "_(hand|index|mid|ring|pinky)");
    this.root.traverse(o => { if (!o.isSkinnedMesh || !/Momo_Body/.test(o.name)) return; const B = o.skeleton.bones.map(b => (re.test(b.name) && !/toe/.test(b.name) ? b.name : "")), si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight;
      for (let i = 0; i < si.count; i++) { let w = 0, k = 0; for (let c = 0; c < 4; c++) if (sw.getComponent(i, c) > w) { w = sw.getComponent(i, c); k = si.getComponent(i, c); } if (w > .5 && B[k]) { o.getVertexPosition(i, p); out.push([p.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv), B[k]]); } } });
    const st = Math.max(1, out.length / n), a = []; for (let i = 0; i < out.length; i += st) a.push(out[Math.floor(i)]); return a;
  }
  update() {
    this.root.getWorldScale(this.s || (this.s = new V()));
    for (const c of this.caps) { c.A.copy(c.a).applyMatrix4(c.b.matrixWorld); c.B.copy(c.e).applyMatrix4(c.b.matrixWorld); c.R0 = c.r0 * this.s.y; c.R1 = c.r1 * this.s.y; }
    if (this.mesh) { const m = (this.im || (this.im = new THREE.Matrix4())).copy(this.mesh.matrixWorld).invert(), p = MomoContact.n; this.caps.forEach((c, i) => { p.copy(c.A).applyMatrix4(m); this.u.momoCapA.value[i].set(p.x, p.y, p.z, c.r0); p.copy(c.B).applyMatrix4(m); this.u.momoCapB.value[i].set(p.x, p.y, p.z, c.r1); }); }
  }
  depth(p, out, side) {
    let best = -9; const n = MomoContact.n, d = MomoContact.d;
    for (const c of this.caps) { if (side && c.side !== side) continue; d.subVectors(c.B, c.A); const t = Math.min(1, Math.max(0, n.subVectors(p, c.A).dot(d) / d.lengthSq())); n.copy(p).addScaledVector(d, -t).sub(c.A); const l = n.length(), x = c.R0 + (c.R1 - c.R0) * t - l; if (x > best) { best = x; if (out) { out.copy(n).divideScalar(l || 1); out.cap = c; } } }
    return best;
  }
}
MomoContact.M = .012; MomoContact.SKIN = .0035;
MomoContact.n = new V(); MomoContact.d = new V();
