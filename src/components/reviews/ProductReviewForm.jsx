import { useState } from "react";
import { Link } from "react-router-dom";
import { LockKeyhole, MessageSquare, Send } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import { MESSAGES } from "../../constants/messages";
import ReviewStars from "./ReviewStars";

const ProductReviewForm = ({
  onSubmit,
  isSubmitting,
  alreadyReviewed = false,
}) => {
  const { isAuthenticated, isLoading } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!rating) return toast.warning(MESSAGES.REVIEW.RATING_REQUIRED);
    if (!comment.trim()) return toast.warning(MESSAGES.REVIEW.COMMENT_REQUIRED);
    try {
      await onSubmit({ rating, comment });
      setRating(0);
      setComment("");
      toast.success(MESSAGES.REVIEW.SUBMIT_SUCCESS);
    } catch (error) {
      const status = error?.response?.status;
      toast.error(
        status === 400
          ? MESSAGES.REVIEW.ALREADY_REVIEWED
          : status === 401
            ? MESSAGES.REVIEW.LOGIN_REQUIRED
            : status === 404
              ? MESSAGES.REVIEW.PRODUCT_NOT_FOUND
              : error?.message || MESSAGES.REVIEW.SUBMIT_FAILED,
      );
    }
  };

  if (isLoading) {
    return (
      <div className="animate-pulse rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-6">
        <div className="h-5 w-40 rounded bg-[var(--nc-bg-secondary)]" />
        <div className="mt-5 h-24 rounded bg-[var(--nc-bg-secondary)]" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-6 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
          <LockKeyhole size={22} />
        </span>
        <h3 className="font-bold text-[var(--nc-text-primary)]">
          Sign in to write a review
        </h3>
        <p className="max-w-md text-sm text-[var(--nc-text-secondary)]">
          Share your experience with other shoppers.
        </p>
        <Link
          to="/login"
          className="rounded-xl bg-[var(--nc-primary)] px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
        >
          Sign in
        </Link>
      </div>
    );
  }

  if (alreadyReviewed) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
          <MessageSquare size={18} />
        </span>
        <div>
          <h3 className="font-bold text-[var(--nc-text-primary)]">
            Thanks for your feedback!
          </h3>
          <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
            You've already reviewed this product. You can remove your review
            below if you want to submit a new one.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-6"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
          <MessageSquare size={19} />
        </span>
        <div>
          <h3 className="font-bold text-[var(--nc-text-primary)]">
            Write a review
          </h3>
          <p className="text-xs text-[var(--nc-text-secondary)]">
            Your feedback helps other shoppers.
          </p>
        </div>
      </div>
      <div className="mt-6">
        <label className="mb-3 block text-sm font-semibold text-[var(--nc-text-secondary)]">
          Your rating
        </label>
        <div className="flex items-center gap-3">
          <ReviewStars
            rating={rating}
            interactive
            onChange={setRating}
            size={27}
          />
          <span className="text-sm font-bold text-amber-500">
            {rating ? `${rating}/5` : "Select stars"}
          </span>
        </div>
      </div>
      <div className="mt-6">
        <label
          htmlFor="review-comment"
          className="mb-2 block text-sm font-semibold text-[var(--nc-text-secondary)]"
        >
          Your experience
        </label>
        <textarea
          id="review-comment"
          rows={4}
          maxLength={1000}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="What did you think about this product?"
          className="w-full resize-y rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-4 py-3 text-sm text-[var(--nc-text-primary)] outline-none transition placeholder:text-[var(--nc-text-muted)] focus:border-[var(--nc-primary)] focus:ring-2 focus:ring-[var(--nc-primary)]/10"
        />
        <p className="mt-2 text-right text-xs text-[var(--nc-text-muted)]">
          {comment.length}/1000
        </p>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--nc-primary)] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={16} />
        {isSubmitting ? "Submitting..." : "Submit review"}
      </button>
    </form>
  );
};

export default ProductReviewForm;
