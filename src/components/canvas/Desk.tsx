"use client";

import {
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  LuBriefcase,
  LuFileText,
  LuGraduationCap,
  LuHistory,
  LuKeyboard,
  LuLayers,
  LuMail,
  LuMinus,
  LuPalette,
  LuPlus,
  LuSparkles,
  LuStickyNote,
  LuUser,
} from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  CANVAS_CARDS,
  getCardMeta,
  type CanvasCardId,
} from "@/components/canvas/canvasConfig";
import { CanvasCard } from "@/components/canvas/CanvasCard";
import { Dock } from "@/components/canvas/Dock";
import { Toolbar, type ArrangePreset } from "@/components/canvas/Toolbar";
import {
  AboutCardContent,
  ContactCardContent,
  EducationCardContent,
  ExperienceCardContent,
  NotesCardContent,
  NowCardContent,
  ProfileCardContent,
  ResumeCardContent,
  StackCardContent,
  ThemesCardContent,
  TypingCardContent,
  WorkCardContent,
} from "@/components/canvas/CardContents";
import {
  applyThemePalette,
  type ThemePalette,
} from "@/content/themes";

interface CardRuntimeState {
  id: CanvasCardId;
  x: number;
  y: number;
  zIndex: number;
  open: boolean;
  minimized: boolean;
}

const TUTORIAL_KEY = "portfolio-canvas-tutorial-seen";
const TUTORIAL_EVENT = "portfolio-canvas-tutorial-change";

function subscribeTutorial(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(TUTORIAL_EVENT, cb);
  return () => window.removeEventListener(TUTORIAL_EVENT, cb);
}

function getTutorialSeen(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(TUTORIAL_KEY) === "1";
  } catch {
    return false;
  }
}

function subscribePalette(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("portfolio-theme-change", cb);
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-palette"],
  });
  return () => {
    window.removeEventListener("portfolio-theme-change", cb);
    observer.disconnect();
  };
}

function getPaletteSnapshot(): string {
  if (typeof document === "undefined") return "cream";
  const attr = document.documentElement.getAttribute("data-palette");
  if (attr) return attr;
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "midnight"
    : "cream";
}

const CARD_ICONS: Record<CanvasCardId, ReactNode> = {
  profile: <LuSparkles aria-hidden="true" />,
  about: <LuUser aria-hidden="true" />,
  work: <LuBriefcase aria-hidden="true" />,
  experience: <LuHistory aria-hidden="true" />,
  stack: <LuLayers aria-hidden="true" />,
  education: <LuGraduationCap aria-hidden="true" />,
  contact: <LuMail aria-hidden="true" />,
  resume: <LuFileText aria-hidden="true" />,
  themes: <LuPalette aria-hidden="true" />,
  now: <LuSparkles aria-hidden="true" />,
  notes: <LuStickyNote aria-hidden="true" />,
  typing: <LuKeyboard aria-hidden="true" />,
};

function playSoftClick(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 120);
  } catch {
    // Ignore audio context blocks.
  }
}

function createInitialCards(deepCard: CanvasCardId | null): CardRuntimeState[] {
  return CANVAS_CARDS.map((meta, idx) => ({
    id: meta.id,
    x: meta.defaultX,
    y: meta.defaultY,
    zIndex: meta.id === deepCard ? 50 : idx + 1,
    open: meta.initialOpen || meta.id === deepCard,
    minimized: false,
  }));
}

/**
 * Interactive infinite-desk workspace for desktop viewports (>= 1024px) with mobile fallback.
 */
export function Desk() {
  const searchParams = useSearchParams();
  const deepParam = searchParams.get("card");
  const deepCardMeta = deepParam ? getCardMeta(deepParam) : undefined;
  const deepCardId = deepCardMeta?.id ?? null;

  const [cards, setCards] = useState<CardRuntimeState[]>(() =>
    createInitialCards(deepCardId),
  );
  const [activeId, setActiveId] = useState<CanvasCardId | null>(
    deepCardId ?? "profile",
  );
  const [pan, setPan] = useState<{ x: number; y: number }>(() => {
    if (deepCardMeta) {
      return {
        x: Math.round(520 - (deepCardMeta.defaultX + deepCardMeta.width / 2)),
        y: Math.round(320 - (deepCardMeta.defaultY + deepCardMeta.heightHint / 2)),
      };
    }
    return { x: 40, y: 20 };
  });
  const [zoom, setZoom] = useState(0.92);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const tutorialSeen = useSyncExternalStore(
    subscribeTutorial,
    getTutorialSeen,
    () => true,
  );
  const activePaletteId = useSyncExternalStore(
    subscribePalette,
    getPaletteSnapshot,
    () => "cream",
  );

  const topZRef = useRef(60);
  const panDragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const dismissTutorial = useCallback(() => {
    try {
      window.localStorage.setItem(TUTORIAL_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    window.dispatchEvent(new Event(TUTORIAL_EVENT));
  }, []);

  const focusCard = useCallback(
    (id: string) => {
      const nextZ = ++topZRef.current;
      setActiveId(id as CanvasCardId);
      setCards((prev) =>
        prev.map((card) =>
          card.id === id ? { ...card, zIndex: nextZ } : card,
        ),
      );
    },
    [],
  );

  const moveCard = useCallback((id: string, x: number, y: number) => {
    setCards((prev) =>
      prev.map((card) => (card.id === id ? { ...card, x, y } : card)),
    );
  }, []);

  const toggleMinimize = useCallback(
    (id: string) => {
      playSoftClick(soundEnabled);
      setCards((prev) =>
        prev.map((card) =>
          card.id === id ? { ...card, minimized: !card.minimized } : card,
        ),
      );
    },
    [soundEnabled],
  );

  const closeCard = useCallback(
    (id: string) => {
      playSoftClick(soundEnabled);
      setCards((prev) =>
        prev.map((card) =>
          card.id === id ? { ...card, open: false } : card,
        ),
      );
      setActiveId((prev) => (prev === id ? null : prev));
    },
    [soundEnabled],
  );

  const openAndCenterCard = useCallback(
    (id: CanvasCardId) => {
      playSoftClick(soundEnabled);
      const nextZ = ++topZRef.current;
      let targetCard: CardRuntimeState | undefined;

      setCards((prev) =>
        prev.map((card) => {
          if (card.id !== id) return card;
          targetCard = { ...card, open: true, minimized: false, zIndex: nextZ };
          return targetCard;
        }),
      );
      setActiveId(id);

      const meta = getCardMeta(id);
      if (meta && typeof window !== "undefined") {
        const cx = (targetCard?.x ?? meta.defaultX) + meta.width / 2;
        const cy = (targetCard?.y ?? meta.defaultY) + meta.heightHint / 2;
        setPan({
          x: window.innerWidth / 2 - cx * zoom,
          y: window.innerHeight / 2 - cy * zoom,
        });
      }
    },
    [soundEnabled, zoom],
  );

  const fitAll = useCallback(() => {
    playSoftClick(soundEnabled);
    const openCards = cards.filter((c) => c.open);
    if (openCards.length === 0 || typeof window === "undefined") return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const c of openCards) {
      const meta = getCardMeta(c.id);
      if (!meta) continue;
      minX = Math.min(minX, c.x);
      minY = Math.min(minY, c.y);
      maxX = Math.max(maxX, c.x + meta.width);
      maxY = Math.max(maxY, c.y + (c.minimized ? 42 : meta.heightHint));
    }

    const boxW = Math.max(maxX - minX, 300);
    const boxH = Math.max(maxY - minY, 220);
    const padW = window.innerWidth - 160;
    const padH = window.innerHeight - 200;
    const nextZoom = Math.min(
      Math.max(Math.min(padW / boxW, padH / boxH), 0.48),
      1.15,
    );

    const centerX = minX + boxW / 2;
    const centerY = minY + boxH / 2;
    setZoom(nextZoom);
    setPan({
      x: window.innerWidth / 2 - centerX * nextZoom,
      y: window.innerHeight / 2 - centerY * nextZoom,
    });
  }, [cards, soundEnabled]);

  const allMinimized =
    cards.some((c) => c.open) &&
    cards.filter((c) => c.open).every((c) => c.minimized);

  const toggleMinimizeAll = useCallback(() => {
    playSoftClick(soundEnabled);
    const nextState = !allMinimized;
    setCards((prev) =>
      prev.map((c) => (c.open ? { ...c, minimized: nextState } : c)),
    );
  }, [allMinimized, soundEnabled]);

  const randomizeLayout = useCallback(() => {
    playSoftClick(soundEnabled);
    setCards((prev) =>
      prev.map((c, index) => {
        if (!c.open) return c;
        const col = index % 4;
        const row = Math.floor(index / 4);
        const jitterX = Math.round((Math.random() - 0.5) * 140);
        const jitterY = Math.round((Math.random() - 0.5) * 100);
        return {
          ...c,
          x: 70 + col * 370 + jitterX,
          y: 95 + row * 310 + jitterY,
        };
      }),
    );
  }, [soundEnabled]);

  const arrangeCards = useCallback(
    (preset: ArrangePreset) => {
      playSoftClick(soundEnabled);
      if (preset === "reset") {
        setCards(createInitialCards(null));
        setPan({ x: 40, y: 20 });
        setZoom(0.92);
        return;
      }

      if (preset === "grid") {
        let openIdx = 0;
        setCards((prev) =>
          prev.map((c) => {
            if (!c.open) return c;
            const col = openIdx % 3;
            const row = Math.floor(openIdx / 3);
            openIdx++;
            return {
              ...c,
              minimized: false,
              x: 60 + col * 395,
              y: 100 + row * 360,
            };
          }),
        );
        setPan({ x: 40, y: 10 });
        setZoom(0.85);
        return;
      }

      if (preset === "cascade") {
        let openIdx = 0;
        setCards((prev) =>
          prev.map((c) => {
            if (!c.open) return c;
            const offset = openIdx * 52;
            const z = ++topZRef.current;
            openIdx++;
            return {
              ...c,
              minimized: false,
              zIndex: z,
              x: 180 + offset,
              y: 110 + offset * 0.72,
            };
          }),
        );
        setPan({ x: 60, y: 20 });
        setZoom(0.95);
      }
    },
    [soundEnabled],
  );

  const handleSelectPalette = useCallback(
    (palette: ThemePalette) => {
      playSoftClick(soundEnabled);
      applyThemePalette(palette);
    },
    [soundEnabled],
  );

  const handleBackgroundPointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    panDragRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    };
  };

  const handleBackgroundPointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const drag = panDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setPan({
      x: drag.startPanX + (event.clientX - drag.startClientX),
      y: drag.startPanY + (event.clientY - drag.startClientY),
    });
  };

  const handleBackgroundPointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (panDragRef.current?.pointerId === event.pointerId) {
      panDragRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const scrollable = (event.target as HTMLElement | null)?.closest(
      ".overflow-y-auto",
    );
    if (scrollable && scrollable.scrollHeight > scrollable.clientHeight) {
      return;
    }

    const factor = event.deltaY < 0 ? 1.08 : 0.92;
    const nextZoom = Math.min(Math.max(zoom * factor, 0.45), 1.5);
    if (nextZoom === zoom) return;

    const worldX = (event.clientX - pan.x) / zoom;
    const worldY = (event.clientY - pan.y) / zoom;
    setZoom(nextZoom);
    setPan({
      x: event.clientX - worldX * nextZoom,
      y: event.clientY - worldY * nextZoom,
    });
  };

  const adjustZoomByCenter = (nextZoom: number) => {
    const clamped = Math.min(Math.max(nextZoom, 0.45), 1.5);
    if (typeof window === "undefined") {
      setZoom(clamped);
      return;
    }
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const worldX = (cx - pan.x) / zoom;
    const worldY = (cy - pan.y) / zoom;
    setZoom(clamped);
    setPan({
      x: cx - worldX * clamped,
      y: cy - worldY * clamped,
    });
  };

  const renderCardBody = (id: CanvasCardId): ReactNode => {
    switch (id) {
      case "profile":
        return <ProfileCardContent onOpenCard={openAndCenterCard} />;
      case "about":
        return <AboutCardContent />;
      case "work":
        return <WorkCardContent />;
      case "experience":
        return <ExperienceCardContent />;
      case "stack":
        return <StackCardContent />;
      case "education":
        return <EducationCardContent />;
      case "contact":
        return <ContactCardContent />;
      case "resume":
        return <ResumeCardContent />;
      case "themes":
        return (
          <ThemesCardContent
            activePaletteId={activePaletteId}
            onSelectPalette={handleSelectPalette}
          />
        );
      case "now":
        return <NowCardContent />;
      case "notes":
        return <NotesCardContent />;
      case "typing":
        return <TypingCardContent />;
    }
  };

  const openIds = new Set(cards.filter((c) => c.open).map((c) => c.id));

  return (
    <>
      {/* Below 1024px: desktop-only friendly gate */}
      <div className="hero-grid-bg flex min-h-screen items-center justify-center p-6 lg:hidden">
        <Card className="max-w-md p-7 text-center">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            CANVAS · DESKTOP ONLY
          </p>
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-[var(--ink)]">
            This desk needs a wider screen.
          </h1>
          <p className="mb-6 text-sm leading-relaxed text-[var(--muted)]">
            The draggable canvas is built for desktop viewports (1024px and up).
            Head back to the main site for the full portfolio experience.
          </p>
          <Button href="/" variant="accent">
            <span>Back to the main site</span>
            <span aria-hidden="true">→</span>
          </Button>
        </Card>
      </div>

      {/* Desktop interactive canvas */}
      <div
        onPointerDown={handleBackgroundPointerDown}
        onPointerMove={handleBackgroundPointerMove}
        onPointerUp={handleBackgroundPointerUp}
        onPointerCancel={handleBackgroundPointerUp}
        onWheel={handleWheel}
        style={{
          backgroundPosition: `${pan.x}px ${pan.y}px`,
          backgroundSize: `${74 * zoom}px ${74 * zoom}px`,
        }}
        className="canvas-grid-bg relative hidden h-screen w-screen overflow-hidden select-none cursor-grab active:cursor-grabbing lg:block"
      >
        <h1 className="sr-only">Raiyyan Tanweer — Interactive Canvas</h1>
        <Toolbar
          allMinimized={allMinimized}
          soundEnabled={soundEnabled}
          activePaletteId={activePaletteId}
          onFitAll={fitAll}
          onToggleMinimizeAll={toggleMinimizeAll}
          onGoToCard={openAndCenterCard}
          onRandomize={randomizeLayout}
          onArrange={arrangeCards}
          onSelectPalette={handleSelectPalette}
          onOpenThemesCard={() => openAndCenterCard("themes")}
          onToggleSound={() => setSoundEnabled((s) => !s)}
        />

        {/* World transform container */}
        <div
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: "0 0",
          }}
          className="absolute top-0 left-0 h-0 w-0"
        >
          {cards.map((card) => {
            if (!card.open) return null;
            const meta = getCardMeta(card.id);
            if (!meta) return null;

            return (
              <CanvasCard
                key={card.id}
                id={card.id}
                title={meta.title}
                pastel={meta.pastel}
                icon={CARD_ICONS[card.id]}
                x={card.x}
                y={card.y}
                width={meta.width}
                zIndex={card.zIndex}
                minimized={card.minimized}
                zoom={zoom}
                isActive={activeId === card.id}
                onFocus={focusCard}
                onMove={moveCard}
                onToggleMinimize={toggleMinimize}
                onClose={closeCard}
              >
                {renderCardBody(card.id)}
              </CanvasCard>
            );
          })}
        </div>

        {/* First-visit tutorial card */}
        {!tutorialSeen && (
          <div
            role="dialog"
            aria-label="Canvas tutorial"
            onPointerDown={(e) => e.stopPropagation()}
            className="fixed bottom-24 left-1/2 z-50 w-[340px] -translate-x-1/2 rounded-[16px] border-2 border-[var(--line)] bg-[var(--surface)] p-4 shadow-[5px_5px_0_var(--line)]"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded-full border border-[var(--line)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold text-[#141414]">
                {tutorialStep + 1} OF 2
              </span>
              <button
                type="button"
                onClick={dismissTutorial}
                className="font-mono text-xs font-semibold text-[var(--muted)] hover:text-[var(--ink)]"
              >
                Skip
              </button>
            </div>

            {tutorialStep === 0 ? (
              <>
                <h2 className="mb-1 text-sm font-bold text-[var(--ink)]">
                  This is a desk, not a page
                </h2>
                <p className="mb-3 text-xs leading-relaxed text-[var(--muted)]">
                  Drag the background to move around. Nothing scrolls here,
                  everything is just somewhere.
                </p>
              </>
            ) : (
              <>
                <h2 className="mb-1 text-sm font-bold text-[var(--ink)]">
                  Drag, zoom, or jump
                </h2>
                <p className="mb-3 text-xs leading-relaxed text-[var(--muted)]">
                  Drag cards by their pastel header, zoom with the scroll wheel,
                  or click any icon in the dock below.
                </p>
              </>
            )}

            <div className="flex items-center justify-between">
              <div className="flex gap-1.5" aria-hidden="true">
                {[0, 1].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 w-1.5 rounded-full ${
                      tutorialStep === dot
                        ? "bg-[var(--ink)]"
                        : "bg-[var(--line)]/25"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (tutorialStep === 0) {
                    setTutorialStep(1);
                  } else {
                    dismissTutorial();
                  }
                }}
                className="rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3.5 py-1 text-xs font-bold text-[#141414]"
              >
                {tutorialStep === 0 ? "Next" : "Got it"}
              </button>
            </div>
          </div>
        )}

        <Dock
          openIds={openIds}
          activeId={activeId}
          icons={CARD_ICONS}
          onSelectCard={openAndCenterCard}
        />

        {/* Bottom-right zoom control */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="fixed right-5 bottom-5 z-40 flex items-center gap-1 rounded-full border-2 border-[var(--line)] bg-[var(--surface)]/95 px-2 py-1 shadow-[4px_4px_0_var(--line)] backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => adjustZoomByCenter(zoom - 0.1)}
            aria-label="Zoom out"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--bg)]"
          >
            <LuMinus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoomByCenter(1)}
            title="Reset zoom to 100%"
            className="min-w-[44px] rounded-full px-1.5 py-0.5 font-mono text-xs font-bold text-[var(--ink)] hover:bg-[var(--bg)]"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => adjustZoomByCenter(zoom + 0.1)}
            aria-label="Zoom in"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--bg)]"
          >
            <LuPlus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
