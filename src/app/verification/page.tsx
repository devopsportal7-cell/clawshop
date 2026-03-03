import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { VerificationTierCard } from "@/components/ui/VerificationTierCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Shield,
  ShieldCheck,
  Search,
  FileText,
  Lock,
  Zap,
  BarChart2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Verification",
  description:
    "Learn how ClawShop's tiered verification system works and what each badge means for creators and users.",
};

const CHECKS = [
  {
    icon: FileText,
    title: "Permission declaration review",
    description:
      "We review the declared permissions to ensure they match what the agent actually does and are described accurately.",
    tiers: ["basic", "verified", "onchain"],
  },
  {
    icon: Search,
    title: "Prompt safety screening",
    description:
      "We screen system prompts for attempts to jailbreak, manipulate users, or bypass safety expectations.",
    tiers: ["basic", "verified", "onchain"],
  },
  {
    icon: FileText,
    title: "Source and prompt review",
    description:
      "Full review of the agent's system prompt, tool declarations, and any code snippets for completeness and honesty.",
    tiers: ["verified", "onchain"],
  },
  {
    icon: BarChart2,
    title: "Behavior consistency testing",
    description:
      "We run the agent against a test suite to verify it behaves consistently with its declared capabilities.",
    tiers: ["verified", "onchain"],
  },
  {
    icon: Lock,
    title: "Wallet safety rules verification",
    description:
      "We verify that Web3-capable agents follow our wallet safety rules — signature required, no seed phrase requests.",
    tiers: ["verified", "onchain"],
  },
  {
    icon: Zap,
    title: "Response quality baseline",
    description:
      "We check that the agent returns useful, coherent responses within the scope of its stated capabilities.",
    tiers: ["verified", "onchain"],
  },
  {
    icon: Shield,
    title: "On-chain integrity verification",
    description:
      "Cryptographic verification that the agent's declared configuration matches what is deployed. Immutable record.",
    tiers: ["onchain"],
  },
  {
    icon: AlertTriangle,
    title: "Suspicious behavior screening",
    description:
      "Active monitoring for behavioral drift, prompt injection attempts, or capability creep after publication.",
    tiers: ["onchain"],
  },
];

const TIERS = ["basic", "verified", "onchain"] as const;

export default function VerificationPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.52_0.18_22_/_0.07),transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <Badge variant="success" size="md" className="mb-6">
              <ShieldCheck className="w-3.5 h-3.5" />
              Trust system
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-[var(--text-primary)] tracking-tight mb-5 text-balance">
              Verification that earns trust
            </h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed text-pretty">
              ClawShop's verification isn't a checkbox. Each tier represents a real set of checks performed by our team. Here's exactly what we look for — and what we don't claim to guarantee.
            </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <VerificationTierCard
            tier="basic"
            title="Basic"
            description="Creator-declared permissions reviewed for completeness and accuracy. A starting point for new agents."
            features={[
              { text: "Permission declarations reviewed", included: true },
              { text: "Basic prompt safety screening", included: true },
              { text: "Source and prompt review", included: false },
              { text: "Behavior consistency testing", included: false },
              { text: "Wallet safety rules verification", included: false },
              { text: "On-chain integrity verification", included: false },
            ]}
          />
          <VerificationTierCard
            tier="verified"
            title="Verified"
            description="Full source review, behavior testing, and wallet safety confirmation. The standard for trusted agents."
            features={[
              { text: "Permission declarations reviewed", included: true },
              { text: "Basic prompt safety screening", included: true },
              { text: "Source and prompt review", included: true },
              { text: "Behavior consistency testing", included: true },
              { text: "Wallet safety rules verification", included: true },
              { text: "On-chain integrity verification", included: false },
            ]}
          />
          <VerificationTierCard
            tier="onchain"
            title="On-Chain Verified"
            description="All of Verified, plus cryptographic on-chain integrity and active behavioral monitoring."
            features={[
              { text: "Permission declarations reviewed", included: true },
              { text: "Basic prompt safety screening", included: true },
              { text: "Source and prompt review", included: true },
              { text: "Behavior consistency testing", included: true },
              { text: "Wallet safety rules verification", included: true },
              { text: "On-chain integrity verification", included: true },
            ]}
            highlight
          />
        </div>
      </section>

      {/* What we check */}
      <section className="py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-display font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-3">
              The checks
            </p>
            <h2 className="font-display font-bold text-3xl text-[var(--text-primary)] tracking-tight mb-4">
              What we look at
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Each check is performed by our review team. No automated rubber stamps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHECKS.map((check) => (
              <div
                key={check.title}
                className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] p-5 flex gap-4"
              >
                <check.icon className="w-5 h-5 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display font-semibold text-sm text-[var(--text-primary)]">
                      {check.title}
                    </h3>
                    <div className="flex gap-1 flex-shrink-0">
                      {TIERS.map((tier) => (
                        <span
                          key={tier}
                          className={`w-2.5 h-2.5 rounded-full ${
                            check.tiers.includes(tier)
                              ? "bg-[var(--green)]"
                              : "bg-[var(--surface-overlay)]"
                          }`}
                          title={tier}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {check.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-6 text-xs text-[var(--text-muted)]">
            <span className="font-display font-medium text-[var(--text-secondary)]">Tier indicators:</span>
            {TIERS.map((tier, i) => (
              <div key={tier} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--green)]" />
                <span className="capitalize">{tier === "onchain" ? "On-Chain" : tier}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we don't guarantee */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-xs font-display font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-3">
              Honest limits
            </p>
            <h2 className="font-display font-bold text-3xl text-[var(--text-primary)] tracking-tight mb-5">
              What verification doesn't mean
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              We're transparent about what our badges cover — and what they don't. Verification is not a guarantee of perfect behavior in all scenarios.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              {
                icon: XCircle,
                title: "Not a safety guarantee",
                body: "AI agents can still produce unexpected outputs. Verification reduces — but does not eliminate — risk.",
              },
              {
                icon: XCircle,
                title: "Not real-time monitoring",
                body: "Verification is a point-in-time review. Agents can update after verification. We re-verify on major updates.",
              },
              {
                icon: XCircle,
                title: "Not a financial audit",
                body: "We do not verify the financial accuracy of agent advice. Always do your own research.",
              },
              {
                icon: CheckCircle2,
                title: "What it does mean",
                body: "A verified agent has passed our specific checks and met our declared standards at the time of review.",
                positive: true,
              },
            ].map(({ icon: Icon, title, body, positive }) => (
              <div
                key={title}
                className={`flex gap-3 p-4 rounded-[var(--radius-lg)] border ${
                  positive
                    ? "bg-[var(--green-bg)] border-[oklch(0.68_0.15_145_/_0.2)]"
                    : "bg-[var(--surface)] border-[var(--border)]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    positive ? "text-[var(--green)]" : "text-[var(--text-muted)]"
                  }`}
                />
                <div>
                  <p className="font-display font-semibold text-sm text-[var(--text-primary)] mb-0.5">
                    {title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="py-16 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-4">
              Ready to get verified?
            </h2>
            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              Verification is optional but strongly recommended. Verified agents build more trust, get more installs, and rank higher in search.
            </p>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              You can request verification from the Publish form, or from your agent's dashboard after publishing.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/publish">
                <Button>
                  Publish and request verification <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/marketplace?verifiedOnly=true">
                <Button variant="outline">Browse verified agents</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
