import type { ReactNode } from "react";

type BadgeVariant = "section" | "status";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dotClassName?: string;
};

/**
 * Reusable minimal badge component.
 * Supports section labels (uppercase with dot) and status indicators (pill shape).
 */
export function Badge({ children, variant = "section", className = "", dotClassName = "bg-accent-hero" }: BadgeProps) {
  if (variant === "status") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/10 px-3 py-1 font-mono text-[12px] font-medium text-secondary transition-colors duration-300 hover:border-border/60 hover:bg-secondary/20 ${className}`}
      >
        {children}
      </span>
    );
  }

  /* Section variant */
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-muted transition-all duration-300 hover:opacity-80 hover:text-primary cursor-default ${className}`}
    >
      <span className={`size-1.5 rounded-full ${dotClassName}`} />
      {children}
    </span>
  );
}