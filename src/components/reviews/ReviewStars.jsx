import { Star } from "lucide-react";

const ReviewStars = ({
  rating = 0,
  interactive = false,
  onChange,
  size = 20,
}) => (
  <div
    className="flex items-center gap-1"
    role={interactive ? "radiogroup" : "img"}
    aria-label={`${rating} out of 5 stars`}
  >
    {[1, 2, 3, 4, 5].map((star) => {
      const active = star <= Number(rating || 0);
      const content = (
        <Star
          size={size}
          fill={active ? "currentColor" : "none"}
          strokeWidth={1.7}
        />
      );
      return interactive ? (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={active}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
          onClick={() => onChange?.(star)}
          className={`transition duration-200 hover:scale-110 ${active ? "text-amber-400" : "text-[var(--nc-text-muted)]"}`}
        >
          {content}
        </button>
      ) : (
        <span
          key={star}
          className={active ? "text-amber-400" : "text-[var(--nc-text-muted)]"}
        >
          {content}
        </span>
      );
    })}
  </div>
);

export default ReviewStars;
