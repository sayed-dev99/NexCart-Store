import { Heart, LoaderCircle } from "lucide-react";

import { useWishlist } from "../../context/WishlistContext";
import { useFlyingProduct } from "../../context/FlyingProductContext";

const sizes = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const getProductImage = (product) => {
  const firstImage = product?.images?.[0];

  if (typeof firstImage === "string") {
    return firstImage;
  }

  return firstImage?.url || product?.image || product?.thumbnail || "";
};

const WishlistButton = ({
  product,
  className = "",
  size = "md",
  variant = "surface",
  showTooltip = true,
}) => {
  const { isWishlisted, toggleWishlist, pendingIds } = useWishlist();

  const { flyProduct } = useFlyingProduct();

  const productId = String(product?._id ?? product?.id ?? "");
  const wishlisted = isWishlisted(productId);
  const isBusy = pendingIds.includes(productId);

  const handleClick = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!productId || isBusy) return;

    const source = event.currentTarget;
    const wasWishlisted = wishlisted;

    const succeeded = await toggleWishlist(product);

    if (succeeded && !wasWishlisted) {
      const image = getProductImage(product);

      if (image) {
        flyProduct({
          source,
          image,
          target: "wishlist",
        });
      }
    }
  };

  const variantClass =
    variant === "plain"
      ? "text-[var(--nc-text-secondary)] hover:bg-rose-500/10"
      : "border border-[var(--nc-border)] bg-[var(--nc-bg-card)]/90 shadow-sm backdrop-blur hover:border-rose-400/50";

  const label = wishlisted ? "Remove from wishlist" : "Add to wishlist";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!productId || isBusy}
      aria-label={label}
      aria-pressed={wishlisted}
      title={showTooltip ? label : undefined}
      className={`
        group grid ${sizes[size] || sizes.md}
        shrink-0 place-items-center rounded-xl
        text-[var(--nc-text-secondary)]
        transition-all duration-300
        hover:-translate-y-0.5 hover:text-rose-500
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-rose-400/60
        disabled:cursor-wait disabled:opacity-60
        motion-safe:active:scale-90
        ${wishlisted ? "text-rose-500" : ""}
        ${variantClass}
        ${className}
      `}
    >
      {isBusy ? (
        <LoaderCircle size={size === "lg" ? 21 : 18} className="animate-spin" />
      ) : (
        <Heart
          size={size === "lg" ? 21 : 18}
          fill={wishlisted ? "currentColor" : "none"}
          className={`
            transition-transform duration-300
            group-hover:scale-110
            motion-safe:group-active:scale-125
            ${wishlisted ? "animate-[nc-heart-pop_350ms_ease-out]" : ""}
          `}
        />
      )}

      <span className="sr-only">{label}</span>
    </button>
  );
};

export default WishlistButton;
