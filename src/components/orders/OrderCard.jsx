import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  CreditCard,
  MapPin,
  Package,
  X,
} from "lucide-react";

import OrderStatusBadge from "./OrderStatusBadge";
import OrderStatusTracker from "./OrderStatusTracker";

import {
  canCancelOrder,
  formatCurrency,
  formatDate,
  getOrderId,
  getOrderItemsCount,
} from "../../utils/orderHelpers";

const OrderCard = ({ order, detailsPath, onCancel, cancelling }) => {
  const [expanded, setExpanded] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const items = Array.isArray(order.items) ? order.items : [];
  const itemCount = getOrderItemsCount(items);

  const shippingAddress = order.shippingAddress || {};

  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] transition-colors duration-200 hover:border-[var(--nc-border-hover)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--nc-border)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div>
            <p className="text-xs text-[var(--nc-text-muted)]">Order ID</p>
            <p className="mt-1 font-semibold text-[var(--nc-text-primary)]">
              #{getOrderId(order._id)}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-1 text-xs text-[var(--nc-text-muted)]">
              <CalendarDays size={13} />
              Order date
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--nc-text-primary)]">
              {formatDate(order.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-xs text-[var(--nc-text-muted)]">Items</p>
            <p className="mt-1 text-sm font-medium text-[var(--nc-text-primary)]">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        <OrderStatusBadge status={order.status} />
      </div>

      {/* Progress */}
      <div className="border-b border-[var(--nc-border)] px-4 py-4 sm:px-5">
        <OrderStatusTracker status={order.status} />
      </div>

      {/* Products */}
      <div className="space-y-4 p-4 sm:p-5">
        {items.slice(0, 2).map((item, index) => (
          <div
            key={`${item.product || item.name}-${index}`}
            className="flex items-center gap-3"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)]">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name || "Order product"}
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <Package size={24} className="text-[var(--nc-text-muted)]" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[var(--nc-text-primary)]">
                {item.name || "Product"}
              </p>
              <p className="mt-1 text-xs text-[var(--nc-text-secondary)]">
                Quantity: {item.quantity || 0}
              </p>
            </div>

            <p className="shrink-0 text-sm font-semibold text-[var(--nc-text-primary)]">
              {formatCurrency(
                (Number(item.price) || 0) * (Number(item.quantity) || 0),
              )}
            </p>
          </div>
        ))}

        {items.length > 2 && (
          <p className="text-xs text-[var(--nc-text-muted)]">
            + {items.length - 2} more{" "}
            {items.length - 2 === 1 ? "item" : "items"}
          </p>
        )}

        {/* Payment and total */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--nc-border)] pt-4">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-xs text-[var(--nc-text-secondary)]">
              <CreditCard size={14} />
              Payment:{" "}
              <span className="font-medium capitalize text-[var(--nc-text-primary)]">
                {order.paymentMethod || "Not specified"}
              </span>
            </p>

            <p className="text-xs text-[var(--nc-text-secondary)]">
              Payment status:{" "}
              <span className="font-medium capitalize text-[var(--nc-text-primary)]">
                {order.paymentStatus || "Unknown"}
              </span>
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-[var(--nc-text-muted)]">Order total</p>
            <p className="mt-1 text-xl font-bold text-[var(--nc-primary)]">
              {formatCurrency(order.totalPrice)}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--nc-border)] pt-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={detailsPath}
              className="inline-flex items-center justify-center rounded-lg bg-[var(--nc-primary)] px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-[var(--nc-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--nc-primary)]/40 focus:ring-offset-2 focus:ring-offset-[var(--nc-bg-card)]"
            >
              View details
            </Link>

            <button
              type="button"
              onClick={() => setExpanded((previous) => !previous)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--nc-primary)] transition-colors hover:opacity-80"
            >
              {expanded ? "Hide preview" : "Quick preview"}
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {canCancelOrder(order.status) && (
            <button
              type="button"
              onClick={() => setConfirmCancel(true)}
              disabled={cancelling}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-500/30 px-3 py-2 text-sm font-medium text-rose-400 transition-colors hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X size={15} />
              Cancel order
            </button>
          )}
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="space-y-4 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-4">
            <div>
              <h3 className="mb-2 text-sm font-semibold text-[var(--nc-text-primary)]">
                All items
              </h3>

              <div className="space-y-3">
                {items.map((item, index) => (
                  <div
                    key={`${item.product || item.name}-${index}`}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="min-w-0 truncate text-[var(--nc-text-secondary)]">
                      {item.name || "Product"} × {item.quantity || 0}
                    </span>
                    <span className="shrink-0 font-medium text-[var(--nc-text-primary)]">
                      {formatCurrency(
                        (Number(item.price) || 0) *
                          (Number(item.quantity) || 0),
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--nc-border)] pt-3">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--nc-text-primary)]">
                <MapPin size={15} />
                Shipping address
              </h3>

              <div className="text-sm leading-6 text-[var(--nc-text-secondary)]">
                <p>{shippingAddress.fullName}</p>
                <p>{shippingAddress.phone}</p>
                <p>
                  {[
                    shippingAddress.address,
                    shippingAddress.city,
                    shippingAddress.postalCode,
                    shippingAddress.country,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </div>

            {order.customerNote && (
              <div className="border-t border-[var(--nc-border)] pt-3">
                <h3 className="mb-1 text-sm font-semibold text-[var(--nc-text-primary)]">
                  Your note
                </h3>
                <p className="text-sm text-[var(--nc-text-secondary)]">
                  {order.customerNote}
                </p>
              </div>
            )}

            <div className="space-y-2 border-t border-[var(--nc-border)] pt-3 text-sm">
              {[
                ["Subtotal", order.subtotal],
                ["Shipping", order.shippingFee],
                ["Tax", order.tax],
                ["Discount", -(Number(order.discount) || 0)],
              ].map(([label, amount]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 text-[var(--nc-text-secondary)]"
                >
                  <span>{label}</span>
                  <span>{formatCurrency(amount)}</span>
                </div>
              ))}

              <div className="flex justify-between gap-4 border-t border-[var(--nc-border)] pt-2 font-bold text-[var(--nc-text-primary)]">
                <span>Total</span>
                <span>{formatCurrency(order.totalPrice)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Cancel confirmation */}
        {confirmCancel && (
          <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
            <p className="font-semibold text-[var(--nc-text-primary)]">
              Cancel this order?
            </p>
            <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
              This action will send a cancellation request for this order.
            </p>

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmCancel(false)}
                disabled={cancelling}
                className="rounded-lg border border-[var(--nc-border)] px-4 py-2 text-sm font-medium text-[var(--nc-text-secondary)] hover:bg-[var(--nc-bg-hover)]"
              >
                Keep order
              </button>

              <button
                type="button"
                onClick={async () => {
                  await onCancel(order._id);
                  setConfirmCancel(false);
                }}
                disabled={cancelling}
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-600 disabled:opacity-50"
              >
                {cancelling ? "Cancelling..." : "Confirm cancellation"}
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default OrderCard;
