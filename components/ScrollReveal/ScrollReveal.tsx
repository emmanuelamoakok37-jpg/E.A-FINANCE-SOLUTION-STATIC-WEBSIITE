"use client";

import type { CSSProperties, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./ScrollReveal.module.css";

type Variant = "fadeUp" | "fadeLeft" | "fadeRight" | "scale" | "blur";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  delayMs?: number;
  style?: CSSProperties;
};

export function ScrollReveal({
  children,
  className = "",
  variant = "fadeUp",
  delayMs = 0,
  style,
}: ScrollRevealProps) {
  const { ref, visible } = useScrollReveal();

  const variantClass =
    variant === "fadeUp"
      ? styles.fadeUp
      : variant === "fadeLeft"
        ? styles.fadeLeft
        : variant === "fadeRight"
          ? styles.fadeRight
          : variant === "scale"
            ? styles.scale
            : styles.blur;

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${variantClass} ${visible ? styles.visible : ""} ${className}`.trim()}
      style={{
        ...style,
        transitionDelay: delayMs ? `${delayMs}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}
