import * as THREE from "three";

export async function momoTone(renderer, url, N = 65) {
  const buf = typeof url === "string" ? await fetch(url).then(r => r.arrayBuffer()) : url;
  const lut = new THREE.Data3DTexture(new Uint16Array(buf), N, N, N);
  Object.assign(lut, { format: THREE.RGBAFormat, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping,
    wrapR: THREE.ClampToEdgeWrapping, unpackAlignment: 1, generateMipmaps: false });
  lut.needsUpdate = true;
  renderer.toneMapping = THREE.NoToneMapping;
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  const mat = new THREE.ShaderMaterial({
    uniforms: { src: { value: rt.texture }, lut: { value: lut }, exposure: { value: 1 }, N: { value: N },
      bg: { value: new THREE.Color(0, 0, 0) }, bg2: { value: new THREE.Color(0, 0, 0) }, useBg: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) },
      plate: { value: null }, usePlate: { value: 0 }, plateFit: { value: new THREE.Vector4(1, 1, 0, 0) } },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",
    fragmentShader: `precision highp float; precision highp sampler3D;
      uniform sampler2D src, plate; uniform sampler3D lut; uniform float exposure, N, useBg, usePlate; uniform vec3 bg, bg2, tint; uniform vec4 plateFit; varying vec2 vUv;
      vec3 agx( vec3 c ) {
        vec3 s = clamp( ( log2( max( c, vec3( 1e-10 ) ) ) + 12.47393 ) / 16.5, 0.0, 1.0 );
        return texture( lut, s * ( ( N - 1.0 ) / N ) + 0.5 / N ).rgb;
      }
      void main() {
        vec4 t = texture2D( src, vUv );
        float a = useBg > 0.5 ? clamp( t.a, 0.0, 1.0 ) : 1.0;
        vec3 back = usePlate > 0.5 ? texture2D( plate, vUv * plateFit.xy + plateFit.zw ).rgb : mix( bg2, bg, vUv.y );
        vec3 o = agx( max( t.rgb / max( a, 1e-4 ), vec3( 0.0 ) ) * exposure * tint ) * a + back * ( 1.0 - a ) * useBg;
        gl_FragColor = vec4( o, 1.0 );
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false, toneMapped: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  const qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  qs.add(quad);
  const fit = () => {
    const p = mat.uniforms.plate.value?.image, w = rt.width, h = rt.height; if (!p || !w || !h) return;
    const A = w / h, P = p.width / p.height, F = mat.uniforms.plateFit.value;
    if (A > P) F.set(1, P / A, 0, (1 - P / A) / 2); else F.set(A / P, 1, (1 - A / P) / 2, 0);
  };
  return {
    plate(t) { const old = mat.uniforms.plate.value; mat.uniforms.plate.value = t; mat.uniforms.usePlate.value = t ? 1 : 0; if (t) mat.uniforms.useBg.value = 1; fit(); if (old && old !== t) old.dispose(); return this; },
    exposure(v) { mat.uniforms.exposure.value = v; return this; },
    tint(r, g, b) { mat.uniforms.tint.value.set(r, g, b); return this; },
    dispose() { rt.dispose(); lut.dispose(); mat.uniforms.plate.value?.dispose(); mat.dispose(); },
    background(c, low = c) { mat.uniforms.bg.value.copy(c); mat.uniforms.bg2.value.copy(low); mat.uniforms.useBg.value = 1; return this; },
    setSize(w, h) { rt.setSize(w, h); fit(); return this; },
    render(scene, camera) {
      const cc = new THREE.Color(), ca = renderer.getClearAlpha();
      renderer.getClearColor(cc);
      renderer.setRenderTarget(rt);
      if (mat.uniforms.useBg.value) renderer.setClearColor(0x000000, 0);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.setClearColor(cc, ca);
      renderer.render(qs, qc);
    },
  };
}
