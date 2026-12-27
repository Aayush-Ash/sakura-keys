/**
 * One layout shared by the 3D keyboard and the flat CSS fallback.
 * Widths are in key units (1u = one letter key), and every row is 16.25u wide.
 */

export type KeyVariant = "base" | "mod" | "accent" | "novelty" | "space";

export interface KeySpec {
  /** Show the theme's small emblem next to the label. */
  emblem?: boolean;
  /** Matches the ids produced by `eventToKeyId` and `charToKeyIds`. */
  id: string;
  label: string;
  /** Shifted character printed above the main one. */
  shifted?: string;
  variant: KeyVariant;
  width: number;
}

export interface PlacedKey extends KeySpec {
  row: number;
  /** Left edge, in key units. */
  x: number;
}

type RowItem = KeySpec | number;

function base(id: string, shifted?: string, width = 1): KeySpec {
  return { id, label: id.toUpperCase(), shifted, variant: "base", width };
}

function mod(id: string, label: string, width = 1, emblem = false): KeySpec {
  return { id, label, width, emblem, variant: "mod" };
}

function novelty(id: string): KeySpec {
  return { id, label: "", variant: "novelty", width: 1 };
}

function letters(chars: string): KeySpec[] {
  return [...chars].map((ch) => base(ch));
}

function functionKeys(from: number, to: number): KeySpec[] {
  return Array.from({ length: to - from + 1 }, (_, i) =>
    mod(`f${from + i}`, `F${from + i}`)
  );
}

// Bare numbers are gaps, in key units.
export const KEYBOARD_ROWS: RowItem[][] = [
  [
    novelty("novelty-tl"),
    ...functionKeys(1, 4),
    0.5,
    ...functionKeys(5, 8),
    0.5,
    ...functionKeys(9, 12),
    novelty("novelty-tr"),
    0.25,
    mod("delete", "Del"),
  ],
  [
    { ...mod("`", "`"), shifted: "~" },
    ...[..."1234567890-="].map((ch, i) => base(ch, "!@#$%^&*()_+"[i])),
    mod("backspace", "Backspace", 2),
    0.25,
    mod("pageup", "PgUp"),
  ],
  [
    mod("tab", "Tab", 1.5, true),
    ...letters("qwertyuiop"),
    base("[", "{"),
    base("]", "}"),
    { ...mod("\\", "\\", 1.5), shifted: "|" },
    0.25,
    mod("pagedown", "PgDn"),
  ],
  [
    mod("capslock", "Caps", 1.75, true),
    ...letters("asdfghjkl"),
    base(";", ":"),
    base("'", '"'),
    { id: "enter", label: "Enter", variant: "accent", width: 2.25 },
    0.25,
    mod("home", "Home"),
  ],
  [
    mod("shift", "Shift", 2.25, true),
    ...letters("zxcvbnm"),
    base(",", "<"),
    base(".", ">"),
    base("/", "?"),
    mod("shift-r", "Shift", 2.75, true),
    0.25,
    mod("end", "End"),
  ],
  [
    mod("control", "Ctrl", 1.25),
    mod("win", "Win", 1.25),
    mod("alt", "Alt", 1.25),
    { id: "space", label: "", variant: "space", width: 6.25 },
    mod("alt-r", "Alt"),
    mod("fn", "Fn"),
    mod("control-r", "Ctrl"),
    0.25,
    novelty("novelty-b1"),
    novelty("novelty-b2"),
    novelty("novelty-b3"),
  ],
];

export const LAYOUT_WIDTH = 16.25;
export const LAYOUT_ROWS = KEYBOARD_ROWS.length;

export const PLACED_KEYS: PlacedKey[] = KEYBOARD_ROWS.flatMap((row, index) => {
  let x = 0;
  const placed: PlacedKey[] = [];
  for (const item of row) {
    if (typeof item === "number") {
      x += item;
    } else {
      placed.push({ ...item, row: index, x });
      x += item.width;
    }
  }
  return placed;
});

const KEY_IDS = new Set(PLACED_KEYS.map((k) => k.id));

const UNSHIFTED = new Map(
  PLACED_KEYS.flatMap((k) => (k.shifted ? [[k.shifted, k.id] as const] : []))
);

const RIGHT_HAND_IDS: Record<string, string> = {
  AltRight: "alt-r",
  ControlRight: "control-r",
  ShiftRight: "shift-r",
};

const NAMED_IDS: Record<string, string> = {
  " ": "space",
  AltGraph: "alt-r",
  Meta: "win",
  OS: "win",
};

/** The keys to press for a character: "?" needs both "/" and Shift. */
export function charToKeyIds(ch: string): string[] {
  if (ch === " ") {
    return ["space"];
  }
  const unshifted = UNSHIFTED.get(ch);
  if (unshifted) {
    return [unshifted, "shift"];
  }
  const lower = ch.toLowerCase();
  return lower === ch ? [ch] : [lower, "shift"];
}

/** The drawn key for a keyboard event, or null if the layout has no such key. */
export function eventToKeyId(e: KeyboardEvent): string | null {
  const named = RIGHT_HAND_IDS[e.code] ?? NAMED_IDS[e.key];
  if (named) {
    return named;
  }
  const id = e.key.length === 1 ? charToKeyIds(e.key)[0] : e.key.toLowerCase();
  return KEY_IDS.has(id) ? id : null;
}
