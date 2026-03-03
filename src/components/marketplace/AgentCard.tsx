import { cn } from "@/lib/utils";
import { type Agent, type Category } from "@/types";
import { formatInstalls, formatPrice } from "@/data/agents";
import { ShieldCheck, Zap, Search, Briefcase, TrendingUp, Layers,
  Image as ImageIcon, BarChart2, Bell, Users, Shield, Cpu } from "lucide-react";
import Link from "next/link";

interface AgentCardProps {
  agent: Agent;
  className?: string;
}

// Category icon + single foreground color — no colored boxes
const CATEGORY_STYLE: Record<Category, { fg: string; Icon: React.ElementType }> = {
  trading:       { fg: "oklch(0.66 0.16 145)", Icon: TrendingUp },
  research:      { fg: "oklch(0.65 0.13 225)", Icon: Search },
  portfolio:     { fg: "oklch(0.65 0.12 270)", Icon: Briefcase },
  defi:          { fg: "oklch(0.65 0.14 185)", Icon: Layers },
  nft:           { fg: "oklch(0.65 0.12 290)", Icon: ImageIcon },
  analytics:     { fg: "oklch(0.65 0.12 240)", Icon: BarChart2 },
  notifications: { fg: "oklch(0.68 0.15 68)",  Icon: Bell },
  productivity:  { fg: "oklch(0.60 0.18 22)",  Icon: Zap },
  social:        { fg: "oklch(0.65 0.14 155)", Icon: Users },
  security:      { fg: "oklch(0.66 0.15 148)", Icon: Shield },
  general:       { fg: "oklch(0.64 0.10 250)", Icon: Cpu },
};

export function AgentCard({ agent, className }: AgentCardProps) {
  const style = CATEGORY_STYLE[agent.category] ?? CATEGORY_STYLE.general;
  const { Icon } = style;
  const isVerified = agent.verificationTier === "verified" || agent.verificationTier === "onchain";
  const price = formatPrice(agent.pricing);
  const isFree = agent.pricing.type === "free";

  return (
    <Link
      href={`/agent/${agent.slug}`}
      className="block group focus-visible:outline-none"
      aria-label={`${agent.name} — ${agent.tagline}`}
    >
      <article
        className={cn(
          "h-full relative bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)]",
          "flex flex-col overflow-hidden",
          "transition-all duration-200 ease-out",
          "group-hover:border-[oklch(0.30_0.008_55)] group-hover:shadow-[0_6px_24px_oklch(0_0_0_/_0.35)]",
          "group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--bg)]",
          className
        )}
      >
        <div className="p-6 flex flex-col gap-4 flex-1">
          {/* Header: icon + name + verification */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Icon
                className="w-4 h-4 flex-shrink-0"
                style={{ color: style.fg }}
                aria-hidden="true"
              />
              <h3 className="font-display font-semibold text-[15px] leading-tight text-[var(--text-primary)]">
                {agent.name}
              </h3>
            </div>
            {isVerified && (
              <ShieldCheck
                className="w-3.5 h-3.5 text-[var(--green)] flex-shrink-0 mt-0.5"
                aria-label="Verified"
              />
            )}
          </div>

          {/* Tagline */}
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
            {agent.tagline}
          </p>

          {/* Stats — secondary, quiet */}
          <div className="flex items-center gap-2.5 mt-auto text-xs text-[var(--text-muted)] font-display tabular-nums">
            <span>★ {agent.rating.toFixed(1)}</span>
            <span className="text-[var(--border-subtle)]" aria-hidden="true">·</span>
            <span>{formatInstalls(agent.installs)} installs</span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-5 pt-4 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)]">
          <span
            className={cn(
              "font-display font-bold text-sm tracking-tight",
              isFree ? "text-[var(--green)]" : "text-[var(--text-primary)]"
            )}
          >
            {price}
          </span>

          <span
            className="inline-flex items-center justify-center h-7 px-3.5 rounded-[var(--radius-md)] text-xs font-display font-medium text-[var(--text-muted)] bg-[var(--surface-raised)] border border-[var(--border)] group-hover:text-[var(--text-secondary)] group-hover:border-[oklch(0.28_0.008_55)] transition-all duration-150"
            aria-hidden="true"
          >
            View →
          </span>
        </div>
      </article>
    </Link>
  );
}
