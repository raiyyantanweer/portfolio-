"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only custom dot cursor with a smoothly trailing soft accent radial glow.
 */
export function CursorFollower() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    const glowEl = glowRef.current;
    const dotEl = dotRef.current;
    if (!glowEl || !dotEl) {
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");
    document.documentElement.style.setProperty("cursor", "none", "important");

    let targetX = -500;
    let targetY = -500;
    let glowX = -500;
    let glowY = -500;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      glowX += (targetX - glowX) * 0.15;
      glowY += (targetY - glowY) * 0.15;
      glowEl.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;

      if (
        Math.abs(targetX - glowX) > 0.1 ||
        Math.abs(targetY - glowY) > 0.1
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;
      dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!visible) {
        visible = true;
        glowX = targetX;
        glowY = targetY;
        dotEl.style.opacity = "1";
        glowEl.style.opacity = "1";
      }

      const target = event.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select"),
      );
      dotEl.dataset.active = isInteractive ? "true" : "false";

      scheduleTick();
    };

    const onMouseLeave = () => {
      visible = false;
      dotEl.style.opacity = "0";
      glowEl.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      document.documentElement.style.removeProperty("cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="cursor-glow-layer pointer-events-none fixed top-0 left-0 z-[60] -mt-[170px] -ml-[170px] h-[340px] w-[340px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, var(--cursor-glow) 0%, transparent 68%)",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        data-active="false"
        className="pointer-events-none fixed top-0 left-0 z-[70] -mt-1 -ml-1 h-2 w-2 rounded-full bg-[var(--ink)] opacity-0 ring-1 ring-[var(--bg)] transition-[opacity,width,height,margin,background-color,box-shadow] duration-150 data-[active='true']:h-2.5 data-[active='true']:w-2.5 data-[active='true']:-mt-[5px] data-[active='true']:-ml-[5px] data-[active='true']:bg-[var(--accent)] data-[active='true']:ring-[1.5px] data-[active='true']:ring-[var(--line)]"
      />
    </>
  );
}
