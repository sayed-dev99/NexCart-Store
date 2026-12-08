import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Minus,
  Plus,
  Trash2,
  LoaderCircle,
  Package,
  Heart,
} from "lucide-react";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);

const CartItem = ({ item, onUpdateQuantity, onRemove, onSaveForLater }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const productId = item.product?._id ?? item.product;
  const quantity = Number(item.quantity) || 1;
  const price = Number(item.price) || 0;
  const image = item.image;

  const handleQuantityChange = async (nextQuantity) => {
    if (nextQuantity < 1 || nextQuantity === quantity || isUpdating) return;

    setIsUpdating(true);

    try {
      await onUpdateQuantity(productId, nextQuantity);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    if (isRemoving || isSaving) return;

    setIsRemoving(true);

    try {
      await onRemove(productId);
    } finally {
      setIsRemoving(false);
    }
  };

  const handleSaveForLater = async () => {
    if (isSaving || isRemoving || isUpdating || !onSaveForLater) return;

    setIsSaving(true);

    try {
      await onSaveForLater(item);
    } finally {
      setIsSaving(false);
    }
  };

  const isBusy = isUpdating || isRemoving || isSaving;

  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-[var(--nc-border)] nc-dashboard-card bg-[var(--nc-bg-card)] p-4 transition-all duration-300 hover:border-[var(--nc-border-hover)] sm:flex-row sm:items-center sm:p-5">
      <Link
        to={productId ? `/product/${productId}` : "/shop"}
        className="flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[var(--nc-bg-secondary)] sm:h-28 sm:w-28"
      >
        {image ? (
          <img
            src={image}
            alt={item.name || "Cart product"}
            className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <Package size={34} className="text-[var(--nc-text-muted)]" />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <Link
            to={productId ? `/product/${productId}` : "/shop"}
            className="line-clamp-2 font-semibold text-[var(--nc-text-primary)] transition-colors hover:text-[var(--nc-primary)]"
          >
            {item.name || "Unnamed product"}
          </Link>

          <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
            Unit price: {formatPrice(price)}
          </p>

          <p className="mt-1 text-xs text-[var(--nc-text-muted)]">
            Item total: {formatPrice(price * quantity)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <div className="flex items-center rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] p-1">
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={isBusy || quantity <= 1}
              aria-label={`Decrease quantity of ${item.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--nc-text-secondary)] transition hover:bg-[var(--nc-bg-hover)] hover:text-[var(--nc-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={15} />
            </button>

            <span className="min-w-9 text-center text-sm font-semibold text-[var(--nc-text-primary)]">
              {isUpdating ? (
                <LoaderCircle size={15} className="mx-auto animate-spin" />
              ) : (
                quantity
              )}
            </span>

            <button
              type="button"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={isBusy}
              aria-label={`Increase quantity of ${item.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--nc-text-secondary)] transition hover:bg-[var(--nc-bg-hover)] hover:text-[var(--nc-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={15} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            disabled={isBusy}
            aria-label={`Remove ${item.name} from cart`}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--nc-text-muted)] transition hover:bg-red-500/10 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRemoving ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Trash2 size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Save for Later */}
      <div className="flex border-t border-[var(--nc-border)] pt-3 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0">
        <button
          type="button"
          onClick={handleSaveForLater}
          disabled={isBusy}
          className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-[var(--nc-text-secondary)] transition hover:bg-[var(--nc-primary)]/10 hover:text-[var(--nc-primary)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSaving ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <Heart size={16} />
          )}

          {isSaving ? "Saving..." : "Save for Later"}
        </button>
      </div>
    </article>
  );
};

export default CartItem;
