"use client";
import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SearchBar } from "@/components/marketplace/SearchBar";
import { FilterBar } from "@/components/marketplace/FilterBar";
import { AgentGrid } from "@/components/marketplace/AgentGrid";
import { type FilterState } from "@/types";
import { AGENTS } from "@/data/agents";

const DEFAULT_FILTERS: FilterState = {
  search: "",
  category: "all",
  chain: "all",
  verifiedOnly: false,
  pricingType: "all",
  sortBy: "popular",
};

export default function MarketplacePage() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  function updateFilters(patch: Partial<FilterState>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  const filtered = useMemo(() => {
    let result = [...AGENTS];

    // Search
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.tagline.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q)) ||
          a.creator.displayName.toLowerCase().includes(q)
      );
    }

    // Category
    if (filters.category !== "all") {
      result = result.filter((a) => a.category === filters.category);
    }

    // Chain
    if (filters.chain !== "all") {
      result = result.filter((a) => a.supportedChains.includes(filters.chain as any));
    }

    // Verified
    if (filters.verifiedOnly) {
      result = result.filter(
        (a) => a.verificationTier === "verified" || a.verificationTier === "onchain"
      );
    }

    // Pricing
    if (filters.pricingType === "free") {
      result = result.filter((a) => a.pricing.type === "free");
    } else if (filters.pricingType === "paid") {
      result = result.filter((a) => a.pricing.type !== "free");
    }

    // Sort
    if (filters.sortBy === "popular" || filters.sortBy === "installs") {
      result.sort((a, b) => b.installs - a.installs);
    } else if (filters.sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === "newest") {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return result;
  }, [filters]);

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight mb-2">
            Browse Agents
          </h1>
          <p className="text-[var(--text-secondary)]">
            Discover verified AI agents for trading, research, portfolio management, and more.
          </p>
        </div>

        {/* Search */}
        <SearchBar
          value={filters.search}
          onChange={(v) => updateFilters({ search: v })}
          placeholder="Search by name, category, or capability..."
          size="lg"
          className="mb-5 max-w-2xl"
        />

        {/* Filters */}
        <div className="mb-8">
          <FilterBar
            filters={filters}
            onChange={updateFilters}
            totalCount={filtered.length}
          />
        </div>

        {/* Screen-reader section label for heading hierarchy (h1→h2→card h3) */}
        <h2 className="sr-only">Agent results</h2>

        {/* Grid */}
        <AgentGrid
          agents={filtered}
          cols={3}
          emptyMessage={
            filters.search
              ? `No agents found for "${filters.search}"`
              : "No agents match your filters"
          }
          emptyDescription="Try adjusting your search or removing filters to find what you need."
          onClearFilters={() => setFilters(DEFAULT_FILTERS)}
        />
      </div>

      <Footer />
    </div>
  );
}
