"use client";

import { useEffect, useRef, useState } from "react";
import type { ThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { WORLDS, type WorldId } from "@/lib/worlds";
import { cover, createActor, keepInView } from "@/lib/worlds/actor";

const FRAME_MS = 1000 / 30;
const MAX_PIXEL_RATIO = 1.5;
// A still frame that shows every world at a good moment.
const POSTER_TIME = 5.6;
/** How far the world leans towards the pointer, in screen pixels. */
const LEAN = 9;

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
        <World id={theme} key={theme} />
      )}
    </div>
  );
}

function windAt(time: number) {
  return Math.sin(time * 1.1) * 0.6 + Math.sin(time * 2.7 + 1) * 0.3;
}

function World({ id }: { id: WorldId }) {
  const [ready, setReady] = useState(false);
  const worldRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let current = true;
    const show = () => {
      if (current) {
        setReady(true);
      }
    };
    // Shown either way: without the picture, the moving parts still work.
    imageRef.current?.decode().then(show, show);
    return () => {
      current = false;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const element = worldRef.current;
    const ctx = canvas?.getContext("2d");
    if (!(canvas && ctx && element)) {
      return;
    }
    const world = WORLDS[id]();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let view = cover(1, 1);
    let cast: { draw: ReturnType<typeof createActor>; x: number }[] = [];
    let frame = 0;
    let last = 0;
    const lean = { targetX: 0, targetY: 0, x: 0, y: 0 };

    function draw(time: number) {
      if (!(canvas && ctx)) {
        return;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(view.scale, 0, 0, view.scale, view.left, view.top);
      for (const effect of world.behind) {
        effect(ctx, time);
      }
      const wind = windAt(time);
      for (const actor of cast) {
        // Actors stand closer, so they lean a little further than the world.
        actor.draw(ctx, actor.x + lean.x * 0.5, wind, time);
      }
      for (const effect of world.front) {
        effect(ctx, time);
      }
    }
    function layout() {
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      const w = Math.round((canvas?.clientWidth ?? 0) * ratio);
      const h = Math.round((canvas?.clientHeight ?? 0) * ratio);
      if (!(canvas && w && h) || (canvas.width === w && canvas.height === h)) {
        return;
      }
      canvas.width = w;
      canvas.height = h;
      view = cover(w, h);
      cast = world.actors.map((actor) => ({
        draw: createActor(actor, view.scale),
        x: keepInView(actor.x, w, view.scale),
      }));
      draw(reducedMotion.matches ? POSTER_TIME : performance.now() / 1000);
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS - 2) {
        return;
      }
      last = now;
      lean.x += (lean.targetX - lean.x) * 0.06;
      lean.y += (lean.targetY - lean.y) * 0.06;
      if (element) {
        element.style.transform = `translate(${lean.x.toFixed(2)}px, ${lean.y.toFixed(2)}px)`;
      }
      draw(now / 1000);
    }
    function follow(e: PointerEvent) {
      if (e.pointerType === "mouse") {
        lean.targetX = (0.5 - e.clientX / window.innerWidth) * 2 * LEAN;
        lean.targetY = (0.5 - e.clientY / window.innerHeight) * 2 * LEAN;
      }
    }
    function applyMotion() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        lean.x = 0;
        lean.y = 0;
        if (element) {
          element.style.transform = "";
        }
        draw(POSTER_TIME);
      } else {
        frame = requestAnimationFrame(tick);
      }
    }

    layout();
    applyMotion();
    window.addEventListener("resize", layout);
    window.addEventListener("pointermove", follow, { passive: true });
    reducedMotion.addEventListener("change", applyMotion);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", layout);
      window.removeEventListener("pointermove", follow);
      reducedMotion.removeEventListener("change", applyMotion);
    };
  }, [id]);

  return (
    <div className={cn("bg-world", ready && "ready")} ref={worldRef}>
      {/* biome-ignore lint/performance/noImgElement: already sized and compressed, and srcSet picks the width */}
      <img
        alt=""
        decoding="async"
        fetchPriority="high"
        height={1440}
        ref={imageRef}
        sizes="max(100vw, 178vh)"
        src={`/worlds/${id}-1920.webp`}
        srcSet={`/worlds/${id}-1280.webp 1280w, /worlds/${id}-1920.webp 1920w, /worlds/${id}-2560.webp 2560w`}
        width={2560}
      />
      <canvas ref={canvasRef} />
    </div>
  );
}
