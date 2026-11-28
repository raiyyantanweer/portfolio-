"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * About section with framed portrait placeholder on the left and bio copy on the right.
 */
export function About() {
  const prefersReducedMotion = useReducedMotion();

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="about"
      className="scroll-mt-[84px] py-[100px] sm:py-[128px]"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-6">
        <Eyebrow label={site.about.eyebrow} className="mb-4" />
        <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:mb-12 sm:text-5xl">
          {site.about.heading}
        </h2>

        <motion.div
          className="grid items-center gap-8 min-[800px]:grid-cols-[minmax(0,300px)_1fr] min-[800px]:gap-12"
          {...reveal}
        >
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[16px] border-2 border-[var(--line)] bg-[var(--surface)] shadow-[4px_4px_0_var(--line)] min-[800px]:mx-0">
            <Image
              src={site.about.photo}
              alt={site.about.photoAlt}
              width={720}
              height={1280}
              sizes="(max-width: 800px) 300px, 300px"
              className="block aspect-[4/5] h-auto w-full object-cover object-[50%_20%]"
            />
          </div>

          <div className="space-y-6">
            <p className="text-[17px] leading-[1.75] text-[var(--ink)] sm:text-[19px]">
              {site.about.copy}
            </p>

            <blockquote className="relative rounded-[14px] border-2 border-[var(--line)] bg-[var(--surface)] px-5 py-4 shadow-[4px_4px_0_var(--line)] sm:px-6 sm:py-5">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--accent)] font-mono text-sm font-bold text-[#141414]"
                >
                  “
                </span>
                <p className="text-base font-medium leading-relaxed text-[var(--ink)] sm:text-[17px]">
                  {site.about.quote}
                </p>
              </div>
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
