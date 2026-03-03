import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { AgentCard } from "@/components/marketplace/AgentCard";
import { getFeaturedAgents, getTrendingAgents, formatPrice } from "@/data/agents";
import { PERMISSION_INFO } from "@/types";
import { ArrowRight, ShieldCheck, Lock } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const featured = getFeaturedAgents();
  const trending = getTrendingAgents();

  // Hero spotlight: most popular featured agent
  const spotlight = featured[0];
  const spotlightPerms = spotlight?.permissions
    .filter((p) => PERMISSION_INFO[p])
    .slice(0, 3)
    .map((p) => PERMISSION_INFO[p].label) ?? [];

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      {/* ─────────────────────────────────────────────────────────────────
          HERO — 2-column: text left, agent spotlight right
          FIX: removed inner max-w-[760px] constraint; right column fills space
      ───────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="absolute inset-0 bg-grid opacity-[0.14]" />
        <div className="absolute top-0 left-0 w-[500px] h-[380px] bg-[radial-gradient(ellipse_at_top_left,oklch(0.52_0.18_22_/_0.04),transparent_65%)]" />
        <div className="absolute bottom-0 inset-x-0 h-40 bg-[linear-gradient(to_bottom,transparent,var(--bg))]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2-column grid — fixes right-side void */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 lg:gap-16 items-center">

            {/* ── Left: all text content ── */}
            <div>
              <h1 className="font-display font-bold text-[2.875rem] sm:text-[4rem] lg:text-[4.5rem] tracking-[-0.045em] leading-[0.97] text-[var(--text-primary)] mb-6">
                The marketplace<br />
                for{" "}
                <span className="text-[var(--accent)]">trusted</span><br />
                AI agents
              </h1>

              <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-9 max-w-[420px]">
                Browse, install, and use AI agents with clear permissions.
                Verified creators. Wallet-safe Web3. No surprises.
              </p>

              <div className="flex items-center gap-5 mb-10">
                <Link href="/marketplace">
                  <Button size="lg">Browse Agents</Button>
                </Link>
                <Link
                  href="/publish"
                  className="text-sm font-display font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150 flex items-center gap-1.5"
                >
                  Publish an Agent <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="flex items-center gap-5">
                <span className="font-display font-medium text-sm text-[var(--text-secondary)] tabular-nums">200+ agents</span>
                <span className="w-px h-3.5 bg-[var(--border)]" aria-hidden="true" />
                <span className="font-display font-medium text-sm text-[var(--text-secondary)] tabular-nums">92k installs</span>
                <span className="w-px h-3.5 bg-[var(--border)]" aria-hidden="true" />
                <span className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--green)]" aria-hidden="true" />
                  Verified creators
                </span>
              </div>
            </div>

            {/* ── Right: agent spotlight (lg+ only) — fills the void ── */}
            {spotlight && (
              <div className="hidden lg:block relative" aria-hidden="true">
                {/* Fade out at top and bottom to blend with bg */}
                <div className="absolute -top-4 inset-x-0 h-12 bg-[linear-gradient(to_bottom,var(--bg),transparent)] z-10 pointer-events-none" />
                <div className="absolute -bottom-4 inset-x-0 h-16 bg-[linear-gradient(to_bottom,transparent,var(--bg))] z-10 pointer-events-none" />

                {/* Primary spotlight card */}
                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] overflow-hidden">
                  <div className="px-6 pt-6 pb-5 border-b border-[var(--border-subtle)]">
                    <p className="text-[10px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.14em] mb-4">
                      Featured agent
                    </p>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display font-bold text-lg text-[var(--text-primary)] tracking-tight">
                        {spotlight.name}
                      </h3>
                      <ShieldCheck className="w-4 h-4 text-[var(--green)] flex-shrink-0 mt-0.5" />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {spotlight.tagline}
                    </p>
                  </div>

                  <div className="px-6 py-5 border-b border-[var(--border-subtle)]">
                    <p className="text-[10px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.14em] mb-3.5">
                      Permissions declared
                    </p>
                    <div className="flex flex-col gap-2.5">
                      {spotlightPerms.map((label) => (
                        <div key={label} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] flex-shrink-0" />
                          <span className="text-sm text-[var(--text-secondary)]">{label}</span>
                        </div>
                      ))}
                      <div className="flex items-center gap-2.5 mt-1 pt-3 border-t border-[var(--border-subtle)]">
                        <Lock className="w-3 h-3 text-[var(--text-muted)] flex-shrink-0" />
                        <span className="text-xs text-[var(--text-muted)]">Seed phrase never requested</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 flex items-center justify-between gap-3">
                    <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                      {formatPrice(spotlight.pricing)}
                    </span>
                    <Link href={`/agent/${spotlight.slug}`} tabIndex={-1}>
                      <Button size="sm">
                        View Agent <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Peek card — gives depth, fades out */}
                {featured[1] && (
                  <div className="mt-3 ml-8 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] px-5 py-4 opacity-45">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
                        {featured[1].name}
                      </span>
                      <span className="font-display font-bold text-xs text-[var(--green)]">
                        {formatPrice(featured[1].pricing)}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-1">{featured[1].tagline}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          FEATURED AGENTS
          FIX: Removed pb-only padding. Now py-16 with consistent top+bottom.
      ───────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-9">
            <h2 className="font-display font-bold text-2xl sm:text-[1.75rem] text-[var(--text-primary)] tracking-tight">
              Popular right now
            </h2>
            <Link
              href="/marketplace"
              className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150 flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.slice(0, 3).map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>

          <div className="mt-5 sm:hidden">
            <Link href="/marketplace">
              <Button variant="outline" fullWidth>
                View all agents <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          WHY CLAWSHOP
          FIX: Removed max-w-[520px] from heading. Full container width used.
               Reduced gap from mb-20 to mb-14.
      ───────────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-14">
            <p className="text-[11px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.14em] mb-4">
              Why ClawShop
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-[2.5rem] text-[var(--text-primary)] tracking-tight leading-tight">
              Built around trust,<br className="sm:hidden" /> not hype
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-14">
            {[
              {
                n: "01",
                title: "Permissions you can read",
                body: "Every agent declares what it accesses before you install. No fine print. No surprises after the fact.",
              },
              {
                n: "02",
                title: "Wallet safety by default",
                body: "Web3 agents can read and quote, but nothing executes without your signature. Seed phrases are never requested.",
              },
              {
                n: "03",
                title: "Verification that means something",
                body: "Source review, behavior testing, and on-chain integrity checks — not a rubber stamp. Each tier is earned.",
              },
            ].map((item) => (
              <div key={item.n} className="flex flex-col gap-5">
                <span
                  className="font-display font-bold text-[3.5rem] leading-none tracking-tight select-none"
                  style={{ color: "var(--border)" }}
                  aria-hidden="true"
                >
                  {item.n}
                </span>
                <div>
                  <h3 className="font-display font-semibold text-lg text-[var(--text-primary)] mb-2.5 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-[15px]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link href="/verification">
              <Button variant="outline">
                How verification works <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          TRENDING — differentiated from Featured with smaller heading
      ───────────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-9">
            <div>
              <p className="text-[11px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.14em] mb-2">
                Gaining momentum
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-[1.75rem] text-[var(--text-primary)] tracking-tight">
                New and rising
              </h2>
            </div>
            <Link
              href="/marketplace"
              className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150 flex items-center gap-1 self-end"
            >
              All agents <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trending.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          HOW IT WORKS — 2-col editorial
      ───────────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24 border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

            <div className="lg:sticky lg:top-24">
              <p className="text-[11px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.14em] mb-4">
                How it works
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-[2.5rem] text-[var(--text-primary)] tracking-tight leading-tight">
                From browse<br />to running<br className="hidden lg:block" /> in minutes
              </h2>
            </div>

            <div className="flex flex-col divide-y divide-[var(--border-subtle)]">
              {[
                {
                  n: "1",
                  title: "Find the right agent",
                  body: "Search by category, chain, or capability. Compare permissions before you install — not after.",
                },
                {
                  n: "2",
                  title: "Review and install",
                  body: "See exactly what the agent needs. Install with one click. Paid agents connect your billing.",
                },
                {
                  n: "3",
                  title: "Use it — you're in control",
                  body: "Chat with your agent. For Web3 actions, review and sign with your wallet. Remove access anytime.",
                },
              ].map((item) => (
                <div key={item.n} className="py-7 first:pt-0 last:pb-0 grid grid-cols-[2rem_1fr] gap-5">
                  <span className="font-display font-semibold text-sm text-[var(--text-muted)] tabular-nums pt-0.5">
                    {item.n}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-[15px] text-[var(--text-primary)] mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          CREATOR CTA — 2-column: text left, stats right
          FIX: Removed max-w-[640px] constraint; now fills container with 2-col layout
      ───────────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-12 lg:gap-20 items-start">

            {/* Left — main text */}
            <div>
              <p className="text-[11px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.14em] mb-5">
                For creators
              </p>
              <h2 className="font-display font-bold text-[2.5rem] sm:text-[3.25rem] text-[var(--text-primary)] tracking-tight leading-[1.02] mb-6">
                Publish your agent.<br />Reach thousands.
              </h2>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-10 max-w-[420px]">
                Describe your agent, declare its permissions, set a price, and it's live.
                Free to list. Weekly payouts. No setup fees.
              </p>
              <div className="flex items-center gap-6">
                <Link href="/publish">
                  <Button size="lg">
                    Publish an Agent
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link
                  href="/verification"
                  className="text-sm font-display font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
                >
                  Learn about verification
                </Link>
              </div>
            </div>

            {/* Right — creator stats (fills void, adds credibility) */}
            <div className="hidden lg:flex flex-col divide-y divide-[var(--border-subtle)]">
              {[
                { value: "Free",   label: "to list" },
                { value: "100%",   label: "revenue to you" },
                { value: "Weekly", label: "payouts" },
                { value: "200+",   label: "agents already published" },
              ].map(({ value, label }) => (
                <div key={label} className="py-5 first:pt-0 last:pb-0">
                  <div className="font-display font-bold text-2xl text-[var(--text-primary)] tracking-tight tabular-nums">
                    {value}
                  </div>
                  <div className="text-sm text-[var(--text-muted)] mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
