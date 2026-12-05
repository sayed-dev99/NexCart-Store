import { ROUTES } from "../routes/routePaths";

export const SHIPPING_INFORMATION = {
  eyebrow: "Delivery, clarified",
  title: "A clear view of the journey after checkout.",
  description:
    "NexCart keeps the customer-facing order journey easy to follow. Here is what the storefront currently supports and what still depends on backend policy.",
  policyNote:
    "Delivery regions, courier details, prices, and time estimates are not configured in the current project. Always use the shipping amount and status returned with your order as the source of truth.",
};

export const SHIPPING_STEPS = [
  {
    number: "01",
    icon: "fa-bag-shopping",
    title: "Build your cart",
    description: "Choose products from the public catalogue and review your cart before checkout.",
  },
  {
    number: "02",
    icon: "fa-location-dot",
    title: "Confirm delivery details",
    description: "An order includes a shipping address with name, phone, country, city, and address.",
  },
  {
    number: "03",
    icon: "fa-route",
    title: "Follow the status",
    description: "Use My Orders and the order details view to follow the status returned by NexCart.",
  },
];

export const SHIPPING_FACTS = [
  { label: "Shipping fee", value: "Shown when provided in the order summary" },
  { label: "Delivery estimate", value: "Not established in the current storefront" },
  { label: "Courier tracking", value: "No tracking number is currently exposed" },
];

export const SHIPPING_LINKS = [
  { label: "View my orders", path: ROUTES.ACCOUNT.ORDERS },
  { label: "Read FAQs", path: ROUTES.INFO.FAQ },
];
