import { useEffect, useState } from "react";
import { MapPin, Plus, X, Info, LoaderCircle } from "lucide-react";

import AddressCard from "./AddressCard";
import AddressForm from "./AddressForm";
import ConfirmWishlistAction from "../wishlist/ConfirmWishlistAction";

import {
  getUserAddresses,
  addUserAddress,
  updateUserAddress,
  deleteUserAddress,
  setDefaultUserAddress,
} from "../../services/addressService";

import { getStoredAddresses, normalizeAddresses } from "../../utils/addressStorage";

import { MESSAGES } from "../../constants/messages";
import { notify } from "../../utils/notifications";

const emptyAddress = {
  country: "",
  city: "",
  street: "",
  building: "",
  postalCode: "",
  defaultAddress: false,
};

const AddressSection = (props) => <AddressSectionContent key={props.userId || "anonymous"} {...props} />;
const AddressSectionContent = ({ addresses = [], userId }) => {
  const [initial] = useState(() => {
    try { return { addresses: userId ? (getStoredAddresses(userId) ?? normalizeAddresses(addresses)) : [], error: null }; }
    catch (error) { return { addresses: [], error }; }
  });
  const [userAddresses, setUserAddresses] = useState(initial.addresses);
  const [editingId, setEditingId] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [formData, setFormData] = useState(emptyAddress);
  const isLoading = false;
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (initial.error) {
      notify.error(initial.error.message || MESSAGES.ADDRESS.STORAGE_FAILED);
      return;
    }
    if (userId) {
      try { getUserAddresses(userId, initial.addresses); }
      catch (error) { notify.error(error.message || MESSAGES.ADDRESS.STORAGE_FAILED); }
    }
  }, [initial, userId]);

  const openNew = () => {
    setFormData({
      ...emptyAddress,
      defaultAddress: userAddresses.length === 0,
    });

    setEditingId("new");
  };

  const openEdit = (address) => {
    setFormData({
      ...address,
      defaultAddress: Boolean(address.defaultAddress),
    });

    setEditingId(address.id);
  };

  const closeForm = () => {
    setEditingId(null);
    setFormData(emptyAddress);
  };

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const saveAddress = (event) => {
    event.preventDefault();

    if (!userId || isSaving) return;

    setIsSaving(true);

    try {
      let updatedAddresses;

      if (editingId === "new") {
        updatedAddresses = addUserAddress(userId, formData);

        notify.success(MESSAGES.ADDRESS.ADD_SUCCESS);
      } else {
        updatedAddresses = updateUserAddress(userId, editingId, formData);

        notify.success(MESSAGES.ADDRESS.UPDATE_SUCCESS);
      }

      setUserAddresses(updatedAddresses);
      closeForm();
    } catch (error) {
      console.error("Address save failed:", error);

      notify.error(error.message || MESSAGES.ADDRESS.STORAGE_FAILED);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (addressId) => {
    if (!userId) return;

    try {
      const updatedAddresses = deleteUserAddress(userId, addressId);

      setUserAddresses(updatedAddresses);

      if (editingId === addressId) {
        closeForm();
      }

      notify.warning(MESSAGES.ADDRESS.DELETE_SUCCESS);
    } catch (error) {
      console.error("Address deletion failed:", error);

      notify.error(error.message || MESSAGES.ADDRESS.DELETE_FAILED);
    }
  };

  const handleSetDefault = (addressId) => {
    if (!userId) return;

    try {
      const updatedAddresses = setDefaultUserAddress(userId, addressId);

      setUserAddresses(updatedAddresses);

      notify.success(MESSAGES.ADDRESS.DEFAULT_SUCCESS);
    } catch (error) {
      console.error("Default address update failed:", error);

      notify.error(error.message || MESSAGES.ADDRESS.DEFAULT_FAILED);
    }
  };

  if (!userId) {
    return (
      <section
        id="delivery-addresses"
        className="rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6"
      >
        <p className="text-sm text-(--nc-text-secondary)">
          Sign in to manage your delivery addresses.
        </p>
      </section>
    );
  }

  return (
    <section
      id="delivery-addresses"
      className="scroll-mt-24 rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6"
    >
      {/* Section heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--nc-primary-soft) text-(--nc-primary)">
            <MapPin size={19} />
          </span>

          <div>
            <h2 className="font-extrabold text-(--nc-text-primary)">
              Delivery addresses
            </h2>

            <p className="mt-0.5 text-xs text-(--nc-text-muted)">
              Choose where your orders should arrive
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNew}
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-lg bg-(--nc-primary-soft) px-3 py-2 text-xs font-extrabold text-(--nc-primary) transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={15} />
          Add address
        </button>
      </div>

      {/* LocalStorage information */}
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-[var(--nc-profile-warning-border)] bg-[var(--nc-profile-warning-bg)] p-3">
        <Info size={17} className="mt-0.5 shrink-0 text-[var(--nc-profile-warning-text)]" />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-extrabold text-[var(--nc-profile-warning-text)]">
              Temporary local address management
            </p>

            <span className="rounded-full border border-[var(--nc-profile-warning-border)] bg-[var(--nc-profile-warning-bg)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--nc-profile-warning-text)]">
              LocalStorage
            </span>
          </div>

          <p className="mt-1 text-[11px] leading-5 text-(--nc-text-secondary)">
            Your addresses are stored in this browser and linked to your
            customer ID. Changes are not synchronized with the server or other
            devices yet.
          </p>
        </div>
      </div>

      {/* Address list */}
      {isLoading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-(--nc-border) py-10 text-sm text-(--nc-text-secondary)">
          <LoaderCircle size={18} className="animate-spin" />
          Loading your addresses...
        </div>
      ) : userAddresses.length === 0 ? (
        <div className="rounded-xl border border-dashed border-(--nc-border) px-4 py-9 text-center">
          <MapPin
            size={27}
            className="mx-auto mb-2 text-(--nc-text-muted)"
          />

          <p className="text-sm font-bold text-(--nc-text-primary)">
            No saved addresses yet
          </p>

          <p className="mt-1 text-xs text-(--nc-text-muted)">
            Add your first delivery address for a quicker checkout.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {userAddresses.map((address, index) => (
            <AddressCard
              key={address.id}
              address={address}
              index={index}
              onEdit={() => openEdit(address)}
              onDelete={() => setPendingDelete(address)}
              onSetDefault={() => handleSetDefault(address.id)}
            />
          ))}
        </div>
      )}

      {pendingDelete && (
        <ConfirmWishlistAction
          title="Remove delivery address?"
          message={`Are you sure you want to remove this address in ${pendingDelete.city}, ${pendingDelete.country}? This action cannot be undone.`}
          busy={false}
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            handleDelete(pendingDelete.id);
            setPendingDelete(null);
          }}
        />
      )}

      {/* Add/Edit form */}
      {editingId !== null && (
        <div className="mt-5 rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-(--nc-text-primary)">
              {editingId === "new"
                ? "Add a delivery address"
                : "Update delivery address"}
            </h3>

            <button
              type="button"
              onClick={closeForm}
              aria-label="Close address form"
              className="text-(--nc-text-muted) transition hover:text-rose-400"
            >
              <X size={18} />
            </button>
          </div>

          <AddressForm
            values={formData}
            onChange={updateField}
            isNew={editingId === "new"}
            onSubmit={saveAddress}
            onCancel={closeForm}
            isSaving={isSaving}
          />
        </div>
      )}
    </section>
  );
};

export default AddressSection;
