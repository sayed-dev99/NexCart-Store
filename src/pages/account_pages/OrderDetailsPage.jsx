import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CalendarDays,
  CreditCard,
  MapPin,
  Package,
  RefreshCw,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { getMyOrderById } from "../../api/orders";
import ScrollReveal from "../../components/home/ScrollReveal";
import OrderStatusBadge from "../../components/orders/OrderStatusBadge";
import OrderStatusTracker from "../../components/orders/OrderStatusTracker";
import { ROUTES } from "../../routes/routePaths";
import { formatCurrency, formatDate } from "../../utils/orderHelpers";

const DetailSkeleton = () => (
  <div className="animate-pulse space-y-5">
    {["header", "items", "summary", "address"].map((section) => (
      <div
        key={section}
        className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5"
      >
        <div className="mb-5 h-4 w-32 rounded bg-[var(--nc-bg-hover)]" />
        <div className="space-y-3">
          <div className="h-3 w-full rounded bg-[var(--nc-bg-hover)]" />
          <div className="h-3 w-4/5 rounded bg-[var(--nc-bg-hover)]" />
        </div>
      </div>
    ))}
  </div>
);

const ErrorState = ({ message, onRetry }) => (
  <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-6">
    <div className="flex items-start gap-3">
      <AlertCircle className="mt-0.5 shrink-0 text-rose-400" size={21} />
      <div>
        <h2 className="font-semibold text-[var(--nc-text-primary)]">
          We couldn&apos;t load this order
        </h2>
        <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">{message}</p>
      </div>
    </div>
    <button
      type="button"
      onClick={onRetry}
      className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[var(--nc-border)] px-4 py-2 text-sm font-semibold text-[var(--nc-text-primary)] transition-colors hover:bg-[var(--nc-bg-hover)]"
    >
      <RefreshCw size={15} />
      Try again
    </button>
  </div>
);

const OrderDetailsPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrder = useCallback(async () => {
    if (!orderId) {
      setError("This order link is missing an order ID.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await getMyOrderById(orderId);
      if (!response?.order) throw new Error("Order details were not returned.");
      setOrder(response.order);
    } catch (err) {
      setOrder(null);
      setError(
        err.response?.data?.message ||
          err.message ||
          "This order is unavailable or could not be retrieved.",
      );
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    // The request synchronizes this page with the external orders API.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchOrder();
  }, [fetchOrder]);

  const items = Array.isArray(order?.items) ? order.items : [];
  const address = order?.shippingAddress || {};
  const hasValue = (value) => value !== undefined && value !== null;
  const summaryRows = [
    ["Subtotal", order?.subtotal],
    ["Shipping", order?.shippingFee],
    ["Tax", order?.tax],
    ["Discount", hasValue(order?.discount) ? -Number(order.discount) : undefined],
  ].filter(([, value]) => hasValue(value));

  return (
    <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          to={ROUTES.ACCOUNT.ORDERS}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--nc-text-secondary)] transition-colors hover:text-[var(--nc-primary)]"
        >
          <ArrowLeft size={16} />
          Back to orders
        </Link>

        {loading && <DetailSkeleton />}

        {!loading && error && <ErrorState message={error} onRetry={fetchOrder} />}

        {!loading && !error && order && (
          <>
            <ScrollReveal className="mb-6">
              <header className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div>
                  <p className="text-sm font-medium text-[var(--nc-text-muted)]">Order details</p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--nc-text-primary)] sm:text-3xl">
                    <span className="break-all">#{order._id}</span>
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-sm text-[var(--nc-text-secondary)]">
                    <CalendarDays size={15} />
                    Placed on {formatDate(order.createdAt)}
                  </p>
                </div>
                <OrderStatusBadge status={order.status} />
              </div>
              <div className="mt-6 border-t border-[var(--nc-border)] pt-5">
                <OrderStatusTracker status={order.status} />
              </div>
              </header>
            </ScrollReveal>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)]">
              <ScrollReveal>
                <section className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--nc-text-primary)]">
                  <Package size={19} className="text-[var(--nc-primary)]" />
                  Products ordered
                </h2>
                <div className="mt-5 divide-y divide-[var(--nc-border)]">
                  {items.map((item, index) => (
                    <div key={`${item.product || item.name}-${index}`} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)]">
                        {item.image ? <img src={item.image} alt={item.name || "Order product"} className="h-full w-full object-contain p-1" /> : <Package size={27} className="text-[var(--nc-text-muted)]" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-[var(--nc-text-primary)]">{item.name || "Product"}</h3>
                        <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">Quantity: {item.quantity || 0}</p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-[var(--nc-text-primary)]">
                        {formatCurrency((Number(item.price) || 0) * (Number(item.quantity) || 0))}
                      </p>
                    </div>
                  ))}
                </div>
                </section>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <section className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-6">
                <h2 className="text-lg font-bold text-[var(--nc-text-primary)]">Order summary</h2>
                <div className="mt-5 space-y-3 text-sm">
                  {summaryRows.map(([label, value]) => <div key={label} className="flex justify-between gap-4 text-[var(--nc-text-secondary)]"><span>{label}</span><span>{formatCurrency(value)}</span></div>)}
                  {hasValue(order.totalPrice) && <div className="flex justify-between gap-4 border-t border-[var(--nc-border)] pt-4 text-base font-bold text-[var(--nc-text-primary)]"><span>Total</span><span className="text-[var(--nc-primary)]">{formatCurrency(order.totalPrice)}</span></div>}
                </div>
                {order.paymentMethod && <p className="mt-5 flex items-center gap-2 border-t border-[var(--nc-border)] pt-4 text-sm text-[var(--nc-text-secondary)]"><CreditCard size={15} /> Payment: <span className="font-semibold capitalize text-[var(--nc-text-primary)]">{order.paymentMethod}</span></p>}
                </section>
              </ScrollReveal>

              <ScrollReveal delay={180}>
                <section className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--nc-text-primary)]"><MapPin size={19} className="text-[var(--nc-primary)]" /> Shipping address</h2>
                <div className="mt-4 text-sm leading-6 text-[var(--nc-text-secondary)]">
                  {address.fullName && <p className="font-semibold text-[var(--nc-text-primary)]">{address.fullName}</p>}
                  {address.phone && <p>{address.phone}</p>}
                  <p>{[address.address, address.city, address.postalCode, address.country].filter(Boolean).join(", ")}</p>
                </div>
                {order.customerNote && <div className="mt-5 border-t border-[var(--nc-border)] pt-4"><h3 className="text-sm font-semibold text-[var(--nc-text-primary)]">Customer note</h3><p className="mt-1 text-sm leading-6 text-[var(--nc-text-secondary)]">{order.customerNote}</p></div>}
                </section>
              </ScrollReveal>
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default OrderDetailsPage;
