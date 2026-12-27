import {
  type Ctx,
  createRandom,
  disc,
  glow,
  line,
  shape,
  times,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  wrap,
} from "@/lib/worlds/shared";

/** Something that moves in front of a world's picture. */
export type Effect = (ctx: Ctx, time: number) => void;

interface Area {
  bottom: number;
  left: number;
  right: number;
  top: number;
}

/** Petals or leaves that tumble across the whole picture. */
export function petals(colors: string[], count: number, seed: number): Effect {
  const random = createRandom(seed);
  const all = times(count, (i) => ({
    color: colors[i % colors.length] ?? "#fff",
    fall: random(26, 58),
    phase: random(0, 6),
    size: random(4, 9),
    x: random(0, WORLD_WIDTH),
    y: random(0, WORLD_HEIGHT),
  }));
  return (ctx, time) => {
    for (const p of all) {
      const sway = Math.sin(time * 0.9 + p.phase) * 34;
      const x = wrap(p.x + time * p.fall * 0.7 + sway, WORLD_WIDTH, 40);
      const y = wrap(p.y + time * p.fall, WORLD_HEIGHT, 40);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 0.8 + p.phase);
      ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(time * 1.4 + p.phase)));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };
}

/** Slow lights that breathe: fireflies, dust in the sun, drifting embers. */
export function motes(
  rgb: string,
  count: number,
  area: Area,
  seed: number,
  rise = 0
): Effect {
  const random = createRandom(seed);
  const height = area.bottom - area.top;
  const all = times(count, () => ({
    phase: random(0, 6),
    pulse: random(0.6, 1.6),
    r: random(5, 15),
    speed: random(0.5, 1),
    x: random(area.left, area.right),
    y: random(0, height),
  }));
  return (ctx, time) => {
    for (const m of all) {
      const x = m.x + Math.sin(time * 0.35 * m.pulse + m.phase) * 46;
      const drift = wrap(m.y - time * rise * m.speed, height, 0);
      const y = area.top + drift + Math.sin(time * 0.5 + m.phase) * 16;
      // Fade near the ends so nothing pops when it wraps.
      const edge = Math.min(1, drift / 90, (height - drift) / 90);
      const alpha =
        0.25 + 0.65 * (0.5 + 0.5 * Math.sin(time * m.pulse + m.phase));
      glow(ctx, x, y, m.r, rgb, alpha * edge);
    }
  };
}

/** Light catching on water. Each glint is a thin, short-lived streak. */
export function glitter(
  rgb: string,
  count: number,
  area: Area,
  seed: number
): Effect {
  const random = createRandom(seed);
  const all = times(count, () => {
    const depth = random();
    return {
      phase: random(0, 6),
      speed: random(1.2, 3.2),
      w: 8 + depth * 34,
      x: random(area.left, area.right),
      y: area.top + depth * (area.bottom - area.top),
    };
  });
  return (ctx, time) => {
    for (const g of all) {
      const alpha = Math.sin(time * g.speed + g.phase) ** 3;
      if (alpha < 0.05) {
        continue;
      }
      ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.8})`;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.w, 1 + g.w * 0.05, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}

/** Stars that twinkle over the painted ones. */
export function twinkle(
  count: number,
  bottom: number,
  seed: number,
  rgb = "255, 255, 255"
): Effect {
  const random = createRandom(seed);
  const all = times(count, () => ({
    phase: random(0, 6),
    r: random(3, 8),
    speed: random(0.7, 2.4),
    x: random(0, WORLD_WIDTH),
    y: random(0, bottom),
  }));
  return (ctx, time) => {
    for (const s of all) {
      glow(ctx, s.x, s.y, s.r, rgb, Math.sin(time * s.speed + s.phase) ** 2);
    }
  };
}

/** A meteor every few seconds, each on its own path. */
export function shootingStars(every: number, bottom: number): Effect {
  return (ctx, time) => {
    const turn = Math.floor(time / every);
    const age = (time % every) / 0.9;
    if (age > 1) {
      return;
    }
    const x = ((turn * 0.618_034) % 1) * 1300 + 420;
    const y = ((turn * 0.754_878) % 1) * bottom * 0.5 + 30;
    const headX = x - age * 420;
    const headY = y + age * 170;
    const tail = ctx.createLinearGradient(
      headX,
      headY,
      headX + 210,
      headY - 85
    );
    tail.addColorStop(0, `rgba(255, 255, 255, ${Math.sin(age * Math.PI)})`);
    tail.addColorStop(1, "rgba(190, 215, 255, 0)");
    ctx.strokeStyle = tail;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(headX, headY);
    ctx.lineTo(headX + 210, headY - 85);
    ctx.stroke();
  };
}

/** Birds that glide, flap for a moment, and glide again. */
export function birds(
  color: string,
  count: number,
  area: { bottom: number; top: number },
  size: number,
  seed: number
): Effect {
  const random = createRandom(seed);
  const all = times(count, () => ({
    phase: random(0, 6),
    size: random(0.6, 1.2) * size,
    speed: random(22, 46),
    x: random(0, WORLD_WIDTH),
    y: random(area.top, area.bottom),
  }));
  return (ctx, time) => {
    for (const b of all) {
      const x = wrap(b.x + time * b.speed, WORLD_WIDTH, 80);
      const y = b.y + Math.sin(time * 0.4 + b.phase) * 22;
      const flapping = Math.max(0, Math.sin(time * 0.6 + b.phase));
      const lift = 0.35 + Math.sin(time * 9 + b.phase) * 0.6 * flapping;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(b.size, b.size);
      shape(
        ctx,
        color,
        `M-1 ${-lift} Q-0.45 ${-lift * 0.9 - 0.12} 0 0 Q0.45 ${-lift * 0.9 - 0.12} 1 ${-lift} Q0.5 ${-lift * 0.5} 0.1 0.16 L-0.1 0.16 Q-0.5 ${-lift * 0.5} -1 ${-lift} Z`
      );
      ctx.restore();
    }
  };
}

export function rain(count: number, seed: number): Effect {
  const random = createRandom(seed);
  const all = times(count, () => {
    const depth = random(0.35, 1);
    return {
      depth,
      x: random(0, WORLD_WIDTH),
      y: random(0, WORLD_HEIGHT),
    };
  });
  const splashes = times(26, () => ({
    phase: random(),
    side: random() > 0.5 ? 1 : 0,
    x: random(0, 480),
    y: random(850, 950),
  }));
  return (ctx, time) => {
    ctx.lineCap = "round";
    for (const d of all) {
      const y = wrap(d.y + time * 1300 * d.depth, WORLD_HEIGHT, 60);
      const x = wrap(d.x - time * 170 * d.depth, WORLD_WIDTH, 60);
      ctx.strokeStyle = `rgba(190, 215, 255, ${0.1 + d.depth * 0.2})`;
      ctx.lineWidth = 0.8 + d.depth;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 6 * d.depth, y + 46 * d.depth);
      ctx.stroke();
    }
    for (const s of splashes) {
      const age = (time * 1.7 + s.phase) % 1;
      ctx.strokeStyle = `rgba(210, 225, 255, ${(1 - age) * 0.4})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const x = s.side ? WORLD_WIDTH - s.x : s.x;
      ctx.ellipse(x, s.y, 3 + age * 15, 1 + age * 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  };
}

/** Signs that hum, and now and then stutter. */
export function signGlow(
  signs: { r: number; rgb: string; x: number; y: number }[]
): Effect {
  return (ctx, time) => {
    for (const [i, s] of signs.entries()) {
      const stutter = Math.sin(time * 0.7 + i * 2.3) > 0.93;
      const flick = stutter && Math.sin(time * 47) > 0 ? 0 : 1;
      const hum = 0.26 + 0.1 * Math.sin(time * 2.2 + i * 1.7);
      glow(ctx, s.x, s.y, s.r, s.rgb, hum * flick);
    }
  };
}

const KITE_COLORS = [
  ["#d0603c", "#f7edd6"],
  ["#4f86b8", "#fff3d2"],
  ["#e0a83c", "#a8432e"],
] as const;

/** Paper kites on long strings. */
export function kites(
  all: { anchorX: number; size: number; x: number; y: number }[]
): Effect {
  return (ctx, time) => {
    for (const [i, k] of all.entries()) {
      const x = k.x + Math.sin(time * 0.5 + i * 1.9) * 38;
      const y = k.y + Math.sin(time * 0.8 + i * 2.7) * 20;
      const [main, second] =
        KITE_COLORS[i % KITE_COLORS.length] ?? KITE_COLORS[0];
      line(
        ctx,
        "rgba(60, 34, 24, 0.45)",
        1.4,
        `M${x} ${y} Q${(x + k.anchorX) / 2 + 30} ${y + 210} ${k.anchorX} 770`
      );
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(time * 0.7 + i) * 0.16 + 0.18);
      ctx.scale(k.size, k.size);
      shape(ctx, main, "M0 -1.2 L0.8 -0.1 L0 1.2 L-0.8 -0.1 Z");
      shape(
        ctx,
        second,
        "M0 -1.2 L0.8 -0.1 L0 -0.1 Z M0 1.2 L-0.8 -0.1 L0 -0.1 Z"
      );
      const sway = Math.sin(time * 2.4 + i) * 0.35;
      line(
        ctx,
        main,
        0.09,
        `M0 1.2 Q${sway} 1.9 ${-sway} 2.5 Q${-sway * 2} 3 ${sway} 3.6`
      );
      ctx.restore();
    }
  };
}

/** Smoke from a few chimneys. */
export function smoke(chimneys: [number, number][]): Effect {
  return (ctx, time) => {
    for (const [i, [x, y]] of chimneys.entries()) {
      for (let puff = 0; puff < 7; puff++) {
        const age = (time * 0.09 + puff / 7 + i * 0.31) % 1;
        glow(
          ctx,
          x + age * 64 + Math.sin(age * 7 + i) * 9,
          y - age * 130,
          9 + age * 44,
          "244, 214, 184",
          Math.sin(age * Math.PI) * 0.3
        );
      }
    }
  };
}

/** Curling breezes, drawn as a line that chases its own tail. */
export function breeze(rows: { speed: number; y: number }[]): Effect {
  return (ctx, time) => {
    ctx.lineCap = "round";
    for (const [i, row] of rows.entries()) {
      const head = wrap(time * row.speed + i * 710, WORLD_WIDTH, 420);
      for (let s = 0; s < 22; s++) {
        const from = head - s * 16;
        const heightAt = (x: number) =>
          row.y + Math.sin(x * 0.006 + i * 2) * 26 + Math.sin(x * 0.017) * 6;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.42 * Math.sin((s / 22) * Math.PI)})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(from, heightAt(from));
        ctx.lineTo(from - 16, heightAt(from - 16));
        ctx.stroke();
      }
    }
  };
}

/** Bright dust circling the dark star, quicker as it gets closer. */
export function starfall(
  centerX: number,
  centerY: number,
  count: number,
  seed: number
): Effect {
  const random = createRandom(seed);
  const all = times(count, () => ({
    phase: random(0, Math.PI * 2),
    r: random(190, 640),
    size: random(1.2, 3),
  }));
  const tilt = -0.27;
  return (ctx, time) => {
    for (const p of all) {
      const angle = p.phase + time * (90 / p.r) * 0.7;
      const depth = Math.sin(angle);
      const flat = Math.cos(angle) * p.r;
      const x =
        centerX + flat * Math.cos(tilt) - depth * p.r * 0.1 * Math.sin(tilt);
      const y =
        centerY + flat * Math.sin(tilt) + depth * p.r * 0.1 * Math.cos(tilt);
      const behind = depth < 0 && Math.abs(flat) < 150;
      if (behind) {
        continue;
      }
      disc(ctx, x, y, p.size, `rgba(236, 228, 255, ${0.45 + depth * 0.35})`);
    }
  };
}
