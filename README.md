# NexCart Store

A modern, responsive e-commerce storefront developed as part of the SEF Academy Frontend Training Program.

NexCart Store provides a complete customer shopping experience with REST API integration, authentication, product browsing, shopping cart management, checkout, order tracking, and account management.

## Project Objectives

- Build a professional e-commerce application using React.
- Integrate real REST API endpoints.
- Provide a responsive and accessible shopping experience.
- Implement secure authentication and protected routes.
- Maintain reusable components and clean source code.

## Features

### Authentication

- User login and logout
- JWT authentication
- Registration and OTP interface (outside the required submission scope)
- Password reset interface (outside the required submission scope)
- Protected routes
- Automatic session expiration handling

### Products and Shopping

- Featured products
- Product categories
- Product search
- Category and brand filters
- Price range filters
- Product sorting
- Product pagination
- Product image gallery
- Product reviews and ratings
- Stock availability
- Discount prices

### Shopping Cart

- Add products to the cart
- Update product quantities
- Remove products with confirmation
- Clear cart with confirmation
- Apply and remove discount coupons
- Cart summary and pricing
- Recently viewed products

### Wishlist

- Add and remove favorite products
- Move products to the shopping cart
- Clear the wishlist
- Confirmation dialogs
- Loading and empty states

### Checkout and Payment

- Shipping address selection
- Shipping address management
- Order summary
- Cash on Delivery
- Demo credit and debit card interface
- Demo PayPal and Paymob interfaces
- Order creation through the REST API
- Order success page
- Downloadable PDF receipts

Online payment interfaces are demonstrations only.
They do not process real financial transactions.

### User Account

- View and update profile information
- Update profile picture using an image URL
- View real customer order statistics
- View recent orders
- Manage delivery addresses
- Set a default delivery address
- Optional password reset interface

### Order Management

- View customer order history
- View individual order details
- Track order status
- Filter by All Orders, Delivered, and Cancelled
- Order pagination
- Cancel eligible orders
- Confirmation modal before cancellation

### User Experience

- Responsive desktop, tablet, and mobile layouts
- Light and dark themes
- Reusable confirmation dialogs
- Loading indicators and skeleton screens
- Toast notifications
- Empty states
- User-friendly API error messages
- Form validation

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React 19 | User interface |
| Vite | Development and production build |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side navigation |
| Axios | REST API communication |
| React Context API | Shared application state |
| React Hook Form | Form management |
| React Toastify | User notifications |
| Lucide React | Interface icons |
| Font Awesome | Additional icons |
| jsPDF | PDF order receipts |
| ESLint | Code quality validation |

## Getting Started

### Prerequisites

- Node.js compatible with Vite 8
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/sayed-dev99/NexCart-Store.git
cd NexCart-Store
```

Install dependencies:

```bash
npm ci
```

### Environment Configuration

Create a local environment file:

```bash
cp .env.example .env
```

Configure the API base URL:

```dotenv
VITE_API_BASE_URL=https://e-commerce-api-3wara.vercel.app
```

The `.env` file must not be committed to GitHub.
Never store private credentials or secret keys in frontend environment variables.

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Code Quality Checks

```bash
npm run lint
npm audit
```

## Project Structure

```text
NexCart-Store/
├── public/
├── src/
│   ├── api/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   │   ├── account_pages/
│   │   ├── auth_pages/
│   │   ├── info_pages/
│   │   ├── purchase_pages/
│   │   └── storefront_pages/
│   ├── routes/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## API Integration

The project communicates with the Koda Store E-Commerce REST API.

API Documentation:

https://e-commerce-api-3wara.vercel.app/api-docs/

### Main API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /auth/login | User login |
| POST | /auth/logout | User logout |
| GET | /auth/me | Current user |
| POST | /auth/register/send-otp | Registration OTP |
| POST | /auth/register/verify-otp | Account verification |
| POST | /auth/forgot-password/send-otp | Password reset OTP |
| POST | /auth/forgot-password/verify-otp | Reset password |
| PATCH | /users/:id | Update profile |
| GET | /products | Get products |
| GET | /products/search | Search products |
| GET | /products/:id | Product details |
| GET | /products/:id/reviews | Product reviews |
| POST | /products/:id/reviews | Add review |
| GET | /carts | Get cart |
| POST | /carts/items | Add cart item |
| PATCH | /carts/items | Update quantity |
| DELETE | /carts/items/:productId | Remove cart item |
| POST | /carts/coupon | Apply coupon |
| DELETE | /carts/coupon | Remove coupon |
| DELETE | /carts/clear | Clear cart |
| GET | /wishlists/my | Get wishlist |
| POST | /wishlists/add/:productId | Add favorite |
| DELETE | /wishlists/remove/:productId | Remove favorite |
| DELETE | /wishlists/clear | Clear wishlist |
| POST | /orders | Create order |
| GET | /orders/my | Customer orders |
| GET | /orders/my/:id | Order details |
| PATCH | /orders/my/:id/cancel | Cancel order |

## Authentication and Security

- JWT-based authentication.
- Authorization headers managed through Axios.
- Protected customer routes.
- Guest-only authentication routes.
- Automatic session expiration handling.
- User-friendly API error responses.
- Environment files excluded from version control.
- No real card payments or storage of full card numbers and CVV.

Backend authorization remains responsible for enforcing
server-side access control.

## Known Limitations

### Registration, OTP, and Password Reset

Registration, OTP verification, and password reset are outside
the required submission scope, according to the updated
training requirements.

Their frontend implementations remain available.

End-to-end email verification depends on the provided
backend SMTP service.


### Online Payments

Cash on Delivery is the required payment method for this
training project and is integrated with the order creation API.

Real Stripe payment integration is not required, as confirmed
by the training instructor.

Stripe, PayPal, and Paymob interfaces are retained as additional
frontend demonstrations.

These demonstrations do not process real financial transactions.
Only fictional test card details should be used.


### Delivery Addresses

Delivery addresses created through the storefront are stored
locally because the provided API does not document a dedicated
address management endpoint.

Local addresses are not synchronized across different devices.

### Profile Picture

Profile pictures can be updated using an HTTPS image URL.

Direct image uploads are not included.

### Newsletter

The newsletter is a UI-only feature, as specified in the
training requirements.

## Final Training Requirements

The final submission scope follows the training documentation
and subsequent instructor clarifications.

| Requirement | Implementation Status |
| --- | --- |
| Login and Logout | Implemented and tested |
| JWT Authentication | Implemented and tested |
| Protected Routes | Implemented and tested |
| Product Browsing | Implemented |
| Product Search and Filters | Implemented |
| Product Reviews | Implemented |
| Shopping Cart | Implemented and tested |
| Coupon Management | Implemented |
| Wishlist | Implemented and tested |
| Cash on Delivery | Implemented and tested |
| Order Creation | Implemented and tested |
| Order Success | Implemented and tested |
| Profile Management | Implemented and tested |
| Avatar Update | Implemented and tested |
| My Orders | Implemented and tested |
| Order Cancellation | Implemented and tested |
| React Hook Form | Integrated with login form |
| Confirmation Modals | Implemented for key deletion actions |
| Responsive Design | Implemented and tested |
| API Error Handling | Implemented |
| Registration and OTP | Outside required scope |
| Password Reset | Outside required scope |
| Real Stripe Payment | Not required |
| PayPal and Paymob | Optional frontend demonstrations |

## Route Compatibility

The application preserves its original navigation routes while
also supporting the routes specified in the training documentation.

| Page | Original Route | Compatible Route | Access |
| --- | --- | --- | --- |
| Home | / | / | Public |
| Products | /shop | /products | Public |
| Product Details | /product/:productId | /products/:productId | Public |
| Login | /login | /login | Guest |
| Shopping Cart | /cart | /cart | Authenticated |
| Wishlist | /wishlist | /wishlist | Authenticated |
| Checkout | /checkout | /checkout | Authenticated |
| Order Success | /order-success | /order-success | Authenticated |
| Profile | /profile | /profile | Authenticated |
| My Orders | /orders | /profile/orders | Authenticated |
| Order Details | /order/:orderId | /profile/orders/:orderId | Authenticated |

## Final Improvements

- React Hook Form integration for login validation.
- Automatic authentication session expiration handling.
- Centralized API error messages.
- Wishlist removal confirmation modal.
- Product review deletion confirmation modal.
- Shopping cart removal and clear-cart confirmation dialogs.
- Delivery address deletion confirmation modal.
- Order cancellation confirmation modal.
- Simplified order status filters.
- Real customer order statistics.
- Profile avatar updates using HTTPS image URLs.
- Downloadable PDF order receipts.
- Removal of unused legacy components.
- Removal of unnecessary development debug logs.
- Dependency security improvements.

## Quality Assurance

The project has undergone manual functional testing covering:

- Authentication and route protection
- Shopping cart operations
- Wishlist operations
- Checkout and Cash on Delivery
- Order creation and cancellation
- Profile management
- Address management
- Responsive layouts
- API error handling
- Confirmation dialogs

Previous code quality checks completed successfully:

- ESLint
- Vite production build
- npm audit: zero reported vulnerabilities at the time of testing

## Version Control

The project uses Git and GitHub for version control.

Repository:

https://github.com/sayed-dev99/NexCart-Store

## Acknowledgements

Developed as part of the SEF Academy Frontend Training Program.

Training instructor: Mohamed Ayman.

Thanks to all NexCart team members for their collaboration
and contributions.

---

NexCart Store | SEF Academy Frontend Training Project
