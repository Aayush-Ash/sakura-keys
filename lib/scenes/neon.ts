import {
  at,
  type Ctx,
  createRandom,
  disc,
  halo,
  polygon,
  type Random,
  type SceneFactory,
  sky,
  times,
  wrap,
} from "@/lib/scenes/shared";

const INK = "#07040f";
const SIGN_FONT =
  '"Hiragino Kaku Gothic ProN", "Yu Gothic", "Noto Sans CJK JP", "Noto Sans JP", sans-serif';

const SIGNS = [
  { color: "#ff2e97", rgb: "255, 46, 151", text: "電脳街", x: 0.045, y: 0.2 },
  { color: "#20e6ff", rgb: "32, 230, 255", text: "浪人", x: 0.13, y: 0.27 },
  { color: "#ffd400", rgb: "255, 212, 0", text: "ラーメン", x: 0.955, y: 0.2 },
  { color: "#ff2e97", rgb: "255, 46, 151", text: "酒場", x: 0.895, y: 0.42 },
  { color: "#7dff9b", rgb: "125, 255, 155", text: "夢", x: 0.86, y: 0.27 },
] as const;

function skyline(
  ctx: Ctx,
  random: Random,
  w: number,
  options: {
    base: number;
    color: string;
    lit: number;
    max: number;
    min: number;
    s: number;
  }
) {
  const { base, color, lit, max, min, s } = options;
  let x = -20 * s;
  while (x < w) {
    const bw = random(50, 120) * s;
    // Lower towards the middle, which keeps the words readable.
    const edge = Math.abs((x + bw / 2) / w - 0.5) * 2;
    const bh = random(min, max) * (0.4 + 0.6 * edge);
    ctx.fillStyle = color;
    ctx.fillRect(x, base - bh, bw, bh);
    if (random() > 0.55) {
      ctx.fillRect(x + bw * 0.45, base - bh - 34 * s, 3 * s, 34 * s);
    }
    const step = 13 * s;
    for (let wy = base - bh + step; wy < base - step; wy += step) {
      for (let wx = x + step * 0.7; wx < x + bw - step; wx += step) {
        if (random() < lit) {
          ctx.fillStyle = random() > 0.45 ? "#ff8ad0" : "#7be9ff";
          ctx.globalAlpha = random(0.35, 0.95);
          ctx.fillRect(wx, wy, 5 * s, 6 * s);
          ctx.globalAlpha = 1;
        }
      }
    }
    x += bw + random(-6, 16) * s;
  }
}

/** A masterless samurai in a straw hat and coat, 1 unit tall. */
function ronin(ctx: Ctx, wind: number) {
  const flap = wind * 0.03;
  polygon(
    ctx,
    [
      [-0.08, -0.45],
      [0.08, -0.45],
      [0.15, 0],
      [0.02, 0],
      [0, -0.28],
      [-0.03, 0],
      [-0.16, 0],
    ],
    INK
  );
  // scarf
  ctx.fillStyle = "#ff2e97";
  ctx.beginPath();
  ctx.moveTo(0.04, -0.82);
  ctx.quadraticCurveTo(-0.2, -0.87 + flap, -0.46, -0.72 - flap * 2);
  ctx.lineTo(-0.42, -0.65 - flap);
  ctx.quadraticCurveTo(-0.18, -0.76, 0.02, -0.75);
  ctx.fill();
  // long coat with a neon edge
  ctx.beginPath();
  ctx.moveTo(-0.08, -0.81);
  ctx.lineTo(0.08, -0.81);
  ctx.quadraticCurveTo(0.16, -0.74, 0.15, -0.55);
  ctx.lineTo(0.19, -0.13);
  ctx.lineTo(0.03, -0.16);
  ctx.quadraticCurveTo(-0.13, -0.08 + flap, -0.31, -0.15 - flap * 2);
  ctx.quadraticCurveTo(-0.18, -0.4, -0.16, -0.6);
  ctx.quadraticCurveTo(-0.15, -0.75, -0.08, -0.81);
  ctx.fillStyle = "#130b26";
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 90, 180, 0.85)";
  ctx.lineWidth = 0.008;
  ctx.stroke();
  // face in shadow with one lit eye, then the hat
  disc(ctx, 0.01, -0.875, 0.06, "#1c1230");
  ctx.fillStyle = "#20e6ff";
  ctx.fillRect(0.025, -0.885, 0.034, 0.01);
  ctx.beginPath();
  ctx.moveTo(-0.21, -0.87);
  ctx.quadraticCurveTo(-0.05, -0.98, 0.01, -1.03);
  ctx.quadraticCurveTo(0.07, -0.98, 0.22, -0.87);
  ctx.quadraticCurveTo(0, -0.91, -0.21, -0.87);
  ctx.fillStyle = "#2a1a35";
  ctx.fill();
  ctx.strokeStyle = "#ff7cc4";
  ctx.stroke();
  // glowing blade held low
  ctx.save();
  ctx.translate(0.17, -0.45);
  ctx.rotate(0.5);
  ctx.fillStyle = "#3b2350";
  ctx.fillRect(-0.09, -0.013, 0.14, 0.026);
  ctx.shadowColor = "#20e6ff";
  ctx.shadowBlur = 26;
  ctx.fillStyle = "#c9fbff";
  ctx.beginPath();
  ctx.moveTo(0.055, -0.014);
  ctx.quadraticCurveTo(0.32, -0.03, 0.62, 0.035);
  ctx.quadraticCurveTo(0.32, 0.012, 0.055, 0.014);
  ctx.fill();
  ctx.fill();
  ctx.restore();
}

/** A round-eared robot cat, 1 unit tall. */
function robotCat(ctx: Ctx, time: number) {
  ctx.fillStyle = "#1a1033";
  ctx.strokeStyle = "#20e6ff";
  ctx.lineWidth = 0.025;
  ctx.beginPath();
  ctx.moveTo(0.26, -0.06);
  ctx.quadraticCurveTo(0.6, -0.12, 0.5 + Math.sin(time * 2) * 0.05, -0.46);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, -0.24, 0.3, 0.26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-0.27, -0.66);
  ctx.lineTo(-0.27, -1);
  ctx.lineTo(-0.08, -0.86);
  ctx.lineTo(0.08, -0.86);
  ctx.lineTo(0.27, -1);
  ctx.lineTo(0.27, -0.66);
  ctx.quadraticCurveTo(0.22, -0.42, 0, -0.42);
  ctx.quadraticCurveTo(-0.22, -0.42, -0.27, -0.66);
  ctx.fill();
  ctx.stroke();
  const blink = time % 4 < 0.15 ? 0.15 : 1;
  for (const x of [-0.12, 0.12]) {
    ctx.fillStyle = "#ffd400";
    ctx.beginPath();
    ctx.ellipse(x, -0.66, 0.055, 0.07 * blink, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export const neon: SceneFactory = (w, h, s) => {
  const random = createRandom(47);
  const ground = h * 0.86;
  const drops = times(190, () => ({
    length: random(14, 40) * s,
    speed: random(700, 1200) * s,
    x: random(0, w),
    y: random(0, h),
  }));
  const cars = times(9, (i) => ({
    color: i % 2 ? "255, 90, 170" : "90, 230, 255",
    speed: random(40, 110) * s * (i % 2 ? 1 : -1),
    x: random(0, w),
    y: h * random(0.26, 0.56),
  }));

  return {
    still(ctx) {
      sky(ctx, w, h, [
        [0, "#070318"],
        [0.4, "#260a4e"],
        [0.7, "#8a1a86"],
        [0.86, "#ff3d8f"],
        [1, "#ff3d8f"],
      ]);
      const sunX = w * 0.5;
      const sunY = h * 0.6;
      const sunR = 230 * s;
      halo(ctx, sunX, sunY, sunR * 2.4, "255, 70, 150", 0.55);
      const sun = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
      sun.addColorStop(0, "#ffd84a");
      sun.addColorStop(1, "#ff2e97");
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const top = sunY - sunR + (i * sunR) / 6;
        ctx.rect(sunX - sunR, top, sunR * 2, sunR / 6 - i * 1.9 * s);
      }
      ctx.clip();
      ctx.fillStyle = sun;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const far = { base: ground, color: "#3f1263", lit: 0.12, s };
      skyline(ctx, random, w, { ...far, max: 460 * s, min: 230 * s });
      ctx.fillStyle = "rgba(255, 60, 150, 0.16)";
      ctx.fillRect(0, h * 0.5, w, h);
      const near = { base: ground, color: "#150a2b", lit: 0.24, s };
      skyline(ctx, random, w, { ...near, max: 560 * s, min: 160 * s });

      const street = ctx.createLinearGradient(0, ground, 0, h);
      street.addColorStop(0, "#4a1258");
      street.addColorStop(1, "#0a0518");
      ctx.fillStyle = street;
      ctx.fillRect(0, ground, w, h);
      for (const sign of SIGNS) {
        halo(ctx, sign.x * w, h * 0.92, 130 * s, sign.rgb, 0.5);
      }
      // power lines
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2 * s;
      for (const drop of [70, 100, 135]) {
        ctx.beginPath();
        ctx.moveTo(0, h * 0.12 + drop * 0.3 * s);
        ctx.quadraticCurveTo(w * 0.14, h * 0.13 + drop * s, w * 0.3, 0);
        ctx.stroke();
      }
    },
    moving(ctx, time) {
      for (const car of cars) {
        const x = wrap(car.x + time * car.speed, w, 60);
        halo(ctx, x, car.y, 20 * s, car.color, 0.9);
        ctx.fillStyle = `rgba(${car.color}, 0.35)`;
        ctx.fillRect(x, car.y - 1, -Math.sign(car.speed) * 46 * s, 2 * s);
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const [i, sign] of SIGNS.entries()) {
        // One sign flickers now and then; the rest hum gently.
        const faulty = i === 3 && Math.sin(time * 31) > 0.3 && time % 5 < 0.6;
        const power = faulty ? 0.25 : 0.93 + 0.07 * Math.sin(time * 3 + i);
        const size = 40 * s;
        const chars = [...sign.text];
        const x = sign.x * w;
        const y = sign.y * h;
        const bh = chars.length * size * 1.12 + size * 0.5;
        halo(ctx, x, y + bh / 2, bh, sign.rgb, 0.34 * power);
        ctx.fillStyle = "rgba(10, 4, 24, 0.9)";
        ctx.strokeStyle = sign.color;
        ctx.globalAlpha = power;
        ctx.lineWidth = 3 * s;
        ctx.beginPath();
        ctx.roundRect(x - size * 0.78, y, size * 1.56, bh, 8 * s);
        ctx.fill();
        ctx.stroke();
        ctx.font = `700 ${size}px ${SIGN_FONT}`;
        ctx.fillStyle = sign.color;
        for (const [c, char] of chars.entries()) {
          ctx.fillText(char, x, y + size * (0.82 + c * 1.12));
        }
        ctx.globalAlpha = 1;
      }

      // rooftops in front, left and right
      ctx.fillStyle = INK;
      ctx.fillRect(0, h * 0.84, w * 0.17, h);
      ctx.fillRect(0, h * 0.825, w * 0.18, h * 0.02);
      ctx.fillRect(w * 0.86, h * 0.8, w, h);
      ctx.fillRect(w * 0.85, h * 0.785, w, h * 0.02);
      ctx.fillStyle = "rgba(255, 90, 180, 0.8)";
      ctx.fillRect(0, h * 0.825, w * 0.18, 2 * s);
      ctx.fillStyle = "rgba(32, 230, 255, 0.8)";
      ctx.fillRect(w * 0.85, h * 0.785, w, 2 * s);
      const wind = Math.sin(time * 2) + 0.4 * Math.sin(time * 4.3);
      at(ctx, w * 0.09, h * 0.825, 300 * s, () => ronin(ctx, wind));
      at(ctx, w * 0.93, h * 0.785, 125 * s, () => robotCat(ctx, time));

      ctx.strokeStyle = "rgba(175, 215, 255, 0.3)";
      ctx.lineWidth = 1.1 * s;
      ctx.beginPath();
      for (const d of drops) {
        const y = wrap(d.y + time * d.speed, h, 40);
        const x = wrap(d.x - time * d.speed * 0.16, w, 40);
        ctx.moveTo(x, y);
        ctx.lineTo(x - d.length * 0.16, y + d.length);
      }
      ctx.stroke();
    },
  };
};
