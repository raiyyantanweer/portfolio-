import type { ReactNode } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "accent" | "outline" | "dashed";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--line)] shadow-[4px_4px_0_var(--line)] nb-interactive",
  accent:
    "bg-[var(--accent)] text-[#141414] border-2 border-[var(--line)] shadow-[4px_4px_0_var(--line)] nb-interactive",
  outline:
    "bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--line)] shadow-[4px_4px_0_var(--line)] nb-interactive",
  dashed:
    "bg-[var(--surface)]/80 text-[var(--ink)] border-2 border-dashed border-[var(--line)] shadow-[4px_4px_0_var(--line)] nb-interactive",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm sm:text-base font-semibold leading-none cursor-pointer select-none";

/**
 * Tactile neo-brutalist pill button or link with hard offset shadow.
 */
export function Button({
  variant = "outline",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    const isInternalRoute = href.startsWith("/") && !href.endsWith(".pdf");

    if (isInternalRoute) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
