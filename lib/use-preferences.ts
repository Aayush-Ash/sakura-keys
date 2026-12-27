"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  DEFAULT_THEME,
  isThemeId,
  THEME_STORAGE_KEY,
  type ThemeId,
} from "@/lib/themes";

const KEYBOARD_3D_KEY = "sakurakeys_keyboard_3d";
const listeners = new Set<() => void>();
// Holds choices for this visit when the browser blocks storage.
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function write(key: string, value: string) {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // kept in memory only
  }
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readTheme(): ThemeId {
  const stored = read(THEME_STORAGE_KEY);
  return isThemeId(stored) ? stored : DEFAULT_THEME;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
  const setTheme = useCallback((id: ThemeId) => {
    document.documentElement.dataset.theme = id;
    write(THEME_STORAGE_KEY, id);
  }, []);
  return { theme, setTheme };
}

export function useKeyboard3dPreference() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => read(KEYBOARD_3D_KEY) !== "false",
    () => true
  );
  const setEnabled = useCallback((on: boolean) => {
    write(KEYBOARD_3D_KEY, String(on));
  }, []);
  return { enabled, setEnabled };
}
