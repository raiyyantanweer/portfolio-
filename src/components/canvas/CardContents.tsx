"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { site, type EducationEntry, type WorkProject } from "@/content/site";
import {
  THEME_PALETTES,
  type ThemePalette,
} from "@/content/themes";
import type { CanvasCardId } from "@/components/canvas/canvasConfig";

/* ---------------- Profile ---------------- */
export function ProfileCardContent({
  onOpenCard,
}: {
  onOpenCard: (id: CanvasCardId) => void;
}) {
  return (
    <div className="flex flex-col items-center space-y-3 text-center">
      <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--line)] bg-[var(--accent)] text-base font-bold text-[#141414] shadow-[3px_3px_0_var(--line)]">
        {site.initials}
      </div>
      <div>
        <h3 className="text-xl font-bold tracking-tight">{site.name}</h3>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
          {site.location}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-[var(--muted)]">
        {site.hero.tagline}
      </p>
      <div className="flex flex-wrap justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onOpenCard("work")}
          className="rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[#141414] shadow-[2px_2px_0_var(--line)] hover:brightness-95"
        >
          Explore work →
        </button>
        <button
          type="button"
          onClick={() => onOpenCard("contact")}
          className="rounded-full border-2 border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold text-[var(--ink)] shadow-[2px_2px_0_var(--line)]"
        >
          Contact
        </button>
      </div>
    </div>
  );
}

/* ---------------- About ---------------- */
export function AboutCardContent() {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-20 shrink-0 overflow-hidden rounded-[12px] border-2 border-[var(--line)] shadow-[2px_2px_0_var(--line)]">
          <Image
            src={site.about.photo}
            alt={site.about.photoAlt}
            width={720}
            height={1280}
            className="aspect-[4/5] w-full object-cover object-[50%_20%]"
          />
        </div>
        <p className="text-xs leading-relaxed text-[var(--ink)]">
          {site.about.copy}
        </p>
      </div>
      <p className="rounded-[10px] border border-[var(--line)]/40 bg-[var(--bg)] px-3 py-2 text-xs italic text-[var(--muted)]">
        “{site.about.quote}”
      </p>
    </div>
  );
}

/* ---------------- Work ---------------- */
export function WorkCardContent() {
  const projects: readonly WorkProject[] = site.work;
  return (
    <ul className="space-y-2.5">
      {projects.map((p) => (
        <li
          key={p.slug}
          className="rounded-[12px] border-2 border-[var(--line)]/30 bg-[var(--bg)] p-2.5 transition-colors hover:border-[var(--line)]"
        >
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/work/${p.slug}`}
              className="text-sm font-bold text-[var(--ink)] hover:underline"
            >
              {p.title}
            </Link>
            <span className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--muted)]">
              {p.category}
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">{p.tagline}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Experience ---------------- */
export function ExperienceCardContent() {
  return (
    <ul className="space-y-2.5">
      {site.experience.map((exp) => (
        <li
          key={exp.id}
          className="rounded-[12px] border border-[var(--line)]/25 bg-[var(--bg)] p-2.5"
        >
          <p className="text-xs font-bold text-[var(--ink)]">{exp.title}</p>
          <p className="font-mono text-[11px] text-[var(--muted)]">
            {exp.role} · {exp.date}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- Stack ---------------- */
export function StackCardContent() {
  return (
    <div className="space-y-3">
      {site.skills.map((group) => (
        <div key={group.group}>
          <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">
            {group.group}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span
                key={item.name}
                className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink)]"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Education ---------------- */
export function EducationCardContent() {
  const eduItems: readonly EducationEntry[] = site.education;
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">
          Education
        </p>
        <ul className="space-y-2">
          {eduItems.map((edu) => (
            <li key={edu.degree} className="border-b border-[var(--line)]/15 pb-2 last:border-b-0 last:pb-0">
              <p className="text-xs font-bold">{edu.degree}</p>
              <p className="text-xs text-[var(--muted)]">{edu.institution}</p>
              <p className="font-mono text-[11px] text-[var(--muted)]">
                {[edu.detail, edu.period].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">
          Certifications
        </p>
        <ul className="space-y-1 text-xs">
          {site.certifications.map((cert) => (
            <li key={cert.title}>
              <span className="font-semibold">{cert.title}</span>{" "}
              <span className="text-[var(--muted)]">— {cert.issuer}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- Contact ---------------- */
export function ContactCardContent() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors.
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-[var(--muted)]">
        {site.contact.subline}
      </p>
      <div className="flex items-center justify-between gap-2 rounded-[10px] border-2 border-[var(--line)] bg-[var(--bg)] px-3 py-2">
        <a
          href={`mailto:${site.email}`}
          className="truncate text-xs font-bold text-[var(--ink)] underline"
        >
          {site.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--accent)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#141414]"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold hover:bg-[var(--accent)] hover:text-[#141414]"
        >
          GitHub ↗
        </a>
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-semibold hover:bg-[var(--accent)] hover:text-[#141414]"
        >
          LinkedIn ↗
        </a>
      </div>
    </div>
  );
}

/* ---------------- Resume ---------------- */
export function ResumeCardContent() {
  return (
    <div className="space-y-3">
      <div className="rounded-[10px] border border-[var(--line)]/25 bg-[var(--bg)] p-3">
        <p className="text-xs font-bold text-[var(--ink)]">{site.name}</p>
        <p className="font-mono text-[10px] text-[var(--muted)]">
          B.Tech. CSE · United College of Engineering and Research
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
          {site.resumeSummary}
        </p>
      </div>

      <p className="font-mono text-[10px] text-[var(--muted)]">
        {site.email} · {site.phone}
      </p>

      <div className="flex flex-wrap gap-2">
        <a
          href={site.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3.5 py-1.5 text-xs font-bold text-[#141414] shadow-[2px_2px_0_var(--line)]"
        >
          View PDF ↗
        </a>
        <a
          href={site.links.resume}
          download="Raiyyan_Tanweer_Resume.pdf"
          className="rounded-full border-2 border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-[2px_2px_0_var(--line)]"
        >
          Download ↓
        </a>
        <Link
          href="/"
          className="rounded-full border-2 border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] shadow-[2px_2px_0_var(--line)]"
        >
          Main site →
        </Link>
      </div>
    </div>
  );
}

/* ---------------- Themes ---------------- */
export function ThemesCardContent({
  activePaletteId,
  onSelectPalette,
}: {
  activePaletteId: string;
  onSelectPalette: (palette: ThemePalette) => void;
}) {
  const lightPalettes = THEME_PALETTES.filter((p) => p.mode === "light");
  const darkPalettes = THEME_PALETTES.filter((p) => p.mode === "dark");

  const renderGroup = (label: string, items: readonly ThemePalette[]) => (
    <div>
      <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">
        {label}
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {items.map((palette) => {
          const active = activePaletteId === palette.id;
          return (
            <button
              key={palette.id}
              type="button"
              onClick={() => onSelectPalette(palette)}
              className={`flex items-center justify-between gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                active
                  ? "border-2 border-[var(--line)] bg-[var(--accent)] text-[#141414]"
                  : "border-[var(--line)]/30 bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--line)]"
              }`}
            >
              <span className="truncate">{palette.name}</span>
              <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#141414]/40"
                  style={{ backgroundColor: palette.bg }}
                />
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#141414]/40"
                  style={{ backgroundColor: palette.accent }}
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      {renderGroup("Light", lightPalettes)}
      {renderGroup("Dark", darkPalettes)}
    </div>
  );
}

/* ---------------- Now ---------------- */
export function NowCardContent() {
  return (
    <div className="space-y-2.5">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">
        {site.canvas.now.eyebrow}
      </p>
      <ul className="space-y-2">
        {site.canvas.now.items.map((item) => (
          <li key={item.label} className="text-xs leading-snug">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
              {item.label}:{" "}
            </span>
            <span className="text-[var(--ink)]">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Notes (localStorage) ---------------- */
interface DeskNote {
  id: string;
  text: string;
  author: string;
}

const NOTES_KEY = "portfolio-canvas-notes";
const NOTES_EVENT = "portfolio-canvas-notes-change";
const EMPTY_NOTES_JSON = "[]";

function subscribeNotes(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(NOTES_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(NOTES_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getNotesRaw(): string {
  if (typeof window === "undefined") return EMPTY_NOTES_JSON;
  try {
    return window.localStorage.getItem(NOTES_KEY) || EMPTY_NOTES_JSON;
  } catch {
    return EMPTY_NOTES_JSON;
  }
}

let noteSeq = 0;
function createNoteId(): string {
  noteSeq += 1;
  return `note-${noteSeq}-${Math.random().toString(36).slice(2, 7)}`;
}

export function NotesCardContent() {
  const rawJson = useSyncExternalStore(
    subscribeNotes,
    getNotesRaw,
    () => EMPTY_NOTES_JSON,
  );
  const [draft, setDraft] = useState("");
  const [author, setAuthor] = useState("");

  let notes: DeskNote[] = [];
  try {
    const parsed = JSON.parse(rawJson);
    if (Array.isArray(parsed)) {
      notes = parsed;
    }
  } catch {
    notes = [];
  }

  const saveNotes = (next: DeskNote[]) => {
    try {
      window.localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
    window.dispatchEvent(new Event(NOTES_EVENT));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    const next: DeskNote[] = [
      {
        id: createNoteId(),
        text: trimmed,
        author: author.trim() || "visitor",
      },
      ...notes,
    ].slice(0, 12);
    saveNotes(next);
    setDraft("");
  };

  const handleDelete = (id: string) => {
    saveNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleAdd} className="space-y-2">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Leave a note (saved in your browser)..."
          rows={2}
          className="w-full resize-none rounded-[10px] border-2 border-[var(--line)] bg-[var(--bg)] p-2 text-xs text-[var(--ink)] placeholder:text-[var(--muted)]"
        />
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Name (optional)"
            className="min-w-0 flex-1 rounded-[10px] border-2 border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink)] placeholder:text-[var(--muted)]"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[#141414]"
          >
            Save
          </button>
        </div>
      </form>

      {notes.length === 0 ? (
        <p className="text-xs text-[var(--muted)]">
          No notes yet. Anything you write stays in localStorage.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex items-start justify-between gap-2 rounded-[10px] border border-[var(--line)]/25 bg-[var(--bg)] px-2.5 py-1.5 text-xs"
            >
              <div className="min-w-0">
                <p className="break-words text-[var(--ink)]">{note.text}</p>
                <p className="font-mono text-[10px] text-[var(--muted)]">
                  — {note.author}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(note.id)}
                aria-label="Delete note"
                className="shrink-0 font-mono text-[10px] text-[var(--muted)] hover:text-[var(--ink)]"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------------- Typing Test ---------------- */
export function TypingCardContent() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  const target = site.canvas.typingPrompts[promptIndex];
  const isDone = typed.length >= target.length;

  useEffect(() => {
    if (!startedAt || isDone) return;
    const id = window.setInterval(() => {
      setElapsedSec((Date.now() - startedAt) / 1000);
    }, 100);
    return () => window.clearInterval(id);
  }, [startedAt, isDone]);

  const handleChange = (value: string) => {
    if (!startedAt && value.length > 0) {
      setStartedAt(Date.now());
      setElapsedSec(0);
    }
    setTyped(value);
    if (value.length >= target.length && startedAt) {
      setElapsedSec((Date.now() - startedAt) / 1000);
    }
  };

  const resetTest = (nextIndex?: number) => {
    if (typeof nextIndex === "number") {
      setPromptIndex(nextIndex);
    }
    setTyped("");
    setStartedAt(null);
    setElapsedSec(0);
  };

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correctChars++;
  }
  const accuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const minutes = Math.max(elapsedSec / 60, 1 / 60);
  const wpm =
    typed.length > 0 && elapsedSec > 0.4
      ? Math.round(correctChars / 5 / minutes)
      : 0;

  return (
    <div className="space-y-2.5">
      <p className="rounded-[10px] border border-[var(--line)]/25 bg-[var(--bg)] p-2.5 font-mono text-xs leading-relaxed">
        {target.split("").map((ch, idx) => {
          let cls = "text-[var(--muted)]";
          if (idx < typed.length) {
            cls =
              typed[idx] === ch
                ? "text-[var(--ink)] font-bold"
                : "bg-red-500/25 text-red-600";
          }
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          );
        })}
      </p>

      <input
        type="text"
        value={typed}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Start typing here..."
        aria-label="Typing test input"
        className="w-full rounded-[10px] border-2 border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] placeholder:text-[var(--muted)]"
      />

      <div className="flex items-center justify-between font-mono text-[11px]">
        <span>
          <strong>{wpm}</strong> WPM · <strong>{accuracy}%</strong> acc
        </span>
        <button
          type="button"
          onClick={() =>
            resetTest((promptIndex + 1) % site.canvas.typingPrompts.length)
          }
          className="rounded-full border border-[var(--line)] bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[#141414]"
        >
          {isDone ? "Next prompt" : "Reset"}
        </button>
      </div>
    </div>
  );
}
