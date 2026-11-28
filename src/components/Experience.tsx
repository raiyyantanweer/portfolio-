"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Renders inline **bold** segments without raw HTML injection.
 */
function renderBoldText(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-[var(--ink)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

/**
 * Two-column Experience section with sticky clickable timeline on the left and stacked cards on the right.
 */
export function Experience() {
  const [activeId, setActiveId] = useState<string>(
    site.experience[0]?.id ?? "",
  );
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const entries = site.experience;
    if (entries.length === 0) return;

    const handleScroll = () => {
      const marker = window.scrollY + 190;
      let current = entries[0].id;

      for (const entry of entries) {
        const el = cardRefs.current[entry.id];
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = entry.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToEntry = (id: string) => {
    setActiveId(id);
    const el = cardRefs.current[id];
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="experience"
      className="scroll-mt-[84px] pb-[100px] sm:pb-[128px]"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-6">
        <Eyebrow label={site.sections.experience.eyebrow} className="mb-4" />
        <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:mb-12 sm:text-5xl">
          {site.sections.experience.heading}
        </h2>

        <div className="grid items-start gap-8 min-[800px]:grid-cols-[minmax(0,300px)_1fr] min-[800px]:gap-10">
          {/* Left sticky timeline */}
          <nav
            aria-label="Experience timeline"
            className="min-[800px]:sticky min-[800px]:top-24"
          >
            <ul className="relative space-y-2 border-l-2 border-[var(--line)]/25 pl-4">
              {site.experience.map((entry) => {
                const isActive = activeId === entry.id;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => scrollToEntry(entry.id)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group relative flex w-full cursor-pointer flex-col items-start rounded-[12px] border-2 px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? "border-[var(--line)] bg-[var(--surface)] shadow-[3px_3px_0_var(--line)]"
                          : "border-transparent hover:border-[var(--line)]/40 hover:bg-[var(--surface)]/60"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 -left-[25px] h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[var(--line)] transition-colors ${
                          isActive
                            ? "bg-[var(--accent)]"
                            : "bg-[var(--bg)] group-hover:bg-[var(--surface)]"
                        }`}
                      />
                      <span className="text-sm font-bold leading-snug text-[var(--ink)]">
                        {entry.title}
                      </span>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {entry.role} · {entry.date}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right stack of cards */}
          <div className="space-y-6">
            {site.experience.map((entry) => (
              <div
                key={entry.id}
                ref={(node) => {
                  cardRefs.current[entry.id] = node;
                }}
                className="scroll-mt-24"
              >
                <Card className="p-6 sm:p-7">
                  <p className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                    {entry.date} · {entry.place}
                  </p>

                  <h3 className="text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                    {entry.title}
                  </h3>
                  <p className="mb-4 text-sm font-semibold text-[var(--muted)]">
                    {entry.role}
                  </p>

                  <ul className="mb-5 space-y-2.5">
                    {entry.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[16px] leading-[1.6] text-[var(--ink)] sm:text-[17px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-2 w-2 shrink-0 border border-[var(--line)] bg-[var(--accent)]"
                        />
                        <span>{renderBoldText(bullet)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <Chip
                        key={tag}
                        className="px-3 py-1 text-xs shadow-[2px_2px_0_var(--line)]"
                      >
                        {tag}
                      </Chip>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
