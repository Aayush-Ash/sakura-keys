export const THEME_IDS = [
  "sakura",
  "moonblade",
  "comet",
  "neon",
  "voyage",
  "kite",
  "horizon",
  "canyon",
  "tide",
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
  /** Shown with a result. Always kind, whatever the score. */
  cheers: [string, string, string];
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
    cheers: [
      "Spring looks good on your fingers.",
      "Every petal starts as a keystroke. Beautiful run.",
      "The whole village heard that rhythm.",
    ],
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
    cheers: [
      "Akari lowers her lantern and bows. Well fought.",
      "One breath, one stroke, one clean line.",
      "Even the fox stopped to watch.",
    ],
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
    cheers: [
      "Hoshi made a wish on that run.",
      "Some nights you remember. This is one of them.",
      "You were brighter than the comet for a moment there.",
    ],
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
    cheers: [
      "Kage tips the hat. Clean work.",
      "The whole city runs on hands like yours.",
      "Rain, neon, and not one wasted move.",
    ],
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
    cheers: [
      "Captain Mio marks this spot on the map.",
      "Fair winds. The crew is cheering.",
      "The horizon just got closer.",
    ],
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
  kite: {
    id: "kite",
    cheers: [
      "Wren says that letter arrived early.",
      "You caught the wind that time.",
      "All the kites are up for you.",
    ],
    name: "Kite Town",
    japanese: "凧の町",
    swatch: ["#a8432e", "#ffcf80", "#4f86b8"],
    keyboard: {
      base: { cap: "#f8ecd2", legend: "#55291b" },
      baseFade: "#f2c795",
      mod: { cap: "#8f3c28", legend: "#ffeed2" },
      accent: { cap: "#4f86b8", legend: "#ffffff" },
      novelty: { cap: "#d99a34", legend: "#4a2012" },
      case: "#3a1c12",
      glow: "#ff9a4d",
      next: "#5fc3ff",
      light: "#fff0d8",
      rim: "#ffc27a",
    },
  },
  horizon: {
    id: "horizon",
    cheers: [
      "Io moves a planet in your honor.",
      "That was calm all the way through.",
      "Even gravity held its breath.",
    ],
    name: "Quiet Horizon",
    japanese: "静寂の彼方",
    swatch: ["#0c0926", "#8a6cff", "#f4eeff"],
    keyboard: {
      base: { cap: "#ece8fb", legend: "#2a2160" },
      baseFade: "#b3a3f0",
      mod: { cap: "#1c154c", legend: "#d9ceff" },
      accent: { cap: "#7a5cf0", legend: "#ffffff" },
      novelty: { cap: "#0d0a26", legend: "#ffd98a" },
      case: "#0b0820",
      glow: "#8a6cff",
      next: "#ffd98a",
      light: "#f3eeff",
      rim: "#b6c8ff",
    },
  },
  canyon: {
    id: "canyon",
    cheers: [
      "Ren feels the wind change. That was you.",
      "Strong today, stronger tomorrow.",
      "Your echo is still going round the canyon.",
    ],
    name: "Sky Canyon",
    japanese: "天空の峡谷",
    swatch: ["#1f7f92", "#ffd08a", "#d8743a"],
    keyboard: {
      base: { cap: "#f6ead0", legend: "#1f4a50" },
      baseFade: "#e8c08c",
      mod: { cap: "#237174", legend: "#f0fffb" },
      accent: { cap: "#d8692e", legend: "#fff6e6" },
      novelty: { cap: "#174850", legend: "#ffd873" },
      case: "#14383e",
      glow: "#3fc4b8",
      next: "#ff8a3c",
      light: "#fff6e0",
      rim: "#7fe0e6",
    },
  },
  tide: {
    id: "tide",
    cheers: [
      "Umi lights a lantern for this one.",
      "Pon is glowing. So should you.",
      "The tide came in just to listen.",
    ],
    name: "Lantern Tide",
    japanese: "灯りの潮",
    swatch: ["#4a4590", "#f4b7c8", "#ffb45c"],
    keyboard: {
      base: { cap: "#fdf1e4", legend: "#35366e" },
      baseFade: "#d8c3f0",
      mod: { cap: "#3c4e94", legend: "#fff2dc" },
      accent: { cap: "#ee7f5c", legend: "#fff8ee" },
      novelty: { cap: "#262456", legend: "#ffcf80" },
      case: "#1c1b42",
      glow: "#ffab5c",
      next: "#ff7d6a",
      light: "#fff0e6",
      rim: "#c9a8ff",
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
