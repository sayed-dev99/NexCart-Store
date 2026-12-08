import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import { ROUTES } from "./routePaths";
import MainLayout from "../layouts/MainLayout";
import PurchaseFlowLayout from "../layouts/PurchaseFlowLayout";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

// Authentication Pages
const LoginPage = lazy(() => import("../pages/auth_pages/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth_pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("../pages/auth_pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("../pages/auth_pages/ResetPasswordPage"));

// Storefront Pages
const HomePage = lazy(() => import("../pages/storefront_pages/HomePage"));
const ShopPage = lazy(() => import("../pages/storefront_pages/ShopPage"));
const ProductDetailsPage = lazy(() => import("../pages/storefront_pages/ProductDetailsPage"));

// Account Pages
const WishlistPage = lazy(() => import("../pages/account_pages/WishlistPage"));
const OrdersPage = lazy(() => import("../pages/account_pages/OrdersPage"));
const ProfilePage = lazy(() => import("../pages/account_pages/ProfilePage"));
const OrderDetailsPage = lazy(() => import("../pages/account_pages/OrderDetailsPage"));

// Purchase Flow Pages
const CartPage = lazy(() => import("../pages/purchase_pages/CartPage"));
const CheckOutPage = lazy(() => import("../pages/purchase_pages/CheckOutPage"));
const OrderSuccessPage = lazy(() => import("../pages/purchase_pages/OrderSuccessPage"));

// Information Pages
const ContactPage = lazy(() => import("../pages/info_pages/ContactPage"));
const FaqPage = lazy(() => import("../pages/info_pages/FaqPage"));
const ReturnsPage = lazy(() => import("../pages/info_pages/ReturnsPage"));
const ShippingPage = lazy(() => import("../pages/info_pages/ShippingPage"));

// Fallback Page
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div role="status" className="p-8 text-center">Loading page…</div>}>
    <Routes>
      {/* Storefront Layout */}
      <Route element={<MainLayout />}>
        {/* Public Pages */}
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.SHOP} element={<ShopPage />} />
        <Route
          path={ROUTES.COMPATIBILITY.PRODUCTS}
          element={<ShopPage />}
        />
        <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />
        <Route
          path={ROUTES.COMPATIBILITY.PRODUCT_DETAILS}
          element={<ProductDetailsPage />}
        />

        {/* Information Pages */}
        <Route path={ROUTES.INFO.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.INFO.FAQ} element={<FaqPage />} />
        <Route path={ROUTES.INFO.RETURNS} element={<ReturnsPage />} />
        <Route path={ROUTES.INFO.SHIPPING} element={<ShippingPage />} />

        {/* Protected Customer Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.ACCOUNT.WISHLIST} element={<WishlistPage />} />
          <Route path={ROUTES.ACCOUNT.ORDERS} element={<OrdersPage />} />
          <Route
            path={ROUTES.COMPATIBILITY.ORDERS}
            element={<OrdersPage />}
          />
          <Route path={ROUTES.ORDER_DETAILS} element={<OrderDetailsPage />} />
          <Route
            path={ROUTES.COMPATIBILITY.ORDER_DETAILS}
            element={<OrderDetailsPage />}
          />
          <Route path={ROUTES.ACCOUNT.PROFILE} element={<ProfilePage />} />

          {/* Shared purchase journey: progress UI is rendered once by the layout. */}
          <Route element={<PurchaseFlowLayout />}>
            <Route path={ROUTES.ACCOUNT.CART} element={<CartPage />} />
            <Route path={ROUTES.ACCOUNT.CHECKOUT} element={<CheckOutPage />} />
            <Route
              path={ROUTES.ACCOUNT.ORDER_SUCCESS}
              element={<OrderSuccessPage />}
            />
          </Route>
        </Route>
      </Route>

      {/* Guest-Only Authentication Pages */}
      <Route element={<PublicRoute />}>
        <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />
        <Route
          path={ROUTES.AUTH.FORGOT_PASSWORD}
          element={<ForgotPasswordPage />}
        />
        <Route
          path={ROUTES.AUTH.RESET_PASSWORD}
          element={<ResetPasswordPage />}
        />
      </Route>

      {/* Fallback */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
    </Suspense>
  );
};

export default AppRoutes;
