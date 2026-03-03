"use client";
import { cn } from "@/lib/utils";
import { useId } from "react";

interface RatingDisplayProps {
  rating: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

export function RatingDisplay({
  rating,
  count,
  size = "sm",
  showCount = true,
  className,
}: RatingDisplayProps) {
  const uid = useId();
  const starSize =
    size === "sm" ? "w-3 h-3" : size === "md" ? "w-4 h-4" : "w-5 h-5";
  const starPx = size === "sm" ? 12 : size === "md" ? 16 : 20;
  const textSize =
    size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base";

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5${count !== undefined ? `, ${count.toLocaleString()} reviews` : ""}`}
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => {
          const fill = Math.min(1, Math.max(0, rating - (star - 1)));
          const gradId = `${uid}-s${star}`;
          return (
            <svg
              key={star}
              width={starPx}
              height={starPx}
              className={cn(starSize, "flex-shrink-0")}
              viewBox="0 0 12 12"
              fill="none"
            >
              <defs>
                <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
                  <stop offset={`${fill * 100}%`} stopColor="oklch(0.72 0.15 72)" />
                  <stop offset={`${fill * 100}%`} stopColor="oklch(0.22 0.008 55)" />
                </linearGradient>
              </defs>
              <path
                d="M6 1L7.545 4.09L11 4.545L8.5 7L9.09 10.455L6 8.91L2.91 10.455L3.5 7L1 4.545L4.455 4.09L6 1Z"
                fill={`url(#${gradId})`}
                stroke="oklch(0.72 0.15 72 / 0.3)"
                strokeWidth="0.5"
              />
            </svg>
          );
        })}
      </span>
      <span
        className={cn(
          "font-display font-medium tabular-nums text-[var(--text-primary)]",
          textSize
        )}
        aria-hidden="true"
      >
        {rating.toFixed(1)}
      </span>
      {showCount && count !== undefined && (
        <span className={cn("text-[var(--text-muted)]", textSize)} aria-hidden="true">
          ({count.toLocaleString()})
        </span>
      )}
    </span>
  );
}
