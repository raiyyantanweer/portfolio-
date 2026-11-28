import { site, type EducationEntry } from "@/content/site";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Three-column summary cards for Education, Certifications, and Links.
 */
export function RestOfIt() {
  const educationItems: readonly EducationEntry[] = site.education;
  const linkItems = [
    { label: "GitHub", href: site.links.github, suffix: "↗", external: true },
    { label: "LinkedIn", href: site.links.linkedin, suffix: "↗", external: true },
    { label: "Résumé", href: site.links.resume, suffix: "↓", external: true },
  ];

  return (
    <section
      id="rest"
      className="scroll-mt-[84px] pb-[100px] sm:pb-[128px]"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-6">
        <Eyebrow label={site.sections.rest.eyebrow} className="mb-4" />
        <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:mb-12 sm:text-5xl">
          {site.sections.rest.heading}
        </h2>

        <div className="grid gap-6 min-[800px]:grid-cols-3">
          {/* Education card */}
          <Card className="flex flex-col p-6">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
              {site.sections.rest.educationLabel}
            </h3>
            <ul className="divide-y divide-[var(--line)]/20">
              {educationItems.map((edu) => (
                <li key={edu.degree} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="text-base font-bold leading-snug text-[var(--ink)]">
                    {edu.degree}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                    {[edu.detail, edu.period].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          </Card>

          {/* Certifications card */}
          <Card className="flex flex-col p-6">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
              {site.sections.rest.certificationsLabel}
            </h3>
            <ul className="divide-y divide-[var(--line)]/20">
              {site.certifications.map((cert) => (
                <li key={cert.title} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-bold leading-snug text-[var(--ink)]">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
                    {cert.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </Card>

          {/* Links card */}
          <Card className="flex flex-col p-6">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
              {site.sections.rest.linksLabel}
            </h3>
            <ul className="divide-y divide-[var(--line)]/20">
              {linkItems.map((item) => (
                <li key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="nb-highlight-link inline-flex items-center gap-1.5 px-0.5 py-0.5 text-base font-bold text-[var(--ink)]"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-sm">
                      {item.suffix}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
