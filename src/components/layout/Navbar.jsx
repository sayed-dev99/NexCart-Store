import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import Logo from "../common/Logo";
import SearchBar from "./SearchBar";
import NavbarActions from "./NavbarActions";
import MobileMenu from "./MobileMenu";
import navigationLinks from "../../data/navigationLinks";
import { useCart } from "../../hooks/useCart";
import { useWishlist } from "../../context/WishlistContext";

const Navbar = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const { itemCount: cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const handleSearch = (query) => {
    const trimmedQuery = query?.trim();

    if (!trimmedQuery) return;

    navigate(`/shop?search=${encodeURIComponent(trimmedQuery)}`);
  };

  const getNavLinkClass = ({ isActive }) => `
    nc-navbar-link group relative flex shrink-0 items-center justify-center gap-2
    rounded-xl px-3 py-2.5 text-xs font-semibold
    transition-all duration-200 xl:px-4 xl:text-sm
    ${
      isActive
        ? "bg-[var(--nc-nav-active-bg)] text-[var(--nc-primary)]"
        : "text-[var(--nc-text-secondary)] hover:bg-[var(--nc-bg-hover)] hover:text-[var(--nc-text-primary)]"
    }
    focus-visible:outline-none focus-visible:ring-2
    focus-visible:ring-[var(--nc-primary)]/50
  `;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl border-b border-[var(--nc-border)] bg-[var(--nc-navbar-bg)] shadow-[var(--nc-navbar-shadow)]">
      <div className="nc-navbar-row mx-auto flex min-h-[76px] max-w-7xl flex-nowrap items-center gap-2 px-4 py-3 xl:gap-5 xl:px-6">
        {/* Logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="nc-navbar-navigation hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex xl:gap-2"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              end={link.end}
              className={getNavLinkClass}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ">
                <i
                  className={`fa-solid ${link.icon} text-[15px]`}
                  aria-hidden="true"
                />
              </span>

              <span className="whitespace-nowrap">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Desktop Search + Actions */}
        <div className="nc-navbar-actions ml-auto hidden shrink-0 items-center justify-end gap-2 md:flex xl:ml-0">
          <SearchBar
            value={searchValue}
            onChange={setSearchValue}
            onSubmit={handleSearch}
          />

          <NavbarActions cartCount={cartCount} wishlistCount={wishlistCount} />
        </div>

        {/* Mobile Navigation */}
        <div className="ml-auto md:hidden">
          <MobileMenu
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            onSearchSubmit={handleSearch}
            cartCount={cartCount}
            wishlistCount={wishlistCount}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
