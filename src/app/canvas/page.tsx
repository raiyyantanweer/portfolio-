import { Suspense } from "react";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { Desk } from "@/components/canvas/Desk";

export const metadata: Metadata = {
  title: `${site.name} — The Canvas`,
  description: "Interactive draggable desk version of Raiyyan Tanweer's portfolio.",
};

export default function CanvasPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <Suspense
        fallback={
          <div className="canvas-grid-bg flex h-screen w-screen items-center justify-center font-mono text-xs text-[var(--muted)]">
            Loading desk...
          </div>
        }
      >
        <Desk />
      </Suspense>
    </main>
  );
}
