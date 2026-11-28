"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

/**
 * Site footer with location credit, sign-off line, and floating back-to-top button on scroll.
 */
export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 240);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <footer className="border-t-2 border-[var(--line)] bg-[var(--bg)]">
        <div className="mx-auto flex max-w-[1000px] flex-col items-start justify-between gap-3 px-5 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:px-6">
          <p className="font-medium text-[var(--ink)]">{site.footer.left}</p>
          <p className="font-mono text-xs sm:text-sm">{site.footer.right}</p>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={site.footer.backToTopLabel}
          title={site.footer.backToTopLabel}
          className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--surface)] text-lg font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--line)] nb-interactive sm:right-7 sm:bottom-7"
        >
          <span aria-hidden="true">↑</span>
        </button>
      )}
    </>
  );
}
