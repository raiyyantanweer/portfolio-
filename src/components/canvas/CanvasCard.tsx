"use client";

import { useRef, type ReactNode } from "react";
import { LuMinus, LuPlus, LuX } from "react-icons/lu";

interface CanvasCardProps {
  id: string;
  title: string;
  pastel: string;
  icon: ReactNode;
  x: number;
  y: number;
  width: number;
  zIndex: number;
  minimized: boolean;
  zoom: number;
  isActive: boolean;
  onFocus: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onToggleMinimize: (id: string) => void;
  onClose: (id: string) => void;
  children: ReactNode;
}

/**
 * Draggable desk card with pastel header bar, 2px outline, and hard offset shadow.
 */
export function CanvasCard({
  id,
  title,
  pastel,
  icon,
  x,
  y,
  width,
  zIndex,
  minimized,
  zoom,
  isActive,
  onFocus,
  onMove,
  onToggleMinimize,
  onClose,
  children,
}: CanvasCardProps) {
  const dragState = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startX: number;
    startY: number;
  } | null>(null);

  const handleHeaderPointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if ((event.target as HTMLElement).closest("button")) {
      return;
    }

    event.stopPropagation();
    onFocus(id);

    event.currentTarget.setPointerCapture(event.pointerId);
    dragState.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startX: x,
      startY: y,
    };
  };

  const handleHeaderPointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const drag = dragState.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = (event.clientX - drag.startClientX) / zoom;
    const dy = (event.clientY - drag.startClientY) / zoom;
    onMove(id, drag.startX + dx, drag.startY + dy);
  };

  const handleHeaderPointerUp = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (dragState.current?.pointerId === event.pointerId) {
      dragState.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  return (
    <section
      aria-label={`${title} card`}
      onPointerDown={(e) => {
        e.stopPropagation();
        onFocus(id);
      }}
      style={{
        transform: `translate3d(${x}px, ${y}px, 0)`,
        width,
        zIndex,
      }}
      className={`absolute top-0 left-0 overflow-hidden rounded-[16px] border-2 border-[var(--line)] bg-[var(--surface)] ${
        isActive
          ? "shadow-[6px_6px_0_var(--line)]"
          : "shadow-[4px_4px_0_var(--line)]"
      }`}
    >
      {/* Draggable pastel header */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        onPointerCancel={handleHeaderPointerUp}
        onDoubleClick={(e) => {
          e.stopPropagation();
          onToggleMinimize(id);
        }}
        style={{ backgroundColor: pastel }}
        className="flex select-none items-center justify-between gap-2 border-b-2 border-[var(--line)] px-3.5 py-2 text-[#141414] cursor-grab active:cursor-grabbing"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 text-sm">{icon}</span>
          <h2 className="truncate font-mono text-xs font-bold tracking-wide">
            {title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMinimize(id);
            }}
            aria-label={minimized ? `Restore ${title}` : `Minimise ${title}`}
            title={minimized ? "Restore" : "Minimise"}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#141414]/40 bg-white/70 text-[#141414] transition-colors hover:bg-white"
          >
            {minimized ? (
              <LuPlus className="h-3 w-3" aria-hidden="true" />
            ) : (
              <LuMinus className="h-3 w-3" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            aria-label={`Close ${title}`}
            title="Close"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#141414]/40 bg-white/70 text-[#141414] transition-colors hover:bg-[#fecaca]"
          >
            <LuX className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Card body */}
      {!minimized && (
        <div className="max-h-[420px] overflow-y-auto p-4 text-sm text-[var(--ink)]">
          {children}
        </div>
      )}
    </section>
  );
}
