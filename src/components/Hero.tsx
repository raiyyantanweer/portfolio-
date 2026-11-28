"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

/**
 * Full-bleed neo-brutalist hero with 74px grid, top-left radial accent glow, stacked display name, and CTAs.
 */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const itemAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { y: 12 },
        animate: { y: 0 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="hero"
      className="hero-grid-bg relative flex min-h-[calc(100svh-74px)] items-center border-b-2 border-[var(--line)] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1000px] px-5 sm:px-6">
        <motion.div
          className="flex flex-col items-start gap-7 sm:gap-8"
          {...itemAnimation}
        >
          <Eyebrow
            label={site.hero.eyebrow}
            className="w-full max-w-[260px] sm:max-w-[320px]"
          />

          <h1 className="font-sans text-[clamp(3.1rem,11.5vw,7.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--ink)]">
            <span className="block">{site.firstName}</span>
            <span className="block">{site.lastName}</span>
          </h1>

          <p className="max-w-[38ch] text-[clamp(1.125rem,2.4vw,1.45rem)] font-medium leading-[1.48] text-[var(--ink)]">
            {site.hero.taglineSegments.map((segment, index) =>
              segment.bold ? (
                <strong key={index} className="font-bold">
                  {segment.text}
                </strong>
              ) : (
                <span key={index}>{segment.text}</span>
              ),
            )}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              href={site.hero.primaryCta.href}
              variant="primary"
              className="py-2 pl-5 pr-2.5"
            >
              <span>{site.hero.primaryCta.label}</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--accent)] text-base font-bold text-[#141414]"
              >
                →
              </span>
            </Button>

            <Button
              href={site.hero.canvasCta.href}
              variant="dashed"
              className="flex-wrap gap-2 px-4 py-2.5 text-left text-sm"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <span aria-hidden="true" className="text-[var(--ink)]">
                  •
                </span>
                <span>{site.hero.canvasCta.label}</span>
              </span>
              <span className="rounded-full border-[1.5px] border-[var(--line)] bg-[var(--accent)] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#141414]">
                {site.hero.canvasCta.badge}
              </span>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
