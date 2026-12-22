import * as THREE from "three";

export const LOOK = {
  lit: 1,
  wrap: 1,
  ao: 1,
  menv: 0.15,
  msharp: true,
  hspec: 1,
  henv: 2.4,
  hsat: 0.5,
  hcol: 1.2,
  hrough: null,
  cspec: true,
  mrough: 0.35,
  menvm: 0.15,
  aniso: 8,
};

export function addHook(m, key, fn) {
  const h = (m.userData.momoHooks ||= []);
  if (h.some(x => x.key === key)) return m;
  h.push({ key, fn });
  m.onBeforeCompile = sh => { for (const x of h) x.fn(sh); };
  m.customProgramCacheKey = () => h.map(x => x.key).join("|");
  m.needsUpdate = true;
  return m;
}

function dxl(m) {
  addHook(m, "momo-dxl", sh => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\n#define MOMO_DXL\nvec3 momoAlbedo;")
      .replace("#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n momoAlbedo = diffuseColor.rgb;\n totalEmissiveRadiance *= diffuseColor.rgb;\n diffuseColor.rgb = vec3( 0.0 );");
  });
}
const MOUTH = new Set(["phone_Teeth", "phone_Mouth", "phone_Mouth Cavity"]);

function ownEnv(m, scene, k) {
  m.envMap = scene.environment;
  m.envMapRotation.copy(scene.environmentRotation);
  m.envMapIntensity = scene.environmentIntensity * k;
}

function skin(m, wrap) {
  addHook(m, "momo-skin-" + wrap, sh => {
    const chunk = THREE.ShaderChunk.lights_physical_pars_fragment.replace(
      "reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );",
      `float nlS = dot( momoSoftN, directLight.direction );
       vec3 w = vec3( 0.50, 0.24, 0.16 ) * ${wrap.toFixed(3)};
       vec3 lit = vec3( saturate( nlS ) );
       vec3 wr = saturate( ( vec3( nlS ) + w ) / ( 1.0 + w ) );
       vec3 irrD = ( lit + ( wr - lit ) * vec3( 1.0, 0.55, 0.40 ) ) * directLight.color;
       reflectedLight.directDiffuse += irrD * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <lights_physical_pars_fragment>", "vec3 momoSoftN;\n" + chunk)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n momoSoftN = normalize( mix( normal, nonPerturbedNormal, 0.55 ) );");
  });
}

export function applyMomoLook(root, cfg, scene, opts = {}) {
  const o_ = { ...LOOK, ...opts }, L = cfg.looks, DXL = L.lit_mode === "DxL";
  const SKIN = new Set(Object.keys(L.skin)), MOIST = new Set(L.moist), HAIRY = new Set(Object.keys(L.hair));
  root.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    const m = o.material, n = m.name;
    const E = (L.lit || {})[n], baked = E !== undefined && o_.lit > 0 && m.emissiveMap;
    if (E !== undefined) {
      if (baked && DXL) { m.emissive.setScalar(1); m.emissiveIntensity = E * o_.lit; }
      else if (baked) { m.color.setScalar(0); m.emissive.setScalar(1); m.emissiveIntensity = E * o_.lit; }
      else { m.emissive.setScalar(0); m.emissiveMap = null; }
      m.needsUpdate = true;
    }
    for (const t of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap"]) if (m[t]) m[t].anisotropy = o_.aniso;
    if (SKIN.has(n) && !baked) skin(m, o_.wrap);
    if (m.aoMap) m.aoMapIntensity = o_.ao;
    if (MOIST.has(n)) {
      o.castShadow = false;
      Object.assign(m, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
      m.color.set(0); m.roughness = 0.04; ownEnv(m, scene, o_.menv);
      if (o_.msharp) addHook(m, "momo-moist-sharp", sh => { sh.fragmentShader = sh.fragmentShader.replace("#include <lights_physical_fragment>",
          THREE.ShaderChunk.lights_physical_fragment.replace("material.roughness += geometryRoughness;", "")); });
    }
    if (MOUTH.has(n)) { m.roughnessMap = null; m.roughness = o_.mrough; ownEnv(m, scene, o_.menvm); m.needsUpdate = true; }
    if (HAIRY.has(n) || L.cloth.includes(n)) m.side = THREE.DoubleSide;
    const am = (L.alpha || {})[n];
    if (am === "clip") Object.assign(m, { transparent: false, alphaTest: 0.5, depthWrite: true });
    if (am === "cover") Object.assign(m, { transparent: false, alphaTest: 0.15, alphaToCoverage: true, depthWrite: true });
    if (am === "blend") { Object.assign(m, { transparent: true, depthWrite: false }); o.castShadow = false; }
    const sh = (L.hair_shine || {})[n];
    if (sh) {
      const p = new THREE.MeshPhysicalMaterial({ name: n, color: m.color.clone(), side: THREE.DoubleSide,
        roughness: n === "phone_Hair" && o_.hrough != null ? o_.hrough : sh[0], specularIntensity: Math.min(1, sh[1] / 0.5) * o_.hspec });
      ownEnv(p, scene, o_.henv);
      const s = o_.hsat, Y = p.color.r * 0.2126 + p.color.g * 0.7152 + p.color.b * 0.0722;
      p.color.setRGB(Y + (p.color.r - Y) * s, Y + (p.color.g - Y) * s, Y + (p.color.b - Y) * s);
      if (n === "phone_Hair") p.color.multiplyScalar(o_.hcol);
      o.material = p; m.dispose();
      return;
    }
    const sp = (L.spec || {})[n];
    if (sp !== undefined && o_.cspec) {
      const p = new THREE.MeshPhysicalMaterial();
      THREE.MeshStandardMaterial.prototype.copy.call(p, m);
      p.defines = { STANDARD: "", PHYSICAL: "" };
      p.specularIntensity = Math.min(1, sp / 0.5);
      o.material = p;
    }
    if (baked && DXL) dxl(o.material);
  });
  return root;
}

export const PORES = { k: 0.25, lit: 0.7 };
export async function momoPores(root, P, opts = {}) {
  const o = { ...PORES, ...opts }, line = "normal = normalize( tbn * mapN );", chunk = THREE.ShaderChunk.normal_fragment_maps;
  if (!P?.jpg || !P.rep || !chunk.includes(line)) return null;
  const url = URL.createObjectURL(new Blob([Uint8Array.from(atob(P.jpg), c => c.charCodeAt(0))], { type: "image/jpeg" }));
  let t; try { t = await new THREE.TextureLoader().loadAsync(url); } finally { URL.revokeObjectURL(url); }
  Object.assign(t, { flipY: false, colorSpace: THREE.NoColorSpace, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping,
    anisotropy: o.aniso || LOOK.aniso, minFilter: THREE.LinearMipmapLinearFilter, needsUpdate: true });
  root.traverse(m => {
    const r = m.isMesh && P.rep[m.material.name];
    if (!r || !m.material.normalMap) return;
    const U = m.material.userData.pores = { momoPoreMap: { value: t }, momoPoreRep: { value: r }, momoPoreK: { value: o.k }, momoPoreLit: { value: o.lit } };
    addHook(m.material, "momo-pores", sh => {
      Object.assign(sh.uniforms, U);
      sh.fragmentShader = sh.fragmentShader
        .replace("void main() {", "uniform sampler2D momoPoreMap;\nuniform float momoPoreRep, momoPoreK, momoPoreLit;\nvec3 momoN0;\nvoid main() {")
        .replace("#include <normal_fragment_maps>", chunk.replace(line, `momoN0 = normalize( tbn * mapN );
          mapN.xy += ( texture2D( momoPoreMap, vNormalMapUv * momoPoreRep ).xy * 2.0 - 1.0 ) * normalScale * momoPoreK;
          ${line}`))
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
          #if NUM_DIR_LIGHTS > 0
            totalEmissiveRadiance *= clamp( 1.0 + momoPoreLit * ( dot( normal, directionalLights[ 0 ].direction ) - dot( momoN0, directionalLights[ 0 ].direction ) ), 0.75, 1.25 );
          #endif`);
    });
  });
  return t;
}

export const WRINKLE = { gain: 1.0, lit: 0.9, fold: 0.35 };
const WR = {
  browinnerup: ["browInnerUp", "browInnerUp"], browouterup: ["browOuterUpLeft", "browOuterUpRight"], browdown: ["browDownLeft", "browDownRight"],
  browsqueeze: ["browDownLeft", "browDownRight", .7], cheeksquint: ["cheekSquintLeft", "cheekSquintRight"], eyesquint: ["eyeSquintLeft", "eyeSquintRight"],
  chincompress: ["mouthShrugLower", "mouthShrugLower"], mouthfrown: ["mouthFrownLeft", "mouthFrownRight"], purselower: ["mouthPucker", "mouthPucker"],
  purseupper: ["mouthPucker", "mouthPucker"], shruglower: ["mouthShrugLower", "mouthShrugLower"], nosesneer: ["noseSneerLeft", "noseSneerRight"],
  nosesneerupper: ["noseSneerLeft", "noseSneerRight"], browraise: [["browInnerUp", "browOuterUpLeft"], ["browInnerUp", "browOuterUpRight"]],
};
export function momoWrinkles(root, tex, info, opts = {}) {
  const o = { ...WRINKLE, ...opts }, chunk = THREE.ShaderChunk.normal_fragment_maps, at = "mapN.xy *= normalScale;";
  let head = null; root.traverse(x => { if (x.isMesh && x.material?.name === "phone_Head" && x.morphTargetDictionary) head = x; });
  if (!head || !head.material.normalMap || !chunk.includes(at) || !info?.maps?.length) return null;
  Object.assign(tex, { flipY: false, colorSpace: THREE.NoColorSpace, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
  const names = info.maps.flat(), n = names.length, [gx, gy] = info.grid || [4, 2], D = head.morphTargetDictionary;
  const W = names.map(() => new THREE.Vector2()), g = (info.gain || 1) * o.gain;
  const read = (x, f) => Array.isArray(x) ? x.reduce((p, y) => p * read(y, f), 1) : (D[x] === undefined ? 0 : f[D[x]] || 0);
  const pick = names.map(nm => WR[nm] || null);
  const U = { momoWrTex: { value: tex }, momoWrRect: { value: new THREE.Vector4(...info.rect) }, momoWrW: { value: W }, momoWrLit: { value: o.lit }, momoWrFold: { value: o.fold } };
  addHook(head.material, "momo-wrinkles", sh => {
    Object.assign(sh.uniforms, U);
    let f = sh.fragmentShader.replace("void main() {", `uniform sampler2D momoWrTex;\nuniform vec4 momoWrRect;\nuniform vec2 momoWrW[ ${n} ];\nuniform float momoWrLit, momoWrFold;\nvec3 momoWr0, momoWr1;\nfloat momoWrD;\nvoid main() {`);
    if (f.includes("#include <normal_fragment_maps>")) f = f.replace("#include <normal_fragment_maps>", chunk);
    sh.fragmentShader = f.replace(at, `${at}
      momoWr0 = normalize( tbn * mapN ); momoWrD = 0.0;
      { vec2 wu = ( vNormalMapUv - momoWrRect.xy ) / momoWrRect.zw;
        if ( wu.x > 0.0 && wu.x < 1.0 && wu.y > 0.0 && wu.y < 1.0 ) {
          float side = smoothstep( 0.49, 0.51, vNormalMapUv.x );
          vec2 dw = vec2( 0.0 );
          for ( int i = 0; i < ${n / 2}; i ++ ) {
            vec4 t = texture2D( momoWrTex, ( vec2( float( i % ${gx} ), float( i / ${gx} ) ) + wu ) / vec2( ${gx}.0, ${gy}.0 ) ) * 2.0 - 1.0;
            vec2 a = momoWrW[ 2 * i ], b = momoWrW[ 2 * i + 1 ];
            dw += mix( a.y, a.x, side ) * t.rg + mix( b.y, b.x, side ) * t.ba;
          }
          mapN.xy += dw; momoWrD = length( dw );
        } }
      momoWr1 = normalize( tbn * mapN );`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        #if NUM_DIR_LIGHTS > 0
          totalEmissiveRadiance *= clamp( 1.0 + momoWrLit * ( dot( momoWr1, directionalLights[ 0 ].direction ) - dot( momoWr0, directionalLights[ 0 ].direction ) ) - momoWrFold * momoWrD, 0.55, 1.3 );
        #endif`);
  });
  const before = head.onBeforeRender;
  head.onBeforeRender = function (...a) {
    const f = this.morphTargetInfluences || [];
    for (let i = 0; i < n; i++) { const p = pick[i]; if (!p) continue; const s = (p[2] ?? 1) * g; W[i].set(Math.min(1, read(p[0], f)) * s, Math.min(1, read(p[1], f)) * s); }
    before?.apply(this, a);
  };
  return { head, weights: W };
}
