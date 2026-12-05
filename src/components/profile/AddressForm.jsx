import { Save, X, HardDrive, LoaderCircle } from "lucide-react";

import ProfileField from "./ProfileField";

const AddressForm = ({
  values,
  onChange,
  isNew,
  onSubmit,
  onCancel,
  isSaving = false,
}) => {
  const fields = [
    { name: "country", label: "Country", required: true },
    { name: "city", label: "City", required: true },
    { name: "street", label: "Street", required: true },
    { name: "building", label: "Building", required: false },
    { name: "postalCode", label: "Postal code", required: false },
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <ProfileField
            key={field.name}
            label={field.label}
            name={field.name}
            value={values[field.name] || ""}
            onChange={onChange}
            required={field.required}
          />
        ))}
      </div>

      {/* Default address */}
      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-(--nc-text-secondary)">
        <input
          type="checkbox"
          name="defaultAddress"
          checked={Boolean(values.defaultAddress)}
          onChange={onChange}
          className="h-4 w-4 accent-(--nc-primary)"
        />
        Set as my default delivery address
      </label>

      {/* Storage notice */}
      <div className="flex items-start gap-2 rounded-lg border border-amber-400/15 bg-amber-400/5 p-3">
        <HardDrive size={15} className="mt-0.5 shrink-0 text-amber-400" />

        <p className="text-[10px] leading-5 text-(--nc-text-secondary)">
          {isNew
            ? "This address will be saved in this browser's LocalStorage."
            : "Your changes will be saved in this browser's LocalStorage. They will not update the server."}
        </p>
      </div>

      {/* Form actions */}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-lg border border-(--nc-border) px-4 py-2.5 text-xs font-bold text-(--nc-text-secondary) transition hover:bg-(--nc-bg-card) disabled:opacity-50"
        >
          <X size={14} />
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-lg bg-(--nc-primary) px-4 py-2.5 text-xs font-extrabold text-[#071521] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? (
            <>
              <LoaderCircle size={14} className="animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save size={14} />
              {isNew ? "Add address" : "Save changes"}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default AddressForm;
