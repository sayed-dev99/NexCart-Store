import { api } from "./axios";

const requireId = (value, name) => {
  if (!value) throw new Error(`${name} is required.`);
};

/** Get public reviews and rating summary for a product. GET /products/:id/reviews */
export const getProductReviews = async (productId) => {
  requireId(productId, "Product ID");

  const response = await api.get(
    `/products/${encodeURIComponent(productId)}/reviews`,
  );

  return response.data;
};

/** Submit one authenticated customer's review for a product. POST /products/:id/reviews */
export const addProductReview = async (productId, reviewData) => {
  requireId(productId, "Product ID");

  if (!reviewData || typeof reviewData !== "object" || Array.isArray(reviewData)) {
    throw new TypeError("Review data must be an object.");
  }

  const response = await api.post(
    `/products/${encodeURIComponent(productId)}/reviews`,
    {
      rating: reviewData.rating,
      comment: reviewData.comment,
    },
  );

  return response.data;
};

/** Delete a review owned by the authenticated customer. DELETE /products/:id/reviews/:reviewId */
export const deleteProductReview = async (productId, reviewId) => {
  requireId(productId, "Product ID");
  requireId(reviewId, "Review ID");

  const response = await api.delete(
    `/products/${encodeURIComponent(productId)}/reviews/${encodeURIComponent(reviewId)}`,
  );

  return response.data;
};
