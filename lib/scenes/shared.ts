export type Ctx = CanvasRenderingContext2D;
export type Point = readonly [number, number];

/**
 * A painted background. `still` is drawn once per size, `moving` every frame.
 * Both work in a box `w` x `h`, with `s` as the scale for details.
 */
export interface SceneArt {
  moving: (ctx: Ctx, time: number) => void;
  still: (ctx: Ctx) => void;
}

export type SceneFactory = (w: number, h: number, s: number) => SceneArt;

/** Seeded, so a scene looks the same after every resize and visit. */
export function createRandom(seed: number) {
  let state = seed;
  return (min = 0, max = 1) => {
    state = (state * 16_807) % 2_147_483_647;
    return min + (state / 2_147_483_647) * (max - min);
  };
}

export type Random = ReturnType<typeof createRandom>;

export function times<T>(count: number, make: (index: number) => T): T[] {
  return Array.from({ length: count }, (_, i) => make(i));
}

export function sky(ctx: Ctx, w: number, h: number, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) {
    g.addColorStop(at, color);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function disc(ctx: Ctx, x: number, y: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** `rgb` is a bare "r, g, b" so the edge can fade to clear. */
export function halo(
  ctx: Ctx,
  x: number,
  y: number,
  r: number,
  rgb: string,
  alpha: number
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
  g.addColorStop(0.4, `rgba(${rgb}, ${alpha * 0.35})`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function polygon(ctx: Ctx, points: readonly Point[], fill?: string) {
  if (fill) {
    ctx.fillStyle = fill;
  }
  ctx.beginPath();
  for (const [x, y] of points) {
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

/** A smooth closed shape through the given points. */
export function blob(ctx: Ctx, points: readonly Point[], fill?: string) {
  if (fill) {
    ctx.fillStyle = fill;
  }
  const mid = (a: Point, b: Point): Point => [
    (a[0] + b[0]) / 2,
    (a[1] + b[1]) / 2,
  ];
  const last = points.at(-1) as Point;
  ctx.beginPath();
  ctx.moveTo(...mid(last, points[0]));
  for (const [i, point] of points.entries()) {
    const next = points[(i + 1) % points.length];
    ctx.quadraticCurveTo(...point, ...mid(point, next));
  }
  ctx.fill();
}

/** A ridge line filled down to the bottom of the canvas. */
export function ridge(
  ctx: Ctx,
  w: number,
  h: number,
  fill: string,
  heightAt: (x: number) => number
) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let i = 0; i <= 160; i++) {
    ctx.lineTo((i / 160) * w, heightAt(i / 160));
  }
  ctx.lineTo(w, h);
  ctx.fill();
}

/** A puffy anime cloud with a flat base, lit from above. */
export function cloud(
  ctx: Ctx,
  random: Random,
  options: {
    colors: [string, string];
    height: number;
    width: number;
    x: number;
    y: number;
  }
) {
  const { colors, height, width, x, y } = options;
  const g = ctx.createLinearGradient(0, y - height, 0, y);
  g.addColorStop(0, colors[0]);
  g.addColorStop(1, colors[1]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - width, y - height * 2, width * 2, height * 2);
  ctx.clip();
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 26; i++) {
    const t = random(-1, 1);
    const lift = (1 - t * t) * random(0.1, 0.8);
    const r = height * random(0.14, 0.3) * (1.1 - Math.abs(t) * 0.6);
    const cx = x + (t * width) / 2;
    const cy = y - lift * height;
    ctx.moveTo(cx + r, cy);
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();
}

/** Position of something that drifts and wraps around, with a margin. */
export function wrap(value: number, size: number, margin: number) {
  const span = size + margin * 2;
  return ((((value + margin) % span) + span) % span) - margin;
}

/** Runs `draw` with (0, 0) at a spot and 1 unit equal to `size` pixels. */
export function at(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  draw: () => void,
  flip = false
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -size : size, size);
  draw();
  ctx.restore();
}
