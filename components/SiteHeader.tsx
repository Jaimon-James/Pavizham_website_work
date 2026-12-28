"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/content";

// Fixed header (shop link · wordmark · menu button) and the full-screen menu.
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.dataset.menu = "open";
    root.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      delete root.dataset.menu;
      root.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="pv-header" data-scrolled={scrolled && !open}>
        <Link
          href={siteConfig.headerCta.href}
          className="pv-pill pv-header-left"
          aria-current={isCurrent(siteConfig.headerCta.href) ? "page" : undefined}
        >
          {siteConfig.headerCta.label}
        </Link>
        <Link href="/" className="pv-logo" aria-label="Pavizham, home" onClick={close}>
          <span className="pv-logo-word">{siteConfig.name}</span>
          <span className="pv-logo-ml" lang="ml" aria-hidden="true">
            {siteConfig.nameMl}
          </span>
        </Link>
        <button
          ref={buttonRef}
          type="button"
          className="pv-menu-btn"
          aria-expanded={open}
          aria-controls="pv-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="pv-pill">{open ? "Close" : "Menu"}</span>
          <span className="pv-menu-dot" aria-hidden="true">
            {open ? "✕" : "◆"}
          </span>
        </button>
      </header>

      <div id="pv-menu" className="pv-menu" data-open={open} inert={!open}>
        <nav aria-label="Main">
          <ul className="pv-menu-list">
            {siteConfig.menuLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  className="pv-menu-link"
                  style={{ "--i": i } as React.CSSProperties}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  onClick={close}
                >
                  <span className="pv-menu-label">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="pv-menu-foot">
          {siteConfig.menuFootLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} onClick={close}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
