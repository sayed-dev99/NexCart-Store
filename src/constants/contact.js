import { ROUTES } from "../routes/routePaths";

export const CONTACT_INFORMATION = {
  eyebrow: "Customer care",
  title: "Let’s make your next order feel effortless.",
  description:
    "Find your way to the right NexCart resource, whether you are exploring products, checking an order, or managing your account.",
  note:
    "Direct support channels are not configured in this storefront yet. The self-service links below are available now and reflect the features currently connected to NexCart.",
};

export const CONTACT_OPTIONS = [
  {
    icon: "fa-circle-question",
    title: "Start with FAQs",
    description: "Get quick answers about orders, checkout, accounts, and products.",
    path: ROUTES.INFO.FAQ,
    action: "Browse answers",
  },
  {
    icon: "fa-box-open",
    title: "Review an order",
    description: "Open your order history to see status, items, totals, and delivery details.",
    path: ROUTES.ACCOUNT.ORDERS,
    action: "View my orders",
  },
  {
    icon: "fa-user-lock",
    title: "Manage your account",
    description: "Sign in to update your profile, wishlist, and saved account experience.",
    path: ROUTES.ACCOUNT.PROFILE,
    action: "Open profile",
  },
];

export const CONTACT_TOPICS = [
  "Order status and order details",
  "Checkout and supported payment methods",
  "Wishlist and product discovery",
  "Account access and password recovery",
];
