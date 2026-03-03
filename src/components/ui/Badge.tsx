import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "accent" | "outline" | "muted";

interface BadgeProps {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  className?: string;
  children: React.ReactNode;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[var(--surface-raised)] text-[var(--text-secondary)] border border-[var(--border)]",
  success: "bg-[var(--green-bg)] text-[var(--green)] border border-[oklch(0.68_0.15_145_/_0.25)]",
  warning: "bg-[var(--amber-bg)] text-[var(--amber)] border border-[oklch(0.72_0.15_72_/_0.25)]",
  danger: "bg-[var(--accent-bg)] text-[var(--accent-bright)] border border-[var(--accent-border)]",
  accent: "bg-[var(--accent)] text-[var(--text-primary)] border border-[var(--accent-border)]",
  outline: "bg-transparent text-[var(--text-secondary)] border border-[var(--border)]",
  muted: "bg-[var(--surface)] text-[var(--text-muted)] border border-[var(--border-subtle)]",
};

export function Badge({ variant = "default", size = "sm", className, children, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-display font-medium rounded-[var(--radius-sm)] tabular-nums",
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1",
        variantStyles[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full flex-shrink-0",
            variant === "success" && "bg-[var(--green)]",
            variant === "warning" && "bg-[var(--amber)]",
            variant === "danger" && "bg-[var(--accent-bright)]",
            variant === "accent" && "bg-[var(--text-primary)]",
            (variant === "default" || variant === "outline" || variant === "muted") &&
              "bg-[var(--text-muted)]"
          )}
        />
      )}
      {children}
    </span>
  );
}
