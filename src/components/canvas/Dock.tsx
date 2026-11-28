"use client";

import type { ReactNode } from "react";
import { LuGithub, LuLinkedin } from "react-icons/lu";
import { site } from "@/content/site";
import { CANVAS_CARDS, type CanvasCardId } from "@/components/canvas/canvasConfig";

interface DockProps {
  openIds: ReadonlySet<CanvasCardId>;
  activeId: CanvasCardId | null;
  icons: Record<CanvasCardId, ReactNode>;
  onSelectCard: (id: CanvasCardId) => void;
}

/**
 * Floating bottom dock with pastel icon buttons per card plus GitHub and LinkedIn shortcuts.
 */
export function Dock({ openIds, activeId, icons, onSelectCard }: DockProps) {
  return (
    <nav
      aria-label="Canvas dock"
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border-2 border-[var(--line)] bg-[var(--surface)]/95 px-3 py-2 shadow-[4px_4px_0_var(--line)] backdrop-blur-md"
    >
      {CANVAS_CARDS.map((card) => {
        const isOpen = openIds.has(card.id);
        const isActive = activeId === card.id;

        return (
          <div key={card.id} className="group relative flex flex-col items-center">
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border-2 border-[var(--line)] bg-[var(--ink)] px-2 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-[var(--bg)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
              {card.title}
            </span>

            <button
              type="button"
              onClick={() => onSelectCard(card.id)}
              aria-label={`Open ${card.title}`}
              style={{ backgroundColor: card.pastel }}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--line)] text-base text-[#141414] shadow-[2px_2px_0_var(--line)] transition-transform hover:-translate-y-1 ${
                isActive ? "ring-2 ring-[var(--accent)] ring-offset-1" : ""
              }`}
            >
              {icons[card.id]}
            </button>

            <span
              aria-hidden="true"
              className={`mt-1 h-1 w-1 rounded-full transition-opacity ${
                isOpen ? "bg-[var(--ink)] opacity-100" : "opacity-0"
              }`}
            />
          </div>
        );
      })}

      <span
        aria-hidden="true"
        className="mx-1 h-7 w-[1.5px] bg-[var(--line)]/25"
      />

      {/* GitHub shortcut */}
      <div className="group relative flex flex-col items-center">
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border-2 border-[var(--line)] bg-[var(--ink)] px-2 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-[var(--bg)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          GitHub ↗
        </span>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open GitHub profile"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--bg)] text-base text-[var(--ink)] shadow-[2px_2px_0_var(--line)] transition-transform hover:-translate-y-1"
        >
          <LuGithub aria-hidden="true" />
        </a>
        <span aria-hidden="true" className="mt-1 h-1 w-1 opacity-0" />
      </div>

      {/* LinkedIn shortcut */}
      <div className="group relative flex flex-col items-center">
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md border-2 border-[var(--line)] bg-[var(--ink)] px-2 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-[var(--bg)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          LinkedIn ↗
        </span>
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open LinkedIn profile"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--bg)] text-base text-[var(--ink)] shadow-[2px_2px_0_var(--line)] transition-transform hover:-translate-y-1"
        >
          <LuLinkedin aria-hidden="true" />
        </a>
        <span aria-hidden="true" className="mt-1 h-1 w-1 opacity-0" />
      </div>
    </nav>
  );
}
