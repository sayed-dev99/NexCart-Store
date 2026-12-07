import { Heart, ShoppingCart } from "lucide-react";

import DarkMode from "../DarkMode/DarkMode";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import NavbarActionButton from "./navbar/NavbarActionButton";
import ProfileMenu from "./navbar/ProfileMenu";

const NavbarActions = ({ className = "" }) => {
  const { itemCount: cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <div
      className={`
        flex shrink-0 items-center gap-2
        rounded-2xl border border-[var(--nc-border)]
        bg-[var(--nc-bg-secondary)]
        p-2 shadow-[var(--nc-shadow)]
        ${className}
      `}
    >
      <div className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-hover)]">
        <DarkMode size="md" showIndicator={false} />
      </div>

      <NavbarActionButton
        to="/wishlist"
        label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} items` : ""}`}
        badge={wishlistCount}
        animationTarget="wishlist"
      >
        <Heart size={20} strokeWidth={1.8} />
      </NavbarActionButton>

      <NavbarActionButton
        to="/cart"
        label={`Shopping cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
        badge={cartCount}
        animationTarget="cart"
      >
        <ShoppingCart size={20} strokeWidth={1.8} />
      </NavbarActionButton>

      <ProfileMenu />
    </div>
  );
};

export default NavbarActions;
