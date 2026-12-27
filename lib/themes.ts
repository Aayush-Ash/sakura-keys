export const THEME_IDS = [
  "sakura",
  "moonblade",
  "comet",
  "neon",
  "voyage",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export interface KeyColors {
  cap: string;
  legend: string;
}

/** Colors for the 3D keyboard. Page colors live in globals.css. */
export interface KeyboardPalette {
  accent: KeyColors;
  base: KeyColors;
  /** Second cap color that letter keys fade towards, left to right. */
  baseFade: string;
  case: string;
  /** Underglow, and the ripple when a key is pressed. */
  glow: string;
  /** Tint of the main light. */
  light: string;
  mod: KeyColors;
  /** Halo around the next key to press. */
  next: string;
  novelty: KeyColors;
  /** Tint of the light from behind. */
  rim: string;
}

export interface Theme {
  id: ThemeId;
  japanese: string;
  keyboard: KeyboardPalette;
  name: string;
  /** Three colors for the swatch in the theme picker. */
  swatch: [string, string, string];
}

export const THEMES: Record<ThemeId, Theme> = {
  sakura: {
    id: "sakura",
    name: "Sakura Night",
    japanese: "夜桜",
    swatch: ["#171018", "#ff4f81", "#ecd9b7"],
    keyboard: {
      base: { cap: "#f0dcb8", legend: "#3a2c22" },
      baseFade: "#f3c9c4",
      mod: { cap: "#2b1d2c", legend: "#f3e4ea" },
      accent: { cap: "#ff4f81", legend: "#ffffff" },
      novelty: { cap: "#3d2234", legend: "#ff9dbb" },
      case: "#1a0f18",
      glow: "#ff3c6e",
      next: "#ff9a52",
      light: "#fff1e6",
      rim: "#ff7fa6",
    },
  },
  moonblade: {
    id: "moonblade",
    name: "Moonlit Blade",
    japanese: "月下の刃",
    swatch: ["#12143a", "#a88bff", "#1f8a78"],
    keyboard: {
      base: { cap: "#e4dcf6", legend: "#2b2356" },
      baseFade: "#bfa9ee",
      mod: { cap: "#17685c", legend: "#dcfff5" },
      accent: { cap: "#7c5ce6", legend: "#ffffff" },
      novelty: { cap: "#1b1c48", legend: "#ffe9a8" },
      case: "#11122f",
      glow: "#8f6bff",
      next: "#ffd76a",
      light: "#eef0ff",
      rim: "#8fd8ff",
    },
  },
  comet: {
    id: "comet",
    name: "Comet Twilight",
    japanese: "彗星の空",
    swatch: ["#24347e", "#ff9db0", "#8fe3ff"],
    keyboard: {
      base: { cap: "#f7f1ee", legend: "#2a3a7c" },
      baseFade: "#ffd0c4",
      mod: { cap: "#3b56b4", legend: "#eef4ff" },
      accent: { cap: "#ff7d92", legend: "#ffffff" },
      novelty: { cap: "#1d2a68", legend: "#a5ecff" },
      case: "#1a2456",
      glow: "#5fb4ff",
      next: "#ff8a5c",
      light: "#fff0ea",
      rim: "#ff9dc0",
    },
  },
  neon: {
    id: "neon",
    name: "Neon Ronin",
    japanese: "電脳浪人",
    swatch: ["#0d0820", "#ff2e97", "#20e6ff"],
    keyboard: {
      base: { cap: "#221a3d", legend: "#5cf0ff" },
      baseFade: "#33173f",
      mod: { cap: "#120d24", legend: "#ff6ab8" },
      accent: { cap: "#ffd400", legend: "#1a1028" },
      novelty: { cap: "#c4156c", legend: "#ffffff" },
      case: "#0b0717",
      glow: "#ff2e97",
      next: "#20e6ff",
      light: "#e8e4ff",
      rim: "#20e6ff",
    },
  },
  voyage: {
    id: "voyage",
    name: "Grand Voyage",
    japanese: "大海原",
    swatch: ["#16305e", "#ffc24d", "#e2453c"],
    keyboard: {
      base: { cap: "#fbecc8", legend: "#23365f" },
      baseFade: "#ffd27a",
      mod: { cap: "#1f4a86", legend: "#fff3d6" },
      accent: { cap: "#df4238", legend: "#fff6e0" },
      novelty: { cap: "#7a3d22", legend: "#ffd777" },
      case: "#4a2616",
      glow: "#ffa53d",
      next: "#ff5a3c",
      light: "#fff0d2",
      rim: "#ff9a5c",
    },
  },
};

export const DEFAULT_THEME: ThemeId = "sakura";
export const THEME_STORAGE_KEY = "sakurakeys_theme";

export function isThemeId(value: unknown): value is ThemeId {
  return THEME_IDS.includes(value as ThemeId);
}

/**
 * Runs before first paint so that a saved theme does not flash the default.
 * Built from the constants above so that the two can't drift apart.
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});if(${JSON.stringify(THEME_IDS)}.includes(t))document.documentElement.dataset.theme=t}catch(e){}`;
