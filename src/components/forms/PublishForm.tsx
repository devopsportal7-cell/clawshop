"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { PermissionChip } from "@/components/ui/PermissionChip";
import { ChainBadge } from "@/components/ui/ChainBadge";
import { cn } from "@/lib/utils";
import { type Permission, type Chain, type Category, CATEGORY_INFO, CHAIN_INFO, PERMISSION_INFO } from "@/types";
import { Check, ChevronRight, Plus } from "lucide-react";

const STEPS = [
  { id: 1, label: "Basics" },
  { id: 2, label: "Permissions" },
  { id: 3, label: "Pricing" },
  { id: 4, label: "Review" },
];

interface FormData {
  name: string;
  tagline: string;
  description: string;
  category: Category | "";
  tags: string;
  selectedChains: Chain[];
  selectedPermissions: Permission[];
  pricingType: "free" | "paid" | "subscription" | "usage";
  price: string;
  samplePrompts: string;
  requestVerification: boolean;
}

const INITIAL: FormData = {
  name: "",
  tagline: "",
  description: "",
  category: "",
  tags: "",
  selectedChains: [],
  selectedPermissions: [],
  pricingType: "free",
  price: "",
  samplePrompts: "",
  requestVerification: false,
};

export function PublishForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  function update(patch: Partial<FormData>) {
    setData((prev) => ({ ...prev, ...patch }));
  }

  function toggleChain(chain: Chain) {
    update({
      selectedChains: data.selectedChains.includes(chain)
        ? data.selectedChains.filter((c) => c !== chain)
        : [...data.selectedChains, chain],
    });
  }

  function togglePermission(perm: Permission) {
    update({
      selectedPermissions: data.selectedPermissions.includes(perm)
        ? data.selectedPermissions.filter((p) => p !== perm)
        : [...data.selectedPermissions, perm],
    });
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-[var(--green-bg)] border border-[oklch(0.68_0.15_145_/_0.3)] rounded-full flex items-center justify-center mb-6">
          <Check className="w-8 h-8 text-[var(--green)]" />
        </div>
        <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-3">
          Agent submitted
        </h2>
        <p className="text-[var(--text-secondary)] max-w-sm mb-6">
          Your agent is under review. We'll notify you when it's live, typically within 24 hours.
        </p>
        <Button onClick={() => { setData(INITIAL); setStep(1); setSubmitted(false); }}>
          Publish another agent
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-10">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center">
            <button
              onClick={() => step > s.id && setStep(s.id)}
              className={cn(
                "flex items-center gap-2 transition-colors",
                step === s.id && "text-[var(--text-primary)]",
                step > s.id && "text-[var(--green)] cursor-pointer",
                step < s.id && "text-[var(--text-disabled)] cursor-default"
              )}
            >
              <span
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-sm font-display font-semibold border transition-all",
                  step === s.id && "bg-[var(--accent)] border-[var(--accent)] text-white",
                  step > s.id && "bg-[var(--green)] border-[var(--green)] text-[oklch(0.1_0.006_145)]",
                  step < s.id && "bg-transparent border-[var(--border)] text-[var(--text-disabled)]"
                )}
              >
                {step > s.id ? <Check className="w-4 h-4" /> : s.id}
              </span>
              <span className={cn("text-sm font-display font-medium hidden sm:block")}>
                {s.label}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <ChevronRight className="w-4 h-4 text-[var(--border)] mx-2" />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Basics */}
      {step === 1 && (
        <div className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
            Basic Information
          </h2>
          <Input
            label="Agent name"
            value={data.name}
            onChange={(e) => update({ name: e.target.value })}
            placeholder="e.g. Portfolio Compass"
          />
          <Input
            label="Tagline"
            value={data.tagline}
            onChange={(e) => update({ tagline: e.target.value })}
            placeholder="One sentence that explains what it does"
            hint="Keep it under 80 characters — this shows on your card"
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-display font-medium text-[var(--text-secondary)]">
              Description
            </label>
            <textarea
              value={data.description}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Describe what your agent does, how it helps users, and anything they should know before installing..."
              rows={5}
              className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none focus:border-[oklch(0.38_0.008_55)] transition-colors resize-y"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-display font-medium text-[var(--text-secondary)]">
              Category
            </label>
            <select
              value={data.category}
              onChange={(e) => update({ category: e.target.value as Category })}
              className="h-10 px-3 text-sm text-[var(--text-primary)] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] focus:outline-none focus:border-[oklch(0.38_0.008_55)] appearance-none cursor-pointer"
            >
              <option value="">Select a category...</option>
              {Object.entries(CATEGORY_INFO).map(([key, info]) => (
                <option key={key} value={key}>{info.label}</option>
              ))}
            </select>
          </div>
          <Input
            label="Tags"
            value={data.tags}
            onChange={(e) => update({ tags: e.target.value })}
            placeholder="defi, trading, analytics (comma-separated)"
            hint="Up to 8 tags help users discover your agent"
          />
          <div className="pt-2">
            <Button
              onClick={() => setStep(2)}
              disabled={!data.name || !data.tagline || !data.description || !data.category}
            >
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Permissions & Chains */}
      {step === 2 && (
        <div className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
            Capabilities & Permissions
          </h2>
          <p className="text-sm text-[var(--text-secondary)] -mt-3">
            Be honest about what your agent needs. Users see this before installing.
          </p>

          <div>
            <p className="text-sm font-display font-semibold text-[var(--text-secondary)] mb-3">
              Supported chains
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(CHAIN_INFO) as Chain[]).map((chain) => (
                <button
                  key={chain}
                  onClick={() => toggleChain(chain)}
                  className={cn(
                    "h-8 px-3 text-sm font-display font-medium rounded-[var(--radius-md)] border transition-all",
                    data.selectedChains.includes(chain)
                      ? "bg-[var(--surface-overlay)] border-[oklch(0.35_0.008_55)] text-[var(--text-primary)]"
                      : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:border-[oklch(0.30_0.008_55)]"
                  )}
                >
                  <ChainBadge chain={chain} size="sm" showLabel />
                </button>
              ))}
            </div>
            {data.selectedChains.length === 0 && (
              <p className="text-xs text-[var(--text-muted)] mt-2">Select at least one chain, or none if this agent is off-chain only.</p>
            )}
          </div>

          <div>
            <p className="text-sm font-display font-semibold text-[var(--text-secondary)] mb-1">
              Permissions required
            </p>
            <p className="text-xs text-[var(--text-muted)] mb-3">
              Only select what your agent actually needs. Hover each to see the description users will see.
            </p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(PERMISSION_INFO) as Permission[]).map((perm) => (
                <button
                  key={perm}
                  onClick={() => togglePermission(perm)}
                  className={cn(
                    "transition-all",
                    data.selectedPermissions.includes(perm)
                      ? "ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--bg)] rounded-[var(--radius-sm)]"
                      : "opacity-60 hover:opacity-100"
                  )}
                >
                  <PermissionChip permission={perm} size="md" showTooltip />
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={() => setStep(3)}>
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Pricing */}
      {step === 3 && (
        <div className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
            Pricing
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "free", label: "Free", description: "No charge to install or use" },
              { value: "paid", label: "One-time", description: "Pay once, install forever" },
              { value: "subscription", label: "Subscription", description: "Monthly or annual recurring" },
              { value: "usage", label: "Pay per use", description: "Charge per API call" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => update({ pricingType: opt.value as FormData["pricingType"] })}
                className={cn(
                  "text-left p-4 rounded-[var(--radius-lg)] border transition-all",
                  data.pricingType === opt.value
                    ? "bg-[var(--surface-raised)] border-[var(--accent-border)] ring-1 ring-[var(--accent)]"
                    : "bg-[var(--surface)] border-[var(--border)] hover:border-[oklch(0.30_0.008_55)]"
                )}
              >
                <p className="font-display font-semibold text-sm text-[var(--text-primary)]">{opt.label}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{opt.description}</p>
              </button>
            ))}
          </div>

          {data.pricingType !== "free" && (
            <Input
              label={data.pricingType === "usage" ? "Price per call (USD)" : "Price (USD)"}
              value={data.price}
              onChange={(e) => update({ price: e.target.value })}
              placeholder="0.00"
              type="number"
              prefix="$"
            />
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-display font-medium text-[var(--text-secondary)]">
              Sample prompts (optional)
            </label>
            <textarea
              value={data.samplePrompts}
              onChange={(e) => update({ samplePrompts: e.target.value })}
              placeholder={"What's my portfolio value?\nAlerts me when gas is under 10 gwei"}
              rows={3}
              className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none focus:border-[oklch(0.38_0.008_55)] transition-colors resize-y"
            />
            <p className="text-xs text-[var(--text-muted)]">One per line — shown to users before they install</p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button onClick={() => setStep(4)}>
              Review listing <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Review */}
      {step === 4 && (
        <div className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
            Review your listing
          </h2>

          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] p-6 flex flex-col gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">{data.name}</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{data.tagline}</p>
            </div>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">{data.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {data.selectedChains.map((c) => <ChainBadge key={c} chain={c} size="sm" />)}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {data.selectedPermissions.map((p) => <PermissionChip key={p} permission={p} size="sm" />)}
            </div>
            <div className="pt-3 border-t border-[var(--border-subtle)]">
              <span className="font-display font-bold text-lg text-[var(--text-primary)]">
                {data.pricingType === "free" ? "Free" :
                 data.pricingType === "usage" ? `$${data.price}/call` :
                 `$${data.price}`}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-[var(--bg)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-4">
            <input
              type="checkbox"
              id="verify-request"
              checked={data.requestVerification}
              onChange={(e) => update({ requestVerification: e.target.checked })}
              className="mt-0.5 accent-[var(--accent)]"
            />
            <label htmlFor="verify-request" className="text-sm text-[var(--text-secondary)] cursor-pointer">
              <span className="font-display font-semibold text-[var(--text-primary)]">Request verification review</span>
              <br />
              Our team will review your agent for trust and safety standards. Typically 2–5 business days.
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
            <Button onClick={() => setSubmitted(true)}>
              Publish Agent
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
