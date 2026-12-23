import { Vector3 as V } from "three";
const bound = (x, a, b) => Math.min(b, Math.max(a, x));
const sides = ["l", "r"];

export function pressure(em, side) {
  const samples = em?.e?.contactMM, keys = em?.e?.keys;
  if (!Array.isArray(samples) || samples.length !== 2 || !keys?.length) return 0;
  const index = (side === "l") !== !!em.mirror ? 0 : 1;
  const mid = samples[0]?.[index], peak = samples[1]?.[index];
  if (!Number.isFinite(mid) || !Number.isFinite(peak)) return 0;
  const first = Math.max(.01, keys[0].t), last = keys.at(-1).t, hold = first + (keys[0].hold || 0);
  const u = bound(Math.min(em.t / first, (last - em.t) / Math.max(.01, last - hold)), 0, 1);
  const mm = u < .5 ? 2 * u * mid : mid + (2 * u - 1) * (peak - mid);
  return bound(mm * .0003, 0, .005);
}

export class LimbContacts {
  constructor() {
    this.correction = [new V(), new V()];
    this.push = [new V(), new V()];
    this.point = new V();
    this.axis = new V();
    this.normal = new V();
    this.delta = new V();
    this.knee = 0;
    this.last = [null, null];
  }

  knees(B, dt) {
    const left = B.l_shin.p, right = B.r_shin.p;
    const overlap = Math.max(0, .106 - left.distanceTo(right));
    const goal = bound(overlap * 9, 0, .42);
    this.knee += (goal - this.knee) * (1 - Math.exp(-dt / (goal > this.knee ? .04 : .14)));
    return this.knee;
  }

  test(point, a, b, lo, hi, radius, dir, out, depth) {
    const axis = this.axis.subVectors(b, a);
    const n = this.normal.subVectors(point, a);
    const u = bound(n.dot(axis) / Math.max(1e-10, axis.lengthSq()), 0, 1);
    n.addScaledVector(axis, -u);
    const d = n.length(), pen = lo + (hi - lo) * u + radius - d;
    if (pen > depth) {
      if (d < 1e-6) n.set(dir, 0, 0);
      else n.divideScalar(d);
      out.copy(n).multiplyScalar(pen);
      return pen;
    }
    return depth;
  }

  solve(m, dt, palms) {
    for (let i = 0; i < 2; i++) {
      const s = sides[i], hand = m.B[s + "_hand"].p, prev = this.last[i];
      if (!prev || palms || dt > .1 || dt <= 0) continue;
      const limit = dt * 2.5;
      if (hand.distanceToSquared(prev) > limit * limit) {
        const to = this.delta.subVectors(hand, prev).setLength(limit).add(prev);
        m._reach(s.toUpperCase(), {to}, 1);
      }
    }
    for (let pass = 0; pass < 5; pass++) {
      if (!this.project(m, dt, palms, pass)) break;
    }
    for (let i = 0; i < 2; i++) {
      (this.last[i] ||= new V()).copy(m.B[sides[i] + "_hand"].p);
    }
  }

  project(m, dt, palms, pass) {
    const B = m.B;
    for (let i = 0; i < 2; i++) {
      const s = sides[i], other = sides[1 - i], sign = i === 0 ? 1 : -1;
      const wrist = B[s + "_hand"].p, finger = B[s + "_mid2"]?.p || wrist;
      const forearm = B[s + "_forearm"].p, extra = pressure(m.em, s);
      const out = this.push[i].set(0, 0, 0);
      let depth = 0;
      for (let j = 0; j < 5; j++) {
        const r = (j === 0 ? .038 : j === 4 ? .026 : .031) + extra;
        const p = this.point;
        if (j < 2) p.lerpVectors(forearm, wrist, j === 0 ? .55 : .84);
        else p.lerpVectors(wrist, finger, (j - 2) * .5);
        for (const k of sides) {
          const thigh = B[k + "_thigh"].p, knee = B[k + "_shin"].p;
          depth = this.test(p, thigh, knee, .083, .052, r, sign, out, depth);
          depth = this.test(p, knee, B[k + "_foot"].p, .05, .032, r, sign, out, depth);
        }
        if (!pass && !palms && j >= 2) {
          const hand = B[other + "_hand"].p;
          depth = this.test(p, hand, B[other + "_mid2"]?.p || hand, .026, .014, r, sign, out, depth);
        }
      }
      if (palms) out.set(0, 0, 0);
      out.clampLength(0, .065);
    }
    let changed = false;
    for (let i = 0; i < 2; i++) {
      const goal = this.push[i];
      const off = pass ? goal : this.correction[i];
      if (!pass) off.lerp(goal, 1 - Math.exp(-dt / (goal.lengthSq() > off.lengthSq() ? .016 : .065)));
      if (off.lengthSq() < 1e-8 || palms) continue;
      const s = sides[i];
      changed = true;
      m._reach(s.toUpperCase(), {to: this.delta.copy(B[s + "_hand"].p).add(off)}, 1);
    }
    return changed;
  }
}
