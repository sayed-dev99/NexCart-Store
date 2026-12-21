import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2, Star, XCircle } from "lucide-react";

import ProductImage from "./ProductImage";
import WishlistButton from "../../../components/common/WishlistButton";
import ShareProductButton from "../../../components/common/ShareProductButton";
import { AddToCartButton } from "./ProductActions";
// import "../../../styles/product-transitions.css";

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

// Product Rating
const Rating = ({ value = 0, count = 0 }) => {
  const rating = Math.max(0, Math.min(5, Number(value) || 0));

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        className="flex items-center gap-0.5"
        aria-label={`${rating.toFixed(1)} out of 5`}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            size={14}
            fill={index + 1 <= Math.round(rating) ? "currentColor" : "none"}
            className={
              index + 1 <= Math.round(rating)
                ? "text-amber-400"
                : "text-[var(--nc-text-muted)]"
            }
          />
        ))}
      </div>

      <span className="text-xs font-bold text-[var(--nc-text-primary)]">
        {rating.toFixed(1)}
      </span>

      <span className="text-xs text-[var(--nc-text-muted)]">
        ({count} reviews)
      </span>
    </div>
  );
};

// Product Stock Status
const StockStatus = ({ stock }) => {
  const quantity = Math.max(0, Number(stock) || 0);

  if (!quantity) {
    return (
      <p className="flex items-center gap-2 text-xs font-bold text-rose-500">
        <XCircle size={15} />
        Out of stock
      </p>
    );
  }

  if (quantity <= 5) {
    return (
      <p className="flex items-center gap-2 text-xs font-bold text-amber-500">
        <AlertTriangle size={15} />
        Only {quantity} left!
      </p>
    );
  }

  return (
    <p className="flex items-center gap-2 text-xs font-semibold text-emerald-500">
      <CheckCircle2 size={15} />
      In stock · {quantity} available
    </p>
  );
};

// Product Card
const ProductCard = ({ product }) => {
  const discount = getDiscount(product.price, product.discountPrice);

  const currentPrice = discount ? product.discountPrice : product.price;

  const productUrl = `/product/${product._id}`;
  const productId = String(product._id);
  const imageTransitionName = `product-image-${productId}`;
  const cardTransitionName = `product-card-${productId}`;

  const transitionStyle = {
    viewTransitionName: cardTransitionName,
  };

  return (
    <article
      style={transitionStyle}
      className="
        nc-dashboard-card nc-dashboard-product-card group relative z-0
        flex min-w-0 flex-col
        rounded-2xl
        border border-[var(--nc-border)]
        bg-[var(--nc-bg-card)]
        
        
        hover:z-30
        
        
        
      "
    >
      {/* Product Image & Badges */}
      <div className="relative p-2">
        <ProductImage
          images={product.images || []}
          name={product.name}
          productUrl={productUrl}
          productState={{ product }}
          viewTransitionName={imageTransitionName}
          className="rounded-xl"
        />
        
        {/* Product Badges */}
        <div
          className="
            pointer-events-none
            absolute left-4 top-4 z-10
            flex flex-col items-start gap-2
          "
        >
          {product.featured && (
            <span
              className="
                rounded-md
                bg-[var(--nc-primary)]
                px-2.5 py-1
                text-[10px] font-extrabold uppercase tracking-wide
                text-white shadow
              "
            >
              Featured
            </span>
          )}

          {discount > 0 && (
            <span
              className="
                rounded-md bg-rose-500
                px-2.5 py-1
                text-[10px] font-extrabold
                text-white shadow
              "
            >
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <WishlistButton
          product={product}
          className="absolute right-4 top-4 z-20"
        />
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col p-4 pt-2 sm:p-5">
        <Rating value={product.averageRating} count={product.numReviews} />

        {/* Product Name */}
        <Link
          to={productUrl}
          state={{ product }}
          viewTransition
          className="
            mt-3 min-h-12 line-clamp-2
            text-sm font-bold leading-6
            text-(--nc-text-primary)
            transition-colors
            hover:text-(--nc-primary)
          "
        >
          {product.name}
        </Link>

        {/* Stock */}
        <div className="mt-3 min-h-5">
          <StockStatus stock={product.stock} />
        </div>

        {/* Price */}
          <div className="mt-4 flex flex-wrap items-baseline gap-2">
            <span className="text-lg font-extrabold text-[var(--nc-primary)]">
              {money(currentPrice)}
            </span>

            {discount > 0 && (
              <span className="text-xs text-[var(--nc-text-muted)] line-through">
                {money(product.price)}
              </span>
            )}
          </div>

        {/* Product Actions */}
        <div className="mt-auto flex items-center gap-2 pt-5">
          <AddToCartButton
            product={product}
            className="
              flex-1
              min-w-0
              !h-10
              !min-h-10
              !px-2
              !py-0
              !gap-1.5
              !text-xs
              whitespace-nowrap
            "
          />

          <ShareProductButton
            product={product}
            className="shrink-0"
          />
        </div>
                </div>
              </article>
            );
          };

export default ProductCard;
