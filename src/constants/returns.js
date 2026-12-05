import { ROUTES } from "../routes/routePaths";

export const RETURNS_INFORMATION = {
  eyebrow: "Returns & refunds",
  title: "Helpful guidance without guesswork.",
  description:
    "The current NexCart storefront has a documented cancellation capability, while a broader returns and refunds policy still requires business confirmation.",
  policyNote:
    "No return window, refund timeline, exchange guarantee, warranty, or return shipping process is established in the available project documentation. We do not present those as promises.",
};

export const RETURN_STEPS = [
  {
    number: "01",
    title: "Check the order status",
    description: "Open My Orders and select the order to review its current backend status.",
  },
  {
    number: "02",
    title: "Use cancellation when available",
    description: "The customer API permits cancellation for orders in pending or confirmed status.",
  },
  {
    number: "03",
    title: "Review confirmed policy information",
    description: "For returns or refunds after an order progresses, a business policy and support channel still need to be configured.",
  },
];

export const RETURN_BOUNDARIES = [
  "Cancellation is different from returning a delivered product.",
  "The storefront does not currently expose a return request or refund endpoint.",
  "A delivery issue or post-delivery request cannot be represented as resolved by this page.",
];

export const RETURN_LINKS = [
  { label: "Open my orders", path: ROUTES.ACCOUNT.ORDERS },
  { label: "Browse FAQs", path: ROUTES.INFO.FAQ },
];
