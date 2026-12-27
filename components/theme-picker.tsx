"use client";

import { THEME_IDS, THEMES, type ThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";

interface ThemePickerProps {
  onSelect: (theme: ThemeId) => void;
  theme: ThemeId;
}

export function ThemePicker({ onSelect, theme }: ThemePickerProps) {
  return (
    <div className="theme-grid">
      {THEME_IDS.map((id) => {
        const { japanese, name, swatch } = THEMES[id];
        return (
          <button
            aria-pressed={id === theme}
            className={cn("theme-card", id === theme && "active")}
            key={id}
            onClick={() => onSelect(id)}
            type="button"
          >
            {/* biome-ignore lint/performance/noImgElement: a tiny picture that is already the right size */}
            <img
              alt=""
              className="theme-thumb"
              height={135}
              loading="lazy"
              src={`/worlds/${id}-thumb.webp`}
              width={240}
            />
            <span aria-hidden="true" className="theme-swatch">
              {swatch.map((color) => (
                <span key={color} style={{ background: color }} />
              ))}
            </span>
            <span className="theme-name">{name}</span>
            <span className="theme-japanese" lang="ja">
              {japanese}
            </span>
          </button>
        );
      })}
    </div>
  );
}
