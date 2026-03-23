"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE_SLOGAN } from "@/lib/brand";
import styles from "./LogoModal.module.css";

type LogoModalProps = {
  open: boolean;
  onClose: () => void;
};

export function LogoModal({ open, onClose }: LogoModalProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      const openTimer = window.setTimeout(() => {
        setMounted(true);
        requestAnimationFrame(() => setVisible(true));
      }, 0);
      return () => clearTimeout(openTimer);
    }

    const hideTimer = window.setTimeout(() => setVisible(false), 0);
    const unmountTimer = window.setTimeout(() => setMounted(false), 320);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(unmountTimer);
    };
  }, [open]);

  useEffect(() => {
    if (!mounted || !open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prev;
    };
  }, [mounted, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return (
    <div
      className={`${styles.overlay} ${visible ? styles.overlayVisible : ""}`}
      role="presentation"
    >
      <button
        type="button"
        className={styles.backdrop}
        aria-label="Close logo preview"
        onClick={onClose}
      />
      <div
        className={`${styles.panel} ${visible ? styles.panelVisible : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="logo-modal-title"
      >
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Close"
          onClick={onClose}
        >
          <svg className={styles.closeIcon} viewBox="0 0 24 24" aria-hidden>
            <path
              fill="currentColor"
              d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 0 0-1.4 1.4L10.6 12l-4.9 4.9a1 1 0 1 0 1.4 1.4L12 13.4l4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4z"
            />
          </svg>
        </button>
        <h2 id="logo-modal-title" className={styles.visuallyHidden}>
          E.A. Finance Solutions logo
        </h2>
        <div className={styles.figure}>
          <Image
            src="/images/logo.png"
            alt="E.A. Finance Solutions full logo mark"
            fill
            sizes="360px"
            style={{ objectFit: "contain" }}
            priority
          />
        </div>
        <p className={styles.caption}>E.A. Finance Solutions</p>
        <p className={styles.slogan}>{SITE_SLOGAN}</p>
        <div className={styles.actions}>
          <Link href="/" className={styles.homeLink} onClick={onClose}>
            Go to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
