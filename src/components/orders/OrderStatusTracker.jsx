import { Check, PackageCheck, X } from "lucide-react";

import {
  ORDER_STATUSES,
  normalizeOrderStatus,
  formatOrderStatus,
} from "../../utils/orderHelpers";

const OrderStatusTracker = ({ status }) => {
  const currentStatus = normalizeOrderStatus(status);

  if (currentStatus === "cancelled") {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
          <X size={20} />
        </div>

        <div>
          <p className="font-semibold text-rose-400">Order cancelled</p>
          <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
            This order will not continue through the delivery process.
          </p>
        </div>
      </div>
    );
  }

  const currentIndex = ORDER_STATUSES.indexOf(currentStatus);

  if (currentIndex === -1) {
    return (
      <div className="rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-4 text-sm text-[var(--nc-text-secondary)]">
        Order progress is not available for this status:{" "}
        {formatOrderStatus(status)}
      </div>
    );
  }

  return (
    <div className="w-full py-3">
      <div className="flex items-start">
        {ORDER_STATUSES.map((step, index) => {
          const completed = index < currentIndex;
          const active = index === currentIndex;
          const upcoming = index > currentIndex;

          return (
            <div
              key={step}
              className="relative flex flex-1 flex-col items-center"
            >
              {index !== 0 && (
                <div
                  className={`absolute right-1/2 top-4 h-0.5 w-full ${
                    completed || active
                      ? "bg-[var(--nc-primary)]"
                      : "bg-[var(--nc-border)]"
                  }`}
                />
              )}

              <div
                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  completed
                    ? "border-[var(--nc-primary)] bg-[var(--nc-primary)] text-white"
                    : active
                      ? "border-[var(--nc-primary)] bg-[var(--nc-primary)] text-white shadow-[0_0_0_5px_rgba(0,184,219,0.12)] animate-pulse"
                      : upcoming
                        ? "border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] text-[var(--nc-text-muted)]"
                        : ""
                }`}
              >
                {completed ? (
                  <Check size={15} strokeWidth={3} />
                ) : active ? (
                  <PackageCheck size={15} />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-current" />
                )}
              </div>

              <span
                className={`mt-3 text-center text-[10px] font-semibold sm:text-xs ${
                  completed || active
                    ? "text-[var(--nc-text-primary)]"
                    : "text-[var(--nc-text-muted)]"
                }`}
              >
                {formatOrderStatus(step)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatusTracker;
