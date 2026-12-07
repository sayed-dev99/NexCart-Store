const STORAGE_PREFIX = "nexcart-addresses";
const STORAGE_VERSION = 1;

const createAddressId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `addr_${crypto.randomUUID()}`;
  }

  return `addr_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
};

const getStorageKey = (userId) => {
  if (!userId || typeof userId !== "string") {
    throw new Error("A valid user ID is required for address storage.");
  }

  return `${STORAGE_PREFIX}-${userId}`;
};

export const normalizeAddresses = (addresses = []) => {
  if (!Array.isArray(addresses)) {
    throw new Error("Addresses must be provided as an array.");
  }

  let hasDefault = false;

  return addresses.map((address) => {
    const isDefault = Boolean(address.defaultAddress) && !hasDefault;

    if (isDefault) hasDefault = true;

    return {
      id: address.id || address._id || createAddressId(),
      country: address.country?.trim() || "",
      city: address.city?.trim() || "",
      street: address.street?.trim() || "",
      building: address.building?.trim() || "",
      postalCode: address.postalCode?.trim() || "",
      defaultAddress: isDefault,
    };
  });
};

/**
 * Read the current user's saved addresses.
 * Returns null when this user has never initialized local storage.
 */
export const getStoredAddresses = (userId) => {
  const key = getStorageKey(userId);
  const storedValue = localStorage.getItem(key);

  if (storedValue === null) return null;

  try {
    const parsed = JSON.parse(storedValue);

    if (!Array.isArray(parsed.addresses)) {
      throw new Error("Invalid address storage format.");
    }

    return normalizeAddresses(parsed.addresses);
  } catch (error) {
    console.error("Unable to read saved addresses:", error);
    throw new Error(
      "Your saved addresses could not be read. Please check your browser storage.",
      { cause: error },
    );
  }
};

/**
 * Initialize this user's address collection from the API.
 * This runs only if this user has no existing LocalStorage entry.
 */
export const initializeUserAddresses = (userId, apiAddresses = []) => {
  const existingAddresses = getStoredAddresses(userId);

  if (existingAddresses !== null) {
    return existingAddresses;
  }

  const normalizedAddresses = normalizeAddresses(apiAddresses);

  saveStoredAddresses(userId, normalizedAddresses);

  return normalizedAddresses;
};

/**
 * Persist the current user's complete address collection.
 */
export const saveStoredAddresses = (userId, addresses) => {
  const key = getStorageKey(userId);
  const normalizedAddresses = normalizeAddresses(addresses);

  const payload = {
    storageVersion: STORAGE_VERSION,
    userId,
    addresses: normalizedAddresses,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(key, JSON.stringify(payload));
    return normalizedAddresses;
  } catch (error) {
    console.error("Unable to save addresses:", error);
    throw new Error(
      "Your addresses could not be saved. Browser storage may be full or unavailable.",
      { cause: error },
    );
  }
};
