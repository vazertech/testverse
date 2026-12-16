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
    const out = [];
    for (const s of this.W.slots) {
      const o = s.options.find(o => o.key === choice[s.key]);
      for (const t of o ? o.items : []) if (this.W.items[t] && !out.includes(t)) out.push(t);
    }
    return out;
  }

  load(tag) {
    return (this.pending[tag] ||= this.loader.loadAsync(this.base + this.W.items[tag].glb).then(g => (this.got[tag] = this.#attach(tag, g))).catch(e => { delete this.pending[tag]; throw e; }));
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
      else o.layers.enable(COVER_LAYER);
      if (o.geometry.attributes._mh) coverMask(o.material);
      layerLift(o.material, e.layer);
    });
    g.scene.visible = false;
    this.root.add(g.scene);
    return { scene: g.scene, meshes };
  }

  async wear(choice = {}) {
    this.choice = { ...this.choice, ...choice };
    const act = this.worn();
    await Promise.all(act.map(t => this.load(t)));
    const I = this.W.items, gone = new Set(act.flatMap(t => I[t].replaces || []));
    const bit = t => { const i = (this.W.cover_bits || []).indexOf(t); return i < 0 ? 0 : 2 ** i; };
    let lift = 0;
    const pose = {};
    for (const [t, P] of Object.entries(this.got)) {
      const on = act.includes(t);
      P.scene.visible = on;
      if (!on) continue;
      if (/neck|curb|deco|twist/.test(t)) for (const o of Object.values(P.meshes).flat()) o.material.userData.lift.value = act.includes("mscheer") ? .016 : LIFT[6];
      let mask = 0;
      for (const u of act) if (I[u].layer > I[t].layer) mask |= bit(u);
      for (const [nm, list] of Object.entries(P.meshes)) for (const o of list) {
        o.visible = !gone.has(nm);
        if (o.material.userData.cover) o.material.userData.cover.value = mask;
        for (const [k, i] of Object.entries(o.morphTargetDictionary || {}))
          if (k.startsWith("over:")) o.morphTargetInfluences[i] = act.includes(k.slice(5)) ? 1 : 0;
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
    return act;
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
