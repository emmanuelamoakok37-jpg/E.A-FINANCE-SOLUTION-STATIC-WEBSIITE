"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type RevealOptions = {
  rootMargin?: string;
  threshold?: number;
  triggerOnce?: boolean;
};

export function useScrollReveal(options: RevealOptions = {}) {
  const {
    rootMargin = "0px 0px -8% 0px",
    threshold = 0.12,
    triggerOnce = true,
  } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const reduced = usePrefersReducedMotion();
  const visible = reduced || revealed;

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            if (triggerOnce) obs.disconnect();
          } else if (!triggerOnce) {
            setRevealed(false);
          }
        });
      },
      { rootMargin, threshold },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced, rootMargin, threshold, triggerOnce]);

  return { ref, visible };
}
