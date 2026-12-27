import {
  at,
  type Ctx,
  cloud,
  createRandom,
  disc,
  halo,
  polygon,
  type SceneFactory,
  sky,
  times,
  wrap,
} from "@/lib/scenes/shared";

const SEA_Y = 0.62;
const WOOD = "#4a2418";

/** One billowing sail between two heights, centred on a mast. */
function sail(ctx: Ctx, x: number, top: number, bottom: number, half: number) {
  const g = ctx.createLinearGradient(x - half, 0, x + half * 1.3, 0);
  g.addColorStop(0, "#d99a7c");
  g.addColorStop(0.6, "#fff0d0");
  g.addColorStop(1, "#ffdca0");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - half * 0.85, top);
  ctx.lineTo(x + half * 0.85, top);
  ctx.quadraticCurveTo(x + half * 1.5, (top + bottom) / 2, x + half, bottom);
  ctx.quadraticCurveTo(x, bottom - 0.05, x - half, bottom);
  ctx.quadraticCurveTo(
    x - half * 0.55,
    (top + bottom) / 2,
    x - half * 0.85,
    top
  );
  ctx.fill();
}

/** A sailing ship about 1 unit tall, waterline at y = 0, bow to the right. */
function ship(ctx: Ctx, time: number) {
  const wave = Math.sin(time * 3) * 0.012;
  ctx.fillStyle = WOOD;
  ctx.fillRect(-0.012, -0.98, 0.024, 0.86);
  ctx.fillRect(-0.3, -0.78, 0.02, 0.6);
  ctx.fillRect(0.27, -0.76, 0.02, 0.6);
  ctx.strokeStyle = WOOD;
  ctx.lineWidth = 0.018;
  ctx.beginPath();
  ctx.moveTo(0.44, -0.2);
  ctx.lineTo(0.68, -0.36);
  ctx.stroke();
  ctx.lineWidth = 0.005;
  ctx.beginPath();
  for (const [x1, y1, x2, y2] of [
    [0, -0.96, 0.66, -0.35],
    [0.28, -0.74, 0.66, -0.35],
    [-0.29, -0.76, -0.5, -0.24],
    [0, -0.96, -0.29, -0.7],
  ]) {
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
  }
  ctx.stroke();

  sail(ctx, -0.29, -0.72, -0.5, 0.1);
  sail(ctx, -0.29, -0.49, -0.25, 0.13);
  sail(ctx, 0.28, -0.7, -0.48, 0.1);
  sail(ctx, 0.28, -0.47, -0.24, 0.13);
  sail(ctx, 0, -0.88, -0.6, 0.13);
  sail(ctx, 0, -0.58, -0.22, 0.18);
  // compass star on the main sail
  ctx.fillStyle = "#d8412f";
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = [0.105, 0.03, 0.06, 0.03][i % 4];
    const a = (i * Math.PI) / 8;
    ctx.lineTo(0.03 + Math.sin(a) * r, -0.41 - Math.cos(a) * r);
  }
  ctx.fill();
  // pennant
  polygon(
    ctx,
    [
      [0, -1],
      [0.17, -0.965 + wave * 2],
      [0, -0.92],
    ],
    "#d8412f"
  );
  // staysail
  polygon(
    ctx,
    [
      [0.36, -0.62],
      [0.63, -0.35],
      [0.4, -0.27],
    ],
    "#ffe6b8"
  );

  const hull = ctx.createLinearGradient(0, -0.24, 0, 0.03);
  hull.addColorStop(0, "#8f4a2a");
  hull.addColorStop(1, "#3c1a14");
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(-0.54, -0.31);
  ctx.lineTo(-0.36, -0.29);
  ctx.lineTo(-0.34, -0.18);
  ctx.quadraticCurveTo(0.1, -0.13, 0.52, -0.25);
  ctx.quadraticCurveTo(0.45, -0.02, 0.32, 0.04);
  ctx.lineTo(-0.4, 0.04);
  ctx.quadraticCurveTo(-0.52, -0.1, -0.54, -0.31);
  ctx.fill();
  ctx.strokeStyle = "#ffc65c";
  ctx.lineWidth = 0.012;
  ctx.beginPath();
  ctx.moveTo(-0.5, -0.15);
  ctx.quadraticCurveTo(0.05, -0.08, 0.47, -0.17);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    disc(ctx, -0.36 + i * 0.13, -0.065, 0.017, "#ffd98a");
  }
}

/** A navigator with a spyglass, 1 unit tall, facing left once flipped. */
function navigator(ctx: Ctx, wind: number) {
  const flap = wind * 0.025;
  const skin = "#e8a57e";
  polygon(
    ctx,
    [
      [-0.09, -0.45],
      [0.08, -0.45],
      [0.12, -0.03],
      [0.03, -0.03],
      [0, -0.3],
      [-0.05, -0.03],
      [-0.13, -0.03],
    ],
    "#22315e"
  );
  polygon(
    ctx,
    [
      [-0.14, -0.14],
      [-0.04, -0.14],
      [-0.02, 0],
      [-0.15, 0],
    ],
    "#3a1c14"
  );
  polygon(
    ctx,
    [
      [0.02, -0.14],
      [0.115, -0.14],
      [0.16, 0],
      [0.03, 0],
    ],
    "#3a1c14"
  );
  // long red captain's coat
  ctx.fillStyle = "#c93a30";
  ctx.beginPath();
  ctx.moveTo(-0.08, -0.79);
  ctx.lineTo(0.08, -0.79);
  ctx.quadraticCurveTo(0.12, -0.65, 0.08, -0.44);
  ctx.lineTo(0.05, -0.2);
  ctx.quadraticCurveTo(-0.14, -0.16 + flap, -0.33, -0.27 - flap * 2);
  ctx.quadraticCurveTo(-0.17, -0.45, -0.14, -0.62);
  ctx.quadraticCurveTo(-0.13, -0.76, -0.08, -0.79);
  ctx.fill();
  ctx.fillStyle = "#ffc65c";
  ctx.fillRect(-0.11, -0.5, 0.2, 0.035);
  polygon(
    ctx,
    [
      [0.03, -0.78],
      [0.075, -0.78],
      [0.085, -0.52],
      [0.055, -0.52],
    ],
    "#fff0d0"
  );
  // head, wind-blown hair and bandana
  disc(ctx, 0.02, -0.87, 0.07, skin);
  polygon(
    ctx,
    [
      [0.07, -0.93],
      [0, -0.85],
      [-0.03, -0.79],
      [-0.09, -0.8],
      [-0.2, -0.83 - flap],
      [-0.13, -0.87],
      [-0.23, -0.93 - flap * 2],
      [-0.1, -0.94],
      [-0.12, -1.01],
      [-0.02, -0.97],
      [0.05, -1],
    ],
    "#2b1a2e"
  );
  ctx.strokeStyle = "#2f7fc0";
  ctx.lineWidth = 0.03;
  ctx.beginPath();
  ctx.moveTo(0.085, -0.905);
  ctx.quadraticCurveTo(0, -0.95, -0.08, -0.93);
  ctx.quadraticCurveTo(-0.2, -0.99 + flap, -0.28, -0.96 - flap * 2);
  ctx.stroke();
  // raised arm and brass spyglass
  ctx.lineCap = "round";
  ctx.strokeStyle = "#a92c26";
  ctx.lineWidth = 0.065;
  ctx.beginPath();
  ctx.moveTo(0.02, -0.72);
  ctx.lineTo(0.13, -0.68);
  ctx.lineTo(0.17, -0.81);
  ctx.stroke();
  disc(ctx, 0.175, -0.85, 0.028, skin);
  ctx.save();
  ctx.translate(0.09, -0.875);
  ctx.rotate(-0.08);
  ctx.fillStyle = "#b9782a";
  ctx.fillRect(0, -0.016, 0.14, 0.032);
  ctx.fillStyle = "#ffcf6b";
  ctx.fillRect(0.14, -0.024, 0.13, 0.048);
  ctx.restore();
}

export const voyage: SceneFactory = (w, h, s) => {
  const random = createRandom(83);
  const seaTop = h * SEA_Y;
  const gulls = times(8, () => ({
    phase: random(0, 6),
    size: random(9, 20) * s,
    speed: random(12, 28) * s,
    x: random(0, w),
    y: h * random(0.12, 0.42),
  }));
  const sparkles = times(110, () => ({
    phase: random(0, 6),
    // Bunched around the sun's reflection.
    x: w * (0.5 + random(-0.5, 0.5) * random(0.2, 1)),
    y: h * random(SEA_Y + 0.005, 0.8),
  }));
  const waves = [
    { amp: 4, color: "#2f6fa8", length: 90, speed: 14, y: 0.66 },
    { amp: 7, color: "#235a94", length: 130, speed: -20, y: 0.72 },
    { amp: 10, color: "#19457c", length: 180, speed: 28, y: 0.79 },
    { amp: 13, color: "#103260", length: 240, speed: -36, y: 0.87 },
  ];

  function drawWave(ctx: Ctx, wave: (typeof waves)[number], time: number) {
    const y = wave.y * h;
    const length = wave.length * s;
    const shift = ((time * wave.speed * s) % length) - length;
    const crest = new Path2D();
    crest.moveTo(shift, y);
    for (let x = shift; x < w + length; x += length) {
      // steep face, then a long back: the curl of a woodblock wave
      crest.quadraticCurveTo(
        x + length * 0.2,
        y + wave.amp * s,
        x + length * 0.5,
        y - wave.amp * s
      );
      crest.quadraticCurveTo(
        x + length * 0.7,
        y - wave.amp * 0.2 * s,
        x + length,
        y
      );
    }
    ctx.strokeStyle = "rgba(255, 236, 205, 0.55)";
    ctx.lineWidth = wave.amp * 0.3 * s;
    ctx.stroke(crest);
    crest.lineTo(w + length, h);
    crest.lineTo(shift, h);
    ctx.fillStyle = wave.color;
    ctx.fill(crest);
  }

  return {
    still(ctx) {
      sky(ctx, w, h, [
        [0, "#1c2a62"],
        [0.22, "#59458f"],
        [0.4, "#d0607e"],
        [0.53, "#ff9457"],
        [SEA_Y, "#ffd685"],
        [1, "#ffd685"],
      ]);
      const stars = createRandom(5);
      for (let i = 0; i < 90; i++) {
        disc(
          ctx,
          stars(0, w),
          stars(0, h * 0.2),
          stars(0.4, 1.3) * s,
          "rgba(255, 245, 220, 0.6)"
        );
      }
      halo(ctx, w * 0.5, seaTop, 560 * s, "255, 214, 120", 0.85);
      disc(ctx, w * 0.5, seaTop - 14 * s, 96 * s, "#fff4cc");
      const clouds: [number, number, number, number][] = [
        [0.1, 0.6, 700, 330],
        [0.93, 0.6, 760, 390],
        [0.7, 0.605, 460, 110],
        [0.3, 0.605, 380, 80],
      ];
      for (const [x, y, width, height] of clouds) {
        cloud(ctx, random, {
          colors: ["#ffe2bd", "#c8607c"],
          height: height * s,
          width: width * s,
          x: x * w,
          y: y * h,
        });
      }
      const sea = ctx.createLinearGradient(0, seaTop, 0, h);
      sea.addColorStop(0, "#ffb56e");
      sea.addColorStop(0.08, "#b9708a");
      sea.addColorStop(0.3, "#3f6fa8");
      ctx.fillStyle = sea;
      ctx.fillRect(0, seaTop, w, h);
    },
    moving(ctx, time) {
      drawWave(ctx, waves[0], time);
      for (const p of sparkles) {
        const alpha = Math.max(0, Math.sin(time * 2 + p.phase));
        ctx.fillStyle = `rgba(255, 238, 180, ${alpha * 0.8})`;
        ctx.fillRect(p.x, p.y, 12 * s * alpha, 1.8 * s);
      }
      drawWave(ctx, waves[1], time);
      ctx.save();
      ctx.translate(w * 0.125, h * 0.77 + Math.sin(time * 0.9) * 5 * s);
      ctx.rotate(Math.sin(time * 0.7) * 0.022);
      ctx.scale(330 * s, 330 * s);
      ship(ctx, time);
      ctx.restore();
      drawWave(ctx, waves[2], time);
      drawWave(ctx, waves[3], time);

      ctx.strokeStyle = "#fff6e4";
      ctx.lineCap = "round";
      for (const g of gulls) {
        const x = wrap(g.x + time * g.speed, w, 40);
        const y = g.y + Math.sin(time * 0.6 + g.phase) * 12 * s;
        const lift = Math.sin(time * 4 + g.phase) * 0.35;
        ctx.lineWidth = 2.2 * s;
        ctx.beginPath();
        ctx.moveTo(x - g.size, y - g.size * lift);
        ctx.quadraticCurveTo(x - g.size * 0.4, y - g.size * 0.5, x, y);
        ctx.quadraticCurveTo(
          x + g.size * 0.4,
          y - g.size * 0.5,
          x + g.size,
          y - g.size * lift
        );
        ctx.stroke();
      }

      // cliff with the navigator, looking out to sea
      polygon(
        ctx,
        [
          [w * 0.835, h * 0.8],
          [w * 0.86, h * 0.775],
          [w, h * 0.76],
          [w, h],
          [w * 0.85, h],
          [w * 0.862, h * 0.9],
        ],
        "#1c1a3c"
      );
      polygon(
        ctx,
        [
          [w * 0.83, h * 0.802],
          [w * 0.86, h * 0.77],
          [w, h * 0.752],
          [w, h * 0.775],
          [w * 0.9, h * 0.795],
        ],
        "#3f6a4c"
      );
      const wind = Math.sin(time * 1.8) + 0.4 * Math.sin(time * 3.7);
      at(ctx, w * 0.915, h * 0.782, 270 * s, () => navigator(ctx, wind), true);
    },
  };
};
