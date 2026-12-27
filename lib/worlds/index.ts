import type { ThemeId } from "@/lib/themes";
import {
  birds,
  breeze,
  type Effect,
  glitter,
  kites,
  motes,
  petals,
  rain,
  shootingStars,
  signGlow,
  smoke,
  starfall,
  twinkle,
} from "@/lib/worlds/effects";
import {
  akari,
  fox,
  hoshi,
  kage,
  mio,
  robotCat,
  telescope,
} from "@/lib/worlds/figures/heroes";
import { io, pon, ren, umi, wren } from "@/lib/worlds/figures/travelers";
import type { Figure } from "@/lib/worlds/figures/types";

export type WorldId = Exclude<ThemeId, "sakura">;

export interface Actor {
  figure: Figure;
  /** Color of the grass around the feet, for actors that stand on some. */
  grass?: string;
  /** Height in picture pixels. */
  height: number;
  /** A lamp or blade that lights the air, in the figure's own coordinates. */
  lamp?: { alpha: number; r: number; rgb: string; x: number; y: number };
  mirror?: boolean;
  /** Light along one edge, and the direction it comes from. */
  rim: { color: string; x: number; y: number };
  /** Laid over the figure so that it sits in the scene's light. */
  shade: string;
  /** Where the feet are. */
  x: number;
  y: number;
}

export interface World {
  actors: Actor[];
  /** Drawn over the picture, behind the actors. */
  behind: Effect[];
  front: Effect[];
}

/** The pictures live in public/worlds; everything here moves on top of them. */
export const WORLDS: Record<WorldId, () => World> = {
  moonblade: () => ({
    actors: [
      {
        figure: akari,
        grass: "#0b1420",
        height: 300,
        lamp: { alpha: 0.8, r: 420, rgb: "255, 176, 84", x: 250, y: 610 },
        rim: { color: "#cfe0ff", x: 1, y: -0.7 },
        shade: "rgba(12, 18, 58, 0.36)",
        x: 176,
        y: 812,
      },
      {
        figure: fox,
        grass: "#0b1420",
        height: 118,
        rim: { color: "#e6f0ff", x: 0.4, y: -1 },
        shade: "rgba(20, 28, 80, 0.34)",
        x: 1752,
        y: 806,
      },
    ],
    behind: [
      twinkle(26, 300, 11),
      motes(
        "190, 255, 170",
        24,
        { bottom: 960, left: 60, right: 1860, top: 560 },
        5
      ),
    ],
    front: [petals(["#a88be8", "#c9b2ff", "#7f66cf"], 34, 21)],
  }),
  comet: () => ({
    actors: [
      {
        figure: telescope,
        grass: "#121a18",
        height: 210,
        rim: { color: "#bfe9ff", x: 0.8, y: -1 },
        shade: "rgba(34, 18, 66, 0.42)",
        x: 128,
        y: 806,
      },
      {
        figure: hoshi,
        grass: "#121a18",
        height: 290,
        rim: { color: "#c6ecff", x: -1, y: -0.8 },
        shade: "rgba(40, 18, 74, 0.34)",
        x: 1788,
        y: 808,
      },
    ],
    behind: [
      twinkle(48, 330, 31),
      shootingStars(5.3, 330),
      glitter(
        "255, 214, 170",
        46,
        { bottom: 960, left: 300, right: 1620, top: 790 },
        9
      ),
    ],
    front: [
      motes(
        "170, 225, 255",
        16,
        { bottom: 960, left: 40, right: 1880, top: 620 },
        14,
        9
      ),
    ],
  }),
  neon: () => ({
    actors: [
      {
        figure: kage,
        height: 310,
        lamp: { alpha: 0.5, r: 300, rgb: "32, 230, 255", x: 330, y: 720 },
        rim: { color: "#ff6ab8", x: 1, y: -0.5 },
        shade: "rgba(16, 4, 38, 0.3)",
        x: 172,
        y: 868,
      },
      {
        figure: robotCat,
        height: 124,
        rim: { color: "#5cf0ff", x: -1, y: -0.6 },
        shade: "rgba(10, 6, 34, 0.24)",
        x: 1742,
        y: 868,
      },
    ],
    behind: [
      signGlow([
        { r: 190, rgb: "255, 46, 151", x: 340, y: 320 },
        { r: 170, rgb: "32, 230, 255", x: 150, y: 550 },
        { r: 210, rgb: "255, 214, 40", x: 1680, y: 460 },
        { r: 130, rgb: "32, 230, 255", x: 1532, y: 690 },
      ]),
    ],
    front: [rain(170, 41)],
  }),
  voyage: () => ({
    actors: [
      {
        figure: mio,
        grass: "#17170c",
        height: 300,
        rim: { color: "#ffc067", x: -1, y: -0.4 },
        shade: "rgba(58, 18, 26, 0.36)",
        x: 1782,
        y: 812,
      },
    ],
    behind: [
      birds("rgba(64, 26, 34, 0.85)", 9, { bottom: 430, top: 130 }, 17, 7),
      glitter(
        "255, 240, 176",
        60,
        { bottom: 1050, left: 880, right: 1040, top: 712 },
        17
      ),
      glitter(
        "255, 190, 120",
        46,
        { bottom: 1050, left: 460, right: 1560, top: 716 },
        23
      ),
    ],
    front: [
      motes(
        "255, 206, 130",
        14,
        { bottom: 1000, left: 0, right: 1920, top: 420 },
        8,
        7
      ),
    ],
  }),
  kite: () => ({
    actors: [
      {
        figure: wren,
        height: 286,
        rim: { color: "#ffe2a4", x: 1, y: -1 },
        shade: "rgba(74, 28, 16, 0.26)",
        x: 178,
        y: 822,
      },
    ],
    behind: [
      smoke([
        [540, 690],
        [1084, 680],
        [1420, 690],
      ]),
      birds("rgba(74, 36, 24, 0.7)", 7, { bottom: 330, top: 110 }, 13, 19),
      kites([
        { anchorX: 1500, size: 38, x: 1560, y: 230 },
        { anchorX: 1700, size: 27, x: 1790, y: 380 },
        { anchorX: 700, size: 22, x: 800, y: 150 },
      ]),
    ],
    front: [
      motes(
        "255, 224, 160",
        26,
        { bottom: 1000, left: 0, right: 1920, top: 300 },
        12,
        10
      ),
    ],
  }),
  horizon: () => ({
    actors: [
      {
        figure: io,
        height: 330,
        lamp: { alpha: 0.35, r: 560, rgb: "120, 120, 255", x: 0, y: 520 },
        mirror: true,
        rim: { color: "#f1eaff", x: 1, y: -0.8 },
        shade: "rgba(14, 6, 50, 0.14)",
        x: 196,
        y: 850,
      },
    ],
    behind: [
      twinkle(40, 640, 51, "225, 215, 255"),
      starfall(960, 236, 90, 61),
      shootingStars(7.1, 420),
    ],
    front: [
      motes(
        "190, 160, 255",
        30,
        { bottom: 1040, left: 0, right: 1920, top: 420 },
        18,
        16
      ),
    ],
  }),
  canyon: () => ({
    actors: [
      {
        figure: ren,
        grass: "#2c3b14",
        height: 296,
        rim: { color: "#fff4d6", x: 1, y: -1 },
        shade: "rgba(24, 30, 40, 0.16)",
        x: 140,
        y: 812,
      },
    ],
    behind: [
      birds("rgba(38, 32, 34, 0.85)", 5, { bottom: 330, top: 120 }, 22, 3),
      breeze([
        { speed: 210, y: 420 },
        { speed: 170, y: 250 },
        { speed: 260, y: 640 },
      ]),
    ],
    front: [petals(["#d8c06a", "#7fa04a", "#f1ead9"], 18, 27)],
  }),
  tide: () => ({
    actors: [
      {
        figure: pon,
        height: 104,
        lamp: { alpha: 0.85, r: 1500, rgb: "255, 176, 92", x: 0, y: 480 },
        rim: { color: "#fff3cf", x: 0, y: 0 },
        shade: "rgba(0, 0, 0, 0)",
        x: 214,
        y: 700,
      },
      {
        figure: umi,
        height: 286,
        rim: { color: "#ffd9ec", x: -1, y: -0.7 },
        shade: "rgba(42, 26, 74, 0.26)",
        x: 1728,
        y: 846,
      },
    ],
    behind: [
      glitter(
        "255, 196, 120",
        54,
        { bottom: 960, left: 420, right: 1500, top: 720 },
        29
      ),
      birds("rgba(70, 56, 100, 0.7)", 6, { bottom: 480, top: 230 }, 13, 13),
    ],
    front: [
      motes(
        "255, 186, 106",
        26,
        { bottom: 960, left: 60, right: 1860, top: 160 },
        33,
        15
      ),
    ],
  }),
};
