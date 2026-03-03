"use client";
import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";
import { X, Zap, Key, Eye, EyeOff, Lock, ShieldCheck, Info } from "lucide-react";

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect?: (method: "credits" | "apikey") => void;
}

type Tab = "credits" | "apikey";

const PROVIDERS = ["OpenAI", "Anthropic", "Google Gemini", "Cohere", "Together AI"];

export function ConnectModal({ isOpen, onClose, onConnect }: ConnectModalProps) {
  const [tab, setTab] = useState<Tab>("credits");
  const [provider, setProvider] = useState("OpenAI");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [connected, setConnected] = useState(false);

  if (!isOpen) return null;

  const handleConnect = () => {
    setConnected(true);
    setTimeout(() => {
      onConnect?.(tab);
      onClose();
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[oklch(0_0_0_/_0.7)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal — scrollable on small screens */}
      <div className="relative w-full max-w-md bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] overflow-hidden max-h-[90dvh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <h2
              id="connect-modal-title"
              className="font-display font-bold text-lg text-[var(--text-primary)] tracking-tight"
            >
              Connect to ClawShop
            </h2>
            <button
              onClick={onClose}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors p-1 rounded-[var(--radius-sm)]"
              aria-label="Close"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Choose how you want to power AI agents
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--border-subtle)] px-6">
          {[
            { id: "credits" as Tab, label: "Use Credits", icon: Zap },
            { id: "apikey" as Tab, label: "Bring Your Key", icon: Key },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cn(
                "flex items-center gap-2 px-1 py-3 mr-6 text-sm font-display font-medium border-b-2 transition-all duration-150 -mb-px",
                tab === id
                  ? "border-[var(--accent)] text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
              {id === "credits" && (
                <Badge variant="success" size="sm">Recommended</Badge>
              )}
            </button>
          ))}
        </div>

        {/* Content — scrollable */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === "credits" ? (
            <div className="flex flex-col gap-5">
              <div className="bg-[var(--bg)] border border-[var(--border-subtle)] rounded-[var(--radius-lg)] p-4 flex flex-col gap-3">
                {[
                  "No API key required",
                  "Works with all agents instantly",
                  "Pay only for what you use",
                  "Upgrade or cancel anytime",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[var(--green)] flex items-center justify-center flex-shrink-0">
                      <svg viewBox="0 0 8 8" className="w-2.5 h-2.5" fill="none">
                        <path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="text-sm text-[var(--text-secondary)]">{point}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[var(--accent-bg)] border border-[var(--accent-border)] rounded-[var(--radius-md)] p-3 flex items-start gap-2">
                <Info className="w-4 h-4 text-[var(--accent-bright)] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--text-secondary)]">
                  New accounts start with <strong className="text-[var(--text-primary)]">100 free credits</strong>. Enough to explore any agent in the marketplace.
                </p>
              </div>

              <Button fullWidth size="lg" onClick={handleConnect} loading={connected}>
                {connected ? "Connecting..." : "Continue with Credits"}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <label className="text-sm font-display font-medium text-[var(--text-secondary)]">
                  Provider
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="h-10 px-3 text-sm font-display text-[var(--text-primary)] bg-[var(--bg)] border border-[var(--border)] rounded-[var(--radius-md)] focus:outline-none focus:border-[oklch(0.35_0.008_55)] appearance-none cursor-pointer"
                >
                  {PROVIDERS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-sm font-display font-medium text-[var(--text-secondary)]">
                  API Key
                </label>
                <div className="relative">
                  <Input
                    type={showKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="sk-..."
                    suffix={
                      <button
                        onClick={() => setShowKey(!showKey)}
                        className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        type="button"
                      >
                        {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    }
                  />
                </div>
              </div>

              <div className="bg-[var(--bg)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-3 flex flex-col gap-2">
                {[
                  { icon: Lock, text: "Encrypted at rest, never displayed again" },
                  { icon: ShieldCheck, text: "Used only to run agents you install" },
                  { icon: X, text: "Remove your key anytime from account settings" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-[var(--text-muted)] flex-shrink-0" />
                    <span className="text-xs text-[var(--text-muted)]">{text}</span>
                  </div>
                ))}
              </div>

              <Badge variant="warning" size="md">
                Advanced — Credits are easier to get started
              </Badge>

              <Button
                fullWidth
                size="lg"
                disabled={!apiKey}
                onClick={handleConnect}
                loading={connected}
              >
                {connected ? "Saving securely..." : "Save API Key"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
