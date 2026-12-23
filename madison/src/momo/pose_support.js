import * as THREE from "three";

const axes = [];
for (let x = -1; x <= 1; ++x) for (let y = -1; y <= 1; ++y) for (let z = -1; z <= 1; ++z)
  if (x || y || z) axes.push([x, y, z]);

function tracked(m, name) {
  const bone = m.B[name];
  return bone && (bone.part !== "leg" || m.legNames.includes(name));
}

function probes(m, mesh) {
  const { position: p, skinIndex: index, skinWeight: weight } = mesh.geometry.attributes;
  if (!index || !weight) return { points: [] };
  const bones = mesh.skeleton.bones.map(b => {
    while (b && !tracked(m, b.name)) b = b.parent;
    return b && m.B[b.name];
  });
  const groups = new Map(), at = new THREE.Vector3();
  const vertices = new Float32Array(3 * p.count);
  const indices = new Uint16Array(4 * p.count);
  const weights = new Float32Array(4 * p.count);
  const slots = bones.map(b => b ? m.order.indexOf(b.n) * 4 : -1);
  for (let i = 0; i < p.count; i++) {
    let joint, max = 0;
    for (let j = 0; j < 4; ++j) {
      const w = weight.getComponent(i, j), bone = bones[index.getComponent(i, j)];
      if (bone && w > 0) {
        indices[i*4+j] = slots[index.getComponent(i, j)];
        weights[i*4+j] = w;
      }
      if (bone && w > max) { max = w; joint = bone; }
    }
    if (!joint) { vertices[3*i] = NaN; continue; }
    const start = i*4, sum = weights[start]+weights[start+1]+weights[start+2]+weights[start+3];
    for (let k=start; k<start+4; k++) weights[k] /= sum;
    let g = groups.get(joint);
    if (!g) groups.set(joint, g = { scores: new Float32Array(axes.length).fill(-Infinity), ids: new Int32Array(axes.length) });
    at.fromBufferAttribute(p, i).applyMatrix4(mesh.bindMatrix).toArray(vertices, 3*i);
    for (let k = 0; k < axes.length; ++k) {
      const axis = axes[k], score = at.x * axis[0] + at.y * axis[1] + at.z * axis[2];
      if (score > g.scores[k]) { g.scores[k] = score; g.ids[k] = i; }
    }
  }
  const items = [];
  for (const { ids } of groups.values()) for (const i of new Set(ids)) {
    at.fromBufferAttribute(p, i).applyMatrix4(mesh.bindMatrix);
    const chain = [];
    let total = 0;
    for (let j = 0; j < 4; ++j) {
      const w = weight.getComponent(i, j), bone = bones[index.getComponent(i, j)];
      if (!bone || !w) continue;
      const local = at.clone().sub(bone.P).applyQuaternion(bone.R.clone().invert());
      chain.push({ bone, local, w });
      total += w;
    }
    if (total > .99) {
      for (const influence of chain) influence.w /= total;
      items.push(chain);
    }
  }
  return { points: items, indices, weights, vertices };
}

function floorTransforms(m) {
  const t = m.floorTransforms ??= {
    rows: new Float64Array(m.order.length*4),
    turns: m.order.map(() => new THREE.Quaternion()),
  };
  for (let i=0; i<m.order.length; ++i) {
    const b = m.B[m.order[i]], j = 4*i;
    const q = t.turns[i].copy(b.R).invert().premultiply(b.w);
    const { x, y, z, w } = q, r = t.rows;
    r[j] = 2*(x*y+z*w);
    r[j+1] = 1-2*(x*x+z*z);
    r[j+2] = 2*(y*z-x*w);
    r[j+3] = b.p.y-r[j]*b.P.x-r[j+1]*b.P.y-r[j+2]*b.P.z;
  }
  return t;
}

function refine(m, entry, transforms, low, lift, hits) {
  const { vertices, indices, weights } = entry, r = transforms.rows;
  let id = -1;
  for (let i=0,j=0; i<vertices.length; i+=3,j+=4) {
    const x=vertices[i], y=vertices[i+1], z=vertices[i+2];
    let h=lift;
    for (let k=j; k<j+4; ++k) {
      const w=weights[k];
      if (!w) continue;
      const a=indices[k];
      h += w * (r[a]*x + r[a+1]*y + r[a+2]*z + r[a+3]);
    }
    if (Number.isFinite(x) && h < low) { id=j; low=h; }
  }
  if (id >= 0) {
    const v = new THREE.Vector3(), contact = new THREE.Vector3(0,lift,0);
    for (let k=id; k<id+4; ++k) {
      const index = indices[k]/4, bone = m.B[m.order[index]];
      v.fromArray(vertices, id/4*3).sub(bone.P).applyQuaternion(transforms.turns[index]).add(bone.p);
      contact.addScaledVector(v, weights[k]);
    }
    hits.push(contact);
  }
  return low;
}

export function settlePose(m, weight, seated, lying) {
  if (!weight) return null;
  const cache = m.floorCache ??= new WeakMap();
  const lift = m.lift || 0, v = new THREE.Vector3(), p = new THREE.Vector3();
  const hits = [], nearby = [];
  let low = Infinity;
  m.root.traverseVisible(mesh => {
    if (!mesh.isSkinnedMesh || !/Body|Wear/.test(mesh.name)) return;
    const pos = mesh.geometry.attributes.position;
    let entry = cache.get(mesh);
    if (!entry || entry.version !== pos.version) {
      entry = { version: pos.version, ...probes(m, mesh) };
      cache.set(mesh, entry);
    }
    entry.low = Infinity;
    for (const chain of entry.points) {
      p.set(0, 0, 0);
      for (const { bone, local, w } of chain)
        p.addScaledVector(v.copy(local).applyQuaternion(bone.w).add(bone.p), w);
      const y = p.y + lift;
      if (y < entry.low) entry.low = y;
      if (y < low) low = y;
      if (y <= low + .035) hits.push({ x: p.x, y, z: p.z });
    }
    nearby.push(entry);
  });
  if (!Number.isFinite(low)) return null;
  const transforms = floorTransforms(m);
  for (const e of nearby) if (e.low < low + .14) low = refine(m, e, transforms, low, lift, hits);
  const offset = -low * weight;
  m.B.hip.t.y += offset;
  for (const name of m.order) if (tracked(m, name)) m.B[name].p.y += offset;
  const points = [];
  for (const h of hits.filter(h => h.y <= low + .035).sort((a,b) => a.y-b.y)) {
    if (points.some(q => (h.x-q.x)**2 + (h.z-q.z)**2 < .018)) continue;
    points.push({ x: h.x, y: h.y + offset, z: h.z });
    if (points.length >= 6) break;
  }
  return { points, weight, seated, lying };
}
