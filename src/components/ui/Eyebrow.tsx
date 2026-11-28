interface EyebrowProps {
  label: string;
  className?: string;
  ruleClassName?: string;
}

/**
 * Tiny uppercase monospace section eyebrow followed by a thin horizontal rule.
 */
export function Eyebrow({
  label,
  className = "",
  ruleClassName = "",
}: EyebrowProps) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`.trim()}>
      <span className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`h-px flex-1 bg-[var(--line)]/25 ${ruleClassName}`.trim()}
      />
    </div>
  );
}
