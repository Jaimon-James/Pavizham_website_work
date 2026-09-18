"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/content";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!navOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setNavOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navOpen]);

  return (
    <header
      className={`sticky top-[env(safe-area-inset-top,0px)] z-[60] transition-[box-shadow,border-color,background-color] duration-300 backdrop-blur-md ${
        scrolled
          ? "border-b border-line bg-header-bg shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)]"
          : "border-b border-transparent bg-header-bg/60"
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center gap-4 px-4 py-3.5 sm:px-6">
        <button
          ref={toggleRef}
          type="button"
          aria-label={navOpen ? "Close menu" : "Open menu"}
          aria-expanded={navOpen}
          aria-controls="main-nav"
          onClick={() => setNavOpen((open) => !open)}
          className="flex h-11 w-11 flex-shrink-0 flex-col items-center justify-center gap-1 rounded-[10px] border border-line bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
        >
          <span className="h-0.5 w-[18px] rounded bg-ink" />
          <span className="h-0.5 w-[18px] rounded bg-ink" />
          <span className="h-0.5 w-[18px] rounded bg-ink" />
        </button>

        <Link
          href="#top"
          className="flex flex-shrink-0 flex-col leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <span className="font-display text-[26px] font-black tracking-[0.03em] text-brand">
            {siteConfig.name}
          </span>
          <span className="mt-0.5 whitespace-nowrap text-[11px] tracking-[0.08em] text-ink-soft">
            {siteConfig.tagline}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden flex-1 justify-center gap-6 whitespace-nowrap text-[14.5px] font-semibold lg:flex"
        >
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent py-1 transition-colors hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={siteConfig.headerCta.href}
          className="ml-auto hidden min-h-11 flex-shrink-0 items-center whitespace-nowrap rounded-full border-2 border-ink px-5 text-[13.5px] font-bold text-ink transition-colors hover:bg-ink hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:inline-flex"
        >
          {siteConfig.headerCta.label}
        </a>
      </div>

      {navOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setNavOpen(false)}
          className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
        />
      )}

      <nav
        id="main-nav"
        aria-label="Mobile"
        className={`fixed top-0 right-0 z-50 flex h-dvh w-[min(78vw,320px)] flex-col gap-5 overflow-y-auto bg-surface px-7 pb-7 pt-24 text-[17px] font-semibold transition-transform duration-300 ease-out lg:hidden ${
          navOpen
            ? "translate-x-0 shadow-[-18px_0_40px_-24px_rgba(0,0,0,0.4)]"
            : "translate-x-full"
        }`}
      >
        {siteConfig.navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setNavOpen(false)}
            className="flex min-h-11 items-center border-b-2 border-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {link.label}
          </a>
        ))}
        <a
          href={siteConfig.headerCta.href}
          onClick={() => setNavOpen(false)}
          className="mt-2 flex min-h-11 items-center justify-center rounded-full border-2 border-ink px-5 text-center text-[13.5px] font-bold text-ink transition-colors hover:bg-ink hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {siteConfig.headerCta.label}
        </a>
      </nav>
    </header>
  );
}
