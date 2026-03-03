import { cn } from "@/lib/utils";

interface TrustStatProps {
  value: string;
  label: string;
  className?: string;
}

export function TrustStat({ value, label, className }: TrustStatProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)] tabular-nums">
        {value}
      </span>
      <span className="text-xs text-[var(--text-muted)] font-medium leading-tight">
        {label}
      </span>
    </div>
  );
}
