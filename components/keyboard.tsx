"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardScene } from "@/lib/keyboard-3d/scene";
import { KEYBOARD_ROWS, type KeySpec } from "@/lib/keyboard-layout";
import type { ThemeId } from "@/lib/themes";
import { useKeyboard3dPreference } from "@/lib/use-preferences";
import { cn } from "@/lib/utils";

const KEY_PX = 46;
const GAP_PX = 6;
// Matches the breakpoint in globals.css that hides the keyboard on phones.
const VISIBLE_QUERY = "(min-width: 641px)";

interface KeyboardProps {
  nextKeys: readonly string[];
  pressedKeys: ReadonlySet<string>;
  theme: ThemeId;
}

interface Keyboard3dProps extends KeyboardProps {
  onUnavailable: () => void;
}

export function Keyboard(props: KeyboardProps) {
  const { enabled } = useKeyboard3dPreference();
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div aria-hidden="true" className="kb-wrap">
      {enabled && !unavailable ? (
        <Keyboard3d {...props} onUnavailable={() => setUnavailable(true)} />
      ) : (
        <FlatKeyboard {...props} />
      )}
    </div>
  );
}

function Keyboard3d({
  nextKeys,
  onUnavailable,
  pressedKeys,
  theme,
}: Keyboard3dProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onUnavailableRef = useRef(onUnavailable);
  const [scene, setScene] = useState<KeyboardScene | null>(null);

  useEffect(() => {
    onUnavailableRef.current = onUnavailable;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const visible = window.matchMedia(VISIBLE_QUERY);
    let cancelled = false;
    let started = false;
    let created: KeyboardScene | null = null;

    // three.js is large, so load it only where the keyboard is shown.
    async function start() {
      if (started || !visible.matches) {
        return;
      }
      started = true;
      try {
        const module = await import("@/lib/keyboard-3d/scene");
        if (!cancelled && canvas) {
          created = new module.KeyboardScene(canvas);
          setScene(created);
        }
      } catch {
        // No WebGL, or the chunk failed to load: show the flat keyboard.
        if (!cancelled) {
          onUnavailableRef.current();
        }
      }
    }
    function onContextLost() {
      if (!cancelled) {
        onUnavailableRef.current();
      }
    }

    start();
    visible.addEventListener("change", start);
    canvas.addEventListener("webglcontextlost", onContextLost);
    return () => {
      cancelled = true;
      visible.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      created?.dispose();
      setScene(null);
    };
  }, []);

  useEffect(() => scene?.setTheme(theme), [scene, theme]);
  useEffect(() => scene?.setPressed(pressedKeys), [scene, pressedKeys]);
  useEffect(() => scene?.setNext(nextKeys), [scene, nextKeys]);

  return (
    <canvas
      className={cn("keyboard-3d", scene && "ready")}
      ref={canvasRef}
      title="Drag to rotate, double-click to reset"
    />
  );
}

function FlatKeyboard({ nextKeys, pressedKeys }: KeyboardProps) {
  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static layout, order never changes
        <div className="kb-row" key={rowIndex}>
          {row.map((item, itemIndex) =>
            typeof item === "number" ? (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static layout, order never changes
                key={itemIndex}
                style={{ width: item * (KEY_PX + GAP_PX) - GAP_PX }}
              />
            ) : (
              <FlatKey
                isNext={nextKeys.includes(item.id)}
                isPressed={pressedKeys.has(item.id)}
                key={item.id}
                spec={item}
              />
            )
          )}
        </div>
      ))}
    </div>
  );
}

function FlatKey({
  isNext,
  isPressed,
  spec,
}: {
  isNext: boolean;
  isPressed: boolean;
  spec: KeySpec;
}) {
  return (
    <div
      className={cn(
        "key",
        spec.variant,
        isNext && "active-next",
        isPressed && "pressed"
      )}
      style={{ width: spec.width * (KEY_PX + GAP_PX) - GAP_PX }}
    >
      {spec.variant === "novelty" ? "✦" : spec.label}
      {spec.shifted && <div className="mini">{spec.shifted}</div>}
    </div>
  );
}
