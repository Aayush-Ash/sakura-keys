import type { Ctx } from "@/lib/worlds/shared";

/**
 * Draws a character seen mostly from behind, looking out over the world.
 * The top of the head is near y = 0, the feet at y = 1000, centred on x = 0.
 * `wind` swings between about -1 and 1.
 */
export type Figure = (ctx: Ctx, wind: number, time: number) => void;
