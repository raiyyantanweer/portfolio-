import type { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

/**
 * Rounded pill tag or skill chip with neo-brutalist outline.
 */
export function Chip({
  children,
  interactive = false,
  className = "",
}: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--ink)] shadow-[3px_3px_0_var(--line)] ${
        interactive ? "nb-interactive" : ""
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}
