// ─── Core enums ────────────────────────────────────────────────────────────────

export type VerificationTier = "none" | "basic" | "verified" | "onchain";

export type AgentStatus = "draft" | "published" | "suspended";

export type PricingModel =
  | { type: "free" }
  | { type: "paid"; price: number; currency: "USD" | "USDC" }
  | { type: "subscription"; price: number; period: "month" | "year" }
  | { type: "usage"; pricePerCall: number };

export type Permission =
  | "READ_CHAIN"
  | "READ_WALLET"
  | "QUOTE_SWAP"
  | "PREPARE_TX"
  | "REQUIRES_SIGNATURE"
  | "ALERTS_ONLY"
  | "OFFCHAIN_RESEARCH"
  | "SEND_NOTIFICATIONS"
  | "READ_MARKET_DATA"
  | "MANAGE_PORTFOLIO";

export type Chain =
  | "ethereum"
  | "solana"
  | "base"
  | "polygon"
  | "arbitrum"
  | "optimism"
  | "avalanche"
  | "bnb";

export type Category =
  | "trading"
  | "research"
  | "portfolio"
  | "defi"
  | "nft"
  | "analytics"
  | "notifications"
  | "productivity"
  | "social"
  | "security"
  | "general";

// ─── Entity types ───────────────────────────────────────────────────────────────

export interface Creator {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  verified: boolean;
  agentCount: number;
  totalInstalls: number;
  joinedAt: string;
  bio?: string;
  website?: string;
  twitter?: string;
}

export interface Review {
  id: string;
  agentId: string;
  userId: string;
  userName: string;
  userAvatarUrl?: string;
  rating: number; // 1-5
  title: string;
  body: string;
  createdAt: string;
  helpful: number;
  verified: boolean; // verified purchaser/installer
}

export interface Screenshot {
  url: string;
  alt: string;
  caption?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  summary: string;
  changes: string[];
}

export interface UseCase {
  title: string;
  description: string;
  prompt?: string;
}

export interface Agent {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  iconUrl?: string;
  screenshotUrls?: Screenshot[];
  creator: Creator;
  category: Category;
  tags: string[];
  supportedChains: Chain[];
  permissions: Permission[];
  verificationTier: VerificationTier;
  pricing: PricingModel;
  rating: number; // 0-5
  ratingCount: number;
  installs: number;
  status: AgentStatus;
  createdAt: string;
  updatedAt: string;
  useCases?: UseCase[];
  changelog?: ChangelogEntry[];
  reviews?: Review[];
  relatedAgentIds?: string[];
  samplePrompts?: string[];
  web3Capable: boolean;
  featured?: boolean;
  trending?: boolean;
}

export interface AgentInstall {
  id: string;
  userId: string;
  agentId: string;
  installedAt: string;
  lastUsedAt?: string;
  usageCount: number;
}

export interface VerificationRequest {
  id: string;
  agentId: string;
  creatorId: string;
  status: "pending" | "approved" | "rejected";
  tier: VerificationTier;
  submittedAt: string;
  reviewedAt?: string;
  notes?: string;
}

// ─── UI helper types ────────────────────────────────────────────────────────────

export interface FilterState {
  search: string;
  category: Category | "all";
  chain: Chain | "all";
  verifiedOnly: boolean;
  pricingType: "all" | "free" | "paid";
  sortBy: "popular" | "newest" | "rating" | "installs";
}

export type PermissionInfo = {
  label: string;
  description: string;
  risk: "low" | "medium" | "high";
  icon: string;
};

export const PERMISSION_INFO: Record<Permission, PermissionInfo> = {
  READ_CHAIN: {
    label: "Read on-chain data",
    description: "Views publicly available blockchain data. No wallet access.",
    risk: "low",
    icon: "search",
  },
  READ_WALLET: {
    label: "Read wallet balance",
    description: "Reads your wallet address and token balances. Cannot move funds.",
    risk: "low",
    icon: "wallet",
  },
  QUOTE_SWAP: {
    label: "Get price quotes",
    description: "Fetches live token price quotes. Cannot execute trades.",
    risk: "low",
    icon: "trending-up",
  },
  PREPARE_TX: {
    label: "Prepare transactions",
    description: "Builds transaction data for your review. You must sign before anything executes.",
    risk: "medium",
    icon: "file-text",
  },
  REQUIRES_SIGNATURE: {
    label: "Requires wallet signature",
    description: "Any on-chain action requires your explicit wallet signature. No action runs without it.",
    risk: "medium",
    icon: "shield-check",
  },
  ALERTS_ONLY: {
    label: "Send alerts",
    description: "Sends notifications and alerts. No transaction capabilities.",
    risk: "low",
    icon: "bell",
  },
  OFFCHAIN_RESEARCH: {
    label: "Off-chain research",
    description: "Queries APIs and web sources. No blockchain or wallet access.",
    risk: "low",
    icon: "globe",
  },
  SEND_NOTIFICATIONS: {
    label: "Send notifications",
    description: "Sends push or email notifications based on conditions you define.",
    risk: "low",
    icon: "send",
  },
  READ_MARKET_DATA: {
    label: "Read market data",
    description: "Accesses market prices, volumes, and trends from public sources.",
    risk: "low",
    icon: "bar-chart-2",
  },
  MANAGE_PORTFOLIO: {
    label: "Manage portfolio view",
    description: "Reads and displays your portfolio. Cannot move funds without signature.",
    risk: "medium",
    icon: "briefcase",
  },
};

export const CHAIN_INFO: Record<
  Chain,
  { label: string; color: string; shortName: string }
> = {
  ethereum: { label: "Ethereum", color: "#627EEA", shortName: "ETH" },
  solana: { label: "Solana", color: "#9945FF", shortName: "SOL" },
  base: { label: "Base", color: "#0052FF", shortName: "BASE" },
  polygon: { label: "Polygon", color: "#8247E5", shortName: "MATIC" },
  arbitrum: { label: "Arbitrum", color: "#28A0F0", shortName: "ARB" },
  optimism: { label: "Optimism", color: "#FF0420", shortName: "OP" },
  avalanche: { label: "Avalanche", color: "#E84142", shortName: "AVAX" },
  bnb: { label: "BNB Chain", color: "#F3BA2F", shortName: "BNB" },
};

export const CATEGORY_INFO: Record<
  Category,
  { label: string; icon: string }
> = {
  trading: { label: "Trading", icon: "trending-up" },
  research: { label: "Research", icon: "search" },
  portfolio: { label: "Portfolio", icon: "briefcase" },
  defi: { label: "DeFi", icon: "layers" },
  nft: { label: "NFT", icon: "image" },
  analytics: { label: "Analytics", icon: "bar-chart-2" },
  notifications: { label: "Notifications", icon: "bell" },
  productivity: { label: "Productivity", icon: "zap" },
  social: { label: "Social", icon: "users" },
  security: { label: "Security", icon: "shield" },
  general: { label: "General", icon: "cpu" },
};
