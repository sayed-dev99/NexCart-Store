/*
 *   NextCart Storefront - Route Constants
 *
 *   Centralized route definitions.
 *
 *   Benefits
 *   -   Avoid duplicated URL strings.
 *   -   Make route changes easier.
 *   -   Keep navigation consistent.
 *   -   Prepare for future protected routes.
 */

export const ROUTES = Object.freeze({
  HOME: "/",

  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: "/reset-password",
  },

  SHOP: "/shop",

  // Compatibility with the training documentation.
  COMPATIBILITY: {
    PRODUCTS: "/products",
    PRODUCT_DETAILS: "/products/:productId",
    ORDERS: "/profile/orders",
    ORDER_DETAILS: "/profile/orders/:orderId",
  },
  PRODUCT_DETAILS: "/product/:productId",
  ORDER_DETAILS: "/order/:orderId",

  ACCOUNT: {
    ORDERS: "/orders",
    WISHLIST: "/wishlist",
    PROFILE: "/profile",
    CHECKOUT: "/checkout",
    CART: "/cart",
    ORDER_SUCCESS: "/order-success",
  },

  INFO: {
    CONTACT: "/contact",
    FAQ: "/faq",
    RETURNS: "/returns",
    SHIPPING: "/shipping",
  },

  NOT_FOUND: "*",
});
