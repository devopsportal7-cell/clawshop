import { cn } from "@/lib/utils";
import { CHAIN_INFO, type Chain } from "@/types";

interface ChainBadgeProps {
  chain: Chain;
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

export function ChainBadge({
  chain,
  size = "sm",
  showLabel = false,
  className,
}: ChainBadgeProps) {
  const info = CHAIN_INFO[chain];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] font-display font-medium border border-[var(--border)] bg-[var(--surface)]",
        size === "sm" ? "h-5 px-1.5 text-xs" : "h-7 px-2.5 text-sm",
        className
      )}
      title={info.label}
    >
      <span
        className={cn(
          "rounded-full flex-shrink-0",
          size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2"
        )}
        style={{ backgroundColor: info.color }}
      />
      {showLabel ? info.label : info.shortName}
    </span>
  );
}
