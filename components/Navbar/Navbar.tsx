"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useConsultation } from "@/components/ConsultationModal/ConsultationContext";
import { LogoModal } from "@/components/LogoModal/LogoModal";
import styles from "./Navbar.module.css";

const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/compliance", label: "Compliance" },
  { href: "/contact", label: "Contact" },
] as const;

const serviceItems = [
  { href: "/services#financial-consulting", label: "Financial Consulting" },
  { href: "/services#business-advisory", label: "Business Advisory" },
  { href: "/services#tax-assistance", label: "Tax & SSNIT Assistance" },
  { href: "/services#payroll-preparation", label: "Payroll Preparation" },
  {
    href: "/services#accounting-software-setup",
    label: "Accounting Software Setup",
  },
  { href: "/services#investment-guidance", label: "Investment Guidance" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [servicesDrawerOpen, setServicesDrawerOpen] = useState(false);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const { openConsultation } = useConsultation();
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  const servicesActive = pathname.startsWith("/services");

  useEffect(() => {
    const t = window.setTimeout(() => setDrawerOpen(false), 0);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setServicesMenuOpen(false);
      setServicesDrawerOpen(false);
      setLogoModalOpen(false);
    }, 0);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!servicesMenuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [servicesMenuOpen]);

  useEffect(() => {
    if (!servicesMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [servicesMenuOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <button
            type="button"
            className={styles.brand}
            onClick={() => setLogoModalOpen(true)}
            aria-label="View logo larger"
            aria-haspopup="dialog"
            aria-expanded={logoModalOpen}
          >
            <span className={styles.logoWrap}>
              <Image
                src="/images/logo.png"
                alt=""
                fill
                sizes="(max-width: 480px) 168px, (max-width: 768px) 190px, 220px"
                priority
                style={{ objectFit: "contain" }}
              />
            </span>
          </button>
          <LogoModal open={logoModalOpen} onClose={() => setLogoModalOpen(false)} />

          <nav className={styles.nav} aria-label="Primary">
            {mainLinks.slice(0, 2).map((l) => {
              const active =
                l.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  {l.label}
                </Link>
              );
            })}

            <div className={styles.dropdown} ref={servicesDropdownRef}>
              <button
                type="button"
                className={`${styles.dropdownTrigger} ${servicesActive ? styles.navLinkActive : ""}`}
                aria-expanded={servicesMenuOpen}
                aria-haspopup="true"
                aria-controls="services-nav-menu"
                id="nav-services-button"
                onClick={() => setServicesMenuOpen((v) => !v)}
              >
                Services
                <svg
                  className={`${styles.chevron} ${servicesMenuOpen ? styles.chevronOpen : ""}`}
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    fill="currentColor"
                    d="M7 10l5 5 5-5H7z"
                  />
                </svg>
              </button>
              <ul
                id="services-nav-menu"
                className={`${styles.dropdownPanel} ${servicesMenuOpen ? styles.dropdownPanelOpen : ""}`}
              >
                {serviceItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.dropdownLink}
                      onClick={() => setServicesMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services"
                    className={styles.dropdownLinkAll}
                    onClick={() => setServicesMenuOpen(false)}
                  >
                    All Services Overview
                  </Link>
                </li>
              </ul>
            </div>

            {mainLinks.slice(2).map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <button type="button" className={styles.cta} onClick={openConsultation}>
              Book consultation
            </button>
          </div>

          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <span className={`${styles.menuIcon} ${drawerOpen ? styles.menuIconOpen : ""}`}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ""}`}
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          className={styles.drawerBackdrop}
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
        />
        <div className={styles.drawerPanel}>
          <Link
            href="/"
            className={`${styles.drawerLink} ${pathname === "/" ? styles.drawerLinkActive : ""}`}
            onClick={() => setDrawerOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`${styles.drawerLink} ${pathname.startsWith("/about") ? styles.drawerLinkActive : ""}`}
            onClick={() => setDrawerOpen(false)}
          >
            About
          </Link>

          <div className={styles.drawerServices}>
            <button
              type="button"
              className={`${styles.drawerServicesToggle} ${servicesActive ? styles.drawerLinkActive : ""}`}
              aria-expanded={servicesDrawerOpen}
              aria-controls="drawer-services-list"
              id="drawer-services-button"
              onClick={() => setServicesDrawerOpen((v) => !v)}
            >
              Services
              <svg
                className={`${styles.drawerChevron} ${servicesDrawerOpen ? styles.drawerChevronOpen : ""}`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path fill="currentColor" d="M7 10l5 5 5-5H7z" />
              </svg>
            </button>
            <ul
              id="drawer-services-list"
              className={`${styles.drawerSublist} ${servicesDrawerOpen ? styles.drawerSublistOpen : ""}`}
            >
              {serviceItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.drawerSublink}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className={styles.drawerSublinkAll}
                  onClick={() => setDrawerOpen(false)}
                >
                  All Services Overview
                </Link>
              </li>
            </ul>
          </div>

          <Link
            href="/compliance"
            className={`${styles.drawerLink} ${pathname.startsWith("/compliance") ? styles.drawerLinkActive : ""}`}
            onClick={() => setDrawerOpen(false)}
          >
            Compliance
          </Link>
          <Link
            href="/contact"
            className={`${styles.drawerLink} ${pathname.startsWith("/contact") ? styles.drawerLinkActive : ""}`}
            onClick={() => setDrawerOpen(false)}
          >
            Contact
          </Link>
          <button
            type="button"
            className={`${styles.cta} ${styles.drawerCta}`}
            onClick={() => {
              setDrawerOpen(false);
              openConsultation();
            }}
          >
            Book consultation
          </button>
        </div>
      </div>
    </header>
  );
}
