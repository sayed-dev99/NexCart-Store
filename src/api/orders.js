import { api } from "./axios";

const requireId = (value, name) => {
  if (!value) throw new Error(`${name} is required.`);
};

const requireObject = (value, name) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${name} must be an object.`);
  }
};

const cleanParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  );

export const ORDER_PAYMENT_METHODS = Object.freeze([
  "cash",
  "stripe",
  "paypal",
  "paymob",
]);

/** Place an order from the authenticated customer's cart. POST /orders */
export const placeOrder = async (orderData) => {
  requireObject(orderData, "Order data");
  requireObject(orderData.shippingAddress, "Shipping address");

  if (
    orderData.paymentMethod !== undefined &&
    !ORDER_PAYMENT_METHODS.includes(orderData.paymentMethod)
  ) {
    throw new Error(
      `Payment method must be one of: ${ORDER_PAYMENT_METHODS.join(", ")}.`,
    );
  }

  if (import.meta.env.DEV) {
    console.debug("[Orders API] Forwarding payment method:", orderData.paymentMethod);
  }

  const response = await api.post("/orders", {
    shippingAddress: orderData.shippingAddress,
    ...(orderData.paymentMethod !== undefined && {
      paymentMethod: orderData.paymentMethod,
    }),
    ...(orderData.customerNote !== undefined && {
      customerNote: orderData.customerNote,
    }),
  });
  return response.data;
};

/** Get the authenticated customer's paginated orders. GET /orders/my */
export const getMyOrders = async (params = {}) => {
  const response = await api.get("/orders/my", {
    params: cleanParams({
      page: params.page,
      limit: params.limit,
      status: params.status,
    }),
  });
  return response.data;
};

/** Get one order owned by the authenticated customer. GET /orders/my/:id */
export const getMyOrderById = async (orderId) => {
  requireId(orderId, "Order ID");

  const response = await api.get(`/orders/my/${encodeURIComponent(orderId)}`);
  return response.data;
};

/** Cancel an owned order while its status is pending or confirmed. PATCH /orders/my/:id/cancel */
export const cancelMyOrder = async (orderId) => {
  requireId(orderId, "Order ID");

  const response = await api.patch(
    `/orders/my/${encodeURIComponent(orderId)}/cancel`,
  );
  return response.data;
};
