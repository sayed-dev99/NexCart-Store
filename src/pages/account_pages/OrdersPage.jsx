import { AlertCircle, Package, RefreshCw, ShoppingBag } from "lucide-react";
import { generatePath } from "react-router-dom";

import useOrders from "../../hooks/useOrders";

import ScrollReveal from "../../components/home/ScrollReveal";
import OrderCard from "../../components/orders/OrderCard";
import OrderFilters from "../../components/orders/OrderFilters";
import OrdersEmptyState from "../../components/orders/OrdersEmptyState";
import OrdersSkeleton from "../../components/orders/OrdersSkeleton";
import { ROUTES } from "../../routes/routePaths";

const OrdersPage = () => {
  const {
    orders,
    total,
    currentPage,
    totalPages,
    status,
    loading,
    error,
    cancellingId,
    changeStatus,
    changePage,
    cancelOrder,
    retry,
  } = useOrders();

  return (
    <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page header */}
        <ScrollReveal className="mb-8">
          <header>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
                <Package size={23} />
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[var(--nc-text-primary)] sm:text-3xl">
                My Orders
              </h1>

              <p className="mt-2 max-w-lg text-sm leading-6 text-[var(--nc-text-secondary)]">
                Keep track of your purchases, follow deliveries, and manage your
                orders in one place.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-4 py-3 sm:self-auto">
              <ShoppingBag size={19} className="text-[var(--nc-primary)]" />
              <div>
                <p className="text-xs text-[var(--nc-text-muted)]">
                  Total orders
                </p>
                <p className="text-lg font-bold text-[var(--nc-text-primary)]">
                  {loading ? "—" : total}
                </p>
              </div>
            </div>
          </div>
          </header>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal className="mb-6" delay={100}>
          <section>
            <OrderFilters
              activeStatus={status}
              onChange={changeStatus}
              total={total}
            />
          </section>
        </ScrollReveal>

        {/* Error state */}
        {error && !loading && (
          <div className="mb-6 flex flex-col gap-4 rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle
                size={20}
                className="mt-0.5 shrink-0 text-rose-400"
              />
              <div>
                <p className="font-semibold text-[var(--nc-text-primary)]">
                  Couldn't load your orders
                </p>
                <p className="mt-1 text-sm text-[var(--nc-text-secondary)]">
                  {error}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[var(--nc-border)] px-4 py-2 text-sm font-semibold text-[var(--nc-text-primary)] transition-colors hover:bg-[var(--nc-bg-hover)] sm:self-auto"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && <OrdersSkeleton />}

        {/* Orders */}
        {!loading && !error && (
          <>
            {orders.length > 0 ? (
              <div className="space-y-5">
                {orders.map((order, index) => (
                  <ScrollReveal key={order._id} delay={150 + index * 80}>
                    <OrderCard
                      order={order}
                      detailsPath={generatePath(ROUTES.ORDER_DETAILS, {
                        orderId: order._id,
                      })}
                      onCancel={cancelOrder}
                      cancelling={cancellingId === order._id}
                    />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <OrdersEmptyState
                status={status}
                onReset={() => changeStatus("all")}
              />
            )}

            {/* Pagination */}
            {orders.length > 0 && totalPages > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--nc-border)] pt-5">
                <p className="text-sm text-[var(--nc-text-secondary)]">
                  Page{" "}
                  <span className="font-semibold text-[var(--nc-text-primary)]">
                    {currentPage}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-[var(--nc-text-primary)]">
                    {totalPages}
                  </span>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => changePage(currentPage - 1)}
                    className="rounded-lg border border-[var(--nc-border)] px-4 py-2 text-sm font-medium text-[var(--nc-text-primary)] transition-colors hover:bg-[var(--nc-bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => changePage(currentPage + 1)}
                    className="rounded-lg border border-[var(--nc-border)] px-4 py-2 text-sm font-medium text-[var(--nc-text-primary)] transition-colors hover:bg-[var(--nc-bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default OrdersPage;
