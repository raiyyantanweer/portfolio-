import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

/**
 * Full-width Contact band with large email link, social pills, and dashed canvas callout.
 */
export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-[84px] border-t-2 border-[var(--line)] bg-[radial-gradient(circle_at_85%_15%,var(--glow),transparent_52%),linear-gradient(to_bottom,var(--surface),var(--bg))] py-[100px] sm:py-[128px]"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-6">
        <h2 className="text-[clamp(2.75rem,8vw,5.25rem)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--ink)]">
          <span className="block">{site.contact.headingLine1}</span>
          <span className="block">{site.contact.headingLine2}</span>
        </h2>

        <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.65] text-[var(--muted)] sm:text-[19px]">
          {site.contact.subline}
        </p>

        <div className="mt-8">
          <a
            href={`mailto:${site.email}`}
            className="nb-highlight-link inline-block break-all px-0.5 text-[clamp(1.25rem,3.2vw,2rem)] font-bold tracking-tight text-[var(--ink)]"
          >
            {site.email}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Button
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            <span>GitHub</span>
            <span aria-hidden="true">↗</span>
          </Button>

          <Button
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            <span>LinkedIn</span>
            <span aria-hidden="true">↗</span>
          </Button>

          <Button
            href={site.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            <span>Résumé</span>
            <span aria-hidden="true">↓</span>
          </Button>
        </div>

        {/* Dashed canvas callout box */}
        <div className="mt-14 rounded-[18px] border-2 border-dashed border-[var(--line)] bg-[var(--surface)]/80 p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 min-[800px]:flex-row min-[800px]:items-center">
            <div className="max-w-[50ch] space-y-2">
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                {site.contact.canvasCallout.heading}
              </h3>
              <p className="text-base leading-relaxed text-[var(--muted)]">
                {site.contact.canvasCallout.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-2 min-[800px]:items-end">
              <Button href="/canvas" variant="accent">
                <span>{site.contact.canvasCallout.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Button>
              <span className="font-mono text-xs text-[var(--muted)]">
                {site.contact.canvasCallout.note}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
