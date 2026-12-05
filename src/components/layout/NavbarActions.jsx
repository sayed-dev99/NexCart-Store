import { Link } from "react-router-dom";
import { Heart, ShoppingCart, UserRound } from "lucide-react";

import DarkMode from "../DarkMode/DarkMode";

const NavbarActions = ({
  cartCount = 0,
  wishlistCount = 0,
  className = "",
  profile_name = "Customer1",
  role = "Customer",
}) => {
  // Shared 3D button styling
  const actionClassName = `
    group relative  h-11 w-11 shrink-0
    rounded-xl align-center
    border border-(--nc-border)
    bg-(--nc-bg-secondary)
    text-(--nc-text-secondary)
    shadow-[0_3px_0_var(--nc-border),0_5px_12px_rgba(0,0,0,0.12)]
    transition-all duration-300 ease-out
    hover:-translate-y-1
    hover:border-(--nc-primary)
    hover:bg-(--nc-bg-hover)
    hover:text-(--nc-primary)
    hover:shadow-[0_5px_0_var(--nc-primary),0_10px_20px_rgba(0,0,0,0.18)]
    active:translate-y-[2px]
    active:shadow-none
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-[var(--nc-primary)]
  `;

  // Notification badge
  const renderBadge = (count) => {
    if (count <= 0) return null;

    return (
      <span
        className="
          absolute -right-1.5 -top-1.5 z-10
           h-4.75 min-w-4.75 align-center
          rounded-full
          border-2px border-(--nc-bg-secondary)
          bg-linear-to-br
          from-cyan-300 to-cyan-500
          px-1
          text-[9px] font-extrabold
          leading-none text-[#071521]
          shadow-[0_2px_8px_rgba(34,211,238,0.35)]
        "
      >
        {count > 99 ? "99+" : count}
      </span>
    );
  };

  return (
    <div
      className={`
        flex shrink-0 items-center
        gap-2 rounded-2xl
        border border-(--nc-border)
        bg-(--nc-bg-secondary)
        p-2
        shadow-[0_6px_20px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.05)]
        backdrop-blur-xl
        ${className}
      `}
    >
      {/* Theme Toggle */}
      <div
        className="
          align-center h-11 w-11 shrink-0
          rounded-xl
          border border-(--nc-border)
          bg-(--nc-bg-hover)
          shadow-[inset_0_1px_3px_rgba(0,0,0,0.12)]
          transition-all duration-300
          hover:-translate-y-1
          hover:border-(--nc-primary)
          hover:shadow-[0_5px_15px_rgba(139,92,246,0.15)]
        "
      >
        <DarkMode size="md" showIndicator={false} />
      </div>

      {/* Wishlist */}
      <Link
        to="/wishlist"
        aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} items` : ""}`}
        className={actionClassName}
      >
        <Heart
          size={20}
          strokeWidth={1.8}
          className="
            transition-transform duration-300
            group-hover:scale-110
            group-hover:[var(fill-current)]
            group-hover:fill-(--nc-primary)
          "
        />

        {renderBadge(wishlistCount)}
      </Link>

      {/* Shopping Cart */}
      <Link
        to="/cart"
        aria-label={`Shopping cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
        className={actionClassName}
      >
        <ShoppingCart
          size={20}
          strokeWidth={1.8}
          className="
            transition-transform duration-300
            group-hover:scale-110
          "
        />

        {renderBadge(cartCount)}
      </Link>

      {/* Customer Account */}

      {/* Admin Profile */}
      <Link
        to="/profile"
        aria-label={`My account: ${profile_name}`}
        className="
    group relative flex h-11 items-center gap-2.5
    rounded-xl border border-(--nc-border)
    bg-(--nc-bg-secondary)
    px-2.5
    text-(--nc-text-primary)
    shadow-[0_3px_0_var(--nc-border),0_5px_12px_rgba(0,0,0,0.12)]
    transition-all duration-300 ease-out
    hover:-translate-y-1
    hover:border-(--nc-primary)
    hover:bg-(--nc-bg-hover)
    hover:shadow-[0_5px_0_var(--nc-primary),0_10px_20px_rgba(0,0,0,0.18)]
    active:translate-y-0.5
    active:shadow-none
  "
      >
        {/* Avatar */}
        <span
          className="
      relative flex h-8 w-8 shrink-0
      items-center justify-center
      rounded-lg border border-(--nc-primary-soft)
      bg-linear-to-br
      from-(--nc-primary-soft)
      to-(--nc-bg-hover)
      text-sm font-bold
      text-(--nc-primary)
      shadow-inner
      transition-transform duration-300
      group-hover:scale-105
    "
        >
          {profile_name?.trim()?.charAt(0)?.toUpperCase() || "A"}

          {/* Online indicator */}
          <span
            className="
        absolute -right-0.5 -bottom-0.5
        h-2.5 w-2.5 rounded-full
        border-2 border-(--nc-bg-secondary)
        bg-emerald-400
      "
          />
        </span>

        {/* Admin Name */}
        <span className="hidden min-w-0 flex-col items-start sm:flex">
          <span
            className="
      max-w-24 truncate
      text-[11px] font-bold
      leading-tight
      transition-colors
      group-hover:text-(--nc-primary)
    "
          >
            {profile_name}
          </span>

          <span
            className="
      text-[9px] font-medium
      tracking-wider uppercase
      text-(--nc-text-secondary)
    "
          >
            {role}
          </span>
        </span>
      </Link>
    </div>
  );
};

export default NavbarActions;
