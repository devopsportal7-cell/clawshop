import { cn } from "@/lib/utils";
import { Shield, ShieldCheck, ShieldAlert } from "lucide-react";

interface TierFeature {
  text: string;
  included: boolean;
}

interface VerificationTierCardProps {
  tier: "basic" | "verified" | "onchain";
  title: string;
  description: string;
  features: TierFeature[];
  highlight?: boolean;
  className?: string;
}

const TIER_ICONS = {
  basic: Shield,
  verified: ShieldCheck,
  onchain: ShieldAlert,
};

const TIER_COLORS = {
  basic: {
    icon: "text-[var(--text-muted)]",
    border: "border-[var(--border)]",
    badge: "bg-[var(--surface-raised)] text-[var(--text-muted)]",
  },
  verified: {
    icon: "text-[var(--green)]",
    border: "border-[var(--border)]",
    badge: "bg-[var(--green-bg)] text-[var(--green)]",
  },
  onchain: {
    icon: "text-[var(--green)]",
    border: "border-[oklch(0.68_0.15_145_/_0.3)]",
    badge: "bg-[var(--green-bg)] text-[var(--green)]",
  },
};

export function VerificationTierCard({
  tier,
  title,
  description,
  features,
  highlight,
  className,
}: VerificationTierCardProps) {
  const Icon = TIER_ICONS[tier];
  const colors = TIER_COLORS[tier];

  return (
    <div
      className={cn(
        "bg-[var(--surface)] border rounded-[var(--radius-xl)] p-6 flex flex-col gap-5 relative",
        colors.border,
        highlight && "ring-1 ring-[var(--green)] ring-opacity-40",
        className
      )}
    >
      {highlight && (
        <span className="absolute -top-3 left-6 text-xs font-display font-semibold bg-[var(--green)] text-[oklch(0.10_0.006_145)] px-3 py-0.5 rounded-full">
          Most trusted
        </span>
      )}

      <div className="flex items-center gap-3">
        <Icon className={cn("w-6 h-6", colors.icon)} />
        <h2 className="font-display font-bold text-lg text-[var(--text-primary)]">
          {title}
        </h2>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {description}
      </p>

      <div className="flex flex-col gap-2.5">
        {features.map((feature) => (
          <div key={feature.text} className="flex items-start gap-2.5">
            <span
              className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold",
                feature.included
                  ? "bg-[var(--green)] text-[oklch(0.1_0.006_145)]"
                  : "bg-[var(--surface-raised)] text-[var(--text-disabled)]"
              )}
            >
              {feature.included ? "✓" : "—"}
            </span>
            <span
              className={cn(
                "text-sm",
                feature.included
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)]"
              )}
            >
              {feature.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
