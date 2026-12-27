import {
  LAYOUT_ROWS,
  LAYOUT_WIDTH,
  PLACED_KEYS,
  type PlacedKey,
} from "@/lib/keyboard-layout";
import type { KeyboardPalette, ThemeId } from "@/lib/themes";

type Ctx = CanvasRenderingContext2D;

/** Texture pixels per key unit. 16.25u stays inside a 4096px texture. */
const UNIT = 252;
const LEGEND_FONT =
  '"Segoe UI", system-ui, -apple-system, Roboto, "Noto Sans", sans-serif';

// ---- emblems: drawn around (0, 0), about 1 unit across ----

function blossom(ctx: Ctx) {
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-0.32, -0.16, -0.22, -0.5, -0.06, -0.48);
    ctx.lineTo(0, -0.41);
    ctx.lineTo(0.06, -0.48);
    ctx.bezierCurveTo(0.22, -0.5, 0.32, -0.16, 0, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(0, 0, 0.07, 0, Math.PI * 2);
  ctx.fill();
}

function crescent(ctx: Ctx) {
  ctx.rotate(-0.4);
  ctx.beginPath();
  ctx.arc(0, 0, 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(0.2, -0.06, 0.35, 0, Math.PI * 2);
  ctx.fill();
}

function comet(ctx: Ctx) {
  ctx.rotate(Math.PI / 4);
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.moveTo(-0.12, 0.1);
  ctx.lineTo(0, -0.68);
  ctx.lineTo(0.12, 0.1);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.translate(0, 0.2);
  ctx.beginPath();
  ctx.moveTo(0, -0.4);
  for (let i = 1; i <= 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.quadraticCurveTo(0, 0, Math.sin(a) * 0.4, -Math.cos(a) * 0.4);
  }
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 0.13, 0, Math.PI * 2);
  ctx.fill();
}

function bolt(ctx: Ctx) {
  ctx.beginPath();
  ctx.moveTo(0.12, -0.5);
  ctx.lineTo(-0.28, 0.08);
  ctx.lineTo(-0.03, 0.08);
  ctx.lineTo(-0.12, 0.5);
  ctx.lineTo(0.28, -0.1);
  ctx.lineTo(0.03, -0.1);
  ctx.closePath();
  ctx.fill();
}

function anchor(ctx: Ctx) {
  ctx.lineWidth = 0.1;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, -0.34, 0.1, 0, Math.PI * 2);
  ctx.moveTo(0, -0.24);
  ctx.lineTo(0, 0.42);
  ctx.moveTo(-0.2, -0.1);
  ctx.lineTo(0.2, -0.1);
  ctx.moveTo(-0.36, 0.1);
  ctx.quadraticCurveTo(-0.3, 0.42, 0, 0.43);
  ctx.quadraticCurveTo(0.3, 0.42, 0.36, 0.1);
  ctx.stroke();
}

function paperKite(ctx: Ctx) {
  ctx.rotate(0.35);
  ctx.beginPath();
  ctx.moveTo(0, -0.5);
  ctx.lineTo(0.3, -0.12);
  ctx.lineTo(0, 0.28);
  ctx.lineTo(-0.3, -0.12);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 0.05;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0.28);
  ctx.quadraticCurveTo(0.14, 0.38, 0, 0.46);
  ctx.quadraticCurveTo(-0.1, 0.52, 0.02, 0.6);
  ctx.stroke();
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 0.035;
  ctx.beginPath();
  ctx.moveTo(0, -0.5);
  ctx.lineTo(0, 0.28);
  ctx.moveTo(-0.3, -0.12);
  ctx.lineTo(0.3, -0.12);
  ctx.stroke();
}

function ringedPlanet(ctx: Ctx) {
  ctx.rotate(-0.4);
  ctx.beginPath();
  ctx.arc(0, 0, 0.27, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 0.15;
  ctx.beginPath();
  ctx.ellipse(0, 0, 0.45, 0.12, 0, 0, Math.PI);
  ctx.stroke();
  ctx.globalCompositeOperation = "source-over";
  ctx.lineWidth = 0.065;
  ctx.beginPath();
  ctx.ellipse(0, 0, 0.45, 0.12, 0, -0.55, Math.PI + 0.55);
  ctx.stroke();
}

function windCurl(ctx: Ctx) {
  ctx.lineWidth = 0.095;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-0.45, -0.1);
  ctx.lineTo(0.14, -0.1);
  ctx.arc(0.14, -0.26, 0.16, Math.PI / 2, -Math.PI * 0.85, true);
  ctx.moveTo(-0.32, 0.1);
  ctx.lineTo(0.28, 0.1);
  ctx.arc(0.28, 0.25, 0.15, -Math.PI / 2, Math.PI * 0.85);
  ctx.moveTo(-0.45, 0.3);
  ctx.lineTo(-0.06, 0.3);
  ctx.stroke();
}

function paperLantern(ctx: Ctx) {
  ctx.beginPath();
  ctx.ellipse(0, 0, 0.34, 0.33, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-0.16, -0.44, 0.32, 0.12);
  ctx.fillRect(-0.16, 0.32, 0.32, 0.12);
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 0.04;
  ctx.beginPath();
  for (const y of [-0.15, 0, 0.15]) {
    ctx.moveTo(-0.4, y);
    ctx.lineTo(0.4, y);
  }
  ctx.stroke();
}

const EMBLEMS: Record<ThemeId, (ctx: Ctx) => void> = {
  sakura: blossom,
  moonblade: crescent,
  comet,
  neon: bolt,
  voyage: anchor,
  kite: paperKite,
  horizon: ringedPlanet,
  canyon: windCurl,
  tide: paperLantern,
};

const EMBLEM_PX = 160;

/** Emblems cut holes, so each is drawn on its own canvas before use. */
export function createEmblem(theme: ThemeId, color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = EMBLEM_PX;
  canvas.height = EMBLEM_PX;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.translate(EMBLEM_PX / 2, EMBLEM_PX / 2);
    ctx.scale(EMBLEM_PX * 0.8, EMBLEM_PX * 0.8);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    EMBLEMS[theme](ctx);
  }
  return canvas;
}

// ---- spacebar pictures: each fills a w x h box from (0, 0) ----

function fillGradient(ctx: Ctx, w: number, h: number, stops: string[]) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [i, color] of stops.entries()) {
    g.addColorStop(i / (stops.length - 1), color);
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function disc(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function polygon(ctx: Ctx, color: string, points: [number, number][]) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const [x, y] of points) {
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

/** Repeatable scatter, so the art is the same on every visit. */
function scatter(
  count: number,
  draw: (a: number, b: number, c: number) => void
) {
  for (let i = 1; i <= count; i++) {
    draw((i * 0.618_034) % 1, (i * 0.754_878) % 1, (i * 0.569_84) % 1);
  }
}

function fujiSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#3a1b33", "#8a2f58", "#d8688a", "#f8b8c6"]);
  disc(ctx, w * 0.68, h * 0.42, h * 0.16, "#ffe3d0");
  polygon(ctx, "#4b2c4c", [
    [w * 0.26, h],
    [w * 0.46, h * 0.3],
    [w * 0.54, h * 0.3],
    [w * 0.74, h],
  ]);
  polygon(ctx, "#fff4f6", [
    [w * 0.417, h * 0.45],
    [w * 0.46, h * 0.3],
    [w * 0.54, h * 0.3],
    [w * 0.583, h * 0.45],
    [w * 0.545, h * 0.41],
    [w * 0.52, h * 0.5],
    [w * 0.49, h * 0.41],
    [w * 0.455, h * 0.49],
  ]);
  scatter(26, (a, b, c) => {
    ctx.save();
    ctx.translate(a * w, b * h);
    ctx.rotate(c * 6);
    ctx.fillStyle = "rgba(255, 214, 226, 0.85)";
    ctx.beginPath();
    ctx.ellipse(0, 0, h * 0.045, h * 0.022, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function moonSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#0f1238", "#2b2a72", "#6a55b8"]);
  disc(ctx, w * 0.5, h * 0.5, h * 0.32, "rgba(255, 236, 180, 0.18)");
  disc(ctx, w * 0.5, h * 0.5, h * 0.24, "#ffeebc");
  // One clean sword stroke across the moon.
  ctx.fillStyle = "#e9fbff";
  ctx.beginPath();
  ctx.moveTo(w * 0.2, h * 0.76);
  ctx.quadraticCurveTo(w * 0.52, h * 0.56, w * 0.8, h * 0.2);
  ctx.quadraticCurveTo(w * 0.54, h * 0.64, w * 0.2, h * 0.76);
  ctx.fill();
  const cell = h / 5;
  for (let col = 0; col * cell < w; col++) {
    const fromEdge = Math.min(col * cell, w - col * cell) / w;
    ctx.fillStyle = `rgba(41, 180, 154, ${Math.max(0, 0.85 - fromEdge * 4.6)})`;
    for (let row = col % 2; row < 5; row += 2) {
      ctx.fillRect(col * cell, row * cell, cell, cell);
    }
  }
}

function cometSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#1b2c78", "#5a63bd", "#e893b4", "#ffcfa8"]);
  scatter(46, (a, b, c) => {
    disc(ctx, a * w, b * h * 0.6, 1 + c * 3, "rgba(255, 255, 255, 0.85)");
  });
  const tail = ctx.createLinearGradient(w * 0.32, 0, w * 0.78, 0);
  tail.addColorStop(0, "#ffffff");
  tail.addColorStop(0.3, "rgba(150, 232, 255, 0.8)");
  tail.addColorStop(1, "rgba(255, 170, 210, 0)");
  ctx.fillStyle = tail;
  ctx.beginPath();
  ctx.moveTo(w * 0.32, h * 0.66);
  ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.8, h * 0.12);
  ctx.quadraticCurveTo(w * 0.56, h * 0.62, w * 0.32, h * 0.72);
  ctx.fill();
  disc(ctx, w * 0.32, h * 0.69, h * 0.05, "#ffffff");
}

function neonSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#0d0722", "#3a0d55", "#ff2e97"]);
  const sunR = h * 0.36;
  disc(ctx, w * 0.5, h * 0.62, sunR, "#ffd400");
  ctx.fillStyle = "#8a1a78";
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(w * 0.5 - sunR, h * (0.62 + i * 0.09), sunR * 2, h * 0.028);
  }
  let x = 0;
  scatter(40, (a, b, c) => {
    const bw = h * (0.12 + a * 0.2);
    const near = Math.abs(x + bw / 2 - w / 2) / (w / 2);
    const bh = h * (0.12 + b * 0.32) * (0.35 + near);
    ctx.fillStyle = "#0a0518";
    ctx.fillRect(x, h - bh, bw, bh);
    ctx.fillStyle = c > 0.5 ? "#20e6ff" : "#ff6ab8";
    ctx.fillRect(x + bw * 0.3, h - bh * 0.7, bw * 0.16, h * 0.035);
    x += bw + 2;
  });
}

function voyageSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#d8513f", "#ff9a4d", "#ffd98a"]);
  disc(ctx, w * 0.5, h * 0.5, h * 0.27, "#fff3c4");
  const colors = ["#3f8fc0", "#256ba6", "#174a80"];
  for (const [i, color] of colors.entries()) {
    const y = h * (0.52 + i * 0.16);
    const r = h * 0.13;
    for (let x = (i % 2) * r - r; x < w + r; x += r * 2) {
      disc(ctx, x, y + r, r * 1.04, "#fff6df");
      disc(ctx, x, y + r, r * 0.84, color);
    }
    ctx.fillStyle = color;
    ctx.fillRect(0, y + r, w, h);
  }
}

function kiteSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#5f9cc8", "#f6d49a", "#ffb46e"]);
  let x = -h * 0.1;
  scatter(30, (a, b) => {
    const rw = h * (0.34 + a * 0.3);
    const top = h * (0.62 + b * 0.16);
    ctx.fillStyle = "#f3dcb4";
    ctx.fillRect(x + rw * 0.08, top + h * 0.14, rw * 0.84, h);
    polygon(ctx, a > 0.5 ? "#a8432e" : "#c05a38", [
      [x, top + h * 0.17],
      [x + rw * 0.24, top],
      [x + rw * 0.76, top],
      [x + rw, top + h * 0.17],
    ]);
    x += rw * 0.94;
  });
  for (const [kx, ky, size, color] of [
    [0.24, 0.32, 0.14, "#d0603c"],
    [0.5, 0.26, 0.18, "#fff6e2"],
    [0.77, 0.34, 0.13, "#3f78ac"],
  ] as const) {
    const s = h * size;
    polygon(ctx, color, [
      [w * kx, h * ky - s * 1.2],
      [w * kx + s, h * ky - s * 0.1],
      [w * kx, h * ky + s * 1.2],
      [w * kx - s, h * ky - s * 0.1],
    ]);
  }
}

function horizonSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#0a0722", "#2a1c72", "#7a62e0"]);
  scatter(60, (a, b, c) => {
    disc(ctx, a * w, b * h, 0.8 + c * 2.6, "rgba(240, 234, 255, 0.85)");
  });
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-0.16);
  for (const [r, alpha] of [
    [0.5, 0.25],
    [0.42, 0.6],
    [0.36, 1],
  ] as const) {
    disc(ctx, 0, 0, h * r * 0.9, `rgba(244, 238, 255, ${alpha * 0.5})`);
  }
  disc(ctx, 0, 0, h * 0.27, "#06041a");
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.ellipse(0, h * 0.03, w * 0.3, h * 0.035, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function canyonSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, ["#1f7f92", "#7cc8cc", "#ffe2b0"]);
  disc(ctx, w * 0.62, h * 0.36, h * 0.15, "#fff8e0");
  for (const [layer, color] of ["#e0a06a", "#c97844", "#a4552e"].entries()) {
    const step = h * (0.7 + layer * 0.3);
    for (let i = -1; i * step < w; i++) {
      const lift = ((i * 7 + layer * 3) % 5) * 0.045;
      const top = h * (0.46 + layer * 0.15 - lift);
      const x = i * step + layer * h * 0.24;
      polygon(ctx, color, [
        [x, h],
        [x + step * 0.1, top],
        [x + step * 0.62, top],
        [x + step * 0.74, h],
      ]);
    }
  }
}

function tideSpace(ctx: Ctx, w: number, h: number) {
  fillGradient(ctx, w, h, [
    "#4a4590",
    "#c088b8",
    "#ffc6a0",
    "#5a5aa8",
    "#34386e",
  ]);
  scatter(34, (a, b, c) => {
    const y = h * (0.56 + b * 0.38);
    const r = h * (0.025 + (y / h) * 0.05);
    disc(ctx, a * w, y, r * 2.4, "rgba(255, 180, 92, 0.22)");
    ctx.fillStyle = c > 0.5 ? "#ffd592" : "#ffb45c";
    ctx.fillRect(a * w - r * 0.8, y - r, r * 1.6, r * 2);
    ctx.fillStyle = "rgba(255, 190, 110, 0.4)";
    ctx.fillRect(a * w - r * 0.5, y + r * 1.4, r, r * 1.8);
  });
  polygon(ctx, "#2a2858", [
    [w * 0.42, h * 0.5],
    [w * 0.58, h * 0.5],
    [w * 0.55, h * 0.6],
    [w * 0.45, h * 0.6],
  ]);
  polygon(ctx, "#fff0d8", [
    [w * 0.495, h * 0.12],
    [w * 0.495, h * 0.47],
    [w * 0.43, h * 0.44],
  ]);
}

const SPACE_ART: Record<ThemeId, (ctx: Ctx, w: number, h: number) => void> = {
  sakura: fujiSpace,
  moonblade: moonSpace,
  comet: cometSpace,
  neon: neonSpace,
  voyage: voyageSpace,
  kite: kiteSpace,
  horizon: horizonSpace,
  canyon: canyonSpace,
  tide: tideSpace,
};

// ---- the full sheet of keycaps ----

function drawLegend(
  ctx: Ctx,
  key: PlacedKey,
  palette: KeyboardPalette,
  emblem: HTMLCanvasElement
) {
  const w = key.width * UNIT;
  const middle = UNIT * 0.5;
  if (key.variant === "novelty") {
    const size = UNIT * 0.56;
    ctx.drawImage(emblem, w / 2 - size / 2, middle - size / 2, size, size);
    return;
  }
  const colors = key.variant === "space" ? palette.base : palette[key.variant];
  ctx.fillStyle = colors.legend;
  ctx.textBaseline = "middle";
  if (key.label.length > 1) {
    const left = key.width >= 1.5;
    const size = key.width >= 1.25 ? 0.23 : 0.19;
    ctx.font = `600 ${UNIT * size}px ${LEGEND_FONT}`;
    ctx.textAlign = left ? "left" : "center";
    ctx.fillText(key.label, left ? UNIT * 0.25 : w / 2, middle);
    if (key.emblem) {
      const s = UNIT * 0.3;
      ctx.globalAlpha = 0.85;
      ctx.drawImage(emblem, w - UNIT * 0.25 - s, middle - s / 2, s, s);
      ctx.globalAlpha = 1;
    }
    return;
  }
  ctx.textAlign = "center";
  if (key.shifted) {
    ctx.font = `700 ${UNIT * 0.3}px ${LEGEND_FONT}`;
    ctx.fillText(key.label, w / 2, UNIT * 0.64);
    ctx.font = `700 ${UNIT * 0.23}px ${LEGEND_FONT}`;
    ctx.fillText(key.shifted, w / 2, UNIT * 0.36);
    return;
  }
  ctx.font = `700 ${UNIT * 0.36}px ${LEGEND_FONT}`;
  ctx.fillText(key.label, w / 2, middle);
}

/**
 * Paints every keycap onto one sheet, laid out like the real keyboard. The 3D
 * caps read it from straight above, so pictures wrap down their sides.
 */
export function paintKeycaps(
  canvas: HTMLCanvasElement,
  theme: ThemeId,
  palette: KeyboardPalette
) {
  canvas.width = Math.round(LAYOUT_WIDTH * UNIT);
  canvas.height = LAYOUT_ROWS * UNIT;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }
  const fade = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  fade.addColorStop(0.2, palette.base.cap);
  fade.addColorStop(0.85, palette.baseFade);
  const emblems = {
    mod: createEmblem(theme, palette.mod.legend),
    novelty: createEmblem(theme, palette.novelty.legend),
  };

  for (const key of PLACED_KEYS) {
    const x = key.x * UNIT;
    const y = key.row * UNIT;
    const w = key.width * UNIT;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, UNIT);
    ctx.clip();
    if (key.variant === "space") {
      ctx.translate(x, y);
      SPACE_ART[theme](ctx, w, UNIT);
    } else {
      ctx.fillStyle = key.variant === "base" ? fade : palette[key.variant].cap;
      ctx.fillRect(x, y, w, UNIT);
      ctx.translate(x, y);
      drawLegend(
        ctx,
        key,
        palette,
        key.variant === "novelty" ? emblems.novelty : emblems.mod
      );
    }
    ctx.restore();
  }
}
