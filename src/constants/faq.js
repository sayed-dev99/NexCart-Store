export const FAQ_CATEGORIES = [
  { id: "all", label: "All questions" },
  { id: "orders", label: "Orders" },
  { id: "shipping", label: "Shipping" },
  { id: "payments", label: "Payments" },
  { id: "account", label: "Account" },
  { id: "products", label: "Products" },
];

export const FAQ_ITEMS = [
  {
    id: "place-order",
    category: "orders",
    question: "How do I place an order?",
    answer:
      "Browse the public catalogue, add products to your cart, and complete checkout while signed in. The customer order service creates an order from the authenticated cart and accepts a shipping address, an optional payment method, and an optional customer note.",
  },
  {
    id: "view-orders",
    category: "orders",
    question: "Where can I view my orders?",
    answer:
      "Open My Orders from the account navigation. Orders are loaded from your authenticated customer history and can be filtered by status. Select View details on an order to see its products, address, payment information, totals, and current status.",
  },
  {
    id: "cancel-order",
    category: "orders",
    question: "Can I cancel an order?",
    answer:
      "The customer API supports cancellation while an order is pending or confirmed. Orders that have moved beyond those statuses cannot be cancelled through the storefront. The order card shows the cancellation action only when it is available.",
  },
  {
    id: "track-order",
    category: "shipping",
    question: "How can I follow my order status?",
    answer:
      "Your order details page displays the status returned by NexCart, including pending, confirmed, processing, shipped, delivered, or cancelled when supplied by the service. It does not currently provide a courier tracking number.",
  },
  {
    id: "shipping-fees",
    category: "shipping",
    question: "How are shipping charges handled?",
    answer:
      "Shipping charges are represented by the order data returned by the backend. Check the order summary for the shipping amount when it is provided. A fixed shipping price, free-shipping threshold, delivery region, and delivery estimate have not been established in this storefront.",
  },
  {
    id: "payment-methods",
    category: "payments",
    question: "Which payment methods are supported?",
    answer:
      "The documented order API accepts cash, Stripe, PayPal, or Paymob as payment methods. Availability in a particular checkout experience depends on the backend configuration and the options presented there.",
  },
  {
    id: "forgot-password",
    category: "account",
    question: "What if I forget my password?",
    answer:
      "Use Forgot password from the sign-in flow. NexCart includes an OTP-based password recovery flow; follow the verification steps shown by the authentication pages.",
  },
  {
    id: "profile",
    category: "account",
    question: "What can I manage from my profile?",
    answer:
      "Your profile area supports authenticated profile updates and account security tools. Saved addresses are managed locally in this storefront, as indicated in the profile experience.",
  },
  {
    id: "wishlist",
    category: "products",
    question: "How does the wishlist work?",
    answer:
      "Signed-in customers can add products to their wishlist, review saved products from the Wishlist page, and remove items when they no longer want to keep them.",
  },
  {
    id: "returns",
    category: "orders",
    question: "What is the return and refund policy?",
    answer:
      "A return window, eligibility policy, refund timeline, and exchange process are not configured in the current project. The storefront supports the documented order cancellation flow for pending and confirmed orders, but that should not be confused with a return or refund policy.",
  },
];
