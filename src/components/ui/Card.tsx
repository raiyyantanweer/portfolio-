import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

/**
 * Surface card with 2px solid outline, 16px radius, and hard offset shadow.
 */
export function Card({
  children,
  interactive = false,
  className = "",
}: CardProps) {
  return (
    <div
      className={`nb-card ${interactive ? "nb-interactive" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
