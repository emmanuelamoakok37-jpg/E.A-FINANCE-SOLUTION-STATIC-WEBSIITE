"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

export function useCountUp(
  end: number,
  active: boolean,
  durationMs = 2000,
): number {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);
  const frameRef = useRef<number>(0);
  const reduced = usePrefersReducedMotion();

  const display =
    !active ? 0 : reduced ? end : value;

  useEffect(() => {
    if (!active || reduced) return;

    startRef.current = null;

    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;
      const t = Math.min(1, elapsed / durationMs);
      const eased = easeOutCubic(t);
      setValue(Math.round(eased * end));
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    const kickoff = requestAnimationFrame(() => {
      setValue(0);
      frameRef.current = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(kickoff);
      cancelAnimationFrame(frameRef.current);
    };
  }, [active, end, durationMs, reduced]);

  return display;
}
