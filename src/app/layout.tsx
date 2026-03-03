import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ClawShop — AI Agent Marketplace",
    template: "%s | ClawShop",
  },
  description:
    "Browse, install, and publish trusted AI agents. Clear permissions. Verified creators. Wallet-safe Web3 capabilities.",
  keywords: [
    "AI agents",
    "AI marketplace",
    "agent store",
    "Web3 AI",
    "install AI tools",
  ],
  openGraph: {
    title: "ClawShop — AI Agent Marketplace",
    description:
      "Browse, install, and publish trusted AI agents. Clear permissions. Verified creators. Wallet-safe Web3 capabilities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {/* Skip to content for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[var(--accent)] focus:text-white focus:px-4 focus:py-2 focus:rounded-[var(--radius-md)] focus:font-display focus:font-medium focus:text-sm"
        >
          Skip to content
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
