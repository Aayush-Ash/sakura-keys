import type { ThemeId } from "@/lib/themes";
import { THEMES } from "@/lib/themes";

/** Confetti in the theme's colors. Loaded only when there is a result. */
export async function celebrate(theme: ThemeId, big: boolean) {
  const { default: confetti } = await import("canvas-confetti");
  const { accent, base, next } = THEMES[theme].keyboard;
  const options = {
    colors: [accent.cap, base.cap, next, ...THEMES[theme].swatch.slice(1)],
    disableForReducedMotion: true,
    scalar: 0.9,
    ticks: 160,
  };
  if (!big) {
    confetti({
      ...options,
      origin: { y: 0.42 },
      particleCount: 36,
      spread: 90,
      startVelocity: 24,
    });
    return;
  }
  for (const side of [0, 1]) {
    confetti({
      ...options,
      angle: side ? 120 : 60,
      origin: { x: side, y: 0.62 },
      particleCount: 90,
      spread: 62,
      startVelocity: 58,
    });
  }
}
