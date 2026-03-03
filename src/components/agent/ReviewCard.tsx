import { type Review } from "@/types";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { RatingDisplay } from "@/components/ui/RatingDisplay";
import { formatRelativeDate } from "@/lib/utils";
import { ThumbsUp } from "lucide-react";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] p-5 flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <Avatar name={review.userName} src={review.userAvatarUrl} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
              {review.userName}
            </span>
            {review.verified && (
              <Badge variant="success" size="sm" dot>
                Verified install
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <RatingDisplay rating={review.rating} size="sm" showCount={false} />
            <span className="text-xs text-[var(--text-muted)]">
              {formatRelativeDate(review.createdAt)}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display font-semibold text-sm text-[var(--text-primary)] mb-1">
          {review.title}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {review.body}
        </p>
      </div>

      {review.helpful > 0 && (
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
          <ThumbsUp className="w-3.5 h-3.5" />
          {review.helpful} found this helpful
        </div>
      )}
    </div>
  );
}
