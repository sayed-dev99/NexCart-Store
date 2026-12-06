import { useState } from "react";
import { ChevronDown, ChevronUp, Package, ShieldCheck } from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);

const CheckoutSummary = ({
  items = [],
  subtotal = 0,
  discountAmount = 0,
  taxAmount = 0,
  estimatedTotal = 0,
  isSubmitting = false,
  onPlaceOrder,
  canPlaceOrder = true,
}) => {
  const [showItems, setShowItems] = useState(true);

  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) shadow-xl shadow-black/10">
      <div className="border-b border-(--nc-border) p-5">
        <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
          Final review
        </p>

        <h2 className="mt-1 text-xl font-black text-(--nc-text-primary)">
          Order summary
        </h2>

        <p className="mt-1 text-xs text-(--nc-text-muted)">
          Check your items before placing your order.
        </p>
      </div>

      <div className="p-5">
        <button
          type="button"
          onClick={() => setShowItems((current) => !current)}
          className="flex w-full items-center justify-between gap-3"
          aria-expanded={showItems}
        >
          <span className="flex items-center gap-2 text-sm font-bold text-(--nc-text-primary)">
            <Package size={17} className="text-(--nc-primary)" />
            Your items ({items.length})
          </span>

          {showItems ? (
            <ChevronUp size={17} className="text-(--nc-text-muted)" />
          ) : (
            <ChevronDown size={17} className="text-(--nc-text-muted)" />
          )}
        </button>

        {showItems && (
          <div className="mt-4 max-h-72 space-y-4 overflow-y-auto pr-1">
            {items.map((item, index) => {
              const product = item.product ?? {};
              const name = item.name || product.name || "Product";
              const image =
                item.image ||
                product.images?.[0]?.url ||
                product.images?.[0] ||
                "";

              return (
                <div
                  key={item._id || product._id || index}
                  className="flex gap-3"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-(--nc-border) bg-(--nc-bg-primary)">
                    {image ? (
                      <img
                        src={image}
                        alt={name}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Package size={22} className="text-(--nc-text-muted)" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-bold text-(--nc-text-primary)">
                      {name}
                    </p>

                    <p className="mt-1 text-xs text-(--nc-text-muted)">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-1 text-sm font-extrabold text-(--nc-primary)">
                      {money(
                        (Number(item.price) || 0) *
                          (Number(item.quantity) || 0),
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="my-5 border-t border-(--nc-border)" />

        <div className="space-y-3 text-sm">
          <div className="flex justify-between gap-3 text-(--nc-text-secondary)">
            <span>Subtotal</span>
            <span className="font-semibold">{money(subtotal)}</span>
          </div>

          {discountAmount > 0 && (
            <div className="flex justify-between gap-3 text-emerald-400">
              <span>Discount</span>
              <span className="font-semibold">-{money(discountAmount)}</span>
            </div>
          )}

          <div className="flex justify-between gap-3 text-(--nc-text-secondary)">
            <span>Shipping</span>
            <span className="text-right text-xs text-(--nc-text-muted)">
              Confirmed by backend
            </span>
          </div>

          <div className="flex justify-between gap-3 text-(--nc-text-secondary)">
            <span>Estimated tax (14%)</span>
            <span className="font-semibold">{money(taxAmount)}</span>
          </div>
        </div>

        <div className="my-5 border-t border-(--nc-border)" />

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-(--nc-text-primary)">
              Estimated total
            </p>
            <p className="mt-1 text-[10px] text-(--nc-text-muted)">
              Final amount confirmed when your order is created.
            </p>
          </div>

          <p className="text-xl font-black text-(--nc-primary)">
            {money(estimatedTotal)}
          </p>
        </div>

        <button
          type="button"
          onClick={onPlaceOrder}
          disabled={!canPlaceOrder || isSubmitting}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-(--nc-primary) px-5 py-4 text-sm font-black text-[#071521] shadow-lg shadow-(--nc-primary)/15 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Placing your order..." : "Place my order"}
        </button>

        <div className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-(--nc-text-muted)">
          <ShieldCheck size={14} className="text-emerald-400" />
          Your order is submitted securely to NexCart.
        </div>
      </div>
    </aside>
  );
};

export default CheckoutSummary;
