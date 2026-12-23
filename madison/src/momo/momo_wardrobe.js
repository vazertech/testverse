import * as THREE from "three";
import { applyMomoLook, addHook } from "./momo_look.js";

export const COVER_LAYER = 7;

function coverMask(m) {
  m.userData.cover = { value: 0 };
  addHook(m, "momo-cover", sh => {
    sh.uniforms.momoCover = m.userData.cover;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float _mh;\nuniform float momoCover;\nvarying float vMomoHide;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvMomoHide = ( ( int( _mh + 0.5 ) & int( momoCover + 0.5 ) ) != 0 ) ? 1.0 : 0.0;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vMomoHide;")
      .replace("#include <clipping_planes_fragment>", "if ( vMomoHide > 0.5 ) discard;\n#include <clipping_planes_fragment>");
  });
}

const LIFT = [0, 0.0006, 0.0018, 0.003, 0.0035, 0.0035, 0.004];
function layerLift(m, layer) {
  m.userData.lift = { value: LIFT[Math.min(layer || 0, LIFT.length - 1)] };
  addHook(m, "momo-lift", sh => {
    sh.uniforms.momoLift = m.userData.lift;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nuniform float momoLift;")
      .replace("#include <project_vertex>", "#include <project_vertex>\n{ vec4 q = projectionMatrix * vec4( mvPosition.xy, mvPosition.z + momoLift, 1.0 ); gl_Position.z = q.z / q.w * gl_Position.w; }");
  });
}

const WHOLE = new Set(["sdbelt", "sdpant", "mscheer", "oliheels"]);
const PARTS = { mscheer: { Wear_cc06_0: "Wear_mscheer_1", Wear_cc06_1: "Wear_mscheer_0" } };

export function dressed(W, items, hide = []) {
  const M = W.items.cc06?.meshes || {}, has = nm => items.some(t => W.items[t] && !hide.includes(PARTS[t]?.[nm]) && ((W.items[t].replaces || []).includes(nm) || (M[nm]?.mh || []).includes(t)));
  return has("Wear_cc06_0") && has("Wear_cc06_1");
}

export class MomoWardrobe {
  constructor({ root, wardrobe, base = "/av/", loader, scene, look = {} }) {
    Object.assign(this, { root, W: wardrobe, base, loader, scene, look });
    this.bones = {};
    root.traverse(o => { if (o.isBone) this.bones[o.name] = o; });
    this.rest = {};
    for (const bn of wardrobe.shoe_bones || []) if (this.bones[bn]) this.rest[bn] = this.bones[bn].quaternion.clone();
    this.y0 = root.position.y;
    this.lift = 0;
    this.pending = {};
    this.got = {};
    this.choice = structuredClone(wardrobe.choice || wardrobe.default || {});
    this.share = { value: 0.6 };
    this.nails = [];
    root.traverse(o => {
      if (o.isMesh && (wardrobe.nail_materials || []).includes(o.material.name) && !this.nails.includes(o.material)) {
        const m = o.material;
        m.userData.natural = { map: m.map, color: m.color.clone(), rough: m.roughness, rmap: m.roughnessMap };
        this.nails.push(m);
      }
    });
  }

  slots() { return this.W.slots; }

  worn(choice = this.choice) {
    if (choice.items) return choice.items.filter(t => this.W.items[t]);
    const out = [];
    for (const s of this.W.slots) {
      const o = s.options.find(o => o.key === choice[s.key]);
      for (const t of o ? o.items : []) if (this.W.items[t] && !out.includes(t)) out.push(t);
    }
    return out;
  }

  load(tag) {
    return (this.pending[tag] ||= this.loader.loadAsync(this.base + this.W.items[tag].glb).then(async g => {
      const r = this.#attach(tag, g);
      try { await this.relit?.(tag, g.scene); } catch (e) { console.warn("Momo: the room's light on", tag, e); }   // 12-21: the room she is in (momo.js)
      return (this.got[tag] = r);
    }).catch(e => { delete this.pending[tag]; throw e; }));
  }

  #attach(tag, g) {
    const e = this.W.items[tag], meshes = {};
    g.scene.traverse(o => {
      if (o.isSkinnedMesh) {
        const sk = o.skeleton;
        o.bind(new THREE.Skeleton(sk.bones.map(b => this.bones[b.name] || b), sk.boneInverses), o.bindMatrix);
      }
      if (o.isMesh) {
        let p = o;
        while (p && !e.meshes[p.name]) p = p.parent;
        (meshes[p ? p.name : o.name] ||= []).push(o);
      }
    });
    applyMomoLook(g.scene, { looks: { skin: {}, moist: [], hair: {}, cloth: [], ...e.looks, lit_mode: "DxL" } }, this.scene, this.look);
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      if (/^ij/.test(tag)) o.castShadow = o.receiveShadow = false;
      else if (!(this.W.slots.find(s => s.key === "bracelet")?.options || []).some(x => x.items.includes(tag))) o.layers.enable(COVER_LAYER);
      if (o.geometry.attributes._mh) coverMask(o.material);
      layerLift(o.material, e.layer);
      if (WHOLE.has(tag)) o.material.alphaTest = 0;
    });
    g.scene.visible = false;
    this.root.add(g.scene);
    return { scene: g.scene, meshes };
  }

  async wear(choice = {}) {
    const c = { ...this.choice, ...choice }; if (!choice.items && this.W.slots.some(s => s.key in choice)) { delete c.items; delete c.hide; }
    this.choice = c; const hide = new Set(c.items && c.hide || []);
    const act = this.worn();
    await Promise.all(act.map(t => this.load(t)));
    const I = this.W.items, lies = (t, nm) => !hide.has(PARTS[t]?.[nm]), gone = new Set(act.flatMap(t => (I[t].replaces || []).filter(nm => lies(t, nm))));
    const bit = t => { const i = (this.W.cover_bits || []).indexOf(t); return i < 0 ? 0 : 2 ** i; };
    let lift = 0;
    const pose = {};
    for (const [t, P] of Object.entries(this.got)) {
      const on = act.includes(t);
      P.scene.visible = on;
      if (!on) continue;
      if (/neck|curb|deco|twist/.test(t)) for (const o of Object.values(P.meshes).flat()) o.material.userData.lift.value = act.includes("mscheer") && !hide.has("Wear_mscheer_1") ? .016 : LIFT[6];
      if (t === "mbshirt" && act.some(u => ["sdbody", "egdress", "olitop", "mscheer"].includes(u) && lies(u, "Wear_cc06_0"))) { for (const o of Object.values(P.meshes).flat()) o.material.userData.lift.value = act.includes("sdbelt") ? .036 : .03; } else if (t === "mbshirt") for (const o of Object.values(P.meshes).flat()) o.material.userData.lift.value = act.includes("sdbelt") ? .03 : LIFT[3];
      for (const [nm, list] of Object.entries(P.meshes)) for (const o of list) {
        let mask = 0; for (const u of act) if (I[u].layer > I[t].layer && lies(u, nm)) mask |= bit(u);
        o.visible = !gone.has(nm) && !hide.has(nm);
        if (o.material.userData.cover) o.material.userData.cover.value = mask;
        for (const [k, i] of Object.entries(o.morphTargetDictionary || {}))
          if (k.startsWith("over:")) o.morphTargetInfluences[i] = act.includes(k.slice(5)) && (t !== "sdbelt" || lies(k.slice(5), "Wear_cc06_1")) ? 1 : 0;
      }
      Object.assign(pose, I[t].pose || {});
      lift = Math.max(lift, I[t].lift || 0);
    }
    for (const [bn, q0] of Object.entries(this.rest)) {
      const b = this.bones[bn];
      b.quaternion.copy(q0);
      if (pose[bn]) b.quaternion.multiply(new THREE.Quaternion(...pose[bn]));
    }
    this.lift = lift;
    this.shoePose = pose;
    this.root.position.y = this.y0 + lift;
    const col = (this.W.nails || {})[this.choice.nails];
    for (const m of this.nails) {
      const n = m.userData.natural;
      if (col) Object.assign(m, { map: null, roughnessMap: null, roughness: 0.2 }), m.color.setRGB(...col, THREE.LinearSRGBColorSpace);
      else Object.assign(m, { map: n.map, roughnessMap: n.rmap, roughness: n.rough }), m.color.copy(n.color);
      m.needsUpdate = true;
    }
    this.updateFit?.();
    return act;
  }

  barefoot() {
    const now = Object.keys(this.rest).map(n => [this.bones[n], this.bones[n].quaternion.clone(), this.rest[n]]), y = this.root.position.y;
    for (const [b, , q] of now) b.quaternion.copy(q);
    this.root.position.y = this.y0; this.root.updateMatrixWorld(true);
    return () => { for (const [b, q] of now) b.quaternion.copy(q); this.root.position.y = y; this.root.updateMatrixWorld(true); };
  }

  drop(tag) {
    const P = this.got[tag]; if (!P || this.worn().includes(tag)) return;
    delete this.got[tag]; delete this.pending[tag]; this.root.remove(P.scene);
    P.scene.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); o.skeleton?.dispose?.(); for (const v of Object.values(o.material)) if (v?.isTexture) v.dispose(); o.material.dispose(); });
  }

  coverLight(key, { size = 2048, index = 1 } = {}) {
    const cl = new THREE.DirectionalLight(0x000000, 0);
    cl.position.copy(key.position);
    cl.target = key.target;
    cl.castShadow = true;
    cl.shadow.mapSize.set(size, size);
    cl.shadow.camera.copy(key.shadow.camera);
    cl.shadow.camera.layers.set(COVER_LAYER);
    Object.assign(cl.shadow, { radius: key.shadow.radius, blurSamples: key.shadow.blurSamples, bias: key.shadow.bias, normalBias: key.shadow.normalBias });
    key.parent.add(cl);
    this.cover = cl;
    const share = this.share;
    this.root.traverse(o => {
      const m = o.isMesh && o.material;
      if (!m || !m.userData.momoHooks?.some(h => h.key === "momo-dxl")) return;
      addHook(m, "momo-covershade-" + index, sh => {
        sh.uniforms.momoCoverShare = share;
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform float momoCoverShare;")
          .replace("#include <aomap_fragment>", `#include <aomap_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > ${index}
  {
    DirectionalLightShadow cs = directionalLightShadows[ ${index} ];
    float s = getShadow( directionalShadowMap[ ${index} ], cs.shadowMapSize, cs.shadowIntensity, cs.shadowBias, cs.shadowRadius, vDirectionalShadowCoord[ ${index} ] );
    totalEmissiveRadiance *= mix( 1.0, s, momoCoverShare );
  }
#endif`);
      });
    });
    return cl;
  }
}

export function bindClothedFit(wr, data) {
  if (![1, 2].includes(data?.version) || !Array.isArray(data.rows) || !data.rows.length || wr.updateFit) return false;
  let body;
  wr.root.traverse(o => { if (o.isSkinnedMesh && o.material?.name === "phone_Body") body = o; });
  const g = body?.geometry, p = g?.attributes.position, t = g?.attributes.uv;
  if (!p || !t || data.count !== p.count || data.count !== t.count || data.rows.length > p.count) return false;
  const changes = [], seen = new Set();
  for (const row of data.rows) {
    if (!Array.isArray(row) || row.length !== 11 || !row.every(Number.isFinite)) return false;
    const [i, x, y, z, u, v, dx, dy, dz, du, dv] = row;
    if (!Number.isInteger(i) || i < 0 || i >= p.count || seen.has(i) || Math.hypot(dx, dy, dz) > (data.version === 2 ? .0091 : .006) ||
        Math.max(Math.abs(du), Math.abs(dv)) > .03 || Math.min(u + du, v + dv) < 0 || Math.max(u + du, v + dv) > 1) return false;
    const old = [p.getX(i), p.getY(i), p.getZ(i), t.getX(i), t.getY(i)];
    if (old.some((a, k) => Math.abs(a - row[k + 1]) > .00001)) return false;
    changes.push({ i, old, next: [x + dx, y + dy, z + dz, u + du, v + dv] });
    seen.add(i);
  }
  const patches = new WeakMap(), bumps = [], normal = g.attributes.normal;
  if (data.version === 2 && normal) {
    for (const r of changes) {
      const n = new THREE.Vector3().fromBufferAttribute(normal, r.i);
      const [x,y,z] = r.old, [a,b,c] = r.next;
      const d = n.dot(new THREE.Vector3(a-x,b-y,c-z));
      if (d > .00015) bumps.push({ x,y,z,d,n });
    }
  }
  function cloth(geo, apply) {
    const pos = geo.attributes.position;
    if (!pos || !bumps.length) return;
    let patch = patches.get(geo);
    if (!patch && apply) {
      const rows = [], radius = .036, r2 = radius * radius;
      const bounds = new THREE.Box3();
      for (const b of bumps) bounds.expandByPoint(new THREE.Vector3(b.x,b.y,b.z));
      bounds.expandByScalar(radius);
      const p = new THREE.Vector3();
      for (let i = 0; i < pos.count; ++i) {
        p.fromBufferAttribute(pos, i);
        if (!bounds.containsPoint(p)) continue;
        let total = 0, peak = 0, dx = 0, dy = 0, dz = 0;
        for (const b of bumps) {
          const q = (p.x-b.x)**2 + (p.y-b.y)**2 + (p.z-b.z)**2;
          if (q >= r2) continue;
          const w = b.d * (1 - q/r2)**2;
          total += w; peak = Math.max(peak, w);
          dx += b.n.x*w; dy += b.n.y*w; dz += b.n.z*w;
        }
        if (peak > .00001) {
          const a = 1.12 * peak / total;
          rows.push([i, p.x, p.y, p.z, dx*a, dy*a, dz*a]);
        }
      }
      patch = { rows, on: false }; patches.set(geo, patch);
    }
    if (!patch || patch.on === apply) return;
    for (const [i,x,y,z,a,b,c] of patch.rows) pos.setXYZ(i, x+(apply?a:0), y+(apply?b:0), z+(apply?c:0));
    if (patch.rows.length) { pos.needsUpdate = true; geo.computeBoundingSphere(); }
    patch.on = apply;
  }
  let active = false;
  const oldNormal = normal?.array.slice();
  wr.updateFit = () => {
    const worn = wr.worn().filter(tag => wr.got[tag]?.scene.visible);
    const apply = dressed(wr.W, worn, wr.choice.hide || []);
    wr.fitStatus = apply ? "active" : "inactive";
    for (const {scene} of Object.values(wr.got)) {
      if (scene.visible) scene.traverse?.(o => { if (o.isSkinnedMesh) cloth(o.geometry, apply); });
    }
    if (active === apply) return;
    for (const r of changes) {
      const [x, y, z, u, v] = apply ? r.next : r.old;
      p.setXYZ(r.i, x, y, z);
      t.setXY(r.i, u, v);
    }
    p.needsUpdate = t.needsUpdate = true;
    if (oldNormal && data.version === 2) {
      if (apply) {
        g.computeVertexNormals();
        const before = new THREE.Vector3(), after = new THREE.Vector3();
        const edited = new Set();
        for (const r of changes) {
          const [x,y,z] = r.old, [a,b,c] = r.next;
          const weight = Math.min(1, Math.hypot(a-x,b-y,c-z)/.002);
          if (!weight) continue;
          edited.add(r.i);
          before.fromArray(oldNormal, 3*r.i).lerp(after.fromBufferAttribute(normal, r.i), weight).normalize();
          normal.setXYZ(r.i, before.x, before.y, before.z);
        }
        for (let i=0; i<normal.count; ++i) if (!edited.has(i)) normal.setXYZ(i,oldNormal[3*i],oldNormal[3*i+1],oldNormal[3*i+2]);
      } else normal.array.set(oldNormal);
      normal.needsUpdate = true;
    }
    g.computeBoundingSphere();
    active = apply;
  };
  wr.updateFit();
  return active;
}
