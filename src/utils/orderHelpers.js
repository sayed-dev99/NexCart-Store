export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
];

export const ORDER_FILTERS = [
  { label: "All Orders", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Processing", value: "processing" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

export const normalizeOrderStatus = (status = "") =>
  String(status).trim().toLowerCase();

export const formatOrderStatus = (status = "") => {
  const normalized = normalizeOrderStatus(status);

  if (!normalized) return "Unknown";

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
};

export const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

export const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-EG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

export const getOrderId = (id = "") => String(id).slice(-8).toUpperCase();

export const canCancelOrder = (status) =>
  ["pending", "confirmed"].includes(normalizeOrderStatus(status));

export const getOrderItemsCount = (items = []) =>
  items.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
