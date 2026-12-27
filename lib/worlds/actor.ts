import type { Actor } from "@/lib/worlds";
import {
  type Ctx,
  createRandom,
  halo,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "@/lib/worlds/shared";

/** Room around a figure, in its own coordinates, for hair, cloth and staffs. */
const HALF_WIDTH = 520;
const TOP = -420;
const BOTTOM = 1090;
const RIM_WIDTH = 9;

function sheet(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext("2d") };
}

/**
 * Prepares one actor for a screen where a picture pixel is `scale` pixels wide.
 * The figure is drawn on its own sheet first, so that it can be shaded and get
 * a lit edge before it goes over the picture.
 */
export function createActor(actor: Actor, scale: number) {
  const unit = (actor.height / 1000) * scale;
  const w = Math.ceil(HALF_WIDTH * 2 * unit);
  const h = Math.ceil((BOTTOM - TOP) * unit);
  const body = sheet(w, h);
  const edge = sheet(w, h);
  const random = createRandom(Math.round(actor.x));
  const blades = Array.from({ length: actor.grass ? 90 : 0 }, () => ({
    height: random(9, 26),
    lean: random(-7, 7),
    x: random(-1, 1),
  }));

  function paint(wind: number, time: number) {
    if (!(body.ctx && edge.ctx)) {
      return;
    }
    const b = body.ctx;
    b.setTransform(1, 0, 0, 1, 0, 0);
    b.clearRect(0, 0, w, h);
    b.setTransform(unit, 0, 0, unit, HALF_WIDTH * unit, -TOP * unit);
    actor.figure(b, wind, time);
    b.setTransform(1, 0, 0, 1, 0, 0);

    // The lit edge is what is left after taking away a shifted copy.
    const e = edge.ctx;
    e.globalCompositeOperation = "source-over";
    e.clearRect(0, 0, w, h);
    e.drawImage(body.canvas, 0, 0);
    e.globalCompositeOperation = "destination-out";
    const reach = RIM_WIDTH * unit;
    e.drawImage(body.canvas, -actor.rim.x * reach, -actor.rim.y * reach);
    e.globalCompositeOperation = "source-in";
    e.fillStyle = actor.rim.color;
    e.fillRect(0, 0, w, h);

    b.globalCompositeOperation = "source-atop";
    b.fillStyle = actor.shade;
    b.fillRect(0, 0, w, h);
    b.globalAlpha = 0.85;
    b.drawImage(edge.canvas, 0, 0);
    b.globalAlpha = 1;
    b.globalCompositeOperation = "source-over";
  }

  /** `ctx` is in picture coordinates; `x` may differ from the actor's own. */
  return (ctx: Ctx, x: number, wind: number, time: number) => {
    paint(wind, time);
    const size = actor.height / 1000;
    const left = x - HALF_WIDTH * size;
    const top = actor.y - (1000 - TOP) * size;
    const width = w / scale;
    const height = h / scale;
    if (actor.mirror) {
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.translate(0, actor.y * 2 - 14);
      ctx.scale(1, -1);
      ctx.drawImage(body.canvas, left, top, width, height);
      ctx.restore();
    }
    if (actor.lamp) {
      const { alpha, r, rgb } = actor.lamp;
      const flicker =
        1 + Math.sin(time * 7) * 0.03 + Math.sin(time * 2.3) * 0.05;
      halo(
        ctx,
        x + actor.lamp.x * size,
        actor.y + (actor.lamp.y - 1000) * size,
        r * size,
        rgb,
        Math.min(1, alpha * flicker)
      );
    }
    ctx.drawImage(body.canvas, left, top, width, height);
    if (actor.grass) {
      ctx.strokeStyle = actor.grass;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      const spread = 200 * size;
      for (const blade of blades) {
        const bx = x + blade.x * spread;
        const by = actor.y + 5;
        const tip = bx + blade.lean + wind * 4;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(
          bx,
          by - blade.height * 0.6,
          tip,
          by - blade.height
        );
        ctx.stroke();
      }
    }
  };
}

/** How the picture covers a screen: centred, cropped, never stretched. */
export function cover(w: number, h: number) {
  const scale = Math.max(w / WORLD_WIDTH, h / WORLD_HEIGHT);
  return {
    left: (w - WORLD_WIDTH * scale) / 2,
    scale,
    top: (h - WORLD_HEIGHT * scale) / 2,
  };
}

/** Moves an actor inwards on narrow screens, as far as its ledge allows. */
export function keepInView(x: number, w: number, scale: number) {
  const hidden = Math.max(0, (WORLD_WIDTH - w / scale) / 2);
  const inset = Math.min(hidden, 90);
  return x < WORLD_WIDTH / 2 ? x + inset : x - inset;
}
