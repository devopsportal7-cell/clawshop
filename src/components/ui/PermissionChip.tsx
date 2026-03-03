"use client";
import { cn } from "@/lib/utils";
import { PERMISSION_INFO, type Permission } from "@/types";
import { Shield, Search, Wallet, TrendingUp, FileText, ShieldCheck, Bell, Globe, Send, BarChart2, Briefcase } from "lucide-react";
import { useState } from "react";

const ICON_MAP = {
  shield: Shield,
  search: Search,
  wallet: Wallet,
  "trending-up": TrendingUp,
  "file-text": FileText,
  "shield-check": ShieldCheck,
  bell: Bell,
  globe: Globe,
  send: Send,
  "bar-chart-2": BarChart2,
  briefcase: Briefcase,
};

const riskStyles = {
  low: "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)]",
  medium:
    "bg-[var(--amber-bg)] border-[oklch(0.72_0.15_72_/_0.2)] text-[var(--amber)]",
  high: "bg-[var(--accent-bg)] border-[var(--accent-border)] text-[var(--accent-bright)]",
};

interface PermissionChipProps {
  permission: Permission;
  size?: "sm" | "md";
  showTooltip?: boolean;
  className?: string;
}

export function PermissionChip({
  permission,
  size = "sm",
  showTooltip = true,
  className,
}: PermissionChipProps) {
  const [open, setOpen] = useState(false);
  const info = PERMISSION_INFO[permission];
  const IconComp = ICON_MAP[info.icon as keyof typeof ICON_MAP] ?? Shield;

  return (
    <span className="relative inline-block">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] font-display font-medium border cursor-default",
          size === "sm" ? "h-6 px-2 text-xs" : "h-8 px-3 text-sm",
          riskStyles[info.risk],
          className
        )}
        onMouseEnter={() => showTooltip && setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => showTooltip && setOpen(true)}
        onBlur={() => setOpen(false)}
        tabIndex={0}
      >
        <IconComp className={size === "sm" ? "w-3 h-3" : "w-4 h-4"} />
        {info.label}
      </span>
      {open && showTooltip && (
        <span className="absolute bottom-full left-0 mb-2 z-50 w-64 pointer-events-none">
          <span className="block bg-[var(--surface-overlay)] border border-[var(--border)] rounded-[var(--radius-md)] p-3 shadow-[var(--shadow-lg)] text-xs text-[var(--text-secondary)] leading-relaxed">
            {info.description}
          </span>
        </span>
      )}
    </span>
  );
}
