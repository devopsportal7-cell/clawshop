import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PublishForm } from "@/components/forms/PublishForm";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, Clock, DollarSign, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Publish an Agent",
  description: "Share your AI agent with thousands of users. Set up permissions, pricing, and publish in minutes.",
};

export default function PublishPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* ── Left: Info ─────────────────────────────────────── */}
          <div className="lg:col-span-1 flex flex-col gap-8">
            <div>
              <Badge variant="accent" size="md" className="mb-5">Creator</Badge>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight mb-4 text-balance">
                Publish your agent
              </h1>
              <p className="text-[var(--text-secondary)] text-base leading-relaxed">
                Share what you've built with thousands of users. No gatekeeping — just describe, declare permissions, and go live.
              </p>
            </div>

            {/* Quick facts */}
            <div className="flex flex-col gap-3">
              {[
                {
                  icon: Clock,
                  title: "Live in minutes",
                  body: "Fill the form, submit, and your agent is reviewed and live typically within 24 hours.",
                },
                {
                  icon: DollarSign,
                  title: "You set the price",
                  body: "Free, one-time, subscription, or per-use. Your agent, your model.",
                },
                {
                  icon: ShieldCheck,
                  title: "Optional verification",
                  body: "Request a review for a trust badge. Not required to publish.",
                },
                {
                  icon: CheckCircle2,
                  title: "Clear terms",
                  body: "Declare what your agent does and doesn't do. Users see permissions before installing.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="flex gap-3 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)]"
                >
                  <Icon className="w-5 h-5 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-semibold text-sm text-[var(--text-primary)] mb-0.5">
                      {title}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Policy note */}
            <div className="bg-[var(--bg)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-4">
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                By publishing, you agree that your agent will not request seed phrases, execute without user consent, misrepresent its capabilities, or violate our{" "}
                <a href="#" className="text-[var(--text-secondary)] underline underline-offset-2 hover:text-[var(--text-primary)]">
                  Creator Agreement
                </a>
                .
              </p>
            </div>
          </div>

          {/* ── Right: Form ────────────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] p-6 sm:p-8">
              <PublishForm />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
