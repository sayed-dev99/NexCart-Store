import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  LoaderCircle,
  RefreshCw,
  ShoppingCart,
  ShieldCheck,
  PackageCheck,
  Truck,
} from "lucide-react";

import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../context/WishlistContext";

import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";
import CartEmptyState from "../../components/cart/CartEmptyState";
import RecentlyViewed from "../../components/cart/RecentlyViewed";

import ConfirmCartAction from "../../components/cart/ConfirmCartAction";

const CartPage = () => {
  const navigate = useNavigate();

  const {
    items,
    itemCount,
    subtotal,
    discountAmount,
    total,
    coupon,
    isLoading,
    error,
    refreshCart,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useCart();

  const [isClearing, setIsClearing] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const deleteLock = useRef(false);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [isRemovingCoupon, setIsRemovingCoupon] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const { addToWishlist, isWishlisted } = useWishlist();

  const isEmpty = items.length === 0;

  const handleClearCart = () => {
    if (items.length && !deleteLock.current) setPendingDelete({ type: "clear" });
  };

  const requestRemove = (productId) => {
    if (!deleteLock.current) setPendingDelete({ type: "remove", productId });
  };

  const confirmDelete = async () => {
    if (!pendingDelete || deleteLock.current) return;
    deleteLock.current = true;
    setIsClearing(true);
    try {
      const success = pendingDelete.type === "clear"
        ? await clearCart()
        : await removeFromCart(pendingDelete.productId);
      if (success) setPendingDelete(null);
    } catch {
      toast.error("Could not update your cart. Please try again.");
    } finally {
      deleteLock.current = false;
      setIsClearing(false);
    }
  };

  // Apply coupon
  const handleApplyCoupon = async (code) => {
    setIsApplyingCoupon(true);

    try {
      return await applyCoupon(code);
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  // Remove coupon
  const handleRemoveCoupon = async () => {
    if (isRemovingCoupon) return;

    setIsRemovingCoupon(true);

    try {
      await removeCoupon();
    } finally {
      setIsRemovingCoupon(false);
    }
  };

  // Refresh cart
  const handleRefresh = async () => {
    setIsRefreshing(true);

    try {
      await refreshCart();
    } catch {
      // CartContext stores the request error.
    } finally {
      setIsRefreshing(false);
    }
  };

  // Save for later
  const handleSaveForLater = async (item) => {
    const productId = item.product?._id ?? item.product;

    if (!productId) return false;

    const alreadySaved = isWishlisted(productId);

    const originalProduct =
      typeof item.product === "object" && item.product !== null
        ? item.product
        : {};

    const fallbackImage = item.image;

    const fallbackImages = Array.isArray(fallbackImage)
      ? fallbackImage
      : fallbackImage
        ? [
            typeof fallbackImage === "string"
              ? { url: fallbackImage }
              : fallbackImage,
          ]
        : [];

    const wishlistProduct = {
      ...originalProduct,
      _id: productId,
      name: originalProduct.name || item.name,
      images: originalProduct.images?.length
        ? originalProduct.images
        : item.images?.length
          ? item.images
          : fallbackImages,
      price: originalProduct.price ?? item.price,
      stock: originalProduct.stock ?? item.stock,
    };

    const added = await addToWishlist(wishlistProduct, {
      silent: true,
    });

    if (!added) return false;

    const removed = await removeFromCart(productId, {
      silent: true,
    });

    if (!removed) return false;

    toast.success(
      alreadySaved
        ? "This product was already in your wishlist. It has been removed from your cart."
        : "Product moved to your wishlist successfully!",
    );

    return true;
  };

  // Verify cart before navigating to checkout.
  const handleCheckout = async () => {
    if (isCheckingOut || isEmpty) return false;

    setIsCheckingOut(true);

    try {
      await refreshCart();

      // Use the latest cart state on the next render.
      // The checkout page will also perform its own validation.
      navigate("/checkout");

      return true;
    } catch (checkoutError) {
      console.error("Checkout verification failed:", checkoutError);

      toast.error(
        "We couldn't verify your cart. Please refresh and try again.",
      );

      return false;
    } finally {
      setIsCheckingOut(false);
    }
  };

  // Initial loading state
  if (isLoading && isEmpty && !error) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 h-7 w-40 animate-pulse rounded-lg bg-[var(--nc-bg-hover)]" />

        <div className="mb-8 h-28 animate-pulse rounded-2xl bg-[var(--nc-bg-card)]" />

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)]"
              />
            ))}
          </div>

          <div className="h-96 animate-pulse rounded-2xl bg-[var(--nc-bg-card)]" />
        </div>
      </main>
    );
  }

  // Failed cart loading state
  if (error && isEmpty) {
    return (
      <main className="mx-auto flex min-h-[55vh] w-full max-w-7xl flex-col items-center justify-center px-4 py-12 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
          <ShoppingCart size={28} className="text-red-500" />
        </div>

        <h1 className="text-2xl font-bold text-[var(--nc-text-primary)]">
          We couldn't load your cart
        </h1>

        <p className="mt-3 max-w-md text-sm leading-6 text-[var(--nc-text-secondary)]">
          {error}
        </p>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-6 py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          {isRefreshing ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <RefreshCw size={17} />
          )}
          Try Again
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Page heading */}
      <div className="mb-7">
        <Link
          to="/shop"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--nc-text-secondary)] transition hover:text-[var(--nc-primary)]"
        >
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--nc-primary)]">
              Your shopping journey
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[var(--nc-text-primary)] sm:text-4xl">
              Shopping Cart
            </h1>

            <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
              Review your selection before moving to checkout.
            </p>
          </div>

          {!isEmpty && (
            <div className="rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-4 py-3">
              <p className="text-xs text-[var(--nc-text-muted)]">Total items</p>

              <p className="mt-1 text-lg font-bold text-[var(--nc-text-primary)]">
                {itemCount}
                <span className="ml-1 text-sm font-normal text-[var(--nc-text-secondary)]">
                  {itemCount === 1 ? "item" : "items"}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Purchase progress */}
      <div className="mb-8">
      </div>

      {isEmpty ? (
        <CartEmptyState />
      ) : (
        <>
          {/* Products section heading */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[var(--nc-text-primary)]">
                Your Items
              </h2>

              <p className="mt-1 text-sm text-[var(--nc-text-muted)]">
                {items.length} {items.length === 1 ? "product" : "products"} in
                your cart
              </p>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing || isLoading}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--nc-text-secondary)] transition hover:bg-[var(--nc-bg-hover)] hover:text-[var(--nc-primary)] disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={isRefreshing ? "animate-spin" : ""}
              />
              Refresh cart
            </button>
          </div>

          {/* Background refresh error */}
          {error && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3">
              <p className="text-sm text-amber-600 dark:text-amber-400">
                We couldn't refresh your cart. The displayed items may be
                outdated.
              </p>

              <button
                type="button"
                onClick={handleRefresh}
                className="text-sm font-semibold text-[var(--nc-primary)]"
              >
                Retry
              </button>
            </div>
          )}

          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-9">
            {/* Cart items */}
            <section className="min-w-0 space-y-4">
              {items.map((item) => (
                <CartItem
                  key={item._id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={requestRemove}
                  onSaveForLater={handleSaveForLater}
                />
              ))}

              {/* Purchase information */}
              <div className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5">
                <div className="mb-4">
                  <h3 className="font-semibold text-[var(--nc-text-primary)]">
                    Before you checkout
                  </h3>

                  <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
                    A few important details about your purchase.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--nc-primary)]/10">
                      <PackageCheck
                        size={18}
                        className="text-[var(--nc-primary)]"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[var(--nc-text-primary)]">
                        Product availability
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[var(--nc-text-secondary)]">
                        Product stock and requested quantities will be validated
                        during checkout.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--nc-primary)]/10">
                      <Truck size={18} className="text-[var(--nc-primary)]" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[var(--nc-text-primary)]">
                        Delivery information
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[var(--nc-text-secondary)]">
                        Shipping details and any applicable delivery charges
                        will be confirmed at checkout.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--nc-primary)]/10">
                      <ShieldCheck
                        size={18}
                        className="text-[var(--nc-primary)]"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[var(--nc-text-primary)]">
                        Account synchronization
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[var(--nc-text-secondary)]">
                        Your cart is connected to your NexCart account and
                        synchronized with the store.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Sticky order summary */}
            <div className="lg:sticky lg:top-24">
              <CartSummary
                subtotal={subtotal}
                discountAmount={discountAmount}
                total={total}
                coupon={coupon}
                onApplyCoupon={handleApplyCoupon}
                onRemoveCoupon={handleRemoveCoupon}
                onClearCart={handleClearCart}
                onCheckout={handleCheckout}
                isClearing={isClearing}
                isApplyingCoupon={isApplyingCoupon}
                isRemovingCoupon={isRemovingCoupon}
                isCheckingOut={isCheckingOut}
                checkoutDisabled={
                  isEmpty || isLoading || isRefreshing || Boolean(error)
                }
              />
            </div>
          </div>
        </>
      )}

      {pendingDelete && (
        <ConfirmCartAction
          title={pendingDelete.type === "clear" ? "Empty cart?" : "Remove product?"}
          message={pendingDelete.type === "clear"
            ? "All products will be removed from your cart."
            : "This product will be removed from your cart."}
          busy={isClearing}
          onCancel={() => { if (!deleteLock.current) setPendingDelete(null); }}
          onConfirm={confirmDelete}
        />
      )}

      {/* Recently viewed products */}
      <RecentlyViewed />
    </main>
  );
};

export default CartPage;
