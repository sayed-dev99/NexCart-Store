import { MapPin, Pencil, Star, Trash2, HardDrive } from "lucide-react";

const AddressCard = ({ address, index, onEdit, onDelete, onSetDefault }) => {
  return (
    <article
      className={`rounded-xl border p-4 transition ${
        address.defaultAddress
          ? "border-(--nc-primary) bg-(--nc-primary-soft)/40"
          : "border-(--nc-border) bg-(--nc-bg-primary)"
      }`}
    >
      {/* Card heading */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-extrabold text-(--nc-text-primary)">
          <MapPin size={16} className="text-(--nc-primary)" />
          Delivery address {index + 1}
        </span>

        {address.defaultAddress && (
          <span className="rounded-full bg-(--nc-primary) px-2.5 py-1 text-[9px] font-black tracking-wider text-[#071521]">
            DEFAULT
          </span>
        )}
      </div>

      {/* Address information */}
      <div className="min-h-16">
        <p className="text-sm font-bold text-(--nc-text-primary)">
          {address.street}
        </p>

        <p className="mt-1 text-xs leading-5 text-(--nc-text-secondary)">
          {address.building ? `Building ${address.building}, ` : ""}
          {address.city}, {address.country}
          {address.postalCode ? ` · ${address.postalCode}` : ""}
        </p>
      </div>

      {/* LocalStorage indicator */}
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--nc-profile-warning-border)] bg-[var(--nc-profile-warning-bg)] px-2 py-1">
        <HardDrive size={11} className="text-[var(--nc-profile-warning-text)]" />

        <span className="text-[9px] font-bold text-[var(--nc-profile-warning-text)]">
          Saved in this browser
        </span>
      </div>

      {/* Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-(--nc-border)] pt-3">
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-(--nc-text-secondary) transition hover:text-(--nc-primary)"
        >
          <Pencil size={13} />
          Edit
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 transition hover:text-rose-300"
        >
          <Trash2 size={13} />
          Remove
        </button>

        {!address.defaultAddress && (
          <button
            type="button"
            onClick={onSetDefault}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-(--nc-primary) transition hover:brightness-125"
          >
            <Star size={13} />
            Make default
          </button>
        )}
      </div>
    </article>
  );
};

export default AddressCard;
