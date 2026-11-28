"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/**
 * Sticky translucent navbar with RT badge, scroll-spy nav links, theme toggle, and resume button.
 */
export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isWorkRoute = pathname.startsWith("/work");
  const [scrollActiveId, setScrollActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = site.nav.items.map((item) => item.id);

    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 140;
      let current = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setScrollActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isHome]);

  const activeId = isHome ? scrollActiveId : isWorkRoute ? "work" : "";

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-6">
        {/* Left: yellow rounded square RT logo badge with bottom-left dot */}
        <Link
          href={isHome ? "#top" : "/"}
          aria-label={`${site.initials} — ${site.name}, back to top`}
          className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-2 border-[var(--line)] bg-[var(--accent)] text-base font-bold tracking-tight text-[#141414] shadow-[4px_4px_0_var(--line)] nb-interactive"
        >
          <span>{site.initials}</span>
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1 h-1.5 w-1.5 rounded-full bg-[#141414]"
          />
        </Link>

        {/* Centre/Right desktop nav links with scroll-spy highlight */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 min-[800px]:flex"
        >
          {site.nav.items.map((item, idx) => {
            const isActive = activeId === item.id;
            const targetHref = isHome ? item.href : `/${item.href}`;
            return (
              <div key={item.id} className="flex items-center">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-1 select-none text-xs text-[var(--muted)]"
                  >
                    ·
                  </span>
                )}
                <Link
                  href={targetHref}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-full px-3 py-1 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-2 border-[var(--line)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-2 border-transparent text-[var(--ink)] hover:border-[var(--line)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right actions: ThemeToggle, Resume PDF pill, mobile menu toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <Button
            href={site.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="px-3.5 py-2 text-xs sm:px-4 sm:py-2 sm:text-sm"
          >
            <span>{site.nav.resumeLabel}</span>
            <span aria-hidden="true">↓</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-[4px_4px_0_var(--line)] nb-interactive min-[800px]:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className="h-5 w-5"
            >
              {mobileMenuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Collapsible mobile nav under 800px */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t-2 border-[var(--line)] bg-[var(--surface)] px-5 py-4 min-[800px]:hidden"
        >
          <ul className="flex flex-wrap gap-2">
            {site.nav.items.map((item) => {
              const isActive = activeId === item.id;
              const targetHref = isHome ? item.href : `/${item.href}`;
              return (
                <li key={item.id}>
                  <Link
                    href={targetHref}
                    onClick={handleNavClick}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-block rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold ${
                      isActive
                        ? "border-[var(--line)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
