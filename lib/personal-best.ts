const STORAGE_KEY = "sakurakeys_best";

function readAll(): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "{}"
    );
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, number>)
      : {};
  } catch {
    return {};
  }
}

/**
 * Compares a score with the best one for the same kind of test, and saves it
 * when it is higher. `previous` is null the first time.
 */
export function recordScore(test: string, wpm: number) {
  const all = readAll();
  const saved = all[test];
  const previous = typeof saved === "number" ? saved : null;
  const isBest = wpm > (previous ?? 0);
  if (isBest) {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...all, [test]: wpm })
      );
    } catch {
      // Storage is blocked: the result still shows, it just isn't kept.
    }
  }
  return { isBest, previous };
}
