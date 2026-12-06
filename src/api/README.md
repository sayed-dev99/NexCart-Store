# NexCart API layer

The API layer provides small customer-facing services over the shared Axios client. Every service returns `response.data`, leaves UI notifications to components, and uses the JWT bearer authentication configured by `axios.js`.

## Files

| File          | Responsibility                                                |
| ------------- | ------------------------------------------------------------- |
| `axios.js`    | Base URL, JSON headers, timeout, and JWT bearer transport    |
| `auth.js`     | Registration, login, logout, current user, and password reset |
| `users.js`    | Authenticated profile update                                  |
| `products.js` | Public product catalogue, search, and product details         |
| `reviews.js`  | Product reviews and customer-owned review deletion            |
| `cart.js`     | Authenticated cart and coupon operations                      |
| `orders.js`   | Checkout and the authenticated customer's orders              |
| `wishlist.js` | Authenticated wishlist operations                             |

## Configuration and security

Set `VITE_API_BASE_URL` in `.env.local`:

```env
VITE_API_BASE_URL=put_your_api_here
VITE_PUBLIC_APP_URL=https://your-public-storefront.example.com/nexcart-storefront
```

The client trims trailing slashes, uses a 15-second timeout, sends JSON headers, and attaches the JWT stored under `nexcart-auth-token` as a bearer token. `VITE_PUBLIC_APP_URL` is optional and is used only when generating share links; otherwise the deployed origin and Vite base path are used.

All authenticated Swagger operations are called with the bearer token supplied by the existing auth context. No admin-only endpoint or address API is exposed by these services.

## Exported operations and Swagger contracts

### Authentication and profile

These existing services remain unchanged in scope:

- `auth.js`: `POST /auth/register/send-otp`, `POST /auth/register/verify-otp`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `POST /auth/forgot-password/send-otp`, and `POST /auth/forgot-password/verify-otp`.
- `users.js`: `updateUserProfile(userId, { username, phone, avatar })` sends `PATCH /users/:id`. Only those three fields are forwarded. Addresses remain localStorage-managed.

### Products — public

```js
import { getProducts, searchProducts, getProductById } from "./products";

await getProducts({
  page,
  limit,
  category,
  brand,
  minPrice,
  maxPrice,
  search,
  sort,
});
await searchProducts({
  search,
  category,
  subcategory,
  brand,
  tags,
  minPrice,
  maxPrice,
  sort,
  page,
  limit,
});
await getProductById(productId);
```

- `GET /products`: supports `page`, `limit`, `category`, `brand`, `minPrice`, `maxPrice`, `search`, and `sort` (`price_asc`, `price_desc`, `rating`).
- `GET /products/search`: supports `search`, `category`, `subcategory`, `brand`, comma-separated `tags`, `minPrice`, `maxPrice`, `sort` (`price_asc`, `price_desc`, `rating`, `popular`, `oldest`), `page`, and `limit`.
- `GET /products/:id`: returns `{ success, product }`.

Catalogue responses contain `{ success, totalProducts, currentPage, totalPages, products }`. Search and catalogue endpoints are public according to Swagger.

### Reviews

```js
import {
  getProductReviews,
  addProductReview,
  deleteProductReview,
} from "./reviews";

await getProductReviews(productId);
await addProductReview(productId, { rating, comment });
await deleteProductReview(productId, reviewId);
```

- `GET /products/:id/reviews` is public and returns `{ success, averageRating, numReviews, reviews }`.
- `POST /products/:id/reviews` requires `rating` (1–5) and `comment` (3–1000 characters); it is authenticated and permits one review per product.
- `DELETE /products/:id/reviews/:reviewId` is included because Swagger authorizes the review owner (or an admin). The storefront exposes it only as a customer operation; it does not provide admin review management.

### Cart

```js
import {
  getMyCart,
  addCartItem,
  updateCartItemQuantity,
  removeCartItem,
  applyCartCoupon,
  removeCartCoupon,
  clearCart,
} from "./cart";

await getMyCart();
await addCartItem({ productId, quantity });
await updateCartItemQuantity({ productId, quantity });
await removeCartItem(productId);
await applyCartCoupon({ code });
await removeCartCoupon();
await clearCart();
```

The exact customer routes are `GET /carts`, `POST /carts/items`, `PATCH /carts/items`, `DELETE /carts/items/:productId`, `POST /carts/coupon`, `DELETE /carts/coupon`, and `DELETE /carts/clear`. Cart responses use the Swagger `CartResponse` shape with `itemCount`, `subtotal`, `discountAmount`, `total`, optional `coupon`, and `items`.

### Orders

```js
import {
  placeOrder,
  getMyOrders,
  getMyOrderById,
  cancelMyOrder,
} from "./orders";

await placeOrder({
  shippingAddress: { fullName, phone, country, city, address, postalCode },
  paymentMethod: "cash",
  customerNote,
});
await getMyOrders({ page, limit, status });
await getMyOrderById(orderId);
await cancelMyOrder(orderId);
```

- `POST /orders` requires `shippingAddress` with `fullName`, `phone`, `country`, `city`, and `address`; `postalCode` is optional. `paymentMethod` is optional and must be `cash`, `stripe`, `paypal`, or `paymob`; `customerNote` is optional, maximum 1000 characters.
- `GET /orders/my` supports `page`, `limit` (maximum 50), and the documented order `status` values.
- `GET /orders/my/:id` returns `{ success, order }` for an order owned by the current customer.
- `PATCH /orders/my/:id/cancel` cancels only orders in `pending` or `confirmed` status.

Order-list responses contain pagination metadata and `orders`; order creation, detail, and cancellation responses contain an `order` object.

### Wishlist

```js
import {
  getMyWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} from "./wishlist";

await getMyWishlist();
await addToWishlist(productId);
await removeFromWishlist(productId);
await clearWishlist();
```

The routes are `GET /wishlists/my`, `POST /wishlists/add/:productId`, `DELETE /wishlists/remove/:productId`, and `DELETE /wishlists/clear`. The populated wishlist response contains `{ success, totalProducts, wishlist }`.

### Product actions and sharing

Wishlist and cart actions are exposed through shared UI components backed by the services above. Product sharing is intentionally client-side because Swagger does not define a sharing endpoint: `ShareProductButton` builds the real `/product/:productId` route and supports clipboard copy, WhatsApp, Facebook, and the browser's native share sheet. Set `VITE_PUBLIC_APP_URL` when the public storefront origin differs from the current browser origin.

## Error handling

Services do not swallow or display errors. Axios errors preserve `error.response.status`, `error.response.data.message`, and backend validation data. Network failures have no `response`; timeout failures can be identified through Axios's error code. Components remain responsible for user-facing notifications.

## Deliberately excluded operations

No admin-only operation is exported: user administration, product CRUD/image upload, admin order access/status/statistics, and wishlist administration are excluded. Delivery addresses are also intentionally excluded because this project manages them through localStorage.

## Adding another service

Confirm the endpoint in Swagger first, create a focused module importing `api` from `./axios`, validate only essential identifiers, pass the documented body/query fields without transformations, return `response.data`, and add the operation to this document. Keep caching, state, and notifications in the UI layer.
