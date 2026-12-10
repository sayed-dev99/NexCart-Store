import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  RefreshCw,
  PackageSearch,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
} from "lucide-react";

import { useProducts } from "../../hooks/useProducts";
import { MESSAGES } from "../../constants/messages";
import ProductGrid from "../../components/shop/products/ProductGrid";
import ShopFilters from "../../components/shop/ShopFilters";

const getCategoryDetails = (category) => {
  if (!category) return null;

  if (typeof category === "string") {
    return { value: category, label: category };
  }

  const value = category.name || category.slug || category._id || category.id;
  if (!value) return null;

  return {
    value: String(value),
    label: String(category.name || category.label || value),
  };
};

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category")?.trim() || "";
  const selectedBrand = searchParams.get("brand")?.trim() || "";
  const urlSearch = searchParams.get("search")?.trim() || "";

  // Initialize from the URL so searches submitted from the navbar
  // are reflected immediately in the shop search field and API query.
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(urlSearch);
  const [sort, setSort] = useState("");
  const [minPriceInput, setMinPriceInput] = useState("");
  const [maxPriceInput, setMaxPriceInput] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [availableCategories, setAvailableCategories] = useState([]);

  // Keep the shop search synchronized when the navbar navigates to
  // /shop?search=... or when the URL search parameter changes.
  const [previousSearch, setPreviousSearch] = useState(urlSearch);
  if (urlSearch !== previousSearch) {
    setPreviousSearch(urlSearch);
    setSearchInput(urlSearch);
    setDebouncedSearch(urlSearch);
    setPage(1);
  }

  // Debounce searches typed directly into the shop search field.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  const filterKey = JSON.stringify([selectedCategory, selectedBrand, minPrice, maxPrice, sort]);
  const [previousFilterKey, setPreviousFilterKey] = useState(filterKey);
  if (filterKey !== previousFilterKey) {
    setPreviousFilterKey(filterKey);
    setPage(1);
  }

  const { products, pagination, isLoading, error, refetch } = useProducts({
    search: debouncedSearch,
    category: selectedCategory,
    brand: selectedBrand,
    minPrice,
    maxPrice,
    sort,
    page,
    limit: 12,
  });

  // Keep discovered categories available while users switch between filters.
  const [previousProducts, setPreviousProducts] = useState(null);
  const [previousCategory, setPreviousCategory] = useState(null);
  if (products !== previousProducts || selectedCategory !== previousCategory) {
    setPreviousProducts(products);
    setPreviousCategory(selectedCategory);
    setAvailableCategories((current) => {
      const unique = new Map(
        current.map((category) => [category.value, category]),
      );

      products.forEach((product) => {
        const details = getCategoryDetails(product.category);
        if (details) unique.set(details.value, details);
      });

      if (selectedCategory && !unique.has(selectedCategory)) {
        unique.set(selectedCategory, {
          value: selectedCategory,
          label: selectedCategory.replace(/[-_]/g, " "),
        });
      }

      return [...unique.values()].sort((a, b) =>
        a.label.localeCompare(b.label),
      );
    });
  }

  // Keep default departments alongside API categories.
  const defaultCategories = [
    { value: "sports", label: "Sports" },
    { value: "home", label: "Home" },
    { value: "accessories", label: "Accessories" },
  ];

  const categories = [
    ...availableCategories,
    ...defaultCategories.filter(
      (item) =>
        !availableCategories.some(
          (category) =>
            category.value.toLowerCase() === item.value.toLowerCase()
        )
    ),
  ];

  const hasActiveFilters = Boolean(
    selectedCategory || selectedBrand || debouncedSearch || minPrice || maxPrice || sort,
  );

  const updateBrand = (brand) => {
    const nextParams = new URLSearchParams(searchParams);
    const value = brand.trim();
    if (value) nextParams.set("brand", value);
    else nextParams.delete("brand");
    setSearchParams(nextParams);
    setPage(1);
  };

  const updateCategory = (category) => {
    const nextParams = new URLSearchParams(searchParams);

    if (category) nextParams.set("category", category);
    else nextParams.delete("category");

    setSearchParams(nextParams);
    setPage(1);
  };

  const applyPriceFilter = () => {
    const nextMin = minPriceInput.trim();
    const nextMax = maxPriceInput.trim();

    if (
      (nextMin && Number(nextMin) < 0) ||
      (nextMax && Number(nextMax) < 0) ||
      (nextMin && nextMax && Number(nextMin) > Number(nextMax))
    ) {
      return;
    }

    setMinPrice(nextMin);
    setMaxPrice(nextMax);
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);

    // Remove the navbar search query as well, so refreshing the page
    // does not restore a search that the user has already cleared.
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("search");
    setSearchParams(nextParams, { replace: true });
  };

  const clearAllFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setMinPriceInput("");
    setMaxPriceInput("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
    setPage(1);

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("category");
    nextParams.delete("brand");
    nextParams.delete("search");
    setSearchParams(nextParams);
  };

  const formattedCategory = selectedCategory
    ? selectedCategory
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "";

  return (
    <main className="min-h-screen bg-transparent px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Shop introduction */}
        <section className="relative mb-7 overflow-hidden rounded-3xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-6 py-8 sm:px-9 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[var(--nc-primary)]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-amber-400/5 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[.22em] text-[var(--nc-primary)]">
                <Sparkles size={14} />
                The NexCart collection
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[var(--nc-text-primary)] sm:text-4xl">
                Find something{" "}
                <span className="text-[var(--nc-primary)]">you’ll love.</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--nc-text-secondary)] sm:text-base">
                Explore our collection, compare your favorites, and discover
                something that makes everyday better.
              </p>
            </div>
            <div className="relative hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[var(--nc-primary)]/20 bg-[var(--nc-primary)]/5 text-[var(--nc-primary)] sm:flex">
              <PackageSearch size={39} strokeWidth={1.4} />
            </div>
          </div>
        </section>

        {/* Search and sorting toolbar */}
        <section className="mb-7 flex flex-col gap-3 rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-3 shadow-sm sm:p-4 xl:flex-row xl:items-center">
          <div className="nc-unified-search flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-4 transition focus-within:border-[var(--nc-primary)] focus-within:ring-2 focus-within:ring-[var(--nc-primary)]/10">
            <Search
              size={18}
              className="shrink-0 text-[var(--nc-text-muted)]"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search products by name..."
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-sm text-[var(--nc-text-primary)] outline-none placeholder:text-[var(--nc-text-muted)]"
            />
            {searchInput && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="rounded-lg p-1 text-[var(--nc-text-muted)] transition hover:text-[var(--nc-primary)]"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between xl:justify-end">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--nc-text-secondary)]">
              <SlidersHorizontal
                size={16}
                className="text-[var(--nc-primary)]"
              />
              <span>
                {pagination.totalProducts}{" "}
                {pagination.totalProducts === 1 ? "product" : "products"}
              </span>
            </div>
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
              aria-label="Sort products"
              className="min-h-11 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-3 text-sm font-semibold text-[var(--nc-text-primary)] outline-none transition focus:border-[var(--nc-primary)]"
            >
              <option value="">Newest first</option>
              <option value="popular">Most popular</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-8">
          <ShopFilters
            categories={categories}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            onBrandChange={updateBrand}
            minPrice={minPriceInput}
            maxPrice={maxPriceInput}
            onCategoryChange={updateCategory}
            onMinPriceChange={setMinPriceInput}
            onMaxPriceChange={setMaxPriceInput}
            onApplyPrice={applyPriceFilter}
            onClear={clearAllFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <section className="min-w-0">
            <div className="mb-5 flex min-h-[58px] flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-[var(--nc-text-primary)] sm:text-2xl">
                  {debouncedSearch
                    ? "Search results"
                    : formattedCategory || "All products"}
                </h2>
                <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
                  {debouncedSearch
                    ? `Showing results for “${debouncedSearch}”`
                    : formattedCategory
                      ? `Explore our ${formattedCategory} collection.`
                      : "Find the right product for you."}
                </p>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--nc-primary)] transition hover:underline"
                >
                  <X size={14} />
                  Reset filters
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <div
                    key={index}
                    className="animate-pulse overflow-hidden rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-3"
                  >
                    <div className="aspect-[4/3] rounded-xl bg-[var(--nc-bg-secondary)]" />
                    <div className="mt-5 h-4 w-2/3 rounded bg-[var(--nc-bg-secondary)]" />
                    <div className="mt-3 h-3 w-1/3 rounded bg-[var(--nc-bg-secondary)]" />
                    <div className="mt-6 h-11 rounded-xl bg-[var(--nc-bg-secondary)]" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 px-5 py-12 text-center">
                <RefreshCw size={32} className="mx-auto text-rose-500" />
                <h3 className="mt-4 text-lg font-bold text-[var(--nc-text-primary)]">
                  Something went wrong
                </h3>
                <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
                  {error || MESSAGES.PRODUCT.LOAD_FAILED}
                </p>
                <button
                  type="button"
                  onClick={refetch}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-4 py-2.5 text-sm font-bold text-white"
                >
                  <RefreshCw size={15} />
                  Try again
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-5 py-14 text-center">
                <PackageSearch
                  size={38}
                  className="mx-auto text-[var(--nc-text-muted)]"
                />
                <h3 className="mt-4 text-lg font-bold text-[var(--nc-text-primary)]">
                  {debouncedSearch || hasActiveFilters
                    ? "No matching products"
                    : "No products available"}
                </h3>
                <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
                  {debouncedSearch
                    ? MESSAGES.PRODUCT.NO_SEARCH_RESULTS
                    : "Try adjusting your filters or explore all products."}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-4 text-sm font-bold text-[var(--nc-primary)] hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            ) : (
              <>
                <ProductGrid products={products} />

                {pagination.totalPages > 1 && (
                  <div className="mt-9 flex items-center justify-center gap-5">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((value) => value - 1)}
                      aria-label="Previous page"
                      className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--nc-border)] text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <p className="text-sm text-[var(--nc-text-secondary)]">
                      Page{" "}
                      <strong className="text-[var(--nc-text-primary)]">
                        {pagination.currentPage}
                      </strong>{" "}
                      of{" "}
                      <strong className="text-[var(--nc-text-primary)]">
                        {pagination.totalPages}
                      </strong>
                    </p>
                    <button
                      type="button"
                      disabled={page >= pagination.totalPages}
                      onClick={() => setPage((value) => value + 1)}
                      aria-label="Next page"
                      className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--nc-border)] text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default ShopPage;
