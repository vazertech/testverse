import * as THREE from "three";

export const SPRING = {
  pectoral: { stiff: 85, damp: 4.2, limit: 0.38, gain: 1.35, grav: 0.22, soft: 0.45 },
  glute:    { stiff: 120, damp: 5.5, limit: 0.26, gain: 1.2, grav: 0.12, soft: 0.35 },
};
export const CHAIN = {
  skirt: { pullRoot: 0.30, pullTip: 0.012, keep: 0.985, grav: 1.0, margin: 0.012 },
  hair:  { pullRoot: 0.20, pullTip: 0.006, keep: 0.982, grav: 1.0, margin: 0.01 },
};

const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion(), _qp = new THREE.Quaternion();
const _m = new THREE.Matrix4(), _h = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
const _d0 = new THREE.Vector3(), _d1 = new THREE.Vector3(), _q1 = new THREE.Quaternion(), _s = new THREE.Vector3();
const ID = new THREE.Quaternion(), _g = new THREE.Vector3(), _qg = new THREE.Quaternion();

export class MomoSprings {
  constructor(root, jiggle = {}, opts = {}) {
    this.root = root;
    this.strength = 1;
    this.step = 1 / 120;
    this.acc = 0;
    this.springs = [];
    this.chains = [];
    this.gravity = new THREE.Vector3(0, -9.8, 0);
    this.push = new THREE.Vector3();
    root.updateMatrixWorld(true);
    const links = {};
    for (const [bn, j] of Object.entries(jiggle)) {
      const b = root.getObjectByName(bn);
      if (!b || !b.isBone) continue;
      const kind = j.kind || (bn.includes("glute") ? "glute" : "pectoral");
      if (kind === "skirt" || kind === "hair") { links[bn] = { b, kind, tip: new THREE.Vector3(...j.tip), parent: j.parent }; continue; }
      this.springs.push({ b, rest: b.quaternion.clone(), tip: new THREE.Vector3(...j.tip), cfg: { ...SPRING[kind], ...(opts[kind] || {}) },
                          pos: new THREE.Vector3(), vel: new THREE.Vector3(), ready: false, q0: b.parent.getWorldQuaternion(new THREE.Quaternion()).invert(),
                          dg: new THREE.Vector3() });
    }
    for (const [bn, l] of Object.entries(links)) {
      if (links[l.parent]) continue;
      const bones = [];
      let cur = bn;
      while (cur) {
        const x = links[cur];
        bones.push({ b: x.b, rest: x.b.quaternion.clone(), tip: x.tip });
        cur = Object.keys(links).find(k => links[k].parent === cur);
      }
      const n = bones.length;
      this.chains.push({ kind: l.kind, cfg: { ...CHAIN[l.kind], ...(opts[l.kind] || {}) }, bones, dg: new THREE.Vector3(),
                         q0: bones[0].b.parent.getWorldQuaternion(new THREE.Quaternion()).invert(),
                         p: Array.from({ length: n + 1 }, () => new THREE.Vector3()), o: Array.from({ length: n + 1 }, () => new THREE.Vector3()),
                         T: Array.from({ length: n + 1 }, () => new THREE.Vector3()), len: new Float32Array(n), ready: false });
    }
    this.contact = opts.contact || null; this.press = opts.press ?? 190;
    if (this.contact) for (const s of this.springs) if (/pectoral/.test(s.b.name)) { s.pts = this.contact.points(s.b); s.hit = new THREE.Vector3(); }
    this.colliders = [];
    for (const c of opts.colliders || []) {
      const b = root.getObjectByName(c.bone);
      if (b) this.colliders.push({ b, a: new THREE.Vector3(...c.a), e: new THREE.Vector3(...c.b), r: c.r, A: new THREE.Vector3(), B: new THREE.Vector3(), R: c.r });
    }
  }

  reset() {
    for (const s of this.springs) { s.ready = false; s.b.quaternion.copy(s.rest); }
    for (const c of this.chains) { c.ready = false; for (const x of c.bones) x.b.quaternion.copy(x.rest); }
  }

  #target(s, out) {
    const b = s.b;
    _m.compose(b.position, s.rest, b.scale);
    _m.premultiply(b.parent.matrixWorld);
    return out.copy(s.tip).applyMatrix4(_m);
  }

  #chainTargets(c) {
    let M = null;
    for (let i = 0; i < c.bones.length; i++) {
      const x = c.bones[i];
      const Mi = new THREE.Matrix4().compose(x.b.position, x.rest, x.b.scale);
      M = i === 0 ? Mi.premultiply(x.b.parent.matrixWorld) : Mi.premultiply(M);
      if (i === 0) c.T[0].setFromMatrixPosition(M);
      c.T[i + 1].copy(x.tip).applyMatrix4(M);
    }
  }

  #gravityChange(parent, q0, out) {
    parent.getWorldQuaternion(_qg).multiply(q0);
    return out.copy(this.gravity).add(this.push).sub(_g.copy(this.gravity).applyQuaternion(_qg));
  }

  #axisDist(k, p) {
    _a.subVectors(k.B, k.A);
    const t = THREE.MathUtils.clamp(_b.subVectors(p, k.A).dot(_a) / Math.max(_a.lengthSq(), 1e-9), 0, 1);
    _s.copy(k.A).addScaledVector(_a, t);
    _b.subVectors(p, _s);
    return _b.length();
  }

  #collide(p, rad, scale) {
    for (let i = 0; i < this.colliders.length; i++) {
      const k = this.colliders[i], r = rad[i] * scale;
      const d = this.#axisDist(k, p);
      if (d < r && d > 1e-6) p.addScaledVector(_b, (r - d) / d);
    }
  }

  #pressed(s, scale, dt) {
    let deep = 0, sum = 0; _w.set(0, 0, 0); _s.setFromMatrixPosition(s.b.matrixWorld);
    for (const p of s.pts) { _v.copy(p).applyMatrix4(s.b.matrixWorld); const d = this.contact.depth(_v, _h) + .006 * scale; if (d > 0) { _w.addScaledVector(_v.sub(_s).cross(_h), d); sum += d; deep = Math.max(deep, d); } }
    if (sum > 0) { _w.divideScalar(sum); const l = _w.lengthSq(); _w.multiplyScalar(Math.min(deep, .03 * scale) / (l + (.03 * scale) ** 2)); _v.copy(s.tip).applyMatrix4(s.b.matrixWorld).sub(_s); _w.cross(_v).multiplyScalar(this.press); }
    s.hit.lerp(_w, 1 - Math.exp(-dt / .03));
  }

  update(dt) {
    if (!this.springs.length && !this.chains.length) return;
    const k = this.strength;
    this.root.updateMatrixWorld(true);
    if (this.contact) this.contact.update();
    if (k <= 0) { this.reset(); return; }
    const scale = this.root.getWorldScale(_h).y;
    for (const c of this.colliders) {
      c.A.copy(c.a).applyMatrix4(c.b.matrixWorld); c.B.copy(c.e).applyMatrix4(c.b.matrixWorld); c.R = c.r * scale;
    }
    for (const s of this.springs) this.#gravityChange(s.b.parent, s.q0, s.dg).multiplyScalar(s.cfg.grav * scale);
    for (const c of this.chains) {
      for (const x of c.bones) x.b.quaternion.copy(x.rest);
      this.#gravityChange(c.bones[0].b.parent, c.q0, c.dg).multiplyScalar(c.cfg.grav * scale);
      this.#chainTargets(c);
      if (!c.ready) {
        for (let i = 0; i < c.p.length; i++) { c.p[i].copy(c.T[i]); c.o[i].copy(c.T[i]); }
        for (let i = 0; i < c.len.length; i++) c.len[i] = c.T[i].distanceTo(c.T[i + 1]);
        c.rad = c.rad || c.T.map(T => this.colliders.map(k => Math.min(k.R + c.cfg.margin * scale, this.#axisDist(k, T)) / scale));
        c.ready = true;
      }
    }
    if (this.contact) { for (const s of this.springs) if (s.pts) this.#pressed(s, scale, dt); }
    this.acc = Math.min(this.acc + dt, 0.1);
    const steps = Math.floor(this.acc / this.step);
    const h = this.step;
    for (let st = 0; st < steps; st++) {
      this.acc -= h;
      for (const s of this.springs) {
        const T = this.#target(s, _v);
        if (!s.ready) { s.pos.copy(T); s.vel.set(0, 0, 0); s.ready = true; continue; }
        const c = s.cfg, damp = c.damp / Math.sqrt(Math.max(0.3, k));
        _w.subVectors(T, s.pos);
        const near = Math.min(1, _w.length() / (0.02 * scale));
        const stiff = c.stiff / Math.max(0.3, k) * (1 - c.soft * (1 - near));
        _w.multiplyScalar(stiff).addScaledVector(s.vel, -damp).add(s.dg); if (s.hit) _w.add(s.hit);
        s.vel.addScaledVector(_w, h);
        s.pos.addScaledVector(s.vel, h);
      }
      for (const c of this.chains) {
        const cf = c.cfg, n = c.p.length - 1, pullK = Math.min(1, 1 / Math.max(0.4, k));
        c.p[0].copy(c.T[0]); c.o[0].copy(c.T[0]);
        for (let i = 1; i <= n; i++) {
          const p = c.p[i], o = c.o[i];
          _v.subVectors(p, o).multiplyScalar(cf.keep);
          o.copy(p);
          p.add(_v).addScaledVector(c.dg, h * h);
          const u = i / n, pull = (cf.pullRoot + (cf.pullTip - cf.pullRoot) * u) * pullK;
          p.lerp(c.T[i], pull);
        }
        for (let it = 0; it < 2; it++) {
          for (let i = 1; i <= n; i++) {
            _v.subVectors(c.p[i], c.p[i - 1]);
            const d = _v.length() || 1e-9;
            c.p[i].copy(c.p[i - 1]).addScaledVector(_v, c.len[i - 1] / d);
            this.#collide(c.p[i], c.rad[i], scale);
          }
        }
      }
    }
    for (const s of this.springs) {
      const T = this.#target(s, _v);
      _h.setFromMatrixPosition(_m.compose(s.b.position, s.rest, s.b.scale).premultiply(s.b.parent.matrixWorld));
      const L = _d0.subVectors(T, _h).length();
      if (L < 1e-6) continue;
      _d0.divideScalar(L);
      const l1 = _d1.subVectors(s.pos, _h).length();
      if (l1 < 1e-6) continue;
      _d1.divideScalar(l1);
      const ang = Math.acos(THREE.MathUtils.clamp(_d0.dot(_d1), -1, 1));
      if (ang < 1e-6) { s.b.quaternion.copy(s.rest); continue; }
      _q1.setFromUnitVectors(_d0, _d1);
      const lim = s.cfg.limit * Math.max(1, k);
      const f = lim * Math.tanh(ang * s.cfg.gain / lim) / ang;
      if (ang * s.cfg.gain > 2 * lim) {
        _q.slerpQuaternions(ID, _q1, 2 * lim / s.cfg.gain / ang);
        s.pos.copy(_d0).applyQuaternion(_q).multiplyScalar(L).add(_h);
        s.vel.multiplyScalar(0.6);
      }
      _q.slerpQuaternions(ID, _q1, f);
      s.b.parent.getWorldQuaternion(_qp);
      _q1.copy(_qp).invert().multiply(_q).multiply(_qp);
      s.b.quaternion.copy(_q1.multiply(s.rest));
    }
    for (const c of this.chains) {
      for (let i = 0; i < c.bones.length; i++) {
        const x = c.bones[i];
        x.b.quaternion.copy(x.rest);
        x.b.updateMatrixWorld(true);
        _h.setFromMatrixPosition(x.b.matrixWorld);
        _d0.copy(x.tip).applyMatrix4(x.b.matrixWorld).sub(_h).normalize();
        _d1.subVectors(c.p[i + 1], _h).normalize();
        _q.setFromUnitVectors(_d0, _d1);
        x.b.getWorldQuaternion(_q1);
        x.b.parent.getWorldQuaternion(_qp);
        x.b.quaternion.copy(_qp.invert().multiply(_q).multiply(_q1));
        x.b.updateMatrixWorld(true);
      }
    }
  }
}
