(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.MooFaceCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const N = 64, clamp = (n, a, b) => Math.max(a, Math.min(b, Number.isFinite(n) ? n : a));
  const pow = (n, p) => Math.sign(n) * Math.abs(n) ** p;
  function eye(w = 28, h = 32, slope = 0, lid = 0) {
    return Array.from({ length: N }, (_, i) => {
      const t = i * Math.PI * 2 / N, x = w / 2 * pow(Math.cos(t), .55);
      const y = Math.max(h / 2 * pow(Math.sin(t), .55), -h / 2 + lid + slope * x);
      return [x, y];
    });
  }
  function ribbon(fn, width = 26, thickness = 2.6) {
    const pts = [];
    for (let i = 0; i < N / 2; i++) { const x = -width / 2 + width * i / (N / 2 - 1); pts.push([x, fn(x) - thickness / 2]); }
    for (let i = N / 2 - 1; i >= 0; i--) { const x = -width / 2 + width * i / (N / 2 - 1); pts.push([x, fn(x) + thickness / 2]); }
    return pts;
  }
  const closed = ribbon(x => 5 - (x / 6) ** 2), happy = ribbon(x => (x / 4.5) ** 2 - 6);
  const squeeze = ribbon(x => 8 - Math.abs(x) * 1.1, 24);
  const heart = Array.from({ length: N }, (_, i) => {
    const t = i * Math.PI * 2 / N;
    return [14 * Math.sin(t) ** 3, -(11 * Math.cos(t) - 4 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) + 1];
  });
  const star = Array.from({ length: N }, (_, i) => { const t = i * Math.PI * 2 / N, r = 6 + 11 * Math.abs(Math.cos(2 * t)) ** 5; return [r * Math.cos(t), r * Math.sin(t)]; });
  const defaults = { blush: 0, warmth: 0, lift: 0, tilt: 0, gx: 0, gy: 0, browL: 0, browR: 0,
    browShow: 0, mouth: 0, mw: 5, mh: 0, curve: 2, glint: 0, scale: 1, icon: 0, daze: 0, heat:0, mist:0 };
  function pose(left = eye(), right = left, extra = {}) { return { ...defaults, ...extra, left: left.map(p => p.slice()), right: right.map(p => p.slice()) }; }
  const EX = {
    soft: pose(),
    love: pose(heart, heart, { blush: .55, warmth: .9, mouth: 1, curve: 4, mw: 6, tilt: -2, lift: -1, icon: 1 }),
    happy: pose(happy, happy, { blush: .28, warmth: .5, mouth: 1, mw: 6, mh: 3.5, curve: 4, lift: -2 }),
    giggle: pose(squeeze, squeeze.map(([x,y]) => [-x,y]), { blush: .48, warmth: .7, mouth: 1, mh: 6, mw: 6, tilt: -3, lift: -3 }),
    excited: pose(star, star, { blush: .3, warmth: .65, mouth: 1, mh: 5, mw: 3, curve: 0, lift: -3, scale: 1.02, icon: 1 }),
    pouty: pose(eye(27, 25, .45, 7), eye(27, 25, -.45, 7), { blush: .17, mouth: 1, curve: -2, mw: 4, tilt: 3, browShow: .8, browL: 3, browR: -3 }),
    sad: pose(eye(26, 26, -.4, 5), eye(26, 26, .4, 5), { mouth: 1, curve: -3, mw: 5, lift: 2, browShow: .7, browL: -3, browR: 3 }),
    sleepy: pose(closed, closed, { mouth: .7, mh: 2, mw: 2, curve: 0, lift: 2 }),
    offline: pose(eye(26, 19, -.1, 5), eye(26, 19, .1, 5), { gx: -3, gy: 1, mouth: .5, curve: -1, warmth: .1 }),
    thinking: pose(eye(26, 25, -.1, 3), eye(24, 21, .18, 5), { gx: 5, gy: -3, tilt: -3, browShow: .65, browL: -2, browR: 2 }),
    listening: pose(eye(29, 34), eye(29, 34), { lift: -1, scale: 1.015, browShow: .5, browL: -1, browR: -1, glint: .2 }),
    confused: pose(eye(26, 29), ribbon(x => x * -.08), { mouth: 1, curve: -1, mw: 5, tilt: 5, browShow: .8, browL: -3, browR: 2 }),
    dizzy: pose(eye(25, 25), eye(25, 25), { mouth: 1, curve: -1, mw: 5, tilt: -5, daze: 1 }),
    shy: pose(eye(25, 24, -.1, 5), eye(25, 24, .1, 5), { blush: .6, warmth: .85, gx: -5, gy: 2, tilt: 4, mouth: .7, curve: 2, mw: 4 }),
    surprised: pose(eye(29, 35), eye(29, 35), { mouth: 1, mh: 5, mw: 3.5, curve: 0, browShow: 1, browL: -3, browR: -3, lift: -3 }),
    wink: pose(closed, eye(28, 32), { blush: .26, mouth: .85, mw: 5, curve: 3, tilt: -3, warmth: .5 }),
    winkRight: pose(eye(28, 32), closed, { blush: .26, mouth: .85, mw: 5, curve: 3, tilt: 3, warmth: .5 }),
    relieved: pose(closed, closed, { blush: .15, mouth: 1, curve: 3, mw: 5, lift: 2, warmth: .4 }),
    curious: pose(eye(29, 32), eye(25, 27), { gx: 2, gy: -1, tilt: -5, browShow: .65, browL: -2, browR: 1 }),
    cheeky: pose(eye(26, 23, .15, 3), eye(26, 23, -.15, 3), { mouth: 1, curve: 3, mw: 6, blush: .24, tilt: -4 }),
    reconnecting: pose(eye(27, 27), eye(27, 27), { gx: -3, browShow: .5, browL: -1, browR: 1 }),
    acknowledged: pose(closed, closed, { mouth: 1, curve: 3, blush: .2, lift: 1, warmth: .4 }),
    celebrate: pose(star, happy, { mouth: 1, mh: 4, mw: 6, curve: 4, blush: .4, warmth: .8, lift: -3, tilt: -4, icon: 1 }),
    smug: pose(eye(28,20,.08,5),eye(28,20,-.08,5),{mouth:1,curve:3,mw:6,blush:.17}),
    deadpan: pose(eye(28,14,0,6),eye(28,14,0,6),{mouth:.8,curve:0,mw:1.5}),
    flustered: pose(eye(28,31),eye(28,31),{blush:.95,mouth:1,mh:2,mw:2.5,browL:-3,browR:-3,warmth:.8}),
    annoyed: pose(eye(28,24,.4,7),eye(28,24,-.4,7),{mouth:1,curve:-2,mw:3.5,browL:6,browR:-6}),
    angry: pose(eye(28,22,.55,7),eye(28,22,-.55,7),{heat:1,blush:.5,browShow:1,browL:10,browR:-10,curve:-4,mw:5}),
    eyeRoll: pose(eye(28,27,.12,5),eye(28,25,-.12,5),{browL:-5,browR:3,browShow:.7,mw:3,curve:-1}),
    worried: pose(eye(27,31,-.28,3),eye(27,30,.28,3),{mist:.85,browL:-6,browR:6,mw:3,mh:1.6}),
    proud: pose(eye(28,23,.12,3),eye(28,23,-.12,3),{blush:.35,glint:.65,mw:6,curve:3,gx:1,gy:-1})
  };
  function area(p) { return p.reduce((sum, a, i) => { const b = p[(i + 1) % p.length]; return sum + a[0] * b[1] - a[1] * b[0]; }, 0); }
  function align(reference, candidate) {
    let points = candidate.map(p => p.slice()); if (area(reference) * area(points) < 0) points.reverse();
    let best = 0, bestCost = Infinity;
    for (let shift = 0; shift < N; shift++) {
      let cost = 0;
      for (let i = 0; i < N; i++) { const a = reference[i], b = points[(i + shift) % N]; cost += (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; }
      if (cost < bestCost) { bestCost = cost; best = shift; }
    }
    return points.map((_, i) => points[(i + best) % N]);
  }
  for (const p of Object.values(EX)) { p.left = align(EX.soft.left, p.left); p.right = align(EX.soft.right, p.right); }
  function mix(poses, weights) {
    const sum = weights.reduce((a, b) => a + b, 0) || 1, out = {};
    for (const k of Object.keys(defaults)) out[k] = poses.reduce((v, p, i) => v + p[k] * weights[i] / sum, 0);
    for (const side of ["left", "right"]) out[side] = Array.from({ length: N }, (_, j) => [0, 1].map(c => poses.reduce((v, p, i) => v + p[side][j][c] * weights[i] / sum, 0)));
    return out;
  }
  const MOODS = { loving: "love", playful: "happy", caring: "soft", excited: "excited", pouty: "pouty", tired: "sleepy", thoughtful: "thinking", low: "sad", angry:"angry", worried:"worried", proud:"proud", surprised:"surprised", embarrassed:"flustered" };
  function expression(text) {
    if(typeof text !== "string")return null;
    const line=text.slice(0,1400).toLowerCase();
    const cues=[
      ["eyeRoll",/\b(roll (?:my|your|her) eyes|oh brother|yeah right|here we go again)\b|फिर वही/],
      ["relieved",/\b(not angry|all good|what a relief|thank goodness)\b|गुस्सा नहीं|शुक्र है/],
      ["worried",/\b(i.m worried|i.m scared|i feel anxious|ghabra|pareshan)\b|परेशान|डर लग/],
      ["angry",/\b(i.m (?:so )?(?:angry|furious)|how dare|gussa|show me your angry face)\b|गुस्स|नाराज़/],
      ["shy",/\b(blush|blushing|you.re (?:so )?(?:cute|pretty)|sharma)\b|शरमा|प्यारी/],
      ["proud",/\b(proud of|nailed it|we did it|kar dikhaya)\b|गर्व|कर दिखाया/],
      ["sad",/\b(i.m sad|miss you|heartbroken)\b|उदास|याद आ रही/],
      ["surprised",/\b(no way|wait what|really surprised|sach mein)\b|सच में|अरे वाह/],
      ["love",/\b(love you|love it|pyaar)\b|प्यार/],
      ["giggle",/\b(haha+|hehe+|so funny)\b|हाहा|हँसी/],
      ["sleepy",/\b(good night|sleepy|neend)\b|शुभ रात्रि|नींद/],
      ["curious",/\b(i wonder|i.m curious|guess what)\b|पता है क्या/]
    ];
    return cues.find(([,pattern])=>pattern.test(line))?.[0] || null;
  }
  function mood(data) {
    if (!data || typeof data !== "object") data = {};
    const now = data.now || {}, weights = {}, entries = data.mix || {};
    for (const [name, info] of Object.entries(entries)) if (Object.hasOwn(MOODS,name) && info && Number.isFinite(info.weight) && info.weight > 0) weights[MOODS[name]] = (weights[MOODS[name]] || 0) + info.weight;
    let level = Number(now.level); level = Number.isFinite(level) ? clamp(level > 1 ? level / 3 : level, 0, 1) : .65;
    if (Object.hasOwn(MOODS,now.mood) && level > 0) weights[MOODS[now.mood]] = (weights[MOODS[now.mood]] || 0) + level;
    let names = Object.keys(weights); if (!names.length) { names = ["soft"]; weights.soft = 1; }
    const total = Object.values(weights).reduce((a, b) => a + b, 0), dominant = names.reduce((a, b) => weights[b] > weights[a] ? b : a);
    const strength = .2 + level * .8, poses = [EX.soft], blend = [1 - strength];
    for (const name of names) {
      const p = name === "love" && level < .7 ? EX.shy : name === "excited" && level < .7 ? EX.curious : EX[name];
      poses.push(p); blend.push(weights[name] / total * strength);
    }
    return { name: dominant, pose: mix(poses, blend), level, weights };
  }
  function path(points, close = 0) { return points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${(y * (1 - close * .96)).toFixed(2)}`).join("") + "Z"; }
  return { EX, MOODS, clamp, mix, mood, expression, path, align, N };
});
