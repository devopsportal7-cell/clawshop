"use client";
import { cn } from "@/lib/utils";
import { type FilterState } from "@/types";
import { CATEGORY_INFO } from "@/types";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: Partial<FilterState>) => void;
  totalCount?: number;
}

const SORT_OPTIONS: { value: FilterState["sortBy"]; label: string }[] = [
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest" },
  { value: "rating", label: "Top Rated" },
  { value: "installs", label: "Most Installs" },
];

const CATEGORY_OPTIONS: { value: FilterState["category"]; label: string }[] = [
  { value: "all", label: "All Categories" },
  ...Object.entries(CATEGORY_INFO).map(([key, info]) => ({
    value: key as FilterState["category"],
    label: info.label,
  })),
];

const PRICE_OPTIONS: { value: FilterState["pricingType"]; label: string }[] = [
  { value: "all", label: "Any Price" },
  { value: "free", label: "Free" },
  { value: "paid", label: "Paid" },
];

function SelectChip({
  value,
  onChange,
  options,
  className,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  className?: string;
  label?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className={cn(
        "h-8 pl-3 pr-7 text-sm font-display font-medium text-[var(--text-secondary)] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] cursor-pointer appearance-none",
        "hover:border-[oklch(0.30_0.008_55)] hover:text-[var(--text-primary)] focus:outline-none focus:border-[oklch(0.35_0.008_55)]",
        "bg-[image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%238B7F76' strokeWidth='1.5' strokeLinecap='round'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_10px_center]",
        className
      )}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export function FilterBar({ filters, onChange, totalCount }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {totalCount !== undefined && (
        <span className="text-sm text-[var(--text-muted)] mr-1 tabular-nums">
          {totalCount.toLocaleString()} agents
        </span>
      )}

      <SelectChip
        value={filters.category}
        onChange={(v) => onChange({ category: v as FilterState["category"] })}
        options={CATEGORY_OPTIONS}
        label="Filter by category"
      />

      <SelectChip
        value={filters.pricingType}
        onChange={(v) => onChange({ pricingType: v as FilterState["pricingType"] })}
        options={PRICE_OPTIONS}
        label="Filter by price"
      />

      <SelectChip
        value={filters.sortBy}
        onChange={(v) => onChange({ sortBy: v as FilterState["sortBy"] })}
        options={SORT_OPTIONS}
        label="Sort agents"
      />

      <button
        onClick={() => onChange({ verifiedOnly: !filters.verifiedOnly })}
        className={cn(
          "h-8 inline-flex items-center gap-1.5 px-3 text-sm font-display font-medium rounded-[var(--radius-md)] border transition-all duration-150",
          filters.verifiedOnly
            ? "bg-[var(--green-bg)] border-[oklch(0.68_0.15_145_/_0.25)] text-[var(--green)]"
            : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[oklch(0.30_0.008_55)] hover:text-[var(--text-primary)]"
        )}
      >
        <ShieldCheck className="w-3.5 h-3.5" />
        Verified only
      </button>

      {(filters.category !== "all" ||
        filters.pricingType !== "all" ||
        filters.verifiedOnly) && (
        <button
          onClick={() =>
            onChange({ category: "all", pricingType: "all", verifiedOnly: false })
          }
          className="h-8 px-3 text-sm font-display text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
