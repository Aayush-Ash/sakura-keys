import {
  at,
  blob,
  type Ctx,
  cloud,
  createRandom,
  disc,
  halo,
  polygon,
  ridge,
  type SceneFactory,
  sky,
  times,
} from "@/lib/scenes/shared";

const HILL = "#0e1440";
const LAKE_Y = 0.7;

/** Comet head at (0, 0) with its tail running up and to the right. */
function cometArt(ctx: Ctx, length: number, s: number) {
  const tails: [number, number, string, string][] = [
    [-0.36, 0.1, "130, 226, 255", "120, 160, 255"],
    [-0.5, 0.055, "255, 190, 220", "255, 130, 190"],
    [-0.24, 0.04, "255, 255, 255", "150, 220, 255"],
  ];
  for (const [angle, spread, near, far] of tails) {
    ctx.save();
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, `rgba(${near}, 0.95)`);
    g.addColorStop(0.3, `rgba(${near}, 0.4)`);
    g.addColorStop(1, `rgba(${far}, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-4 * s, 0);
    ctx.quadraticCurveTo(
      length * 0.4,
      -length * 0.07,
      length,
      -spread * length * 2
    );
    ctx.lineTo(length, spread * length * 0.2);
    ctx.quadraticCurveTo(length * 0.4, length * 0.02, 0, 5 * s);
    ctx.fill();
    ctx.restore();
  }
  halo(ctx, 0, 0, 70 * s, "190, 240, 255", 0.95);
  disc(ctx, 0, 0, 6 * s, "#ffffff");
}

/** A torii gate, 1 unit tall. */
function torii(ctx: Ctx) {
  ctx.fillStyle = "#b5324a";
  polygon(ctx, [
    [-0.38, 0],
    [-0.33, -0.9],
    [-0.27, -0.9],
    [-0.29, 0],
  ]);
  polygon(ctx, [
    [0.38, 0],
    [0.33, -0.9],
    [0.27, -0.9],
    [0.29, 0],
  ]);
  ctx.fillRect(-0.44, -0.72, 0.88, 0.055);
  ctx.fillRect(-0.03, -0.88, 0.06, 0.18);
  ctx.fillStyle = "#2a1638";
  ctx.beginPath();
  ctx.moveTo(-0.6, -1.03);
  ctx.quadraticCurveTo(0, -0.93, 0.6, -1.03);
  ctx.lineTo(0.55, -0.9);
  ctx.quadraticCurveTo(0, -0.84, -0.55, -0.9);
  ctx.fill();
}

/** A student looking up, 1 unit tall, feet at (0, 0), facing right. */
function student(ctx: Ctx, wind: number, longHair: boolean) {
  const skin = "#d99a94";
  const hair = "#170f33";
  const flap = wind * 0.025;
  if (longHair) {
    polygon(
      ctx,
      [
        [-0.05, -0.4],
        [-0.01, -0.4],
        [-0.02, -0.02],
        [-0.06, -0.02],
      ],
      skin
    );
    polygon(
      ctx,
      [
        [0.02, -0.4],
        [0.06, -0.4],
        [0.05, -0.02],
        [0.01, -0.02],
      ],
      skin
    );
    ctx.fillStyle = "#2a3272";
    ctx.beginPath();
    ctx.moveTo(-0.07, -0.58);
    ctx.lineTo(0.07, -0.58);
    ctx.lineTo(0.13, -0.36);
    ctx.quadraticCurveTo(-0.02, -0.32 + flap, -0.2, -0.36 - flap);
    ctx.fill();
  } else {
    polygon(
      ctx,
      [
        [-0.07, -0.5],
        [0.07, -0.5],
        [0.07, -0.02],
        [0.01, -0.02],
        [0, -0.34],
        [-0.03, -0.02],
        [-0.09, -0.02],
      ],
      "#1b2152"
    );
  }
  ctx.fillStyle = "#0b0d2a";
  ctx.fillRect(-0.075, -0.035, 0.075, 0.035);
  ctx.fillRect(0.01, -0.035, 0.085, 0.035);
  // white shirt, pink light on the edge that faces the horizon
  blob(
    ctx,
    [
      [-0.07, -0.79],
      [0.06, -0.79],
      [0.1, -0.68],
      [0.075, -0.5],
      [-0.08, -0.5],
      [-0.11, -0.68],
    ],
    "#cfd3f0"
  );
  polygon(
    ctx,
    [
      [0.05, -0.77],
      [0.09, -0.7],
      [0.07, -0.52],
      [0.04, -0.52],
    ],
    "#ffc3c9"
  );
  polygon(
    ctx,
    [
      [-0.085, -0.75],
      [-0.03, -0.75],
      [-0.055, -0.47],
      [-0.1, -0.46],
    ],
    "#a9b0dd"
  );
  disc(ctx, -0.075, -0.45, 0.02, skin);
  ctx.fillStyle = skin;
  ctx.fillRect(-0.02, -0.84, 0.04, 0.07);
  disc(ctx, 0.02, -0.895, 0.07, skin);
  blob(
    ctx,
    [
      [0.055, -0.94],
      [0.03, -1],
      [-0.05, -0.99],
      [-0.1, -0.92],
      [-0.08, -0.83],
      [-0.03, -0.83],
      [-0.005, -0.9],
    ],
    hair
  );
  if (longHair) {
    blob(
      ctx,
      [
        [-0.04, -0.96],
        [-0.1, -0.92],
        [-0.17, -0.78 + flap],
        [-0.27, -0.62 - flap * 2],
        [-0.13, -0.66],
        [-0.04, -0.82],
      ],
      hair
    );
    ctx.strokeStyle = "#ff5a6e";
    ctx.lineCap = "round";
    ctx.lineWidth = 0.022;
    ctx.beginPath();
    ctx.moveTo(-0.09, -0.92);
    ctx.quadraticCurveTo(-0.2, -0.95 + flap, -0.29, -0.86 - flap * 2);
    ctx.moveTo(-0.09, -0.92);
    ctx.quadraticCurveTo(-0.18, -0.88 - flap, -0.25, -0.78 + flap);
    ctx.stroke();
  }
}

export const comet: SceneFactory = (w, h, s) => {
  const random = createRandom(29);
  const stars = times(320, () => ({
    phase: random(0, 6),
    r: random(0.4, 1.7) * s,
    x: random(0, w),
    y: random(0, 0.52) ** 1.25 * 1.3 * h,
  }));
  const lights = times(70, () => ({
    x: random(0, w),
    y: h * (LAKE_Y - random(0.001, 0.016)),
  }));
  const glints = times(80, () => ({
    phase: random(0, 6),
    width: random(10, 60) * s,
    x: random(0, w),
    y: h * random(LAKE_Y + 0.01, 0.96),
  }));
  const hill = (x: number) =>
    h * (0.98 - 0.24 * Math.abs(x - 0.5) ** 1.6 * 2.6);
  const cometX = w * 0.085;
  const cometY = h * 0.42;
  const length = 700 * s;

  return {
    still(ctx) {
      sky(ctx, w, h, [
        [0, "#0b1547"],
        [0.25, "#26398c"],
        [0.45, "#6d63b8"],
        [0.6, "#e08fb0"],
        [LAKE_Y, "#ffc79c"],
        [1, "#ffc79c"],
      ]);
      for (const star of stars) {
        const fade = Math.max(0, 1 - star.y / (h * 0.5));
        disc(ctx, star.x, star.y, star.r, `rgba(255, 255, 255, ${fade})`);
      }
      const clouds: [number, number, number, number][] = [
        [0.03, 0.66, 560, 210],
        [0.95, 0.67, 640, 270],
        [0.7, 0.68, 420, 110],
        [0.32, 0.68, 440, 90],
      ];
      for (const [x, y, width, height] of clouds) {
        cloud(ctx, random, {
          colors: ["#ffd3cd", "#9a7cc0"],
          height: height * s,
          width: width * s,
          x: x * w,
          y: y * h,
        });
      }
      ridge(
        ctx,
        w,
        h,
        "#4e4a93",
        (x) =>
          h *
          (LAKE_Y - 0.05 - 0.035 * Math.sin(x * 11) - 0.02 * Math.sin(x * 27))
      );
      ridge(
        ctx,
        w,
        h,
        "#33357a",
        (x) => h * (LAKE_Y - 0.018 - 0.016 * Math.sin(x * 17 + 2))
      );
      for (const light of lights) {
        disc(ctx, light.x, light.y, 1.5 * s, "#ffe7a6");
      }
      const lake = ctx.createLinearGradient(0, h * LAKE_Y, 0, h);
      lake.addColorStop(0, "#f2a9b2");
      lake.addColorStop(0.3, "#8069b4");
      lake.addColorStop(1, "#1d2a70");
      ctx.fillStyle = lake;
      ctx.fillRect(0, h * LAKE_Y, w, h);
      halo(ctx, cometX, h * 0.8, 240 * s, "170, 230, 255", 0.35);
    },
    moving(ctx, time) {
      ctx.save();
      ctx.translate(cometX, cometY);
      ctx.globalAlpha = 0.92 + 0.08 * Math.sin(time * 1.3);
      ctx.rotate(-0.5);
      cometArt(ctx, length, s);
      ctx.restore();

      for (const star of stars) {
        if (star.r > 1.35 * s && star.y < h * 0.34) {
          const alpha = 0.4 + 0.4 * Math.sin(time * 1.5 + star.phase);
          halo(ctx, star.x, star.y, 9 * s, "215, 235, 255", alpha);
        }
      }
      // a shooting star every seven seconds, from a new place each time
      const cycle = time % 7;
      if (cycle < 0.9) {
        const turn = Math.floor(time / 7);
        const x = w * (0.35 + ((turn * 0.37) % 0.6)) - cycle * 420 * s;
        const y = h * (0.05 + ((turn * 0.23) % 0.2)) + cycle * 190 * s;
        const trail = ctx.createLinearGradient(x, y, x + 130 * s, y - 59 * s);
        trail.addColorStop(0, `rgba(255, 255, 255, ${1 - cycle / 0.9})`);
        trail.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 2 * s;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 130 * s, y - 59 * s);
        ctx.stroke();
      }
      for (const g of glints) {
        const alpha = 0.16 + 0.16 * Math.sin(time * 1.2 + g.phase);
        ctx.fillStyle = `rgba(255, 226, 220, ${alpha})`;
        ctx.fillRect(
          g.x + Math.sin(time * 0.5 + g.phase) * 8 * s,
          g.y,
          g.width,
          1.6 * s
        );
      }
      ridge(ctx, w, h, HILL, hill);
      at(ctx, w * 0.045, hill(0.045) + 6 * s, 210 * s, () => torii(ctx));
      const wind = Math.sin(time * 1.4) + 0.4 * Math.sin(time * 2.9);
      at(ctx, w * 0.135, hill(0.135) + 3 * s, 205 * s, () =>
        student(ctx, wind, true)
      );
      at(
        ctx,
        w * 0.905,
        hill(0.905) + 3 * s,
        222 * s,
        () => student(ctx, wind, false),
        true
      );
    },
  };
};
