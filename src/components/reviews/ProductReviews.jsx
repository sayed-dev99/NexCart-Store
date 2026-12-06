import { useMemo, useState } from "react";
import { MessageSquare, RefreshCw, Star, Trash2, X, Check } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import { useProductReviews } from "../../hooks/useProductReviews";
import { MESSAGES } from "../../constants/messages";
import ProductReviewForm from "./ProductReviewForm";
import ReviewStars from "./ReviewStars";

const formatDate = (date) => {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? ""
    : new Intl.DateTimeFormat("en-EG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(parsed);
};

const ProductReviews = ({ productId }) => {
  const { user } = useAuth();
  const {
    reviews,
    averageRating,
    numReviews,
    isLoading,
    isSubmitting,
    deletingReviewId,
    error,
    submitReview,
    removeReview,
    fetchReviews,
  } = useProductReviews(productId);
  const [confirmingReviewId, setConfirmingReviewId] = useState(null);

  const userId = String(user?._id ?? user?.id ?? "");
  const ownReview = useMemo(
    () =>
      reviews.find(
        (review) =>
          String(review.user?._id ?? review.user?.id ?? review.user) === userId,
      ),
    [reviews, userId],
  );

  const handleDelete = async (reviewId) => {
    try {
      await removeReview(reviewId);
      setConfirmingReviewId(null);
      toast.success(MESSAGES.REVIEW.DELETE_SUCCESS);
    } catch (requestError) {
      const status = requestError?.response?.status;
      toast.error(
        status === 403
          ? MESSAGES.REVIEW.DELETE_FORBIDDEN
          : MESSAGES.REVIEW.DELETE_FAILED,
      );
    }
  };

  return (
    <section
      className="mt-14 space-y-7 border-t border-[var(--nc-border)] pt-10"
      id="reviews"
    >
      <header className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
          <MessageSquare size={21} />
        </span>
        <div>
          <h2 className="text-2xl font-black text-[var(--nc-text-primary)]">
            Customer reviews
          </h2>
          <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
            Ratings and feedback from the NexCart community.
          </p>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--nc-text-muted)]">
            Average rating
          </p>
          <p className="mt-3 text-5xl font-black tracking-tight text-[var(--nc-text-primary)]">
            {averageRating.toFixed(1)}
            <span className="ml-1 text-lg text-[var(--nc-text-muted)]">
              / 5
            </span>
          </p>
          <div className="mt-3">
            <ReviewStars rating={averageRating} size={19} />
          </div>
          <p className="mt-3 text-sm text-[var(--nc-text-secondary)]">
            Based on {numReviews} {numReviews === 1 ? "review" : "reviews"}
          </p>
        </div>
        <ProductReviewForm
          onSubmit={submitReview}
          isSubmitting={isSubmitting}
          alreadyReviewed={Boolean(ownReview)}
        />
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold text-[var(--nc-text-primary)]">
            Reviews ({numReviews})
          </h3>
          <button
            type="button"
            onClick={fetchReviews}
            disabled={isLoading}
            className="inline-flex items-center gap-2 text-xs font-bold text-[var(--nc-primary)] transition hover:opacity-75 disabled:opacity-50"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5"
              >
                <div className="h-4 w-36 rounded bg-[var(--nc-bg-secondary)]" />
                <div className="mt-4 h-3 w-full rounded bg-[var(--nc-bg-secondary)]" />
                <div className="mt-2 h-3 w-2/3 rounded bg-[var(--nc-bg-secondary)]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-6 text-center">
            <p className="text-sm text-rose-500">{error}</p>
            <button
              type="button"
              onClick={fetchReviews}
              className="mt-3 text-sm font-bold text-[var(--nc-primary)]"
            >
              Try again
            </button>
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-5 py-10 text-center">
            <Star size={30} className="mx-auto text-[var(--nc-text-muted)]" />
            <h4 className="mt-3 font-bold text-[var(--nc-text-primary)]">
              No reviews yet
            </h4>
            <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
              Be the first to share your experience.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {reviews.map((review) => {
              const isOwner =
                userId &&
                String(review.user?._id ?? review.user?.id ?? review.user) ===
                  userId;
              const isConfirming = confirmingReviewId === review._id;
              return (
                <article
                  key={review._id}
                  className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 transition hover:border-[var(--nc-primary)]/35"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-[var(--nc-text-primary)]">
                        {review.username || "Customer"}
                      </h4>
                      <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
                        {formatDate(review.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <ReviewStars rating={review.rating} size={16} />
                      {isOwner && !isConfirming && (
                        <button
                          type="button"
                          onClick={() => setConfirmingReviewId(review._id)}
                          aria-label="Delete your review"
                          title="Delete your review"
                          className="grid h-8 w-8 place-items-center rounded-lg text-[var(--nc-text-muted)] transition hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[var(--nc-text-secondary)]">
                    {review.comment}
                  </p>
                  {isConfirming && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3">
                      <p className="text-xs font-semibold text-[var(--nc-text-primary)]">
                        Delete your review? This cannot be undone.
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmingReviewId(null)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--nc-border)] px-3 py-2 text-xs font-bold text-[var(--nc-text-secondary)]"
                        >
                          <X size={14} />
                          Keep
                        </button>
                        <button
                          type="button"
                          disabled={deletingReviewId === review._id}
                          onClick={() => handleDelete(review._id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-500 px-3 py-2 text-xs font-bold text-white disabled:opacity-60"
                        >
                          {deletingReviewId === review._id ? (
                            <RefreshCw size={14} className="animate-spin" />
                          ) : (
                            <Check size={14} />
                          )}
                          Confirm delete
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductReviews;
