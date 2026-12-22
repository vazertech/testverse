const WALL = 2.75;
const HALF = 85 * Math.PI / 360;
const inside = (d, margin) => margin > 0 ? margin * Math.tanh(d / margin) : 0;

export function roomView(aspect, plate, s) {
  const w = Math.min(1, aspect / plate), h = Math.min(1, plate / aspect);
  if (!s) return { w, h, u: .5, v: .5, skew: 0 };

  const spread = s.V / s.D, farHeight = (s.far + WALL * spread) / .975;
  const size = (s.V + WALL * spread) / farHeight;
  const yaw = HALF * Math.sin(s.t), turn = Math.tan(yaw);
  const skew = .13 * Math.tanh(turn * aspect * spread / .26);
  const inv = 1 / (1 - Math.abs(skew));
  const scale = Math.min(size, .996 / inv);
  const width = w * scale, height = h * scale;
  const dx = -turn / (2 * Math.tan(HALF)) + s.px * h / (farHeight * plate);
  const dy = (s.cy - 1.25) * h / farHeight;
  return {
    w: width, h: height, skew,
    u: .5 + inside(dx, (.998 - width * inv) / 2),
    v: .5 + inside(dy, (.998 - height * inv) / 2)
  };
}
