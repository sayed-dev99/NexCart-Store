import { useState } from "react";
import { Check, LoaderCircle, ShoppingCart, XCircle } from "lucide-react";

import { useCart } from "../../context/CartContext";
import { useFlyingProduct } from "../../context/FlyingProductContext";

const getProductImage = (product) => {
  const firstImage = product?.images?.[0];

  if (typeof firstImage === "string") return firstImage;

  return firstImage?.url || product?.image || product?.thumbnail || "";
};

const AddToCartButton = ({
  product,
  className = "",
  fullWidth = true,
  showIcon = true,
}) => {
  const { addToCart, pendingProductIds } = useCart();
  const { flyProduct } = useFlyingProduct();

  const [justAdded, setJustAdded] = useState(false);

  const productId = String(product?._id ?? product?.id ?? "");
  const isBusy = pendingProductIds.includes(productId);
  const outOfStock = Number(product?.stock) <= 0;

  const handleClick = async (event) => {
    if (outOfStock || isBusy) return;

    const source = event.currentTarget;
    const added = await addToCart(product, 1);

    if (added) {
      const image = getProductImage(product);

      if (image) {
        flyProduct({
          source,
          image,
          target: "cart",
        });
      }

      setJustAdded(true);

      window.setTimeout(() => {
        setJustAdded(false);
      }, 1200);
    }
  };

  const stateClasses = outOfStock
    ? "cursor-not-allowed border border-rose-500/25 bg-rose-500/10 text-rose-500"
    : "bg-[var(--nc-primary)] text-white shadow-lg shadow-[var(--nc-primary)]/15 hover:brightness-110 active:scale-[.98]";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={outOfStock || isBusy}
      aria-disabled={outOfStock}
      className={`
        inline-flex min-h-12 items-center justify-center gap-2
        rounded-xl px-5 py-3 text-sm font-bold
        transition-all duration-200
        disabled:opacity-100
        ${fullWidth ? "w-full" : ""}
        ${stateClasses}
        ${className}
      `}
    >
      {isBusy ? (
        <LoaderCircle size={17} className="animate-spin" />
      ) : outOfStock ? (
        <XCircle size={17} />
      ) : justAdded ? (
        <Check size={17} />
      ) : showIcon ? (
        <ShoppingCart size={17} />
      ) : null}

      {outOfStock
        ? "Out of stock"
        : isBusy
          ? "Adding..."
          : justAdded
            ? "Added to cart"
            : "Add to cart"}
    </button>
  );
};

export default AddToCartButton;
