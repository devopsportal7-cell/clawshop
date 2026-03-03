"use client";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, type ChangeEvent } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  autoFocus?: boolean;
}

const sizeStyles = {
  sm: "h-9 text-sm",
  md: "h-11 text-base",
  lg: "h-14 text-lg",
};

export function SearchBar({
  value,
  onChange,
  placeholder = "Search agents...",
  className,
  size = "md",
  autoFocus,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={cn(
        "flex items-center bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] transition-all duration-150",
        "focus-within:border-[oklch(0.32_0.008_55)] focus-within:bg-[var(--surface-raised)]",
        sizeStyles[size],
        className
      )}
      onClick={() => inputRef.current?.focus()}
    >
      <Search className={cn(
        "flex-shrink-0 text-[var(--text-muted)] ml-4",
        size === "sm" ? "w-4 h-4" : size === "lg" ? "w-5 h-5" : "w-4 h-4"
      )} />
      <input
        ref={inputRef}
        type="text"
        value={value}
        autoFocus={autoFocus}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "flex-1 bg-transparent px-3 text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none min-w-0",
          size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base"
        )}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="mr-3 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors flex-shrink-0"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
