"use client";
import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

type InputBaseProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix">;

interface InputProps extends InputBaseProps {
  label?: string;
  error?: string;
  hint?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, prefix, suffix, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-display font-medium text-[var(--text-secondary)]"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "flex items-center h-10 bg-[var(--surface)] border rounded-[var(--radius-md)] transition-all duration-150",
            error
              ? "border-[var(--accent-border)] focus-within:border-[var(--accent-bright)]"
              : "border-[var(--border)] focus-within:border-[oklch(0.38_0.008_55)]",
            "focus-within:bg-[var(--surface-raised)]"
          )}
        >
          {prefix && (
            <span className="pl-3 text-[var(--text-muted)] flex items-center flex-shrink-0">
              {prefix}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "flex-1 bg-transparent px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-disabled)]",
              "outline-none w-full min-w-0",
              prefix && "pl-2",
              suffix && "pr-2",
              className
            )}
            {...props}
          />
          {suffix && (
            <span className="pr-3 text-[var(--text-muted)] flex items-center flex-shrink-0">
              {suffix}
            </span>
          )}
        </div>
        {(error || hint) && (
          <p
            className={cn(
              "text-xs",
              error
                ? "text-[var(--accent-bright)]"
                : "text-[var(--text-muted)]"
            )}
          >
            {error ?? hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input };
