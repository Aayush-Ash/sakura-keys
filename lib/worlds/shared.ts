export type Ctx = CanvasRenderingContext2D;

/** Every world is drawn in the coordinates of its 1920 x 1080 picture. */
export const WORLD_WIDTH = 1920;
export const WORLD_HEIGHT = 1080;

/** Seeded, so a world looks the same after every resize and visit. */
export function createRandom(seed: number) {
  let state = seed;
  return (min = 0, max = 1) => {
    state = (state * 16_807) % 2_147_483_647;
    return min + (state / 2_147_483_647) * (max - min);
  };
}

export function times<T>(count: number, make: (index: number) => T): T[] {
  return Array.from({ length: count }, (_, i) => make(i));
}

/** Position of something that drifts and wraps around, with a margin. */
export function wrap(value: number, size: number, margin: number) {
  const span = size + margin * 2;
  return ((((value + margin) % span) + span) % span) - margin;
}

export function disc(ctx: Ctx, x: number, y: number, r: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** A soft light. `rgb` is a bare "r, g, b" so the edge can fade to clear. */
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
  g.addColorStop(0.35, `rgba(${rgb}, ${alpha * 0.35})`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Fills an SVG path. */
export function shape(ctx: Ctx, fill: string | CanvasGradient, path: string) {
  ctx.fillStyle = fill;
  ctx.fill(new Path2D(path));
}

/** Strokes an SVG path with round ends. */
export function line(ctx: Ctx, color: string, width: number, path: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(path));
}

/** Runs `draw` clipped to an SVG path. */
export function within(ctx: Ctx, path: string, draw: () => void) {
  ctx.save();
  ctx.clip(new Path2D(path));
  draw();
  ctx.restore();
}

/** Soft fold shadows across a piece of cloth. */
export function folds(ctx: Ctx, cloth: string, paths: string[], width = 14) {
  within(ctx, cloth, () => {
    for (const path of paths) {
      line(ctx, "rgba(8, 6, 22, 0.28)", width, path);
    }
  });
}

const GLOW_SIZE = 64;
const glows = new Map<string, HTMLCanvasElement>();

/** Like `halo`, from a picture drawn once. For things that come in dozens. */
export function glow(
  ctx: Ctx,
  x: number,
  y: number,
  r: number,
  rgb: string,
  alpha: number
) {
  let sprite = glows.get(rgb);
  if (!sprite) {
    sprite = document.createElement("canvas");
    sprite.width = GLOW_SIZE;
    sprite.height = GLOW_SIZE;
    const spriteCtx = sprite.getContext("2d");
    if (spriteCtx) {
      halo(spriteCtx, GLOW_SIZE / 2, GLOW_SIZE / 2, GLOW_SIZE / 2, rgb, 1);
    }
    glows.set(rgb, sprite);
  }
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
