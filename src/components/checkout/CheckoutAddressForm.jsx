import { useState } from "react";
import { MapPin, Save, X } from "lucide-react";

const EMPTY_FORM = {
  country: "Egypt",
  city: "",
  street: "",
  building: "",
  postalCode: "",
  defaultAddress: false,
};

const fields = [
  { name: "country", label: "Country", placeholder: "Egypt" },
  { name: "city", label: "City", placeholder: "Assiut" },
  { name: "street", label: "Street address", placeholder: "Street name" },
  {
    name: "building",
    label: "Building / Apartment",
    placeholder: "Building 12, Apartment 4",
  },
  { name: "postalCode", label: "Postal code", placeholder: "71515" },
];

const CheckoutAddressForm = ({ initialAddress, onSave, onCancel }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const [previousAddress, setPreviousAddress] = useState(undefined);
  if (initialAddress !== previousAddress) {
    setPreviousAddress(initialAddress);
    if (initialAddress) {
      setForm({
        country: initialAddress.country || "Egypt",
        city: initialAddress.city || "",
        street: initialAddress.street || "",
        building: initialAddress.building || "",
        postalCode: initialAddress.postalCode || "",
        defaultAddress: Boolean(initialAddress.defaultAddress),
      });
    } else {
      setForm(EMPTY_FORM);
    }

    setErrors({});
  }

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    for (const field of fields) {
      if (!form[field.name].trim()) {
        nextErrors[field.name] = `${field.label} is required.`;
      }
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      ...form,
      country: form.country.trim(),
      city: form.city.trim(),
      street: form.street.trim(),
      building: form.building.trim(),
      postalCode: form.postalCode.trim(),
    });
  };

  const inputClass =
    "w-full rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) px-4 py-3 text-sm text-(--nc-text-primary) outline-none transition placeholder:text-(--nc-text-muted) focus:border-(--nc-primary) focus:ring-2 focus:ring-(--nc-primary)/15";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2 text-(--nc-primary)">
            <MapPin size={17} />
            <span className="text-[11px] font-extrabold uppercase tracking-[.2em]">
              Delivery details
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-(--nc-text-primary)">
            {initialAddress ? "Edit address" : "Add a new address"}
          </h3>

          <p className="mt-1 text-xs text-(--nc-text-muted)">
            Enter the address where you'd like your order delivered.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-(--nc-border) p-2 text-(--nc-text-secondary) transition hover:border-(--nc-primary) hover:text-(--nc-primary)"
          aria-label="Close address form"
        >
          <X size={17} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block space-y-2">
            <span className="text-xs font-bold text-(--nc-text-secondary)">
              {field.label}
            </span>

            <input
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              autoComplete="off"
              className={inputClass}
            />

            {errors[field.name] && (
              <span className="text-xs text-red-400">{errors[field.name]}</span>
            )}
          </label>
        ))}
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) p-4">
        <input
          type="checkbox"
          name="defaultAddress"
          checked={form.defaultAddress}
          onChange={handleChange}
          className="h-4 w-4 accent-(--nc-primary)"
        />

        <span>
          <span className="block text-sm font-bold text-(--nc-text-primary)">
            Set as default address
          </span>
          <span className="mt-1 block text-xs text-(--nc-text-muted)">
            Use this address automatically next time.
          </span>
        </span>
      </label>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-(--nc-border) px-5 py-3 text-sm font-bold text-(--nc-text-secondary) transition hover:bg-(--nc-bg-hover)"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--nc-primary) px-5 py-3 text-sm font-extrabold text-[#071521] transition hover:brightness-110"
        >
          <Save size={16} />
          {initialAddress ? "Save changes" : "Save address"}
        </button>
      </div>
    </form>
  );
};

export default CheckoutAddressForm;
