export function fixedProfile(raw) {
  if (!raw?.cfg?.looks || !raw.moves?.rest || !raw.light) throw Error("Incomplete 3D profile");
  const looks = raw.cfg.looks;
  const jiggle = Object.fromEntries(Object.entries(looks.jiggle || {}).filter(([name, j]) =>
    (j?.kind === "hair" || j?.kind === "skirt") && !/pectoral|glute|breast|chest/i.test(name) &&
    Array.isArray(j.tip) && j.tip.length === 3 && j.tip.every(Number.isFinite)));
  return {
    light: raw.light, moves: raw.moves, fixedOutfit: raw.fixedOutfit,
    cfg: { ...raw.cfg, looks: { ...looks, jiggle } }
  };
}

export function requireFixedOutfit(root, outfit) {
  let top = false, jeans = false;
  root.traverseVisible(o => {
    if (!o.isMesh || !o.geometry?.attributes?.position?.count || o.material?.visible === false || o.material?.opacity === 0) return;
    const name = o.name || "";
    const tags = name + " " + (o.material?.name || "");
    if (/(?:innerwear|underwear|lingerie|panties|bikini|cc06)/i.test(tags)) throw Error("Unexpected garment");
    const garment = /(?:shirt|blouse|sdbody|sweater|tunic|hoodie|tee\b|(?:^|[^a-z])top(?:[^a-z]|$)|creamtop)/i.test(tags);
    if (garment || (outfit?.top && name === outfit.top)) top = true;
    if (/jeans|denim|trousers|pants/i.test(tags) || (outfit?.jeans && name === outfit.jeans)) jeans = true;
  });
  if (!(top && jeans)) throw Error("The fixed outfit is incomplete");
}
