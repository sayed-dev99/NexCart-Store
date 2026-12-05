import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const Logo = ({ showTagline = false, iconSize = 24, className = "" }) => {
  return (
    <Link
      to="/"
      aria-label="NexCart - Go to homepage"
      className={`
        group inline-flex items-center gap-2
        w-fit shrink-0
        ${className}
      `}
    >
      {/* Brand icon */}
      <span
        className="
          flex items-center justify-center
          rounded-xl
          bg-(--nc-primary)
          text-[#071521]
          transition-transform duration-200
          group-hover:scale-105
        "
        style={{
          width: 44,
          height: 44,
        }}
      >
        <ShoppingBag size={iconSize} strokeWidth={2.2} />
      </span>

      {/* Brand name and tagline */}
      <span className="flex flex-col">
        <span
          className="
            text-2xl font-extrabold
            tracking-tight leading-none
            text-(--nc-text-primary)
          "
        >
          Nex<span className="text-(--nc-primary)">Cart</span>
        </span>

        {showTagline && (
          <span
            className="
              mt-1 text-[9px]
              font-semibold uppercase
              tracking-[0.16em]
              text-(--nc-text-muted)
            "
          >
            Your world. One cart.
          </span>
        )}
      </span>
    </Link>
  );
};

export default Logo;
