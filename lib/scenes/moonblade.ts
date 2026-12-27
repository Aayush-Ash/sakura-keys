import {
  at,
  blob,
  type Ctx,
  createRandom,
  disc,
  halo,
  polygon,
  type Random,
  ridge,
  type SceneFactory,
  sky,
  times,
  wrap,
} from "@/lib/scenes/shared";

const INK = "#080a20";

function moon(ctx: Ctx, x: number, y: number, r: number) {
  halo(ctx, x, y, r * 3.4, "190, 190, 255", 0.55);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
  g.addColorStop(0, "#fffdf0");
  g.addColorStop(0.7, "#fdeec2");
  g.addColorStop(1, "#e9cf9c");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  for (const [dx, dy, size] of [
    [-0.35, -0.2, 0.2],
    [0.2, -0.42, 0.13],
    [0.3, 0.18, 0.24],
    [-0.15, 0.42, 0.15],
    [-0.02, 0.02, 0.09],
  ]) {
    disc(ctx, x + dx * r, y + dy * r, size * r, "rgba(214, 184, 134, 0.35)");
  }
}

/** Five-tiered pagoda, 1 unit tall, standing on (0, 0). */
function pagoda(ctx: Ctx) {
  ctx.fillStyle = INK;
  ctx.fillRect(-0.006, -1, 0.012, 0.2);
  for (let i = 0; i < 5; i++) {
    const y = -0.16 * i;
    const w = 0.2 - i * 0.022;
    ctx.fillStyle = INK;
    ctx.fillRect(-w * 0.55, y - 0.16, w * 1.1, 0.16);
    ctx.fillStyle = "#ffbe5c";
    for (const side of [-0.32, 0, 0.32]) {
      ctx.fillRect(w * side - 0.014, y - 0.085, 0.028, 0.055);
    }
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo(-w * 1.2, y - 0.125);
    ctx.quadraticCurveTo(-w * 0.6, y - 0.12, -w * 0.4, y - 0.19);
    ctx.lineTo(w * 0.4, y - 0.19);
    ctx.quadraticCurveTo(w * 0.6, y - 0.12, w * 1.2, y - 0.125);
    ctx.lineTo(w * 0.95, y - 0.1);
    ctx.lineTo(-w * 0.95, y - 0.1);
    ctx.fill();
  }
}

/** A swordsman seen from behind, 1 unit tall, feet at (0, 0). */
function swordsman(ctx: Ctx, wind: number) {
  const flap = wind * 0.03;
  // wide trousers
  polygon(
    ctx,
    [
      [-0.09, -0.48],
      [0.09, -0.48],
      [0.17, -0.03],
      [0.03, -0.03],
      [0, -0.3],
      [-0.04, -0.03],
      [-0.18, -0.03],
    ],
    "#0d1030"
  );
  polygon(
    ctx,
    [
      [-0.16, -0.04],
      [-0.05, -0.04],
      [-0.05, 0],
      [-0.19, 0],
    ],
    INK
  );
  polygon(
    ctx,
    [
      [0.04, -0.04],
      [0.15, -0.04],
      [0.19, 0],
      [0.04, 0],
    ],
    INK
  );

  // haori coat, blown to the left
  const coat = ctx.createLinearGradient(-0.4, 0, 0.15, 0);
  coat.addColorStop(0, "#1c8d79");
  coat.addColorStop(1, "#0f4a4c");
  ctx.save();
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-0.07, -0.8);
  ctx.lineTo(0.08, -0.8);
  ctx.quadraticCurveTo(0.17, -0.74, 0.18, -0.56);
  ctx.lineTo(0.13, -0.25);
  ctx.quadraticCurveTo(0, -0.2 + flap, -0.12, -0.27);
  ctx.quadraticCurveTo(-0.26, -0.19 + flap, -0.42, -0.36 - flap * 1.5);
  ctx.quadraticCurveTo(-0.28, -0.44, -0.18, -0.6);
  ctx.quadraticCurveTo(-0.16, -0.76, -0.07, -0.8);
  ctx.fill();
  ctx.clip();
  // checkered cloth, the old ichimatsu pattern
  ctx.fillStyle = "rgba(5, 14, 28, 0.72)";
  ctx.rotate(-0.08);
  for (let row = 0; row < 11; row++) {
    for (let col = row % 2; col < 13; col += 2) {
      ctx.fillRect(-0.44 + col * 0.055, -0.86 + row * 0.066, 0.055, 0.066);
    }
  }
  ctx.restore();

  // head and tied-back hair
  disc(ctx, 0.01, -0.885, 0.068, "#e3c3b4");
  blob(
    ctx,
    [
      [-0.08, -0.87],
      [-0.085, -0.96],
      [-0.02, -1],
      [0.07, -0.98],
      [0.095, -0.9],
      [0.07, -0.83],
      [-0.03, -0.82],
    ],
    "#15122e"
  );
  ctx.strokeStyle = "#15122e";
  ctx.lineCap = "round";
  ctx.lineWidth = 0.035;
  ctx.beginPath();
  ctx.moveTo(-0.04, -0.93);
  ctx.quadraticCurveTo(-0.18, -0.96 + flap, -0.3, -0.86 - flap * 2);
  ctx.stroke();
  ctx.strokeStyle = "#e2527a";
  ctx.lineWidth = 0.014;
  ctx.beginPath();
  ctx.moveTo(-0.07, -0.95);
  ctx.quadraticCurveTo(-0.16, -1 + flap, -0.25, -0.98 - flap * 2);
  ctx.stroke();

  // sleeve, hand and drawn sword
  polygon(
    ctx,
    [
      [0.1, -0.76],
      [0.16, -0.71],
      [0.27, -0.53],
      [0.19, -0.46],
      [0.1, -0.56],
    ],
    "#0f4a4c"
  );
  disc(ctx, 0.25, -0.485, 0.026, "#e3c3b4");
  ctx.save();
  ctx.translate(0.25, -0.485);
  ctx.rotate(0.62);
  ctx.fillStyle = "#2b1836";
  ctx.fillRect(-0.09, -0.012, 0.15, 0.024);
  ctx.fillStyle = "#f3cf73";
  ctx.fillRect(0.06, -0.03, 0.014, 0.06);
  ctx.shadowColor = "#a9e8ff";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#f2fbff";
  ctx.beginPath();
  ctx.moveTo(0.075, -0.012);
  ctx.quadraticCurveTo(0.32, -0.03, 0.6, 0.045);
  ctx.quadraticCurveTo(0.32, 0.01, 0.075, 0.012);
  ctx.fill();
  ctx.restore();
}

/** One hanging wisteria cluster on its own canvas, so it can sway cheaply. */
function wisteriaSprite(random: Random, s: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(90 * s);
  canvas.height = Math.ceil(260 * s);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return canvas;
  }
  ctx.scale(s, s);
  ctx.strokeStyle = "#3a3f63";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(45, 0);
  ctx.lineTo(45, 235);
  ctx.stroke();
  const colors = ["#5b3fae", "#8162d8", "#a98df0", "#cdbaff", "#efe6ff"];
  for (let i = 0; i < 190; i++) {
    const t = i / 190;
    const spread = 33 * (1 - t) ** 0.7 + 3;
    ctx.save();
    ctx.translate(45 + random(-1, 1) * spread, 18 + t * 226);
    ctx.rotate(random(-0.8, 0.8));
    ctx.fillStyle = colors[Math.min(4, Math.floor(random() * 2.4 + t * 2.6))];
    ctx.beginPath();
    ctx.ellipse(0, 0, 6.5 - t * 3, 4.6 - t * 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  return canvas;
}

export const moonblade: SceneFactory = (w, h, s) => {
  const random = createRandom(11);
  const sprites = times(3, () => wisteriaSprite(random, s));
  const clusters = times(26, (i) => {
    const t = (i % 13) / 13;
    const inward = t ** 1.25 * 0.3 * w;
    return {
      phase: random(0, 6),
      scale: random(0.6, 1.15) * (1.1 - t * 0.45),
      sprite: sprites[i % 3],
      x: i < 13 ? inward : w - inward * 0.7,
    };
  });
  const stars = times(170, () => ({
    r: random(0.4, 1.5) * s,
    x: random(0, w),
    y: random(0, h * 0.62),
  }));
  const petals = times(34, () => ({
    drift: random(12, 34) * s,
    fall: random(18, 46) * s,
    phase: random(0, 6),
    size: random(3, 6.5) * s,
    x: random(0, w),
    y: random(0, h),
  }));
  const fireflies = times(26, () => ({
    phase: random(0, 6),
    speed: random(0.3, 0.8),
    x: random(0, w),
    y: random(h * 0.6, h * 0.95),
  }));
  const ground = (x: number) =>
    h * (0.86 - 0.12 * Math.abs(x - 0.5) ** 1.4 * 2.6);

  return {
    still(ctx) {
      sky(ctx, w, h, [
        [0, "#0a0c2c"],
        [0.4, "#1f2064"],
        [0.7, "#4d3f96"],
        [0.88, "#8a6cc0"],
        [1, "#8a6cc0"],
      ]);
      for (const star of stars) {
        disc(ctx, star.x, star.y, star.r, "rgba(230, 232, 255, 0.75)");
      }
      moon(ctx, w * 0.9, h * 0.35, 118 * s);
      ctx.fillStyle = "rgba(38, 34, 98, 0.62)";
      for (const [x, y, rw] of [
        [0.87, 0.415, 150],
        [0.95, 0.375, 130],
        [0.93, 0.285, 90],
        [0.2, 0.36, 230],
        [0.33, 0.31, 150],
      ]) {
        ctx.beginPath();
        ctx.ellipse(x * w, y * h, rw * s, 9 * s, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      const layers: [string, number, number, number][] = [
        ["#3d3787", 0.62, 0.07, 9],
        ["#2b2a6b", 0.69, 0.055, 13],
        ["#1b1d50", 0.76, 0.04, 19],
      ];
      for (const [color, y, height, waves] of layers) {
        ridge(
          ctx,
          w,
          h,
          color,
          (x) =>
            h *
            (y -
              height * Math.abs(Math.sin(x * waves + y * 40)) -
              height * 0.4 * Math.sin(x * waves * 2.7))
        );
        ctx.fillStyle = "rgba(160, 140, 225, 0.1)";
        ctx.fillRect(0, h * y, w, h * 0.04);
      }
      at(ctx, w * 0.115, h * 0.8, 400 * s, () => pagoda(ctx));
      ridge(ctx, w, h, INK, ground);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6 * s;
      for (let i = 0; i < 420; i++) {
        const x = random();
        const y = ground(x) + 3 * s;
        ctx.beginPath();
        ctx.moveTo(x * w, y);
        ctx.lineTo(x * w - random(2, 12) * s, y - random(8, 24) * s);
        ctx.stroke();
      }
    },
    moving(ctx, time) {
      at(ctx, w * 0.885, ground(0.885) + 4 * s, 300 * s, () =>
        swordsman(ctx, Math.sin(time * 1.7) + Math.sin(time * 3.1) * 0.4)
      );
      for (const c of clusters) {
        ctx.save();
        ctx.translate(c.x, -14 * s);
        ctx.rotate(Math.sin(time * 0.8 + c.phase) * 0.035);
        ctx.scale(c.scale, c.scale);
        ctx.drawImage(c.sprite, -c.sprite.width / 2, 0);
        ctx.restore();
      }
      for (const p of petals) {
        const sway = Math.sin(time * 0.9 + p.phase);
        ctx.save();
        ctx.translate(
          wrap(p.x - time * p.drift + sway * 20 * s, w, 20),
          wrap(p.y + time * p.fall, h, 20)
        );
        ctx.rotate(time * 0.7 + p.phase);
        ctx.fillStyle = "rgba(200, 178, 255, 0.85)";
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          p.size,
          p.size * (0.3 + 0.25 * Math.abs(sway)),
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }
      for (const f of fireflies) {
        const x = f.x + Math.sin(time * f.speed + f.phase) * 40 * s;
        const y = f.y + Math.cos(time * f.speed * 1.4 + f.phase) * 24 * s;
        const alpha = 0.5 + 0.5 * Math.sin(time * 1.6 + f.phase);
        halo(ctx, x, y, 13 * s, "255, 224, 130", alpha);
        disc(ctx, x, y, 1.6 * s, `rgba(255, 246, 200, ${alpha})`);
      }
    },
  };
};
