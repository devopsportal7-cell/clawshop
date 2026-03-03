"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";

const NAV_LINKS = [
  { href: "/marketplace", label: "Browse Agents" },
  { href: "/verification", label: "Verification" },
  { href: "/publish", label: "Publish" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg)]/90 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 flex-shrink-0 group"
          aria-label="ClawShop home"
        >
          <span className="w-7 h-7 bg-[var(--accent)] rounded-[var(--radius-sm)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent-bright)] transition-colors">
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
              {/* Stylized claw mark */}
              <path d="M4 14C5 11 7 9 10 8.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M6 16C7 12 9 9.5 13 8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 17C9.5 13 11 10.5 15 9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="10" cy="5.5" r="2" fill="white" opacity="0.6"/>
            </svg>
          </span>
          <span className="font-display font-bold text-base tracking-[-0.02em] text-[var(--text-primary)]">
            Claw<span className="text-[var(--accent)]">Shop</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-1.5 rounded-[var(--radius-md)] text-sm font-display font-medium transition-colors duration-150",
                pathname === link.href || pathname.startsWith(link.href + "/")
                  ? "text-[var(--text-primary)] bg-[var(--surface)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <button className="text-sm font-display font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150 px-3 h-9 rounded-[var(--radius-md)] hover:bg-[var(--surface)]">
            Sign in
          </button>
          <Button size="sm">Get Started</Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden ml-auto p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg)] px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-display font-medium",
                pathname === link.href
                  ? "text-[var(--text-primary)] bg-[var(--surface)]"
                  : "text-[var(--text-muted)]"
              )}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 mt-3 pt-3 border-t border-[var(--border-subtle)]">
            <button className="text-sm font-display font-medium text-[var(--text-muted)] px-3 py-2">
              Sign in
            </button>
            <Button size="sm" fullWidth>Get Started</Button>
          </div>
        </div>
      )}
    </header>
  );
}
