import { notFound } from "next/navigation";
import type { ReactNode } from "react";

/** Minimal markdown renderer: handles **bold**, - list items, paragraphs */
function inlineBold(text: string): ReactNode {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  if (parts.length === 1) return text;
  return parts.map((p, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-semibold text-[var(--text-primary)]">{p}</strong>
      : p
  );
}

function renderMarkdown(text: string): ReactNode {
  const lines = text.split("\n");
  const nodes: ReactNode[] = [];
  let listBuf: string[] = [];

  const flushList = () => {
    if (!listBuf.length) return;
    nodes.push(
      <ul key={`ul-${nodes.length}`} className="flex flex-col gap-1.5">
        {listBuf.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] mt-[0.42rem] flex-shrink-0" aria-hidden="true" />
            <span>{inlineBold(item)}</span>
          </li>
        ))}
      </ul>
    );
    listBuf = [];
  };

  for (const line of lines) {
    if (line.startsWith("- ")) {
      listBuf.push(line.slice(2));
    } else if (line.trim() === "") {
      flushList();
    } else {
      flushList();
      nodes.push(
        <p key={`p-${nodes.length}`}>{inlineBold(line)}</p>
      );
    }
  }
  flushList();
  return nodes;
}
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InstallPanel } from "@/components/agent/InstallPanel";
import { ReviewCard } from "@/components/agent/ReviewCard";
import { AgentCard } from "@/components/marketplace/AgentCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { RatingDisplay } from "@/components/ui/RatingDisplay";
import { ChainBadge } from "@/components/ui/ChainBadge";
import { PermissionChip } from "@/components/ui/PermissionChip";
import { getAgentBySlug, getRelatedAgents, formatInstalls, AGENTS } from "@/data/agents";
import { formatRelativeDate } from "@/lib/utils";
import { ShieldCheck, Download, ExternalLink, ChevronLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return AGENTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return {};
  return {
    title: agent.name,
    description: agent.tagline,
  };
}

export default async function AgentDetailPage({ params }: Props) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const related = getRelatedAgents(agent, 3);

  const TIER_BADGES = {
    none: null,
    basic: <Badge variant="muted">Basic Review</Badge>,
    verified: <Badge variant="success" size="md"><ShieldCheck className="w-3.5 h-3.5" /> Verified</Badge>,
    onchain: <Badge variant="success" size="md"><ShieldCheck className="w-3.5 h-3.5" /> On-Chain Verified</Badge>,
  };

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-8">
          <Link href="/marketplace" className="hover:text-[var(--text-primary)] flex items-center gap-1.5 transition-colors">
            <ChevronLeft className="w-4 h-4" />
            All agents
          </Link>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">{agent.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* ── Main Content ─────────────────────────────────────────── */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {/* Agent header */}
            <div>
              <div className="flex items-start gap-5 mb-5">
                <div className="w-16 h-16 rounded-[var(--radius-lg)] bg-[var(--surface-raised)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] flex-shrink-0">
                  <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
                    <path d="M8 26C10 20 14 16 20 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M11 28C13 21 17 17 24 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <path d="M15 29C16 22 19 18 27 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="18" cy="9" r="3" fill="currentColor" opacity="0.4"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h1 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
                      {agent.name}
                    </h1>
                    {TIER_BADGES[agent.verificationTier]}
                  </div>
                  <p className="text-[var(--text-secondary)] text-base leading-snug">
                    {agent.tagline}
                  </p>
                </div>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4">
                <RatingDisplay rating={agent.rating} count={agent.ratingCount} size="md" />
                <span className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                  <Download className="w-4 h-4" />
                  {formatInstalls(agent.installs)} installs
                </span>
                <span className="text-sm text-[var(--text-muted)]">
                  Updated {formatRelativeDate(agent.updatedAt)}
                </span>
              </div>

              {/* Creator */}
              <div className="flex items-center gap-3 mt-5 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)]">
                <Avatar
                  name={agent.creator.displayName}
                  verified={agent.creator.verified}
                  size="md"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
                      {agent.creator.displayName}
                    </span>
                    {agent.creator.verified && (
                      <Badge variant="success" size="sm">Verified creator</Badge>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {formatInstalls(agent.creator.totalInstalls)} total installs · {agent.creator.agentCount} agents
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-4">
                About this agent
              </h2>
              <div className="text-[var(--text-secondary)] text-sm leading-relaxed flex flex-col gap-3">
                {renderMarkdown(agent.longDescription ?? agent.description)}
              </div>
            </div>

            {/* Use cases */}
            {agent.useCases && agent.useCases.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-4">
                  Use cases
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {agent.useCases.map((uc) => (
                    <div
                      key={uc.title}
                      className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] p-4 flex flex-col gap-2"
                    >
                      <h3 className="font-display font-semibold text-sm text-[var(--text-primary)]">
                        {uc.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {uc.description}
                      </p>
                      {uc.prompt && (
                        <code className="text-xs bg-[var(--bg)] border border-[var(--border-subtle)] rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[var(--text-muted)] block mt-1">
                          "{uc.prompt}"
                        </code>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sample prompts */}
            {agent.samplePrompts && agent.samplePrompts.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-4">
                  Try these prompts
                </h2>
                <div className="flex flex-col gap-2">
                  {agent.samplePrompts.map((prompt) => (
                    <div
                      key={prompt}
                      className="flex items-center gap-3 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] px-4 py-3 cursor-pointer hover:border-[oklch(0.30_0.008_55)] transition-colors group"
                    >
                      <span className="text-sm text-[var(--text-secondary)] flex-1">"{prompt}"</span>
                      <ExternalLink className="w-4 h-4 text-[var(--text-disabled)] group-hover:text-[var(--text-muted)] flex-shrink-0 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Permissions detail */}
            <div>
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-2">
                Permissions
              </h2>
              <p className="text-sm text-[var(--text-muted)] mb-4">
                These are what this agent requests access to. Hover each for full details.
              </p>
              <div className="flex flex-wrap gap-2">
                {agent.permissions.map((perm) => (
                  <PermissionChip key={perm} permission={perm} size="md" />
                ))}
              </div>
            </div>

            {/* Supported chains */}
            <div>
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-4">
                Supported chains
              </h2>
              <div className="flex flex-wrap gap-2">
                {agent.supportedChains.map((chain) => (
                  <ChainBadge key={chain} chain={chain} size="md" showLabel />
                ))}
              </div>
            </div>

            {/* Changelog */}
            {agent.changelog && agent.changelog.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-4">
                  Changelog
                </h2>
                <div className="flex flex-col gap-4">
                  {agent.changelog.map((entry) => (
                    <div
                      key={entry.version}
                      className="border-l-2 border-[var(--border)] pl-5 flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">{entry.version}</Badge>
                        <span className="text-xs text-[var(--text-muted)]">{entry.date}</span>
                      </div>
                      <p className="text-sm font-display font-medium text-[var(--text-secondary)]">
                        {entry.summary}
                      </p>
                      <ul className="flex flex-col gap-1">
                        {entry.changes.map((change) => (
                          <li key={change} className="text-sm text-[var(--text-muted)] flex items-start gap-2">
                            <span className="text-[var(--accent)] mt-1">—</span>
                            {change}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            {agent.reviews && agent.reviews.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    Reviews
                  </h2>
                  <RatingDisplay rating={agent.rating} count={agent.ratingCount} size="md" />
                </div>
                <div className="flex flex-col gap-4">
                  {agent.reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sticky Install Panel ─────────────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-20">
              <InstallPanel agent={agent} />
            </div>
          </div>
        </div>

        {/* Related agents */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[var(--border-subtle)]">
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-6">
              More in {agent.category.charAt(0).toUpperCase() + agent.category.slice(1)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((a) => (
                <AgentCard key={a.id} agent={a} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
