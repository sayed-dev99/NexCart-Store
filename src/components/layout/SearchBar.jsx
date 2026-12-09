import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search products...",
  className = "",
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef(null);
  const searchRef = useRef(null);
  const toggleRef = useRef(null);

  // Focus the input when the search expands.
  useEffect(() => {
    if (isExpanded) {
      inputRef.current?.focus();
    }
  }, [isExpanded]);

  useEffect(() => {
    if (!isExpanded) return;

    const handleOutsideClick = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setIsExpanded(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [isExpanded]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const query = value?.trim();

    if (!query) {
      inputRef.current?.focus();
      return;
    }

    onSubmit?.(query);
    inputRef.current?.blur();
    setIsExpanded(false);
  };

  const handleClear = () => {
    onChange?.("");
    setIsExpanded(false);
    toggleRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      handleClear();
    }
  };

  return (
    <form
      ref={searchRef}
      onSubmit={handleSubmit}
      role="search"
      className={`
        nc-unified-search relative flex h-11 shrink-0 items-center overflow-hidden
        rounded-full border
        border-[var(--nc-border)]
        bg-[var(--nc-bg-card)]
        transition-all duration-300 ease-in-out
        focus-within:border-[var(--nc-primary)]
        focus-within:ring-2
        focus-within:ring-[var(--nc-primary)]/10
        ${isExpanded ? "w-[220px] sm:w-[250px] xl:w-[280px]" : "w-11"}
        ${className}
      `}
    >
      {/* Search toggle / submit */}
      <button
        ref={toggleRef}
        type={isExpanded ? "submit" : "button"}
        onClick={() => {
          if (!isExpanded) {
            setIsExpanded(true);
          }
        }}
        aria-label={isExpanded ? "Submit search" : "Open search"}
        aria-expanded={isExpanded}
        className="
          grid h-10 w-11 shrink-0 place-items-center
          text-[var(--nc-text-muted)]
          transition-colors duration-200
          hover:text-[var(--nc-primary)]
          focus-visible:outline-none
        "
      >
        <Search size={19} strokeWidth={2} />
      </button>

      {/* Search input */}
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Search products"
        tabIndex={isExpanded ? 0 : -1}
        className={`
          h-full min-w-0 flex-1 bg-transparent
          text-sm text-[var(--nc-text-primary)]
          placeholder:text-[var(--nc-text-muted)]
          outline-none transition-opacity duration-200
          ${isExpanded ? "opacity-100" : "pointer-events-none w-0 opacity-0"}
        `}
      />

      {/* Clear / close */}
      {isExpanded && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Close search"
          className="
            mr-3 grid h-7 w-7 shrink-0 place-items-center
            rounded-full text-[var(--nc-text-muted)]
            transition-colors hover:bg-[var(--nc-bg-primary)]
            hover:text-[var(--nc-primary)]
          "
        >
          <X size={16} />
        </button>
      )}
    </form>
  );
};

export default SearchBar;
