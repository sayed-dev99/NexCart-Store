import { Route, Routes } from "react-router-dom";

import { ROUTES } from "./routePaths";
import MainLayout from "../layouts/MainLayout";
import PurchaseFlowLayout from "../layouts/PurchaseFlowLayout";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

// Authentication Pages
import LoginPage from "../pages/auth_pages/LoginPage";
import RegisterPage from "../pages/auth_pages/RegisterPage";
import ForgotPasswordPage from "../pages/auth_pages/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth_pages/ResetPasswordPage";

// Storefront Pages
import HomePage from "../pages/storefront_pages/HomePage";
import ShopPage from "../pages/storefront_pages/ShopPage";
import ProductDetailsPage from "../pages/storefront_pages/ProductDetailsPage";

// Account Pages
import WishlistPage from "../pages/account_pages/WishlistPage";
import OrdersPage from "../pages/account_pages/OrdersPage";
import ProfilePage from "../pages/account_pages/ProfilePage";
import OrderDetailsPage from "../pages/account_pages/OrderDetailsPage";

// Purchase Flow Pages
import CartPage from "../pages/purchase_pages/CartPage";
import CheckOutPage from "../pages/purchase_pages/CheckOutPage";
import OrderSuccessPage from "../pages/purchase_pages/OrderSuccessPage";

// Information Pages
import ContactPage from "../pages/info_pages/ContactPage";
import FaqPage from "../pages/info_pages/FaqPage";
import ReturnsPage from "../pages/info_pages/ReturnsPage";
import ShippingPage from "../pages/info_pages/ShippingPage";

// Fallback Page
import NotFoundPage from "../pages/NotFoundPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Storefront Layout */}
      <Route element={<MainLayout />}>
        {/* Public Pages */}
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.SHOP} element={<ShopPage />} />
        <Route path={ROUTES.PRODUCT_DETAILS} element={<ProductDetailsPage />} />

        {/* Information Pages */}
        <Route path={ROUTES.INFO.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.INFO.FAQ} element={<FaqPage />} />
        <Route path={ROUTES.INFO.RETURNS} element={<ReturnsPage />} />
        <Route path={ROUTES.INFO.SHIPPING} element={<ShippingPage />} />

        {/* Protected Customer Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path={ROUTES.ACCOUNT.WISHLIST} element={<WishlistPage />} />
          <Route path={ROUTES.ACCOUNT.ORDERS} element={<OrdersPage />} />
          <Route path={ROUTES.ORDER_DETAILS} element={<OrderDetailsPage />} />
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
  );
};

export default AppRoutes;
