const PICK = "kosmos.momo.makeup";
const slots = ["map", "emissiveMap", "normalMap"];
const pictures = m => Object.fromEntries(slots.map(k => [k, m[k]]));
const complete = maps => slots.every(k => maps[k]?.isTexture);
function release(maps) {
  for (const t of new Set(Object.values(maps))) t?.dispose();
}

export class Makeup {
  static forBody(m, K) {
    const menu = m.cfg.makeup;
    if (!Array.isArray(menu?.options)) return;
    const styles = new Map();
    for (const o of menu.options) {
      if (typeof o?.key === "string" && o.key && typeof o.name === "string" && o.name && !styles.has(o.key))
        styles.set(o.key, o);
    }
    let head;
    m.root.traverse(o => {
      if (o.isMesh && o.morphTargetDictionary && o.material.name === "phone_Head") head = o.material;
    });
    if (!styles.size || !head || !complete(head)) return;
    return new Makeup(m, K, styles, head);
  }

  constructor(m, K, styles, head) {
    this.m = m;
    this.K = K;
    this.styles = styles;
    this.head = head;
    this.original = this.current = pictures(head);
    this.baseLight = !m.cfg.rooms || m.roomOn === m.cfg.rooms.built;
    this.on = [...styles.values()].find(o => o.glb == null)?.key;
    this.seq = 0;
    this.busy = null;
    this.why = "";
  }

  shelf() {
    const options = [...this.styles.values()].map(({ key, name }) => ({ key, name }));
    return { key: "makeup", name: "Makeup", need: true, on: this.on ? [this.on] : [], options };
  }

  restore() {
    const saved = this.K.get(PICK);
    const key = this.styles.has(saved) ? saved : this.m.cfg.makeup.default;
    if (key && key !== this.on) return this.pick(key, false);
  }

  async pick(key, remember = true) {
    const style = this.styles.get(key);
    if (!style || !this.head || this.busy === key) return;
    const run = ++this.seq;
    this.why = "";
    let next = this.original;
    if (key !== this.on && style.glb != null) {
      this.busy = key;
      this.K.tell();
      try {
        if (typeof style.glb !== "string" || !/^[a-z0-9_-]{1,40}\.glb$/.test(style.glb)) throw new Error("Invalid makeup file");
        const gltf = await this.m.model(style.glb);
        if (run !== this.seq) return;
        const material = await gltf.parser.getDependency("material", 0);
        next = pictures(material);
        if (run !== this.seq) { release(next); return; }
        if (material.name !== "phone_Head" || !complete(next)) throw new Error("Incomplete face");
        for (const k of slots) next[k].anisotropy = this.original[k].anisotropy;
      } catch (error) {
        if (next !== this.original) release(next);
        if (run !== this.seq) return;
        this.busy = null;
        const kept = this.styles.get(this.on)?.name;
        this.why = "Couldn’t load " + style.name + ". " + (kept ? "Kept " + kept + "." : "Her face hasn’t changed.");
        this.K.tell();
        return;
      }
    }
    if (key !== this.on) {
      this.apply(next);
      this.on = key;
    }
    this.busy = null;
    if (remember) this.K.set(PICK, key);
    this.K.tell();
  }

  relight(texture, room) {
    const old = this.original.emissiveMap;
    this.original.emissiveMap = texture;
    this.baseLight = room === this.m.cfg.rooms.built;
    this.head.emissiveMap = this.baseLight ? this.current.emissiveMap : texture;
    return old;
  }

  apply(next) {
    Object.assign(this.head, next);
    if (!this.baseLight) this.head.emissiveMap = this.original.emissiveMap;
    if (this.current !== this.original) release(this.current);
    this.current = next;
  }

  dispose() {
    ++this.seq;
    this.apply(this.original); // the scene will dispose the originals with the rest of her body
    this.head = null;
  }
}
