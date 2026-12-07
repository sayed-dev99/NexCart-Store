import {
  getStoredAddresses,
  initializeUserAddresses,
  saveStoredAddresses,
} from "./addressStorage";

export const getCheckoutUserId = (user) =>
  user?._id || user?.id || user?.userId || null;

export const loadCheckoutAddresses = (user) => {
  const userId = getCheckoutUserId(user);

  if (!userId) {
    throw new Error("We couldn't identify your account. Please sign in again.");
  }

  return (
    getStoredAddresses(userId) ??
    initializeUserAddresses(userId, user?.addresses ?? [])
  );
};

export const persistCheckoutAddresses = (user, addresses) => {
  const userId = getCheckoutUserId(user);

  if (!userId) {
    throw new Error("We couldn't identify your account. Please sign in again.");
  }

  return saveStoredAddresses(userId, addresses);
};

export const createCheckoutAddress = (values) => ({
  id: `addr_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
  country: values.country.trim(),
  city: values.city.trim(),
  street: values.street.trim(),
  building: values.building.trim(),
  postalCode: values.postalCode.trim(),
  defaultAddress: Boolean(values.defaultAddress),
});

export const validateCheckoutAddress = (address, user) => {
  const errors = {};

  if (!user?.username?.trim()) {
    errors.fullName = "Your profile name is missing.";
  }

  if (!user?.phone?.trim()) {
    errors.phone = "Add a phone number to your profile before checkout.";
  } else if (user.phone.trim().length < 7) {
    errors.phone = "Your phone number must be at least 7 characters. Please update your profile.";
  }

  if (!address?.country?.trim()) errors.country = "Country is required.";
  if (!address?.city?.trim()) errors.city = "City is required.";
  if (!address?.street?.trim()) errors.street = "Street address is required.";
  if (!address?.postalCode?.trim()) {
    errors.postalCode = "Postal code is required.";
  }

  return errors;
};

export const toOrderShippingAddress = (address, user) => ({
  fullName: user.username.trim(),
  phone: user.phone.trim(),
  country: address.country.trim(),
  city: address.city.trim(),
  address: [address.street, address.building].filter(Boolean).join(", "),
  postalCode: address.postalCode.trim(),
});
