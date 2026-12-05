import {
  getStoredAddresses,
  initializeUserAddresses,
  saveStoredAddresses,
} from "../utils/addressStorage";

const validateAddress = (address) => {
  const requiredFields = [
    "country",
    "city",
    "street",
    "building",
    "postalCode",
  ];

  for (const field of requiredFields) {
    if (!address[field]?.trim()) {
      throw new Error(`${field} is required.`);
    }
  }
};

const createAddressId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `addr_${crypto.randomUUID()}`;
  }

  return `addr_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
};

/**
 * Get addresses for one user.
 * Initializes them from the API only on the first visit.
 */
export const getUserAddresses = (userId, apiAddresses = []) => {
  return initializeUserAddresses(userId, apiAddresses);
};

/**
 * Add an address to the current user's local address book.
 */
export const addUserAddress = (userId, address) => {
  validateAddress(address);

  const addresses = getStoredAddresses(userId) ?? [];

  const newAddress = {
    id: createAddressId(),
    country: address.country.trim(),
    city: address.city.trim(),
    street: address.street.trim(),
    building: address.building.trim(),
    postalCode: address.postalCode.trim(),
    defaultAddress: addresses.length === 0 || Boolean(address.defaultAddress),
  };

  const nextAddresses = [
    ...addresses.map((item) => ({
      ...item,
      defaultAddress: newAddress.defaultAddress ? false : item.defaultAddress,
    })),
    newAddress,
  ];

  return saveStoredAddresses(userId, nextAddresses);
};

/**
 * Edit an existing address using its unique address ID.
 */
export const updateUserAddress = (userId, addressId, updates) => {
  validateAddress(updates);

  const addresses = getStoredAddresses(userId) ?? [];
  const addressExists = addresses.some((item) => item.id === addressId);

  if (!addressExists) {
    throw new Error("The address you're trying to edit could not be found.");
  }

  const makeDefault = Boolean(updates.defaultAddress);

  const nextAddresses = addresses.map((item) => {
    if (item.id !== addressId) {
      return {
        ...item,
        defaultAddress: makeDefault ? false : item.defaultAddress,
      };
    }

    return {
      ...item,
      country: updates.country.trim(),
      city: updates.city.trim(),
      street: updates.street.trim(),
      building: updates.building.trim(),
      postalCode: updates.postalCode.trim(),
      defaultAddress: makeDefault ? true : item.defaultAddress,
    };
  });

  return saveStoredAddresses(userId, nextAddresses);
};

/**
 * Delete an address.
 * If the deleted address was default, the first remaining address becomes default.
 */
export const deleteUserAddress = (userId, addressId) => {
  const addresses = getStoredAddresses(userId) ?? [];
  const addressToDelete = addresses.find((item) => item.id === addressId);

  if (!addressToDelete) {
    throw new Error("The address you're trying to delete could not be found.");
  }

  let nextAddresses = addresses.filter((item) => item.id !== addressId);

  if (addressToDelete.defaultAddress && nextAddresses.length > 0) {
    nextAddresses = nextAddresses.map((item, index) => ({
      ...item,
      defaultAddress: index === 0,
    }));
  }

  return saveStoredAddresses(userId, nextAddresses);
};

/**
 * Set an existing address as the default delivery address.
 */
export const setDefaultUserAddress = (userId, addressId) => {
  const addresses = getStoredAddresses(userId) ?? [];
  const addressExists = addresses.some((item) => item.id === addressId);

  if (!addressExists) {
    throw new Error("The selected address could not be found.");
  }

  const nextAddresses = addresses.map((item) => ({
    ...item,
    defaultAddress: item.id === addressId,
  }));

  return saveStoredAddresses(userId, nextAddresses);
};
