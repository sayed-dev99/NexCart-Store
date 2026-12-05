import { useState } from "react";
import { Link } from "react-router-dom";

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  // Don't render the announcement when dismissed.
  if (!isVisible) return null;

  return (
    <div
      className="
        relative z-50 w-full
        border-b border-(--nc-border)
        bg-(--nc-bg-secondary)
      "
    >
      <div
        className="
          relative mx-auto align-center min-h-10 max-w-7xl
          gap-x-2 gap-y-1
          px-4 py-2 pr-10
          text-center
        "
      >
        {/* Brand indicator */}
        <i className="fa-solid fa-wand-magic-sparkles shrink-0 text-(--nc-primary)"></i>

        {/* Promotional message */}
        <p
          className="
            text-xs font-medium
            text-(--nc-text-secondary)
            sm:text-sm
          "
        >
          Your next favorite find is just a click away.
        </p>

        {/* Shopping link */}
        <Link
          to="/shop"
          className="
            inline-flex shrink-0 items-center gap-1
            text-xs font-semibold
            text-(--nc-primary)
            transition-colors duration-200
            hover:text-(--nc-primary-hover)
            sm:text-sm
          "
        >
          Shop now
          <i className="fa-solid fa-arrow-right-long"></i>
        </Link>

        {/* Dismiss button */}
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label="Dismiss announcement"
          className="
            absolute right-3 top-1/2
            flex -translate-y-1/2
            items-center justify-center
            rounded-full p-1
            text-(--nc-text-muted)
            transition-all duration-200
            hover:bg-(--nc-bg-hover)
            hover:text-(--nc-text-primary)
          "
        >
          <i className="fa-solid fa-x"></i>
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBar;
