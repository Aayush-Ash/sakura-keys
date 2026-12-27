"use client";

import { useEffect, useRef, useState } from "react";
import { celebrate } from "@/lib/celebrate";
import { recordScore } from "@/lib/personal-best";
import { THEMES, type ThemeId } from "@/lib/themes";

export interface TestResult {
  accuracy: number;
  chars: number;
  wpm: number;
}

interface ResultPanelProps {
  onRestart: () => void;
  result: TestResult;
  /** Scores are compared only with the same kind of test. */
  test: string;
  theme: ThemeId;
}

const NEAR_BEST_WPM = 5;

function bestLine(
  wpm: number,
  best: { isBest: boolean; previous: number | null }
) {
  if (best.isBest && best.previous === null) {
    return "First score saved. This is the one to beat.";
  }
  if (best.isBest && best.previous !== null) {
    return `New personal best! ${wpm - best.previous} wpm faster than before.`;
  }
  if (best.previous === null) {
    return null;
  }
  return best.previous - wpm <= NEAR_BEST_WPM
    ? `So close to your best of ${best.previous} wpm.`
    : `Your best is ${best.previous} wpm. It's still in you.`;
}

export function ResultPanel({
  onRestart,
  result,
  test,
  theme,
}: ResultPanelProps) {
  const [best, setBest] = useState<ReturnType<typeof recordScore> | null>(null);
  const recordedRef = useRef(false);

  useEffect(() => {
    // Strict Mode runs effects twice; a score must only be compared once.
    if (recordedRef.current) {
      return;
    }
    recordedRef.current = true;
    const outcome = recordScore(test, result.wpm);
    setBest(outcome);
    if (result.wpm > 0) {
      celebrate(theme, outcome.isBest).catch(() => {
        // Confetti is a bonus; offline without it is fine.
      });
    }
  }, [result, test, theme]);

  const { cheers } = THEMES[theme];
  const cheer = cheers[(result.wpm + result.chars) % cheers.length];
  const line = best && bestLine(result.wpm, best);

  return (
    <div aria-live="polite" className="result-panel">
      <div className="big">{result.wpm} wpm</div>
      <div className="sub">
        {result.accuracy}% accuracy · {result.chars} characters
      </div>
      <p className="cheer">{cheer}</p>
      {line && (
        <p className={best?.isBest ? "best is-new" : "best"}>
          {best?.isBest && <span aria-hidden="true">★ </span>}
          {line}
        </p>
      )}
      <button onClick={onRestart} type="button">
        Try again
      </button>
    </div>
  );
}
