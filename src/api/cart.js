import { api } from "./axios";

const requireId = (value, name) => {
  if (!value) throw new Error(`${name} is required.`);
};

const requireObject = (value, name) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${name} must be an object.`);
  }
};

/** Get the authenticated customer's cart. GET /carts */
export const getMyCart = async () => {
  const response = await api.get("/carts");
  return response.data;
};

/** Add a product to the authenticated customer's cart. POST /carts/items */
export const addCartItem = async (itemData) => {
  requireObject(itemData, "Cart item data");
  requireId(itemData.productId, "Product ID");

  const response = await api.post("/carts/items", {
    productId: itemData.productId,
    ...(itemData.quantity !== undefined && { quantity: itemData.quantity }),
  });
  return response.data;
};

/** Set the quantity of a product in the cart. PATCH /carts/items */
export const updateCartItemQuantity = async (itemData) => {
  requireObject(itemData, "Cart item data");
  requireId(itemData.productId, "Product ID");

  const response = await api.patch("/carts/items", {
    productId: itemData.productId,
    quantity: itemData.quantity,
  });
  return response.data;
};

/** Remove a product from the cart. DELETE /carts/items/:productId */
export const removeCartItem = async (productId) => {
  requireId(productId, "Product ID");

  const response = await api.delete(
    `/carts/items/${encodeURIComponent(productId)}`,
  );
  return response.data;
};

/** Apply a coupon code to the cart. POST /carts/coupon */
export const applyCartCoupon = async (couponData) => {
  requireObject(couponData, "Coupon data");
  requireId(couponData.code, "Coupon code");

  const response = await api.post("/carts/coupon", {
    code: couponData.code,
  });
  return response.data;
};

/** Remove the applied cart coupon. DELETE /carts/coupon */
export const removeCartCoupon = async () => {
  const response = await api.delete("/carts/coupon");
  return response.data;
};

/** Remove all products and the coupon from the cart. DELETE /carts/clear */
export const clearCart = async () => {
  const response = await api.delete("/carts/clear");
  return response.data;
};
