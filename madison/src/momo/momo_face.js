
const EYE_DEG = 20;
const tent = (w, f) => Math.max(0, w <= f ? w / f : (1 - w) / (1 - f));
const clamp01 = x => Math.min(1, Math.max(0, x));

export class MomoFace {
  constructor(root, cfg) {
    const f = cfg?.looks?.face || {};
    this.names = new Set([...(f.arkit || []), ...(f.extra || [])]);
    this.slots = [];
    root.traverse(o => {
      if (!o.isMesh || !o.morphTargetDictionary) return;
      for (const [n, i] of Object.entries(o.morphTargetDictionary)) this.slots.push([o, i, MomoFace.rule(n)]);
    });
    this.eyes = [];
    root.traverse(o => {
      const m = o.isBone && /^(l|r)_eye$/.exec(o.name);
      if (m) this.eyes.push([o, o.rotation.clone(), m[1] === "l" ? 1 : -1]);
    });
    this.w = {};
    this.look = { yaw: 0, pitch: 0 };
    this.dirty = true;
  }

  static rule(n) {
    if (n.includes("*")) { const [a, b] = n.split("*"); return w => clamp01(w[a] || 0) * clamp01(w[b] || 0); }
    if (n.includes("@")) { const [a, f] = n.split("@"); return w => (w[a] ? tent(clamp01(w[a]), +f) : 0); }
    return w => clamp01(w[n] || 0);
  }

  set(weights) { this.w = { ...weights }; this.dirty = true; return this; }
  gaze(yawDeg = 0, pitchDeg = 0) { this.look = { yaw: +yawDeg || 0, pitch: +pitchDeg || 0 }; this.dirty = true; return this; }

  update() {
    if (!this.dirty) return;
    this.dirty = false;
    const { yaw, pitch } = this.look, w = { ...this.w };
    const up = clamp01(pitch / EYE_DEG), down = clamp01(-pitch / EYE_DEG), l = clamp01(yaw / EYE_DEG), r = clamp01(-yaw / EYE_DEG);
    const add = (k, x) => { if (x) w[k] = clamp01((w[k] || 0) + x); };
    add("eyeLookUpLeft", up); add("eyeLookUpRight", up); add("eyeLookDownLeft", down); add("eyeLookDownRight", down);
    add("eyeLookOutLeft", l); add("eyeLookInRight", l); add("eyeLookInLeft", r); add("eyeLookOutRight", r);
    for (const [mesh, i, fn] of this.slots) mesh.morphTargetInfluences[i] = fn(w);
    for (const [b, rest] of this.eyes) b.rotation.set(rest.x - pitch * Math.PI / 180, rest.y, rest.z + yaw * Math.PI / 180, rest.order);
  }

  missing() {
    const have = new Set(this.slots.map(([m, i]) => Object.keys(m.morphTargetDictionary).find(k => m.morphTargetDictionary[k] === i).split(/[@*]/)[0]));
    return [...this.names].filter(n => !have.has(n));
  }
}
