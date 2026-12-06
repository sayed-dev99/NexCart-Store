import { Check, CreditCard, Plus, Star, Trash2 } from "lucide-react";

const SavedCardsList = ({
  cards = [],
  selectedCardId = "",
  onSelect,
  onAddNew,
  onDelete,
  onSetDefault,
}) => (
  <section className="space-y-4 rounded-2xl border border-(--nc-border) bg-(--nc-bg-secondary) p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
          Payment cards
        </p>
        <h2 className="mt-1 text-xl font-black text-(--nc-text-primary)">
          Choose a demo card
        </h2>
        <p className="mt-1 text-xs text-(--nc-text-muted)">
          Saved profiles contain display metadata only.
        </p>
      </div>
      <button
        type="button"
        onClick={onAddNew}
        className="inline-flex items-center gap-2 rounded-xl border border-(--nc-primary)/40 bg-(--nc-primary)/10 px-3 py-2 text-xs font-extrabold text-(--nc-primary) transition hover:bg-(--nc-primary)/15 focus:outline-none focus:ring-2 focus:ring-(--nc-primary)/30"
      >
        <Plus size={15} /> Add new card
      </button>
    </div>

    {cards.length === 0 ? (
      <button
        type="button"
        onClick={onAddNew}
        className="w-full rounded-xl border border-dashed border-(--nc-border-hover) bg-(--nc-bg-card) p-6 text-center transition hover:border-(--nc-primary) focus:outline-none focus:ring-2 focus:ring-(--nc-primary)/30"
      >
        <CreditCard className="mx-auto text-(--nc-primary)" size={25} />
        <span className="mt-2 block text-sm font-extrabold text-(--nc-text-primary)">
          Add your first demo card
        </span>
        <span className="mt-1 block text-xs text-(--nc-text-muted)">
          Use safe sample details and save only the card display profile.
        </span>
      </button>
    ) : (
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((card) => {
          const selected = selectedCardId === card.id;
          return (
            <article
              key={card.id}
              className={`relative rounded-xl border p-4 transition duration-200 ${
                selected
                  ? "border-(--nc-primary) bg-(--nc-primary)/5 shadow-lg shadow-(--nc-primary)/5"
                  : "border-(--nc-border) bg-(--nc-bg-card) hover:border-(--nc-border-hover)"
              }`}
            >
              <button
                type="button"
                onClick={() => onSelect(card.id)}
                aria-pressed={selected}
                className="w-full text-left focus:outline-none focus:ring-2 focus:ring-(--nc-primary)/30"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm font-black text-(--nc-text-primary)">
                    <CreditCard size={18} className="text-(--nc-primary)" />
                    {card.brand}
                  </span>
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${selected ? "border-(--nc-primary) bg-(--nc-primary) text-[#071521]" : "border-(--nc-border) text-transparent"}`}>
                    <Check size={13} />
                  </span>
                </span>
                <span className="mt-4 block font-mono text-sm tracking-wider text-(--nc-text-primary)">
                  •••• •••• •••• {card.last4}
                </span>
                <span className="mt-3 flex items-end justify-between gap-2 text-xs">
                  <span className="min-w-0 truncate font-semibold uppercase text-(--nc-text-secondary)">{card.cardholder}</span>
                  <span className="shrink-0 text-(--nc-text-muted)">{String(card.expiryMonth).padStart(2, "0")}/{String(card.expiryYear).slice(-2)}</span>
                </span>
              </button>
              <div className="mt-3 flex items-center justify-between border-t border-(--nc-border) pt-3 text-[10px] font-bold">
                {card.isDefault ? <span className="inline-flex items-center gap-1 text-amber-500"><Star size={12} /> Default</span> : <button type="button" onClick={() => onSetDefault(card.id)} className="text-(--nc-text-muted) hover:text-(--nc-primary)">Set default</button>}
                <button type="button" onClick={() => onDelete(card)} aria-label={`Delete ${card.brand} ending in ${card.last4}`} className="inline-flex items-center gap-1 text-(--nc-text-muted) hover:text-red-400"><Trash2 size={12} /> Delete</button>
              </div>
            </article>
          );
        })}
      </div>
    )}
  </section>
);

export default SavedCardsList;
