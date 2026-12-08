import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  Check,
  LockKeyhole,
  Tag,
  Trash2,
  ReceiptText,
  Truck,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

import { calculateCartPricing } from "../../utils/cartPricing";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const CartSummary = ({
  subtotal,
  discountAmount,
  total,
  coupon,
  onApplyCoupon,
  onRemoveCoupon,
  onClearCart,
  onCheckout,
  isClearing,
  isApplyingCoupon,
  isRemovingCoupon,
  isCheckingOut,
  checkoutDisabled,
}) => {
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState("");

  const pricing = calculateCartPricing({
    subtotal,
    discountAmount,
    total,
  });

  const { taxRate, taxAmount, estimatedTotal } = pricing;
  const hasDiscount = Number(discountAmount) > 0;

  const handleSubmitCoupon = async (event) => {
    event.preventDefault();

    const code = couponCode.trim();

    if (!code || isApplyingCoupon) return;

    if (await onApplyCoupon(code)) {
      setCouponCode("");
    }
  };

  // Verify the cart first, then navigate to checkout.
  const handleCheckout = async () => {
    if (checkoutDisabled || isCheckingOut) return;

    try {
      // Preserve the existing cart verification functionality.
      const isVerified = await onCheckout?.();

      // Navigate only when verification succeeds.
      if (isVerified === true) {
        navigate("/checkout");
      }
    } catch (error) {
      console.error("Checkout verification failed:", error);
    }
  };

  return (
    <aside className="overflow-hidden rounded-2xl border border-[var(--nc-border)] nc-dashboard-card bg-[var(--nc-bg-card)] shadow-lg shadow-black/5">
      <div className="border-b border-[var(--nc-border)] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[var(--nc-text-primary)]">
              Order Summary
            </h2>

            <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
              Your purchase breakdown
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary)]/10">
            <ReceiptText size={21} className="text-[var(--nc-primary)]" />
          </div>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        {/* Coupon */}
        <section>
          <label
            htmlFor="cart-coupon"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--nc-text-primary)]"
          >
            <Tag size={15} className="text-[var(--nc-primary)]" />
            Have a discount code?
          </label>

          {coupon ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3">
              <div className="flex items-center gap-2">
                <Check size={16} className="text-emerald-500" />

                <div>
                  <p className="text-sm font-bold text-[var(--nc-text-primary)]">
                    {typeof coupon === "string"
                      ? coupon
                      : coupon.code || "Applied coupon"}
                  </p>

                  <p className="text-xs text-emerald-500">
                    Discount successfully applied
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onRemoveCoupon}
                disabled={isRemovingCoupon}
                className="text-xs font-semibold text-red-500 disabled:opacity-50"
              >
                {isRemovingCoupon ? "Removing…" : "Remove"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitCoupon} className="flex gap-2">
              <input
                id="cart-coupon"
                value={couponCode}
                onChange={(event) => setCouponCode(event.target.value)}
                placeholder="Enter coupon code"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-3 py-3 text-sm text-[var(--nc-text-primary)] outline-none focus:border-[var(--nc-primary)]"
              />

              <button
                type="submit"
                disabled={!couponCode.trim() || isApplyingCoupon}
                className="rounded-xl bg-[var(--nc-bg-hover)] px-4 text-sm font-semibold text-[var(--nc-text-primary)] disabled:opacity-50"
              >
                {isApplyingCoupon ? "Applying…" : "Apply"}
              </button>
            </form>
          )}
        </section>

        {/* Price details */}
        <section className="space-y-4 border-t border-[var(--nc-border)] pt-5">
          <h3 className="text-sm font-semibold text-[var(--nc-text-primary)]">
            Price details
          </h3>

          <div className="flex justify-between text-sm">
            <span className="text-[var(--nc-text-secondary)]">Subtotal</span>

            <span className="font-medium text-[var(--nc-text-primary)]">
              {formatPrice(subtotal)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-2 text-[var(--nc-text-secondary)]">
              <BadgePercent size={15} className="text-emerald-500" />
              Discount
            </span>

            <span className="font-semibold text-emerald-500">
              -{formatPrice(discountAmount)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-2 text-[var(--nc-text-secondary)]">
              <ReceiptText size={15} />
              Tax ({(taxRate * 100).toFixed(0)}%)
            </span>

            <span className="font-medium text-[var(--nc-text-primary)]">
              {formatPrice(taxAmount)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="flex items-center gap-2 text-[var(--nc-text-secondary)]">
              <Truck size={15} />
              Shipping
            </span>

            <span className="text-xs text-[var(--nc-text-muted)]">
              Calculated at checkout
            </span>
          </div>
        </section>

        {/* Estimated total */}
        <section className="rounded-xl border border-[var(--nc-primary)]/20 bg-[var(--nc-primary)]/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-[var(--nc-text-primary)]">
                Estimated total
              </p>

              <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
                Including {Math.round(taxRate * 100)}% tax
              </p>
            </div>

            <Sparkles size={18} className="text-[var(--nc-primary)]" />
          </div>

          <p className="mt-3 text-2xl font-extrabold text-[var(--nc-primary)]">
            {formatPrice(estimatedTotal)}
          </p>
        </section>

        {hasDiscount && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/5 px-3 py-2.5">
            <Sparkles size={15} className="text-emerald-500" />

            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              You're saving {formatPrice(discountAmount)} on this order!
            </p>
          </div>
        )}

        {/* Checkout */}
        <button
          type="button"
          onClick={handleCheckout}
          disabled={checkoutDisabled || isCheckingOut}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--nc-primary)] px-5 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isCheckingOut ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Verifying cart…
            </>
          ) : (
            <>
              Review & Checkout
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-[var(--nc-text-muted)]">
          <LockKeyhole size={14} />
          Secure checkout experience
        </div>

        {/* Clear cart */}
        <div className="border-t border-[var(--nc-border)] pt-4">
          <button
            type="button"
            onClick={onClearCart}
            disabled={isClearing}
            className="flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-medium text-[var(--nc-text-muted)] hover:bg-red-500/5 hover:text-red-500 disabled:opacity-50"
          >
            <Trash2 size={15} />

            {isClearing ? "Clearing cart…" : "Clear shopping cart"}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default CartSummary;
