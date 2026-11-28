"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site, type MoreProject, type WorkProject } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { DeviceFrame } from "@/components/DeviceFrame";

function ProjectRow({
  project,
  reversed,
}: {
  project: WorkProject;
  reversed: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.article
      className="grid items-center gap-8 min-[800px]:grid-cols-2 min-[800px]:gap-12"
      {...reveal}
    >
      <div className={reversed ? "min-[800px]:order-2" : "min-[800px]:order-1"}>
        <DeviceFrame
          src={project.image}
          alt={`${project.title} preview screenshot`}
          label={project.slug}
        />
      </div>

      <div
        className={`flex flex-col items-start gap-4 ${
          reversed ? "min-[800px]:order-1" : "min-[800px]:order-2"
        }`}
      >
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
          {project.index} / {project.year} · {project.category}
        </p>

        <div className="space-y-1.5">
          <h3 className="text-2xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
            {project.title}
          </h3>
          <p className="text-lg font-semibold leading-snug text-[var(--ink)]">
            {project.tagline}
          </p>
        </div>

        {project.award && (
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[#141414]">
            <span aria-hidden="true">🏆</span>
            <span>{project.award}</span>
          </span>
        )}

        <p className="text-[17px] leading-[1.65] text-[var(--muted)]">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Chip className="px-3 py-1 text-xs shadow-[2px_2px_0_var(--line)]">
                {tag}
              </Chip>
            </li>
          ))}
        </ul>

        <div className="pt-2">
          <Button
            href={`/work/${project.slug}`}
            variant="outline"
            className="px-4 py-2 text-sm"
          >
            <span>{site.sections.work.readMoreLabel}</span>
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Selected Work section with alternating device-frame rows and a compact "More" strip.
 */
export function Work() {
  const moreItems: readonly MoreProject[] = site.more;

  return (
    <section
      id="work"
      className="scroll-mt-[84px] pb-[100px] sm:pb-[128px]"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-6">
        <Eyebrow label={site.sections.work.eyebrow} className="mb-4" />
        <h2 className="mb-12 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:mb-16 sm:text-5xl">
          {site.sections.work.heading}
        </h2>

        <div className="space-y-16 sm:space-y-24">
          {site.work.map((project, index) => (
            <ProjectRow
              key={project.slug}
              project={project}
              reversed={index % 2 === 1}
            />
          ))}
        </div>

        {/* Compact "More" strip */}
        <div className="mt-16 border-t-2 border-[var(--line)]/20 pt-12 sm:mt-24">
          <h3 className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            {site.sections.work.moreHeading}
          </h3>

          <div
            className={`grid gap-5 ${
              moreItems.length === 2 || moreItems.length === 4
                ? "min-[800px]:grid-cols-2"
                : "min-[800px]:grid-cols-3"
            }`}
          >
            {moreItems.map((item) => (
              <Card key={item.title} className="flex flex-col justify-between p-5">
                <div>
                  <div className="mb-1.5 flex items-start justify-between gap-3">
                    <h4 className="text-lg font-bold tracking-tight text-[var(--ink)]">
                      {item.title}
                    </h4>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.title} GitHub repository`}
                        className="nb-highlight-link shrink-0 font-mono text-xs font-bold text-[var(--ink)]"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Chip className="px-2.5 py-0.5 text-xs shadow-[2px_2px_0_var(--line)]">
                        {tag}
                      </Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
