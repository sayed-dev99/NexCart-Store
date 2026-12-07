import { useState } from "react";
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  Check,
  FolderOpen,
  Banknote,
  ChevronDown,
  Layers3,
} from "lucide-react";

const inputClass =
  "h-11 w-full min-w-0 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-3 text-sm font-medium text-[var(--nc-text-primary)] outline-none transition placeholder:text-[var(--nc-text-muted)] focus:border-[var(--nc-primary)] focus:ring-4 focus:ring-[var(--nc-primary)]/10";

const BrandFilter = ({ selectedBrand, onBrandChange }) => {
  const [draft, setDraft] = useState(selectedBrand);
  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      onBrandChange(draft);
    }} className="space-y-3">
      <label className="block text-sm font-extrabold text-[var(--nc-text-primary)]">
        Brand
        <input type="text" value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="e.g. Samsung" maxLength={100}
          className={`${inputClass} mt-3`} />
      </label>
      <button type="submit" className="h-11 w-full rounded-xl bg-[var(--nc-primary)] px-4 text-sm font-bold text-white">
        Apply brand
      </button>
      {selectedBrand && (
        <button type="button" onClick={() => onBrandChange("")}
          className="text-sm font-semibold text-[var(--nc-primary)]">
          Clear brand: {selectedBrand}
        </button>
      )}
    </form>
  );
};

const ShopFilters = ({
  categories = [],
  selectedCategory = "",
  selectedBrand = "",
  onBrandChange,
  minPrice = "",
  maxPrice = "",
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
  onApplyPrice,
  onClear,
  hasActiveFilters = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectCategory = (value) => {
    onCategoryChange(value);
    setMobileOpen(false);
  };

  const content = (
    <div className="space-y-6">
      {/* Category selection */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
              <FolderOpen size={16} />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[var(--nc-text-primary)]">
                Categories
              </h3>
              <p className="text-[11px] text-[var(--nc-text-muted)]">
                Browse by department
              </p>
            </div>
          </div>
          <span className="rounded-full border border-[var(--nc-border)] px-2 py-1 text-[10px] font-bold tabular-nums text-[var(--nc-text-muted)]">
            {categories.length + 1}
          </span>
        </div>

        <div
          className="space-y-1.5"
          role="group"
          aria-label="Product categories"
        >
          <button
            type="button"
            aria-pressed={!selectedCategory}
            onClick={() => selectCategory("")}
            className={`group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 text-left text-sm transition duration-200 ${
              !selectedCategory
                ? "border-[var(--nc-primary)]/30 bg-[var(--nc-primary)]/10 font-bold text-[var(--nc-primary)] shadow-sm"
                : "border-transparent text-[var(--nc-text-secondary)] hover:border-[var(--nc-border)] hover:bg-[var(--nc-bg-secondary)] hover:text-[var(--nc-text-primary)]"
            }`}
          >
            <span className="flex min-w-0 items-center gap-3">
              <span
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                  !selectedCategory
                    ? "border-[var(--nc-primary)] bg-[var(--nc-primary)] text-white"
                    : "border-[var(--nc-border)] bg-[var(--nc-bg-primary)] text-transparent group-hover:border-[var(--nc-primary)]"
                }`}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <span>All products</span>
            </span>
            {!selectedCategory && (
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--nc-primary)]" />
            )}
          </button>

          {categories.map((category, index) => {
            const active = selectedCategory === category.value;
            return (
              <button
                key={category.value}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(category.value)}
                className={`group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 text-left text-sm transition duration-200 ${
                  active
                    ? "border-[var(--nc-primary)]/30 bg-[var(--nc-primary)]/10 font-bold text-[var(--nc-primary)] shadow-sm"
                    : "border-transparent text-[var(--nc-text-secondary)] hover:border-[var(--nc-border)] hover:bg-[var(--nc-bg-secondary)] hover:text-[var(--nc-text-primary)]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                      active
                        ? "border-[var(--nc-primary)] bg-[var(--nc-primary)] text-white"
                        : "border-[var(--nc-border)] bg-[var(--nc-bg-primary)] text-transparent group-hover:border-[var(--nc-primary)]"
                    }`}
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="min-w-0 truncate">{category.label}</span>
                </span>
                {active ? (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nc-primary)]" />
                ) : (
                  <span className="text-[10px] font-semibold text-[var(--nc-text-muted)] opacity-0 transition group-hover:opacity-100">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {categories.length === 0 && (
          <p className="mt-2 rounded-lg bg-[var(--nc-bg-secondary)] px-3 py-2 text-xs leading-5 text-[var(--nc-text-muted)]">
            Categories will appear here as products are loaded.
          </p>
        )}
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[var(--nc-border)] to-transparent" />

      <BrandFilter key={selectedBrand} selectedBrand={selectedBrand} onBrandChange={onBrandChange} />

      {/* Price range */}
      <section>
        <div className="mb-3 flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
            <Banknote size={16} />
          </span>
          <div>
            <h3 className="text-sm font-extrabold text-[var(--nc-text-primary)]">
              Price range
            </h3>
            <p className="text-[11px] text-[var(--nc-text-muted)]">
              Set your budget in EGP
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <label className="min-w-0">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[var(--nc-text-muted)]">
              Minimum
            </span>
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => onMinPriceChange(event.target.value)}
              placeholder="0"
              className={inputClass}
            />
          </label>
          <label className="min-w-0">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[var(--nc-text-muted)]">
              Maximum
            </span>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => onMaxPriceChange(event.target.value)}
              placeholder="Any"
              className={inputClass}
            />
          </label>
        </div>

        <button
          type="button"
          onClick={onApplyPrice}
          className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--nc-primary)] px-4 text-sm font-extrabold text-white shadow-md shadow-[var(--nc-primary)]/15 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
        >
          <Check size={15} />
          Apply price
        </button>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[var(--nc-border)] to-transparent" />

      <button
        type="button"
        onClick={() => {
          onClear();
          setMobileOpen(false);
        }}
        disabled={!hasActiveFilters}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-4 text-sm font-bold text-[var(--nc-text-secondary)] transition hover:border-[var(--nc-primary)]/40 hover:bg-[var(--nc-primary)]/5 hover:text-[var(--nc-primary)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <RotateCcw size={15} />
        Clear all filters
      </button>
    </div>
  );

  return (
    <>
      {/* Mobile filter toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          className="flex min-h-12 w-full items-center justify-between rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-4 text-sm font-bold text-[var(--nc-text-primary)] shadow-sm transition hover:border-[var(--nc-primary)]/40"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal size={17} className="text-[var(--nc-primary)]" />
            Refine your results
            {hasActiveFilters && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[var(--nc-primary)] px-1 text-[10px] font-black text-white">
                !
              </span>
            )}
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-[var(--nc-text-muted)]">
            {mobileOpen ? "Close" : "Filters"}
            {mobileOpen ? <X size={16} /> : <ChevronDown size={16} />}
          </span>
        </button>

        {mobileOpen && (
          <aside className="mt-3 rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-4 shadow-lg sm:p-5">
            {content}
          </aside>
        )}
      </div>

      {/* Desktop filter card */}
      <aside className="hidden h-fit rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-4 shadow-sm sm:p-5 lg:sticky lg:top-24 lg:block">
        <div className="mb-5 flex items-center justify-between border-b border-[var(--nc-border)] pb-4">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
              <SlidersHorizontal size={17} />
            </span>
            <div>
              <h2 className="text-sm font-black text-[var(--nc-text-primary)]">
                Filters
              </h2>
              <p className="text-[11px] text-[var(--nc-text-muted)]">
                Find your perfect match
              </p>
            </div>
          </div>
          <Layers3 size={17} className="text-[var(--nc-text-muted)]" />
        </div>
        {content}
      </aside>
    </>
  );
};

export default ShopFilters;
