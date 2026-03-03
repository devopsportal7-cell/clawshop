import Link from "next/link";

const LINKS = {
  Product: [
    { href: "/marketplace", label: "Browse Agents" },
    { href: "/publish", label: "Publish" },
    { href: "/verification", label: "Verification" },
  ],
  Company: [
    { href: "#", label: "About" },
    { href: "#", label: "Blog" },
    { href: "#", label: "Changelog" },
  ],
  Legal: [
    { href: "#", label: "Terms" },
    { href: "#", label: "Privacy" },
    { href: "#", label: "Docs" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

          {/* Brand — concise */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 bg-[var(--accent)] rounded-[var(--radius-sm)] flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" fill="none">
                  <path d="M4 14C5 11 7 9 10 8.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M6 16C7 12 9 9.5 13 8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M9 17C9.5 13 11 10.5 15 9" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="10" cy="5.5" r="2" fill="white" opacity="0.6"/>
                </svg>
              </span>
              <span className="font-display font-bold text-sm tracking-[-0.02em] text-[var(--text-primary)]">
                Claw<span className="text-[var(--accent)]">Shop</span>
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-[160px]">
              The trusted marketplace for AI agents.
            </p>
          </div>

          {/* Three focused link columns */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category}>
              <p className="text-[11px] font-display font-semibold text-[var(--text-muted)] uppercase tracking-[0.1em] mb-4">
                {category}
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-[var(--text-disabled)]">
            © {new Date().getFullYear()} ClawShop. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-disabled)]">
            Wallet signature required for all on-chain actions.
          </p>
        </div>
      </div>
    </footer>
  );
}
