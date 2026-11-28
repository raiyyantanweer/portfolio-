"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  LuChevronDown,
  LuLayoutGrid,
  LuMaximize2,
  LuMinimize2,
  LuShuffle,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";
import { CANVAS_CARDS, type CanvasCardId } from "@/components/canvas/canvasConfig";
import { THEME_PALETTES, type ThemePalette } from "@/content/themes";

type DropdownKind = "goto" | "arrange" | "theme" | null;
export type ArrangePreset = "grid" | "cascade" | "reset";

interface ToolbarProps {
  allMinimized: boolean;
  soundEnabled: boolean;
  activePaletteId: string;
  onFitAll: () => void;
  onToggleMinimizeAll: () => void;
  onGoToCard: (id: CanvasCardId) => void;
  onRandomize: () => void;
  onArrange: (preset: ArrangePreset) => void;
  onSelectPalette: (palette: ThemePalette) => void;
  onOpenThemesCard: () => void;
  onToggleSound: () => void;
}

/**
 * Floating top toolbar pill for canvas navigation, layout presets, themes, and sound.
 */
export function Toolbar({
  allMinimized,
  soundEnabled,
  activePaletteId,
  onFitAll,
  onToggleMinimizeAll,
  onGoToCard,
  onRandomize,
  onArrange,
  onSelectPalette,
  onOpenThemesCard,
  onToggleSound,
}: ToolbarProps) {
  const [openMenu, setOpenMenu] = useState<DropdownKind>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleMenu = (kind: Exclude<DropdownKind, null>) => {
    setOpenMenu((prev) => (prev === kind ? null : kind));
  };

  const pillBtn =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg)]";

  return (
    <div
      ref={barRef}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed top-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-0.5 rounded-full border-2 border-[var(--line)] bg-[var(--surface)]/95 px-2 py-1.5 shadow-[4px_4px_0_var(--line)] backdrop-blur-md"
    >
      <button type="button" onClick={onFitAll} className={pillBtn}>
        <LuMaximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Fit all</span>
      </button>

      <button type="button" onClick={onToggleMinimizeAll} className={pillBtn}>
        <LuMinimize2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{allMinimized ? "Restore all" : "Minimise all"}</span>
      </button>

      {/* Go to dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => toggleMenu("goto")}
          aria-expanded={openMenu === "goto"}
          className={pillBtn}
        >
          <span>Go to</span>
          <LuChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {openMenu === "goto" && (
          <div className="absolute top-full left-0 mt-2.5 w-48 rounded-[14px] border-2 border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[4px_4px_0_var(--line)]">
            {CANVAS_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  onGoToCard(card.id);
                  setOpenMenu(null);
                }}
                className="flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-1.5 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg)]"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: card.pastel }}
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--line)]"
                />
                <span className="truncate">{card.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <button type="button" onClick={onRandomize} className={pillBtn}>
        <LuShuffle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Random</span>
      </button>

      {/* Arrange dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => toggleMenu("arrange")}
          aria-expanded={openMenu === "arrange"}
          className={pillBtn}
        >
          <LuLayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Arrange</span>
          <LuChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {openMenu === "arrange" && (
          <div className="absolute top-full left-0 mt-2.5 w-40 rounded-[14px] border-2 border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-[4px_4px_0_var(--line)]">
            {[
              { id: "grid" as const, label: "Neat grid" },
              { id: "cascade" as const, label: "Cascade" },
              { id: "reset" as const, label: "Reset desk" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onArrange(item.id);
                  setOpenMenu(null);
                }}
                className="flex w-full rounded-[10px] px-2.5 py-1.5 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--bg)]"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Theme dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => toggleMenu("theme")}
          aria-expanded={openMenu === "theme"}
          className={pillBtn}
        >
          <span>Theme</span>
          <LuChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        {openMenu === "theme" && (
          <div className="absolute top-full right-0 mt-2.5 max-h-[340px] w-56 overflow-y-auto rounded-[14px] border-2 border-[var(--line)] bg-[var(--surface)] p-2 shadow-[4px_4px_0_var(--line)]">
            <button
              type="button"
              onClick={() => {
                onOpenThemesCard();
                setOpenMenu(null);
              }}
              className="mb-1.5 flex w-full items-center justify-between rounded-[10px] border border-[var(--line)]/30 bg-[var(--bg)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[#141414]"
            >
              <span>Open Themes card</span>
              <span aria-hidden="true">↗</span>
            </button>
            <div className="space-y-0.5">
              {THEME_PALETTES.map((palette) => {
                const isSelected = activePaletteId === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => {
                      onSelectPalette(palette);
                      setOpenMenu(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-[8px] px-2 py-1.5 text-left text-xs font-medium ${
                      isSelected
                        ? "bg-[var(--accent)] font-bold text-[#141414]"
                        : "text-[var(--ink)] hover:bg-[var(--bg)]"
                    }`}
                  >
                    <span className="truncate">{palette.name}</span>
                    <span
                      aria-hidden="true"
                      className="flex shrink-0 items-center gap-1"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-[var(--line)]"
                        style={{ backgroundColor: palette.bg }}
                      />
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-[var(--line)]"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <Link
        href="/"
        className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-[#141414]"
      >
        The site
      </Link>

      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? "Mute desk sounds" : "Enable desk sounds"}
        className={pillBtn}
      >
        {soundEnabled ? (
          <LuVolume2 className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <LuVolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>Sound</span>
      </button>
    </div>
  );
}
