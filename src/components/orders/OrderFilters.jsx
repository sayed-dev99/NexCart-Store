import { ChevronDown, ListFilter } from "lucide-react";

import { ORDER_FILTERS } from "../../utils/orderHelpers";

const OrderFilters = ({ activeStatus, onChange, total }) => {
  const activeFilter =
    ORDER_FILTERS.find((filter) => filter.value === activeStatus) ||
    ORDER_FILTERS[0];

  return (
    <div className="space-y-4">
      {/* Section heading */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--nc-text-primary)]">
            Your orders
          </h2>

          <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
            {total} {total === 1 ? "order" : "orders"} found
          </p>
        </div>

        <span className="rounded-lg border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--nc-text-secondary)]">
          {activeFilter.label}
        </span>
      </div>

      {/* Mobile filter */}
      <div className="relative sm:hidden">
        <ListFilter
          size={17}
          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[var(--nc-primary)]"
        />

        <select
          value={activeStatus}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] py-3 pl-11 pr-11 text-sm font-semibold text-[var(--nc-text-primary)] outline-none transition-colors focus:border-[var(--nc-primary)]"
        >
          {ORDER_FILTERS.map((filter) => (
            <option
              key={filter.value}
              value={filter.value}
              className="bg-[var(--nc-bg-card)] text-[var(--nc-text-primary)]"
            >
              {filter.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={17}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--nc-text-muted)]"
        />
      </div>

      {/* Desktop filters */}
      <div className="hidden flex-wrap gap-2 sm:flex">
        {ORDER_FILTERS.map((filter) => {
          const isActive = activeStatus === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => onChange(filter.value)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "border-[var(--nc-primary)] bg-[var(--nc-primary)] text-white shadow-sm"
                  : "border-[var(--nc-border)] bg-[var(--nc-bg-card)] text-[var(--nc-text-secondary)] hover:border-[var(--nc-primary)] hover:text-[var(--nc-text-primary)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OrderFilters;
