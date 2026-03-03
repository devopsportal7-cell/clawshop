import type { Agent, Creator } from "@/types";

export const CREATORS: Creator[] = [
  {
    id: "c1",
    username: "alphaflow",
    displayName: "AlphaFlow Labs",
    avatarUrl: "",
    verified: true,
    agentCount: 4,
    totalInstalls: 28400,
    joinedAt: "2024-01-15",
    bio: "Building precision trading tools for DeFi professionals.",
    twitter: "alphaflow",
  },
  {
    id: "c2",
    username: "sentinelprotocol",
    displayName: "Sentinel Protocol",
    avatarUrl: "",
    verified: true,
    agentCount: 2,
    totalInstalls: 15200,
    joinedAt: "2024-03-01",
    bio: "Security-focused agents for safe on-chain operations.",
  },
  {
    id: "c3",
    username: "prism_data",
    displayName: "Prism Data",
    avatarUrl: "",
    verified: true,
    agentCount: 6,
    totalInstalls: 41000,
    joinedAt: "2023-11-20",
    bio: "Market intelligence agents for the modern DeFi investor.",
    website: "https://prismdata.io",
  },
  {
    id: "c4",
    username: "nexusbuilder",
    displayName: "Nexus Builder",
    avatarUrl: "",
    verified: false,
    agentCount: 1,
    totalInstalls: 3200,
    joinedAt: "2024-06-10",
  },
  {
    id: "c5",
    username: "driftworks",
    displayName: "Driftworks",
    avatarUrl: "",
    verified: true,
    agentCount: 3,
    totalInstalls: 19800,
    joinedAt: "2024-02-28",
    bio: "Portfolio management and risk analytics.",
    twitter: "driftworks_xyz",
  },
];

export const AGENTS: Agent[] = [
  {
    id: "a1",
    slug: "alpha-trader",
    name: "Alpha Trader",
    tagline: "Real-time DeFi swap execution with pre-trade analysis",
    description:
      "Alpha Trader monitors live DEX liquidity, suggests optimal swap routes, and prepares transactions for your review. All executions require your wallet signature — nothing moves without your approval.",
    longDescription: `Alpha Trader is a professional-grade trading assistant built for DeFi power users. It monitors liquidity across major DEXes, identifies optimal swap routes, and gives you a complete pre-trade breakdown before anything is submitted.

**What it does:**
- Monitors Uniswap, Curve, Balancer, and other major DEXes in real time
- Calculates optimal swap routes with slippage estimates
- Shows gas costs before execution
- Prepares signed transaction data for your review
- Alerts you to price impact above your threshold

**What it never does:**
- Execute anything without your explicit wallet signature
- Ask for your seed phrase or private keys
- Move funds autonomously

Every trade shows you a full preview — expected output, price impact, gas cost, and slippage — before you sign.`,
    iconUrl: "",
    creator: CREATORS[0],
    category: "trading",
    tags: ["defi", "swap", "dex", "trading", "liquidity"],
    supportedChains: ["ethereum", "base", "arbitrum", "polygon"],
    permissions: ["READ_CHAIN", "READ_WALLET", "QUOTE_SWAP", "PREPARE_TX", "REQUIRES_SIGNATURE", "READ_MARKET_DATA"],
    verificationTier: "onchain",
    pricing: { type: "subscription", price: 29, period: "month" },
    rating: 4.8,
    ratingCount: 847,
    installs: 14200,
    status: "published",
    createdAt: "2024-02-01",
    updatedAt: "2025-02-15",
    web3Capable: true,
    featured: true,
    useCases: [
      {
        title: "ETH → USDC swap",
        description: "Get the best rate across 12 DEX pools with full slippage preview.",
        prompt: "Swap 1 ETH to USDC, show me the best route and estimated output",
      },
      {
        title: "Price impact check",
        description: "Check price impact before committing to large trades.",
        prompt: "What's the price impact if I swap 50,000 USDC to ETH right now?",
      },
      {
        title: "Gas optimization",
        description: "Find the cheapest time window to execute your swap.",
        prompt: "When is the cheapest gas window in the next 4 hours for a swap on Ethereum?",
      },
    ],
    samplePrompts: [
      "Swap 2 ETH for USDC at the best available rate",
      "Show me the top liquidity pools for WBTC/ETH this week",
      "Alert me when gas drops below 15 gwei",
    ],
    changelog: [
      {
        version: "2.4.0",
        date: "2025-02-15",
        summary: "Base network support + improved routing",
        changes: [
          "Added Base network DEX routing",
          "Improved multi-hop route efficiency by 18%",
          "Fixed slippage calculation for stablecoin pairs",
        ],
      },
      {
        version: "2.3.1",
        date: "2025-01-20",
        summary: "Bug fixes",
        changes: ["Fixed gas estimate edge case on Arbitrum"],
      },
    ],
    reviews: [
      {
        id: "r1",
        agentId: "a1",
        userId: "u1",
        userName: "0xTrader",
        rating: 5,
        title: "Best DeFi trading assistant I've used",
        body: "The pre-trade analysis is genuinely useful. It caught a bad price impact on a trade I was about to make — saved me real money. The permission model is clean and I trust that nothing runs without my signature.",
        createdAt: "2025-02-10",
        helpful: 42,
        verified: true,
      },
      {
        id: "r2",
        agentId: "a1",
        userId: "u2",
        userName: "defisarah",
        rating: 4,
        title: "Solid but Base support is new",
        body: "Works great on Ethereum and Arbitrum. Base support was just added so it's still a bit rough. Overall very reliable and I like the wallet safety guarantees.",
        createdAt: "2025-02-18",
        helpful: 18,
        verified: true,
      },
    ],
  },
  {
    id: "a2",
    slug: "portfolio-compass",
    name: "Portfolio Compass",
    tagline: "Track, analyze, and understand your on-chain portfolio",
    description:
      "Portfolio Compass reads your wallet balances, tracks historical performance, and gives you actionable portfolio insights — all without any transaction capabilities.",
    iconUrl: "",
    creator: CREATORS[4],
    category: "portfolio",
    tags: ["portfolio", "analytics", "tracking", "multi-chain"],
    supportedChains: ["ethereum", "base", "polygon", "arbitrum", "solana"],
    permissions: ["READ_CHAIN", "READ_WALLET", "READ_MARKET_DATA", "OFFCHAIN_RESEARCH"],
    verificationTier: "verified",
    pricing: { type: "free" },
    rating: 4.6,
    ratingCount: 1203,
    installs: 28700,
    status: "published",
    createdAt: "2024-03-15",
    updatedAt: "2025-02-01",
    web3Capable: false,
    featured: true,
    useCases: [
      {
        title: "Portfolio overview",
        description: "See all your assets across chains in one view.",
        prompt: "Show me my full portfolio breakdown across all connected chains",
      },
      {
        title: "PnL analysis",
        description: "Track realized and unrealized profit/loss.",
        prompt: "What's my total PnL for the last 30 days?",
      },
    ],
    samplePrompts: [
      "What's my portfolio value right now?",
      "Show me my biggest gainers this month",
      "How much ETH do I hold across all chains?",
    ],
  },
  {
    id: "a3",
    slug: "market-pulse",
    name: "Market Pulse",
    tagline: "Real-time market intelligence and trend alerts",
    description:
      "Market Pulse tracks price movements, social sentiment, whale activity, and on-chain signals. Get actionable alerts before the crowd notices.",
    iconUrl: "",
    creator: CREATORS[2],
    category: "analytics",
    tags: ["market", "alerts", "sentiment", "whale tracking", "signals"],
    supportedChains: ["ethereum", "solana", "base"],
    permissions: ["READ_CHAIN", "READ_MARKET_DATA", "OFFCHAIN_RESEARCH", "SEND_NOTIFICATIONS"],
    verificationTier: "verified",
    pricing: { type: "subscription", price: 19, period: "month" },
    rating: 4.7,
    ratingCount: 623,
    installs: 11400,
    status: "published",
    createdAt: "2024-04-10",
    updatedAt: "2025-01-28",
    web3Capable: false,
    trending: true,
  },
  {
    id: "a4",
    slug: "sentinel-guard",
    name: "Sentinel Guard",
    tagline: "Smart contract security scanner and wallet protection",
    description:
      "Before you sign any transaction, Sentinel Guard scans the contract, checks for known exploits, and gives you a safety score. It runs silently in the background and only alerts when something needs your attention.",
    iconUrl: "",
    creator: CREATORS[1],
    category: "security",
    tags: ["security", "smart contracts", "protection", "audit"],
    supportedChains: ["ethereum", "base", "arbitrum", "polygon", "optimism"],
    permissions: ["READ_CHAIN", "OFFCHAIN_RESEARCH", "ALERTS_ONLY"],
    verificationTier: "onchain",
    pricing: { type: "free" },
    rating: 4.9,
    ratingCount: 2108,
    installs: 41200,
    status: "published",
    createdAt: "2024-01-20",
    updatedAt: "2025-02-20",
    web3Capable: false,
    featured: true,
  },
  {
    id: "a5",
    slug: "yield-navigator",
    name: "Yield Navigator",
    tagline: "Find and compare the best yield opportunities across DeFi",
    description:
      "Yield Navigator scans hundreds of DeFi protocols, compares APYs, and helps you understand the risks behind each yield source. Prepare liquidity positions for review — you sign before anything deposits.",
    iconUrl: "",
    creator: CREATORS[2],
    category: "defi",
    tags: ["yield", "liquidity", "defi", "apy", "farming"],
    supportedChains: ["ethereum", "base", "arbitrum", "optimism"],
    permissions: ["READ_CHAIN", "READ_WALLET", "OFFCHAIN_RESEARCH", "QUOTE_SWAP", "PREPARE_TX", "REQUIRES_SIGNATURE", "READ_MARKET_DATA"],
    verificationTier: "verified",
    pricing: { type: "subscription", price: 39, period: "month" },
    rating: 4.5,
    ratingCount: 441,
    installs: 8900,
    status: "published",
    createdAt: "2024-05-20",
    updatedAt: "2025-01-15",
    web3Capable: true,
  },
  {
    id: "a6",
    slug: "nft-scout",
    name: "NFT Scout",
    tagline: "Discover, analyze, and track NFT collections",
    description:
      "NFT Scout monitors floor prices, whale movements, rarity scores, and upcoming mints. Get alerts for collections you're watching and discover emerging projects before they moon.",
    iconUrl: "",
    creator: CREATORS[2],
    category: "nft",
    tags: ["nft", "collections", "floor", "rarity", "minting"],
    supportedChains: ["ethereum", "base", "polygon", "solana"],
    permissions: ["READ_CHAIN", "READ_MARKET_DATA", "OFFCHAIN_RESEARCH", "ALERTS_ONLY"],
    verificationTier: "basic",
    pricing: { type: "free" },
    rating: 4.2,
    ratingCount: 312,
    installs: 6700,
    status: "published",
    createdAt: "2024-06-01",
    updatedAt: "2025-01-05",
    web3Capable: false,
  },
  {
    id: "a7",
    slug: "gas-oracle",
    name: "Gas Oracle",
    tagline: "Never overpay for gas again",
    description:
      "Gas Oracle tracks Ethereum and L2 gas prices in real time, predicts optimal execution windows, and alerts you when conditions are right for your transaction.",
    iconUrl: "",
    creator: CREATORS[3],
    category: "productivity",
    tags: ["gas", "ethereum", "layer2", "savings", "alerts"],
    supportedChains: ["ethereum", "arbitrum", "base", "optimism"],
    permissions: ["READ_CHAIN", "ALERTS_ONLY", "SEND_NOTIFICATIONS"],
    verificationTier: "basic",
    pricing: { type: "free" },
    rating: 4.4,
    ratingCount: 891,
    installs: 22100,
    status: "published",
    createdAt: "2024-07-10",
    updatedAt: "2025-02-05",
    web3Capable: false,
    trending: true,
  },
  {
    id: "a8",
    slug: "chain-researcher",
    name: "Chain Researcher",
    tagline: "Deep research on any token, protocol, or team",
    description:
      "Ask anything about any project. Chain Researcher synthesizes on-chain data, documentation, audit reports, team history, and community signals into a comprehensive research brief.",
    iconUrl: "",
    creator: CREATORS[2],
    category: "research",
    tags: ["research", "due diligence", "tokens", "protocols", "analysis"],
    supportedChains: ["ethereum", "solana", "base", "polygon"],
    permissions: ["READ_CHAIN", "OFFCHAIN_RESEARCH", "READ_MARKET_DATA"],
    verificationTier: "verified",
    pricing: { type: "usage", pricePerCall: 0.5 },
    rating: 4.7,
    ratingCount: 534,
    installs: 9300,
    status: "published",
    createdAt: "2024-04-28",
    updatedAt: "2025-02-10",
    web3Capable: false,
    trending: true,
  },
];

export function getAgentBySlug(slug: string): Agent | undefined {
  return AGENTS.find((a) => a.slug === slug);
}

export function getFeaturedAgents(): Agent[] {
  return AGENTS.filter((a) => a.featured).slice(0, 4);
}

export function getTrendingAgents(): Agent[] {
  return AGENTS.filter((a) => a.trending).slice(0, 6);
}

export function getRelatedAgents(agent: Agent, count = 3): Agent[] {
  return AGENTS.filter(
    (a) => a.id !== agent.id && a.category === agent.category
  ).slice(0, count);
}

export function formatInstalls(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return String(n);
}

export function formatPrice(pricing: Agent["pricing"]): string {
  if (pricing.type === "free") return "Free";
  if (pricing.type === "paid") return `$${pricing.price}`;
  if (pricing.type === "subscription")
    return `$${pricing.price}/${pricing.period}`;
  if (pricing.type === "usage")
    return `$${pricing.pricePerCall % 1 === 0 ? pricing.pricePerCall : pricing.pricePerCall.toFixed(2)}/call`;
  return "Free";
}
