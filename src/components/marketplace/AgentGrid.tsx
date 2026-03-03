import { type Agent } from "@/types";
import { AgentCard } from "./AgentCard";
import { AgentCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface AgentGridProps {
  agents: Agent[];
  loading?: boolean;
  emptyMessage?: string;
  emptyDescription?: string;
  onClearFilters?: () => void;
  className?: string;
  cols?: 2 | 3 | 4;
}

const colStyles = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function AgentGrid({
  agents,
  loading,
  emptyMessage = "No agents found",
  emptyDescription,
  onClearFilters,
  className,
  cols = 3,
}: AgentGridProps) {
  if (loading) {
    return (
      <div className={cn("grid gap-4", colStyles[cols], className)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <AgentCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (agents.length === 0) {
    return (
      <EmptyState
        icon={<Search className="w-10 h-10" />}
        title={emptyMessage}
        description={
          emptyDescription ??
          "Try adjusting your search or filters to find what you're looking for."
        }
        action={
          onClearFilters
            ? { label: "Clear all filters", onClick: onClearFilters }
            : undefined
        }
      />
    );
  }

  return (
    <div className={cn("grid gap-4", colStyles[cols], className)}>
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </div>
  );
}
