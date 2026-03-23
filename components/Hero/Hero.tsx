"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useConsultation } from "@/components/ConsultationModal/ConsultationContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SITE_SLOGAN } from "@/lib/brand";
import styles from "./Hero.module.css";

export function Hero() {
  const { openConsultation } = useConsultation();
  const reduced = usePrefersReducedMotion();
  const innerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const y = window.scrollY;
      setOffset(y * 0.12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  return (
    <section className={styles.section} aria-labelledby="hero-heading">
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <p className={`${styles.kicker} ${styles.enterKicker}`}>
            Accra, Ghana
          </p>
          <p className={`${styles.slogan} ${styles.enterSlogan}`}>{SITE_SLOGAN}</p>
          <h1 id="hero-heading" className={`${styles.title} ${styles.enterTitle}`}>
            Financial clarity for{" "}
            <span className={styles.titleAccent}>people who build</span>{" "}
            real businesses.
          </h1>
          <p className={`${styles.sub} ${styles.enterSub}`}>
            Advisory, consulting, and compliance-aware support aligned with
            Ghana&apos;s regulatory landscape. No noise, no inflated promises,
            just disciplined guidance.
          </p>
          <div className={`${styles.actions} ${styles.enterActions}`}>
            <button type="button" className={styles.primary} onClick={openConsultation}>
              Book consultation
            </button>
            <Link href="/services" className={styles.secondary}>
              View services
            </Link>
          </div>
          <div className={styles.metaRow} aria-hidden={false}>
            <div className={styles.meta}>
              <p className={styles.metaValue}>15+</p>
              <p className={styles.metaLabel}>Years collective experience</p>
            </div>
            <div className={styles.meta}>
              <p className={styles.metaValue}>GRA / SSNIT</p>
              <p className={styles.metaLabel}>Tax and social security alignment</p>
            </div>
          </div>
        </div>
        <div className={styles.visual}>
          <div
            ref={innerRef}
            className={styles.visualInner}
            style={
              reduced
                ? undefined
                : { transform: `translate3d(0, ${offset}px, 0)` }
            }
          >
            <div className={styles.photoClip}>
              <div className={styles.photoScale}>
                <Image
                  src="/images/hero-boardroom.jpeg"
                  alt="Team reviewing financial data on a large screen during a boardroom working session."
                  fill
                  className={styles.heroPhoto}
                  sizes="(max-width: 900px) 100vw, 38vw"
                  priority
                />
              </div>
              <div className={styles.photoEdge} aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
