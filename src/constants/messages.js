export const MESSAGES = {
  // General
  GENERAL: {
    SUCCESS: "Operation completed successfully.",
    ERROR: "Something went wrong. Please try again.",
    NETWORK_ERROR:
      "Unable to connect to the server. Check your internet connection.",
    UNEXPECTED_ERROR: "An unexpected error occurred.",
    LOADING: "Please wait...",
  },

  // Authentication
  AUTH: {
    LOGIN_SUCCESS: "Welcome back! You are now logged in.",
    LOGIN_FAILED: "Login failed. Please check your credentials.",
    LOGOUT_SUCCESS: "You have been logged out successfully.",
    REGISTER_SUCCESS: "Your account has been created successfully.",
    REGISTER_FAILED: "We couldn't create your account.",
    PASSWORD_RESET_SUCCESS: "Your password has been reset successfully.",
    PASSWORD_RESET_FAILED: "Unable to reset your password.",
    SESSION_EXPIRED: "Your session has expired. Please log in again.",
  },

  // Profile
  PROFILE: {
    UPDATE_SUCCESS: "Your profile has been updated successfully.",
    UPDATE_FAILED: "We couldn't update your profile.",
    AVATAR_SUCCESS: "Your profile picture has been updated.",
    AVATAR_FAILED: "We couldn't update your profile picture.",
  },

  // Addresses
  ADDRESS: {
    ADD_SUCCESS:
      "Address added successfully! Saved in this browser's LocalStorage.",
    ADD_FAILED: "We couldn't save your address.",
    UPDATE_SUCCESS:
      "Address updated successfully! Changes saved in LocalStorage.",
    UPDATE_FAILED: "We couldn't update your address.",
    DELETE_SUCCESS: "Address deleted from this browser's LocalStorage.",
    DELETE_FAILED: "We couldn't delete your address.",
    DEFAULT_SUCCESS: "Default delivery address updated locally.",
    DEFAULT_FAILED: "We couldn't update your default address.",
    NOT_FOUND: "The selected address could not be found.",
    INVALID: "Please complete all required address fields.",
    STORAGE_WARNING:
      "Your addresses are stored locally and are not synced with your account on the server.",
    STORAGE_FAILED:
      "Browser storage is unavailable. Your changes could not be saved.",
  },

  // Cart
  CART: {
    ADD_SUCCESS: "Product added to your cart.",
    ADD_FAILED: "Unable to add this product to your cart.",
    REMOVE_SUCCESS: "Product removed from your cart.",
    REMOVE_FAILED: "Unable to remove this product.",
    UPDATE_SUCCESS: "Cart updated successfully.",
    EMPTY: "Your cart is currently empty.",
  },

  // Wishlist
  WISHLIST: {
    ADD_SUCCESS: "Product added to your wishlist.",
    REMOVE_SUCCESS: "Product removed from your wishlist.",
    UPDATE_FAILED: "Unable to update your wishlist.",
  },

  // Orders
  ORDER: {
    PLACE_SUCCESS: "Your order has been placed successfully!",
    PLACE_FAILED: "We couldn't place your order.",
    CANCEL_SUCCESS: "Your order has been cancelled.",
    CANCEL_FAILED: "Unable to cancel your order.",
  },

  // Validation
  VALIDATION: {
    REQUIRED: "Please fill in all required fields.",
    INVALID_EMAIL: "Please enter a valid email address.",
    INVALID_PHONE: "Please enter a valid phone number.",
    PASSWORD_MISMATCH: "Passwords do not match.",
  },
};
