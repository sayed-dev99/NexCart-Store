import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";

import DarkMode from "../DarkMode/DarkMode";
import SearchBar from "./SearchBar";
import ProfileMenu from "./navbar/ProfileMenu";
import navigationLinks from "../../data/navigationLinks";

const MobileMenu = ({
  searchValue,
  onSearchChange,
  onSearchSubmit,
  cartCount = 0,
  wishlistCount = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu whenever the route or search query changes.
  useEffect(() => {
    const closeTimer = window.setTimeout(() => setIsOpen(false), 0);
    return () => window.clearTimeout(closeTimer);
  }, [location.pathname, location.search]);

  // Close menu when Escape is pressed.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const getNavLinkClass = ({ isActive }) => `
    flex w-full items-center justify-between
    rounded-xl px-4 py-3.5
    text-sm font-semibold
    transition-all duration-200

    ${
      isActive
        ? "bg-[var(--nc-primary-soft)] text-[var(--nc-primary)]"
        : "text-[var(--nc-text-secondary)] hover:bg-[var(--nc-bg-hover)] hover:text-[var(--nc-text-primary)]"
    }
  `;

  return (
    <div className="relative md:hidden">
      {/* Menu Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="nexcart-mobile-menu"
        className="
          flex h-11 w-11 items-center justify-center
          rounded-xl
          border border-(--nc-border)
          bg-(--nc-bg-card)
          text-(--nc-text-primary)
          transition-all duration-200
          hover:border-(--nc-primary)
          hover:bg-(--nc-primary-soft)
          hover:text-(--nc-primary)
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-(--nc-primary)
        "
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isOpen && (
        <>
          {/* Background Overlay */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="
              fixed inset-0 z-90
              cursor-default bg-black/50
              backdrop-blur-[2px]
            "
          />

          {/* Navigation Panel */}
          <div
            id="nexcart-mobile-menu"
            className="
              absolute right-0 top-full z-100
              mt-3
              w-[min(90vw,360px)]
              max-h-[calc(100dvh-100px)]
              overflow-y-auto
              rounded-2xl
              border border-(--nc-border)
              bg-(--nc-bg-secondary)
              p-4
              shadow-(--nc-shadow-lg)
              animate-in fade-in slide-in-from-top-2
              duration-200
            "
          >
            {/* Panel Heading */}
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-(--nc-text-primary)">
                  Explore NexCart
                </h2>
                <p className="mt-0.5 text-xs text-(--nc-text-muted)">
                  Where would you like to go?
                </p>
              </div>

              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-full
                  text-(--nc-text-muted)
                  transition-colors
                  hover:bg-(--nc-bg-hover)
                  hover:text-(--nc-text-primary)
                "
              >
                <X size={19} />
              </button>
            </div>

            {/* Search */}
            <div className="mb-4">
              <SearchBar
                value={searchValue}
                onChange={onSearchChange}
                onSubmit={onSearchSubmit}
                placeholder="Search products..."
              />
            </div>

            {/* Navigation Links */}
            <nav aria-label="Mobile navigation">
              <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-(--nc-text-muted)">
                Menu
              </p>

              <div className="flex flex-col gap-1.5">
                {navigationLinks.map((item) => {
                  const count =
                    item.path === "/cart"
                      ? cartCount
                      : item.path === "/wishlist"
                        ? wishlistCount
                        : item.count;

                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      end={item.end}
                      className={getNavLinkClass}
                      onClick={closeMenu}
                    >
                      {/* Icon and Label */}
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className="
                            flex h-9 w-9 shrink-0
                            items-center justify-center
                            rounded-lg
                            bg-(--nc-bg-card)
                          "
                        >
                          <i
                            className={`fa-solid ${item.icon} text-base`}
                            aria-hidden="true"
                          />
                        </span>

                        <span>{item.label}</span>
                      </span>

                      {/* Count and Arrow */}
                      <span className="flex items-center gap-2">
                        {count > 0 && (
                          <span
                            className="
                              flex h-5 min-w-5 items-center justify-center
                              rounded-full
                              bg-(--nc-primary)
                              px-1.5
                              text-[10px] font-bold
                              text-[#071521]
                            "
                          >
                            {count > 99 ? "99+" : count}
                          </span>
                        )}

                        <ChevronRight size={17} />
                      </span>
                    </NavLink>
                  );
                })}
              </div>
            </nav>

            {/* Divider */}
            <div className="my-4 border-t border-(--nc-border)" />

            <div className="mb-4 flex items-center justify-between rounded-xl bg-(--nc-bg-card) px-3 py-2">
              <span className="text-sm font-semibold text-(--nc-text-primary)">
                Account
              </span>
              <ProfileMenu />
            </div>

            {/* Theme Controls */}
            <div className="flex items-center justify-between gap-3 px-2">
              <div>
                <p className="text-sm font-semibold text-(--nc-text-primary)">
                  Appearance
                </p>

                <p className="mt-0.5 text-xs text-(--nc-text-muted)">
                  Switch between dark and light mode
                </p>
              </div>

              <DarkMode showIndicator={false} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MobileMenu;
