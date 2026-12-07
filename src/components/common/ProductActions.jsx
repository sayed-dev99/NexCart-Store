import AddToCartButton from "./AddToCartButton";
import ShareProductButton from "./ShareProductButton";
import WishlistButton from "./WishlistButton";

const ProductActions = ({ product, className = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <AddToCartButton product={product} className="flex-1" />
    <WishlistButton product={product} />
    <ShareProductButton product={product} />
  </div>
);

export default ProductActions;
