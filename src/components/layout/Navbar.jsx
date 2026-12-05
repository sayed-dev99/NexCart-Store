import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import Logo from "../common/Logo";
import SearchBar from "./SearchBar";
import NavbarActions from "./NavbarActions";
import MobileMenu from "./MobileMenu";
import navigationLinks from "../../data/navigationLinks";

const Navbar = ({ cartCount = 0, wishlistCount = 0 }) => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const handleSearch = (query) => {
    const trimmedQuery = query?.trim();

    if (!trimmedQuery) return;

    navigate(`/shop?search=${encodeURIComponent(trimmedQuery)}`);
  };

  const getNavLinkClass = ({ isActive }) => `
    group relative flex shrink-0 flex-col
    items-center justify-center gap-1.5
    min-w-[76px]
    rounded-xl px-3 py-2
    text-xs sm:text-sm font-semibold
    transition-all duration-300 ease-out

    ${
      isActive
        ? "bg-cyan-400/[0.08] text-cyan-400"
        : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
    }

    after:absolute after:bottom-0
    after:left-1/2 after:-translate-x-1/2
    after:h-[2px] after:rounded-full
    after:bg-cyan-400
    after:transition-all after:duration-300

    ${
      isActive
        ? "after:w-8 after:shadow-[0_0_10px_rgba(34,211,238,0.7)]"
        : "after:w-0 hover:after:w-6"
    }

    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-cyan-400/60
  `;

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-(--nc-border)
        bg-(--nc-bg-secondary)
        shadow-(--nc-shadow)
      "
    >
      {/* Main Navbar Row */}
      <div
        className="
          mx-auto flex max-w-7xl
          items-center justify-between gap-3
          px-4 py-3
          md:grid
          md:grid-cols-[auto_minmax(0,1fr)_auto]
          md:gap-4 md:py-4
          lg:px-6
        "
      >
        {/* Brand */}
        <Logo />

        {/* Desktop Search */}
        <div className="hidden min-w-0 md:block">
          <SearchBar
            value={searchValue}
            onChange={setSearchValue}
            onSubmit={handleSearch}
            className="mx-auto max-w-xl"
          />
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:block">
          <NavbarActions cartCount={cartCount} wishlistCount={wishlistCount} />
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <MobileMenu
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            onSearchSubmit={handleSearch}
            cartCount={cartCount}
            wishlistCount={wishlistCount}
          />
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav
        aria-label="Main navigation"
        className="hidden w-full border-t border-white/10 md:block"
      >
        <div
          className="
            mx-auto flex max-w-7xl
            items-center justify-center
            gap-2 sm:gap-4 lg:gap-6
            px-4 py-2
          "
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.path}
              end={link.end}
              className={getNavLinkClass}
            >
              {/* Icon Container */}
              <span
                className="
                  flex h-8 w-8 shrink-0
                  items-center justify-center
                  rounded-lg
                  border border-white/6
                  bg-white/4
                  text-slate-400
                  shadow-inner
                  transition-colors duration-150
                  group-hover:border-cyan-400/30
                  group-hover:bg-cyan-400/10
                  group-hover:text-cyan-300
                  group-aria-[current=page]:border-cyan-400/30
                  group-aria-[current=page]:bg-cyan-400/10
                  group-aria-[current=page]:text-cyan-400
                  group-aria-[current=page]:shadow-[0_0_15px_rgba(34,211,238,0.12)]
                "
              >
                <i
                  className={`
                    fa-solid ${link.icon}
                    text-[15px]
                    transition-transform duration-200
                    group-hover:scale-110
                    group-hover:rotate-[-8deg]
                    group-aria-[current=page]:scale-110
                  `}
                  aria-hidden="true"
                />
              </span>

              {/* Navigation Label */}
              <span
                className="
                  whitespace-nowrap tracking-wide
                  group-hover:tracking-wider
                  group-aria-[current=page]:font-bold
                "
              >
                {link.label}
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
