import { useCallback, useEffect, useState } from "react";
import {
  getProductReviews,
  addProductReview,
  deleteProductReview,
} from "../api/reviews";
import { MESSAGES } from "../constants/messages";

const INITIAL_STATE = { reviews: [], averageRating: 0, numReviews: 0 };

const normalizeResponse = (response) => ({
  reviews: Array.isArray(response?.reviews) ? response.reviews : [],
  averageRating: Number(response?.averageRating) || 0,
  numReviews: Number(response?.numReviews) || 0,
});

export const useProductReviews = (productId) => {
  const [data, setData] = useState(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(Boolean(productId));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingReviewId, setDeletingReviewId] = useState(null);
  const [error, setError] = useState(null);

  const fetchReviews = useCallback(async () => {
    if (!productId) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await getProductReviews(productId);
      setData(normalizeResponse(response));
    } catch {
      setError(MESSAGES.REVIEW.LOAD_FAILED);
    } finally {
      setIsLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!productId) return;
      setIsLoading(true);
      setError(null);
      try {
        const response = await getProductReviews(productId);
        if (active) setData(normalizeResponse(response));
      } catch {
        if (active) setError(MESSAGES.REVIEW.LOAD_FAILED);
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [productId]);

  const submitReview = async (reviewData) => {
    if (!productId) throw new Error(MESSAGES.REVIEW.PRODUCT_NOT_FOUND);
    if (!reviewData?.rating) throw new Error(MESSAGES.REVIEW.RATING_REQUIRED);
    if (!reviewData?.comment?.trim())
      throw new Error(MESSAGES.REVIEW.COMMENT_REQUIRED);

    setIsSubmitting(true);
    try {
      const response = await addProductReview(productId, {
        rating: Number(reviewData.rating),
        comment: reviewData.comment.trim(),
      });
      await fetchReviews();
      return response;
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeReview = async (reviewId) => {
    if (!productId || !reviewId) return;
    setDeletingReviewId(reviewId);
    try {
      const response = await deleteProductReview(productId, reviewId);
      if (
        response?.averageRating !== undefined ||
        response?.numReviews !== undefined
      ) {
        setData((current) => ({
          ...current,
          averageRating: Number(response.averageRating) || 0,
          numReviews: Number(response.numReviews) || 0,
          reviews: current.reviews.filter((review) => review._id !== reviewId),
        }));
      }
      await fetchReviews();
      return response;
    } finally {
      setDeletingReviewId(null);
    }
  };

  return {
    ...data,
    isLoading,
    isSubmitting,
    deletingReviewId,
    error,
    fetchReviews,
    submitReview,
    removeReview,
  };
};
