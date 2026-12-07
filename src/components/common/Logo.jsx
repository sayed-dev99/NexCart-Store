import { Link } from "react-router-dom";

const Logo = ({ showTagline = false, iconSize = 44, className = "" }) => {
  const logoPath = `${import.meta.env.BASE_URL}logo/NexCart-logo.png`;

  return (
    <Link
      to="/"
      aria-label="NexCart - Go to homepage"
      className={`
        group inline-flex w-fit shrink-0 items-center gap-2
        ${className}
      `}
    >
      {/* Brand Logo */}
      <span
        className="
          flex shrink-0 items-center justify-center
          overflow-hidden
          transition-transform duration-300
          group-hover:scale-105
        "
        style={{
          width: iconSize,
          height: iconSize,
        }}
      >
        <img
          src={logoPath}
          alt="NexCart"
          className="h-full w-full object-contain"
          onError={(event) => {
            console.error("NexCart logo could not be loaded:", logoPath);
            event.currentTarget.style.display = "none";
          }}
        />
      </span>

      {/* Brand Name and Tagline */}
      <span className="flex flex-col">
        <span
          className="
            text-2xl font-extrabold
            tracking-tight leading-none
            text-[var(--nc-text-primary)]
          "
        >
          Nex<span className="text-[var(--nc-primary)]">Cart</span>
        </span>

        {showTagline && (
          <span
            className="
              mt-1 text-[9px] font-semibold uppercase
              tracking-[0.16em]
              text-[var(--nc-text-muted)]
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
