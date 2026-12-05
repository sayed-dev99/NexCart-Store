import { PackageSearch } from "lucide-react";

const OrdersEmptyState = ({ status, onReset }) => {
  const isFiltered = status !== "all";

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-5 py-14 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
        <PackageSearch size={30} />
      </div>

      <h3 className="text-lg font-bold text-[var(--nc-text-primary)]">
        {isFiltered ? "No matching orders" : "No orders yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--nc-text-secondary)]">
        {isFiltered
          ? "There are no orders with this status. Try another filter to see your orders."
          : "Your shopping journey starts here. Once you place an order, you can track it from this page."}
      </p>

      {isFiltered && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 rounded-lg bg-[var(--nc-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          View all orders
        </button>
      )}
    </div>
  );
};

export default OrdersEmptyState;
