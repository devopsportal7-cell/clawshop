"use client";
import { type Agent } from "@/types";
import { formatPrice } from "@/data/agents";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ChainBadge } from "@/components/ui/ChainBadge";
import { PermissionChip } from "@/components/ui/PermissionChip";
import { ShieldCheck, Shield, Lock, Key, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface InstallPanelProps {
  agent: Agent;
  className?: string;
}

const TIER_DISPLAY = {
  none: null,
  basic: {
    label: "Basic Review",
    description: "Creator-declared permissions reviewed by our team.",
    color: "var(--text-muted)",
    icon: Shield,
  },
  verified: {
    label: "Verified",
    description: "Source reviewed, permissions confirmed, behavior tested.",
    color: "var(--green)",
    icon: ShieldCheck,
  },
  onchain: {
    label: "On-Chain Verified",
    description: "All of Verified, plus on-chain integrity checks and audits.",
    color: "var(--green)",
    icon: ShieldCheck,
  },
};

export function InstallPanel({ agent, className }: InstallPanelProps) {
  const [installed, setInstalled] = useState(false);
  const tierInfo = TIER_DISPLAY[agent.verificationTier];
  const price = formatPrice(agent.pricing);

  return (
    <div
      className={cn(
        "bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] p-6 flex flex-col gap-5",
        className
      )}
    >
      {/* Price */}
      <div className="flex items-baseline justify-between">
        <span className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)]">
          {price}
        </span>
        {agent.pricing.type === "subscription" && (
          <span className="text-sm text-[var(--text-muted)]">per {agent.pricing.period}</span>
        )}
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-2.5">
        <Button
          fullWidth
          size="lg"
          onClick={() => setInstalled(true)}
          disabled={installed}
        >
          {installed ? (
            <>
              <ShieldCheck className="w-5 h-5" />
              Installed
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              {agent.pricing.type === "free" ? "Install Free" : "Subscribe & Install"}
            </>
          )}
        </Button>
        <Button fullWidth size="md" variant="outline">
          Try in Sandbox
        </Button>
      </div>

      {/* Divider */}
      <div className="h-px bg-[var(--border-subtle)]" />

      {/* Verification */}
      {tierInfo && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <tierInfo.icon
              className="w-4 h-4 flex-shrink-0"
              style={{ color: tierInfo.color }}
            />
            <span
              className="text-sm font-display font-semibold"
              style={{ color: tierInfo.color }}
            >
              {tierInfo.label}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {tierInfo.description}
          </p>
        </div>
      )}

      {/* Supported chains */}
      <div>
        <p className="text-xs font-display font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-2.5">
          Supported Chains
        </p>
        <div className="flex flex-wrap gap-1.5">
          {agent.supportedChains.map((chain) => (
            <ChainBadge key={chain} chain={chain} size="sm" showLabel />
          ))}
        </div>
      </div>

      {/* Permissions */}
      <div>
        <p className="text-xs font-display font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-2.5">
          Declared Permissions
        </p>
        <div className="flex flex-wrap gap-1.5">
          {agent.permissions.map((perm) => (
            <PermissionChip key={perm} permission={perm} size="sm" />
          ))}
        </div>
      </div>

      {/* Safety guarantee */}
      <div className="bg-[var(--bg)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-4 flex flex-col gap-2">
        {[
          { icon: Lock, text: "Wallet signature required for on-chain actions" },
          { icon: Shield, text: "Seed phrase never requested or stored" },
          { icon: Key, text: "You control all permissions — revoke anytime" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-start gap-2">
            <Icon className="w-3.5 h-3.5 text-[var(--green)] mt-0.5 flex-shrink-0" />
            <span className="text-xs text-[var(--text-muted)] leading-snug">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
