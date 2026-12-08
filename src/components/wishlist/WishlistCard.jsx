import { Heart, Trash2 } from "lucide-react";

import ProductImage from "../shop/products/ProductImage";

const money = (value) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const getDiscount = (price, discountPrice) => {
  const original = Number(price);
  const discounted = Number(discountPrice);
  return original > 0 && discounted > 0 && discounted < original
    ? Math.round(((original - discounted) / original) * 100)
    : 0;
};

const WishlistCard = ({ product, disabled, onRemove, onMove }) => {
  const productId = String(product?._id ?? product?.id ?? "");
  const discount = getDiscount(product?.price, product?.discountPrice);
  const currentPrice = discount ? product.discountPrice : product.price;

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--nc-border)] nc-dashboard-card bg-[var(--nc-bg-card)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--nc-primary)]/50 hover:shadow-[var(--nc-shadow-lg)]">
      <div className="relative p-2">
        <ProductImage
          images={product?.images || []}
          name={product?.name}
          productUrl={`/product/${productId}`}
          className="rounded-xl"
        />
        <div className="absolute left-4 top-4 z-20 flex gap-2">
          {discount > 0 && (
            <span className="rounded-md bg-rose-500 px-2 py-1 text-[10px] font-black text-white shadow">
              {discount}% OFF
            </span>
          )}
        </div>
        <div className="absolute right-4 top-4 z-20">
          <button type="button" onClick={onRemove} disabled={disabled} aria-label="Remove from wishlist" className="rounded-full bg-[var(--nc-bg-card)] p-2 text-rose-500 disabled:opacity-50"><Heart size={20} fill="currentColor" /></button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h2 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-[var(--nc-text-primary)]">
          {product?.name || "Saved product"}
        </h2>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-black text-[var(--nc-primary)]">
            {money(currentPrice)}
          </span>
          {discount > 0 && (
            <span className="text-xs text-[var(--nc-text-muted)] line-through">
              {money(product.price)}
            </span>
          )}
        </div>
        <p
          className={`mt-3 text-xs font-bold ${Number(product?.stock) > 0 ? "text-emerald-500" : "text-rose-500"}`}
        >
          {Number(product?.stock) > 0
            ? `${product.stock} available`
            : "Out of stock"}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-5">
          <button type="button" onClick={onMove}
            disabled={disabled || !(Number(product?.stock) > 0)}
            className="h-12 min-w-0 flex-1 rounded-xl bg-[var(--nc-primary)] px-3 text-sm font-bold text-white disabled:opacity-50">
            Move to cart
          </button>
          <button
            type="button"
            onClick={onRemove}
            disabled={disabled}
            aria-label={`Remove ${product?.name || "product"} from wishlist`}
            title="Remove from wishlist"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--nc-border)] text-[var(--nc-text-muted)] transition hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-500 disabled:opacity-50"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default WishlistCard;
