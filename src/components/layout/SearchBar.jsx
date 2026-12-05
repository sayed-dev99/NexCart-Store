import { Search, X } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search for products, brands and more...",
  className = "",
}) => {
  // Prevent the browser's default form submission.
  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit?.(value.trim());
  };

  // Clear the current search value.

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`
        align-center
        w-full  gap-3
        rounded-full
        border border-(--nc-border)
        bg-(--nc-bg-card)
        px-4 py-2.5
        transition-all duration-200
        focus-within:border-(--nc-primary)
        focus-within:ring-2
        focus-within:ring-(--nc-primary-soft)
        ${className}
      `}
    >
      {/* Search icon */}
      <Search
        size={19}
        strokeWidth={2}
        className="shrink-0 text-(--nc-text-muted)"
      />

      {/* Search input */}
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="
          min-w-0 flex-1 bg-transparent
          text-sm text-(--nc-text-primary)
          placeholder:text-(--nc-text-muted)
          outline-none
        "
      />

      {/* Submit button */}
      <button
        type="submit"
        aria-label="Submit search"
        className="
          hidden shrink-0    
          rounded-full
          bg-(--nc-primary)
          px-4 py-2
          text-xs font-semibold text-[#071521]
          transition-all duration-200
          hover:brightness-110
          sm:flex
        "
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
