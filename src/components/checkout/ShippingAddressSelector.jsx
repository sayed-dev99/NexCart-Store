import { Check, MapPin, Pencil, Plus, Star } from "lucide-react";

const ShippingAddressSelector = ({
  addresses = [],
  selectedAddressId,
  onSelect,
  onAdd,
  onEdit,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
            Delivery destination
          </p>

          <h2 className="mt-1 text-xl font-black text-(--nc-text-primary)">
            Where should we deliver?
          </h2>

          <p className="mt-1 text-sm text-(--nc-text-muted)">
            Choose a saved address or add a new one.
          </p>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="nc-checkout-add-address inline-flex items-center gap-2 rounded-xl border border-(--nc-primary)/70 bg-(--nc-primary)/25 px-4 py-2.5 text-sm font-bold transition-colors hover:bg-(--nc-primary)/35"
        >
          <Plus size={16} />
          Add address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-(--nc-border) bg-(--nc-bg-card) p-8 text-center">
          <MapPin size={28} className="mx-auto text-(--nc-text-muted)" />

          <h3 className="mt-3 font-bold text-(--nc-text-primary)">
            No delivery addresses yet
          </h3>

          <p className="mt-1 text-sm text-(--nc-text-muted)">
            Add your first address to continue checkout.
          </p>

          <button
            type="button"
            onClick={onAdd}
            className="mt-4 rounded-xl bg-(--nc-primary) px-5 py-2.5 text-sm font-extrabold text-[#071521]"
          >
            Add delivery address
          </button>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {addresses.map((address) => {
            const selected = String(address.id) === String(selectedAddressId);

            return (
              <article
                key={address.id}
                className={`relative rounded-2xl border p-4 transition ${
                  selected
                    ? "border-(--nc-primary) bg-(--nc-primary)/5 shadow-lg shadow-(--nc-primary)/5"
                    : "border-(--nc-border) bg-(--nc-bg-card) hover:border-(--nc-border-hover)"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(address.id)}
                  className="w-full text-left"
                  aria-pressed={selected}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          selected
                            ? "bg-(--nc-primary)/15 text-(--nc-primary)"
                            : "bg-(--nc-bg-elevated) text-(--nc-text-muted)"
                        }`}
                      >
                        <MapPin size={19} />
                      </span>

                      <div>
                        <p className="text-sm font-extrabold text-(--nc-text-primary)">
                          {address.city}
                        </p>

                        <p className="text-xs text-(--nc-text-muted)">
                          {address.country}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                        selected
                          ? "border-(--nc-primary) bg-(--nc-primary) text-[#071521]"
                          : "border-(--nc-border) text-transparent"
                      }`}
                    >
                      <Check size={14} />
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-(--nc-text-secondary)">
                    {address.street}
                    {address.building ? `, ${address.building}` : ""}
                  </p>

                  <p className="mt-1 text-xs text-(--nc-text-muted)">
                    Postal code: {address.postalCode}
                  </p>
                </button>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-(--nc-border) pt-3">
                  <div className="flex flex-wrap gap-2">
                    {address.defaultAddress && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold text-amber-400">
                        <Star size={11} />
                        Default
                      </span>
                    )}

                    {selected && (
                      <span className="rounded-full bg-(--nc-primary)/10 px-2.5 py-1 text-[10px] font-bold text-(--nc-primary)">
                        Selected
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onEdit(address)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-(--nc-text-secondary) transition hover:bg-(--nc-bg-hover) hover:text-(--nc-primary)"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

        <p className="rounded-xl border border-[var(--nc-profile-warning-border)] bg-[var(--nc-profile-warning-bg)] px-4 py-3 text-xs leading-5 text-[var(--nc-profile-warning-text)]">
          <strong>Address storage:</strong> Your delivery addresses are currently
          saved in this browser for your account. They are not being synchronized
          with the backend yet.
        </p>
    </section>
  );
};

export default ShippingAddressSelector;
