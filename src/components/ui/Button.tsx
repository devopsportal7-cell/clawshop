"use client";
import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--text-primary)] hover:bg-[var(--accent-bright)] active:bg-[var(--accent-dim)] shadow-[var(--shadow-accent)] border border-[var(--accent-border)]",
  secondary:
    "bg-[var(--surface-raised)] text-[var(--text-primary)] hover:bg-[var(--surface-overlay)] border border-[var(--border)]",
  outline:
    "bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface)] border border-[var(--border)] hover:border-[oklch(0.35_0.008_55)]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] border border-transparent",
  danger:
    "bg-[oklch(0.45_0.17_22)] text-[var(--text-primary)] hover:bg-[oklch(0.52_0.18_22)] border border-[oklch(0.36_0.12_22)]",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5 rounded-[var(--radius-md)]",
  md: "h-10 px-4 text-sm gap-2 rounded-[var(--radius-md)]",
  lg: "h-12 px-6 text-base gap-2.5 rounded-[var(--radius-lg)]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading,
      fullWidth,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center font-display font-medium tracking-[-0.01em] transition-all duration-150 cursor-pointer select-none",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {loading && (
          <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
