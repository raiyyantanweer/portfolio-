"use client";

import type { ReactNode } from "react";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiNumpy,
  SiPandas,
  SiReact,
  SiScikitlearn,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { site, type SkillGroup } from "@/content/site";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Multi-color Python logo mark matching the official blue & yellow emblem.
 */
function PythonMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <path
        fill="#3776AB"
        d="M11.9 2c-4.7 0-4.4 2-4.4 2v2.1h4.5v.6H5.8S2.5 6.3 2.5 11.4s2.9 4.9 2.9 4.9h1.7v-2.4s-.1-2.9 2.8-2.9h4.6s2.6 0 2.6-2.5V4.6S17.5 2 11.9 2zm-2.5 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c4.7 0 4.4-2 4.4-2v-2.1H12v-.6h6.2s3.3.4 3.3-4.7-2.9-4.9-2.9-4.9h-1.7v2.4s.1 2.9-2.8 2.9H9.5s-2.6 0-2.6 2.5v3.9S6.5 22 12.1 22zm2.5-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
      />
    </svg>
  );
}

/**
 * Rounded yellow JS badge matching the JavaScript brand square.
 */
function JavaScriptMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="3.5"
        fill="#F7DF1E"
        stroke="#141414"
        strokeWidth="1.8"
      />
      <path
        fill="#141414"
        d="M11.1 17.6c0 1.2-.7 1.9-1.9 1.9-.8 0-1.4-.4-1.8-1l1-.7c.2.4.5.6.9.6.5 0 .7-.2.7-.9v-4.7h1.1v4.8zm2.3.5c.4.4.9.6 1.5.6.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.1-1l-.4-.2c-1-.4-1.6-1-1.6-2.1 0-1.1.9-1.9 2.1-1.9.9 0 1.6.3 2 1l-1 .6c-.3-.4-.6-.6-1-.6-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.2.5 1.8 1 1.8 2.2 0 1.3-1 2-2.4 2-1.3 0-2.1-.5-2.6-1.4l1-.8z"
      />
    </svg>
  );
}

/**
 * Multi-tone Firebase flame emblem.
 */
function FirebaseMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <path fill="#FFA000" d="M4.5 18.6 7.3 3.4c.1-.5.8-.6 1-.2l2.9 5.5-6.7 9.9z" />
      <path fill="#F57C00" d="M19.5 18.6 17.3 5.5c-.1-.5-.7-.7-1.1-.3L4.5 18.6l6.9 3.8c.4.2.9.2 1.3 0l6.8-3.8z" />
      <path fill="#FFCA28" d="m14.1 10.7-2.9-2-6.7 9.9 9.6-7.9z" />
    </svg>
  );
}

/**
 * Teal pipeline-node emblem for MediaPipe.
 */
function MediaPipeMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <path
        d="M5 12h6l3-5h5M11 12l3 5h5"
        fill="none"
        stroke="#0097A7"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="12" r="2.3" fill="#00ACC1" />
      <circle cx="19" cy="7" r="2.3" fill="#00838F" />
      <circle cx="19" cy="17" r="2.3" fill="#26C6DA" />
    </svg>
  );
}

function renderSkillIcon(iconKey?: string): ReactNode {
  switch (iconKey) {
    case "c":
      return <SiC aria-hidden="true" className="h-4 w-4 shrink-0 text-[#00599C]" />;
    case "cplusplus":
      return <SiCplusplus aria-hidden="true" className="h-4 w-4 shrink-0 text-[#00599C]" />;
    case "python":
      return <PythonMark />;
    case "javascript":
      return <JavaScriptMark />;
    case "html5":
      return <SiHtml5 aria-hidden="true" className="h-4 w-4 shrink-0 text-[#E34F26]" />;
    case "css3":
      return <SiCss aria-hidden="true" className="h-4 w-4 shrink-0 text-[#1572B6]" />;
    case "react":
      return <SiReact aria-hidden="true" className="h-4 w-4 shrink-0 text-[#087EA4] [html[data-theme='dark']_&]:text-[#61DAFB]" />;
    case "pandas":
      return <SiPandas aria-hidden="true" className="h-4 w-4 shrink-0 text-[#150458] [html[data-theme='dark']_&]:text-[#E70488]" />;
    case "numpy":
      return <SiNumpy aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4DABCF]" />;
    case "scikitlearn":
      return <SiScikitlearn aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F7931E]" />;
    case "mediapipe":
      return <MediaPipeMark />;
    case "git":
      return <SiGit aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F05032]" />;
    case "github":
      return <SiGithub aria-hidden="true" className="h-4 w-4 shrink-0 text-current" />;
    case "firebase":
      return <FirebaseMark />;
    case "visualstudiocode":
      return <VscVscode aria-hidden="true" className="h-4 w-4 shrink-0 text-[#007ACC]" />;
    default:
      return null;
  }
}

/**
 * Grouped skills matrix with uppercase category labels, brand-colored icons, and accent hover fill.
 */
export function Toolbox() {
  const skillGroups: readonly SkillGroup[] = site.skills;

  return (
    <section
      id="skills"
      className="scroll-mt-[84px] pb-[100px] sm:pb-[128px]"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-6">
        <Eyebrow label={site.sections.toolbox.eyebrow} className="mb-4" />
        <h2 className="mb-10 text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:mb-12 sm:text-5xl">
          {site.sections.toolbox.heading}
        </h2>

        <div className="divide-y divide-[var(--line)]/15 border-y-2 border-[var(--line)]">
          {skillGroups.map((row) => (
            <div
              key={row.group}
              className="grid gap-4 py-6 min-[800px]:grid-cols-[180px_1fr] min-[800px]:items-center min-[800px]:gap-8"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                {row.group}
              </h3>

              <ul className="flex flex-wrap gap-3">
                {row.items.map((item) => {
                  const iconNode = renderSkillIcon(item.icon);
                  return (
                    <li key={item.name}>
                      <Chip
                        interactive
                        className="hover:bg-[var(--accent)] hover:text-[#141414]"
                      >
                        {iconNode}
                        <span>{item.name}</span>
                      </Chip>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
