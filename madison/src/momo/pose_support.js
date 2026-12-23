import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const radius = {
  head: .155, neck1: .081, spine4: .136, spine2: .123, hip: .14,
  shoulder: .079, upperarm: .068, forearm: .052, hand: .042,
  thigh: .095, shin: .071, foot: .05, mid3: .025, thumb3: .024,
};
const clamp = x => Math.min(1, Math.max(0, x));

export function settlePose(m, weight, seated, lying) {
  if (!weight) return null;
  const B = m.B, lift = m.lift || 0;
  const points = [];
  let floor = Infinity;
  const point = (p, r, below = r) => {
    points.push({ x: p.x, y: p.y + lift, z: p.z, r });
    floor = Math.min(floor, p.y + lift - below);
  };
  for (const name of m.order) {
    const part = name.replace(/^[lr]_/, ""), r = radius[part];
    if (!r) continue;
    const x = B[name];
    if (part !== "foot") { point(x.p, r); continue; }
    const neutral = x.R.clone(), shoe = m.shoes?.[name];
    if (shoe) neutral.multiply(new THREE.Quaternion(...shoe));
    const tilt = x.w.clone().multiply(neutral.invert());
    point(x.p, r);
    for (const z of [-.045, .145]) {
      const pad = new THREE.Vector3(0, -x.P.y - lift, z).applyQuaternion(tilt).add(x.p);
      point(pad, .047, 0);
    }
  }
  const offset = -floor * weight;
  B.hip.t.y += offset;
  for (const n of m.order) B[n].p.y += offset;
  for (const p of points) p.y += offset;
  const h = B.hip.p, c = B.spine4.p;
  const recline = lying > seated;
  const height = lift + Math.min(h.y - radius.hip, recline ? c.y - radius.spine4 : Infinity,
    B.l_thigh.p.y - radius.thigh, B.r_thigh.p.y - radius.thigh);
  const blend = clamp((Math.max(seated, lying) - .6) / .4);
  const seat = height > .045 && blend > 0 ? {
    x: recline ? (h.x + c.x) / 2 : h.x, z: recline ? (h.z + c.z) / 2 : h.z - .045,
    y: height * blend, w: recline ? 1.03 : .425, d: recline ? .53 : .36,
    turn: recline ? Math.atan2(h.z - c.z, c.x - h.x) : 0
  } : null;
  if (seat) points.push({x:seat.x,y:0,z:seat.z,r:.04});
  return { points, seat, weight, seated, lying };
}

export function updateSupport(scene, block, pose) {
  const s = pose?.seat;
  if (!s) { if (block) block.visible = false; return block; }
  if (!block) {
    block = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 3, .085),
      new THREE.MeshStandardMaterial({ color: 0x766e68, roughness: .92 }));
    block.name = "Wardrobe cushion";
    block.receiveShadow = block.castShadow = true;
    scene.add(block);
  }
  block.visible = true;
  block.position.set(s.x, s.y / 2, s.z);
  block.rotation.y = s.turn;
  block.scale.set(s.w, s.y, s.d);
  return block;
}
