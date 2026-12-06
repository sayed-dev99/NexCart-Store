  import { api } from "./axios";

  const requireId = (value, name) => {
    if (!value) throw new Error(`${name} is required.`);
  };

  /** Get the authenticated customer's populated wishlist. GET /wishlists/my */
  export const getMyWishlist = async () => {
    const response = await api.get("/wishlists/my");
    return response.data;
  };

  /** Add a product to the authenticated customer's wishlist. POST /wishlists/add/:productId */
  export const addToWishlist = async (productId) => {
    requireId(productId, "Product ID");

    const response = await api.post(
      `/wishlists/add/${encodeURIComponent(productId)}`,
    );
    return response.data;
  };

  /** Remove a product from the authenticated customer's wishlist. DELETE /wishlists/remove/:productId */
  export const removeFromWishlist = async (productId) => {
    requireId(productId, "Product ID");

    const response = await api.delete(
      `/wishlists/remove/${encodeURIComponent(productId)}`,
    );
    return response.data;
  };

  /** Remove all products from the authenticated customer's wishlist. DELETE /wishlists/clear */
  export const clearWishlist = async () => {
    const response = await api.delete("/wishlists/clear");
    return response.data;
  };
