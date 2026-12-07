import { BadgeCheck, Box, Tag } from "lucide-react";
import { Star } from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const ProductInfo = ({ product }) => {
  const original = Number(product.price) || 0;
  const discounted = Number(product.discountPrice) || 0;
  const hasDiscount = discounted > 0 && discounted < original;
  const currentPrice = hasDiscount ? discounted : original;
  const discountPercent = hasDiscount
    ? Math.round(((original - discounted) / original) * 100)
    : 0;
  const stock = Math.max(0, Number(product.stock) || 0);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        {product.featured && (
          <span className="rounded-full bg-[var(--nc-primary)]/10 px-3 py-1 text-xs font-bold text-[var(--nc-primary)]">
            Featured
          </span>
        )}
        {product.category && (
          <span className="rounded-full border border-[var(--nc-border)] px-3 py-1 text-xs font-semibold text-[var(--nc-text-secondary)]">
            {product.category}
          </span>
        )}
      </div>

      <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[var(--nc-text-primary)] sm:text-4xl">
        {product.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-1.5 text-amber-500">
          <Star size={16} fill="currentColor" />
          <strong>{(Number(product.averageRating) || 0).toFixed(1)}</strong>
        </span>
        <span className="text-[var(--nc-text-muted)]">
          {Number(product.numReviews) || 0} customer reviews
        </span>
        {product.brand && (
          <span className="text-[var(--nc-text-muted)]">· {product.brand}</span>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-end gap-x-3 gap-y-2">
        <span className="text-3xl font-black tracking-tight text-[var(--nc-primary)]">
          {money(currentPrice)}
        </span>
        {hasDiscount && (
          <>
            <span className="pb-1 text-base text-[var(--nc-text-muted)] line-through">
              {money(original)}
            </span>
            <span className="mb-1 rounded-lg bg-rose-500/10 px-2.5 py-1 text-xs font-extrabold text-rose-500">
              Save {discountPercent}%
            </span>
          </>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-3">
          <div className="flex items-center gap-2 text-[var(--nc-text-muted)]">
            <Box size={16} />
            <span className="text-xs font-semibold">Availability</span>
          </div>
          <p
            className={`mt-2 text-sm font-bold ${stock === 0 ? "text-rose-500" : stock <= 5 ? "text-amber-500" : "text-emerald-500"}`}
          >
            {stock === 0
              ? "Out of stock"
              : stock <= 5
                ? `Only ${stock} left`
                : `${stock} available`}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-3">
          <div className="flex items-center gap-2 text-[var(--nc-text-muted)]">
            <BadgeCheck size={16} />
            <span className="text-xs font-semibold">Product ID</span>
          </div>
          <p
            className="mt-2 truncate text-xs font-semibold text-[var(--nc-text-primary)]"
            title={product._id}
          >
            {product._id}
          </p>
        </div>
      </div>

      {product.shortDescription && (
        <p className="mt-6 text-sm leading-7 text-[var(--nc-text-secondary)]">
          {product.shortDescription}
        </p>
      )}

      <div className="mt-7 border-t border-[var(--nc-border)] pt-6">
        <h2 className="flex items-center gap-2 text-sm font-extrabold text-[var(--nc-text-primary)]">
          <Tag size={16} />
          Product description
        </h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--nc-text-secondary)]">
          {product.description ||
            product.shortDescription ||
            "More product details will be available soon."}
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;
