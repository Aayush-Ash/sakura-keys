"use client";

import { useEffect, useRef } from "react";
import { comet } from "@/lib/scenes/comet";
import { moonblade } from "@/lib/scenes/moonblade";
import { neon } from "@/lib/scenes/neon";
import type { SceneArt, SceneFactory } from "@/lib/scenes/shared";
import { voyage } from "@/lib/scenes/voyage";
import type { ThemeId } from "@/lib/themes";

type PaintedTheme = Exclude<ThemeId, "sakura">;

const SCENES: Record<PaintedTheme, SceneFactory> = {
  comet,
  moonblade,
  neon,
  voyage,
};
const FRAME_MS = 1000 / 30;
const MAX_PIXEL_RATIO = 1.5;
// A still frame that shows every scene at a good moment.
const POSTER_TIME = 1.2;

export function ThemeBackground({ theme }: { theme: ThemeId }) {
  return (
    <div aria-hidden="true" className="bg-video-wrap">
      {theme === "sakura" ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/bg-poster.jpg"
          preload="auto"
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>
      ) : (
        <PaintedScene key={theme} theme={theme} />
      )}
    </div>
  );
}

function PaintedScene({ theme }: { theme: PaintedTheme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!(canvas && ctx)) {
      return;
    }
    const still = document.createElement("canvas");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let art: SceneArt | null = null;
    let frame = 0;
    let last = 0;

    function draw(time: number) {
      if (ctx && art) {
        ctx.drawImage(still, 0, 0);
        art.moving(ctx, time);
      }
    }
    function layout() {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      const w = Math.round(window.innerWidth * ratio);
      const h = Math.round(window.innerHeight * ratio);
      if (!(canvas && w && h) || (canvas.width === w && canvas.height === h)) {
        return;
      }
      for (const target of [canvas, still]) {
        target.width = w;
        target.height = h;
      }
      const scale = Math.min(Math.max(w / 1600, h / 1000), (w / 1600) * 1.35);
      art = SCENES[theme](w, h, scale);
      const stillCtx = still.getContext("2d");
      if (stillCtx) {
        art.still(stillCtx);
      }
      draw(reducedMotion.matches ? POSTER_TIME : performance.now() / 1000);
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last >= FRAME_MS - 2) {
        last = now;
        draw(now / 1000);
      }
    }
    function applyMotion() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(POSTER_TIME);
      } else {
        frame = requestAnimationFrame(tick);
      }
    }

    layout();
    applyMotion();
    window.addEventListener("resize", layout);
    reducedMotion.addEventListener("change", applyMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", layout);
      reducedMotion.removeEventListener("change", applyMotion);
    };
  }, [theme]);

  return <canvas className="bg-scene" ref={canvasRef} />;
}
