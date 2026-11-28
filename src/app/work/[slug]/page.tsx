import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site, type WorkProject } from "@/content/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DeviceFrame } from "@/components/DeviceFrame";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return site.work.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = site.work.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: `Work — ${site.name}`,
    };
  }

  return {
    title: `${project.title} — ${site.name}`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
      images: [
        {
          url: project.image,
          alt: `${project.title} preview screenshot`,
        },
      ],
    },
  };
}

export default async function WorkWriteupPage({ params }: PageProps) {
  const { slug } = await params;
  const projects: readonly WorkProject[] = site.work;
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject =
    projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:border-2 focus:border-[var(--line)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#141414]"
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className="flex-1 py-12 sm:py-20">
        <article className="mx-auto max-w-[1000px] px-5 sm:px-6">
          <div className="mb-8">
            <Button href="/#work" variant="outline" className="px-4 py-2 text-sm">
              <span aria-hidden="true">←</span>
              <span>Back to selected work</span>
            </Button>
          </div>

          <header className="mb-10 space-y-5 sm:mb-12">
            <Eyebrow
              label={`${project.index} / ${project.year} · ${project.category}`}
              className="max-w-[320px]"
            />

            <h1 className="text-[clamp(2.4rem,7vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]">
              {project.title}
            </h1>

            <p className="max-w-[48ch] text-xl font-semibold leading-snug text-[var(--ink)] sm:text-2xl">
              {project.tagline}
            </p>

            {project.award && (
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3.5 py-1 text-xs font-bold text-[#141414]">
                  <span aria-hidden="true">🏆</span>
                  <span>{project.award}</span>
                </span>
              </div>
            )}

            <ul className="flex flex-wrap gap-2 pt-1">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Chip className="px-3 py-1 text-xs shadow-[2px_2px_0_var(--line)]">
                    {tag}
                  </Chip>
                </li>
              ))}
            </ul>

            {(project.writeup.liveUrl || project.writeup.repoUrl) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {project.writeup.liveUrl && (
                  <Button
                    href={project.writeup.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="accent"
                  >
                    <span>Live demo</span>
                    <span aria-hidden="true">↗</span>
                  </Button>
                )}
                {project.writeup.repoUrl && (
                  <Button
                    href={project.writeup.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                  >
                    <span>Source code</span>
                    <span aria-hidden="true">↗</span>
                  </Button>
                )}
              </div>
            )}
          </header>

          <div className="mb-12 sm:mb-16">
            <DeviceFrame
              src={project.image}
              alt={`${project.title} preview screenshot`}
              label={project.slug}
            />
          </div>

          <div className="grid gap-6">
            <Card className="p-6 sm:p-8">
              <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
                Key points
              </h2>
              <p className="mb-5 text-[17px] leading-[1.7] text-[var(--ink)]">
                {project.writeup.summary}
              </p>
              <ul className="space-y-2.5">
                {project.writeup.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[16px] leading-[1.6] text-[var(--ink)] sm:text-[17px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-2 w-2 shrink-0 border border-[var(--line)] bg-[var(--accent)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {project.writeup.sections.map((section) => (
              <Card key={section.heading} className="p-6 sm:p-8">
                <h2 className="mb-3 text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                  {section.heading}
                </h2>
                <p className="text-[17px] leading-[1.7] text-[var(--muted)]">
                  {section.body}
                </p>
              </Card>
            ))}
          </div>

          {/* Previous / Next project navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--line)]/20 pt-8"
          >
            <div>
              {prevProject && (
                <Button
                  href={`/work/${prevProject.slug}`}
                  variant="outline"
                  className="px-4 py-2.5 text-sm"
                >
                  <span aria-hidden="true">←</span>
                  <span>{prevProject.title}</span>
                </Button>
              )}
            </div>

            <div>
              {nextProject && (
                <Button
                  href={`/work/${nextProject.slug}`}
                  variant="outline"
                  className="px-4 py-2.5 text-sm"
                >
                  <span>{nextProject.title}</span>
                  <span aria-hidden="true">→</span>
                </Button>
              )}
            </div>
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  );
}
