export const MESSAGES = {
  // General
  GENERAL: {
    SUCCESS: "Operation completed successfully.",
    ERROR: "Something went wrong. Please try again.",
    NETWORK_ERROR:
      "Unable to connect to the server. Check your internet connection.",
    UNEXPECTED_ERROR: "An unexpected error occurred.",
    LOADING: "Please wait...",
    REQUEST_CANCELLED: "The request was cancelled.",
  },

  // Authentication
  AUTH: {
    LOGIN_SUCCESS: "Welcome back! You are now logged in.",
    LOGIN_REQUIRED: "Please log in to continue.",
    LOGIN_FAILED: "Login failed. Please check your credentials.",
    LOGOUT_SUCCESS: "You have been logged out successfully.",
    LOGOUT_FAILED: "Unable to log out. Please try again.",
    REGISTER_SUCCESS: "Your account has been created successfully.",
    REGISTER_FAILED: "We couldn't create your account.",
    PASSWORD_RESET_SUCCESS: "Your password has been reset successfully.",
    PASSWORD_RESET_FAILED: "Unable to reset your password.",
    SESSION_EXPIRED: "Your session has expired. Please log in again.",
    UNAUTHORIZED: "You are not authorized to access this resource.",
    FORBIDDEN: "You do not have permission to perform this action.",
    ACCOUNT_LOCKED: "Your account has been locked. Please contact support.",
    ACCOUNT_DISABLED: "Your account has been disabled. Please contact support.",
    INVALID_CREDENTIALS: "Invalid email or password.",
    INVALID_TOKEN: "The provided token is invalid or has expired.",
    TOKEN_EXPIRED: "Your session has expired. Please log in again.",
    PASSWORD_RESET_LINK_SENT:
      "A password reset link has been sent to your email address.",
    PASSWORD_RESET_LINK_FAILED:
      "Unable to send the password reset link. Please try again.",
    EMAIL_VERIFICATION_REQUIRED:
      "Please verify your email address to continue.",
    EMAIL_VERIFICATION_SUCCESS:
      "Your email address has been verified successfully.",
    EMAIL_VERIFICATION_FAILED: "Unable to verify your email address.",
    ACCOUNT_NOT_FOUND: "No account found with the provided email address.",
    ACCOUNT_ALREADY_EXISTS:
      "An account with this email address already exists.",
    INVALID_PASSWORD: "The provided password is incorrect.",
    PASSWORD_TOO_WEAK:
      "Your password is too weak. Please choose a stronger password.",
    PASSWORD_TOO_SHORT: "Your password must be at least 8 characters long.",
    PASSWORD_TOO_LONG: "Your password must not exceed 128 characters.",
    PASSWORD_MISSING_UPPERCASE:
      "Your password must contain at least one uppercase letter.",
    PASSWORD_MISSING_LOWERCASE:
      "Your password must contain at least one lowercase letter.",
    PASSWORD_MISSING_NUMBER: "Your password must contain at least one number.",
    PASSWORD_MISSING_SPECIAL:
      "Your password must contain at least one special character.",
    PASSWORDS_DO_NOT_MATCH: "The passwords do not match.",
    INVALID_EMAIL_FORMAT: "Please enter a valid email address.",
    INVALID_PHONE_FORMAT: "Please enter a valid phone number.",
    INVALID_USERNAME_FORMAT:
      "Username can only contain letters, numbers, and underscores.",
    USERNAME_TOO_SHORT: "Username must be at least 3 characters long.",
    USERNAME_TOO_LONG: "Username must not exceed 30 characters.",
    USERNAME_ALREADY_TAKEN:
      "This username  is already taken. Please choose another.",
    ACCOUNT_DEACTIVATED:
      "Your account has been deactivated. Please contact support.",
    ACCOUNT_SUSPENDED:
      "Your account has been suspended. Please contact support.",
    ACCOUNT_PENDING_VERIFICATION:
      "Your account is pending verification. Please check your email.",
    ACCOUNT_VERIFIED: "Your account has been verified successfully.",
    ACCOUNT_NOT_VERIFIED:
      "Your account is not verified. Please check your email.",
    ACCOUNT_VERIFICATION_LINK_SENT:
      "A verification link has been sent to your email address.",
    ACCOUNT_VERIFICATION_LINK_FAILED:
      "Unable to send the verification link. Please try again.",
  },

  // Profile
  PROFILE: {
    UPDATE_SUCCESS: "Your profile has been updated successfully.",
    UPDATE_FAILED: "We couldn't update your profile.",
    AVATAR_SUCCESS: "Your profile picture has been updated.",
    AVATAR_FAILED: "We couldn't update your profile picture.",
    PASSWORD_CHANGE_SUCCESS: "Your password has been changed successfully.",
    PASSWORD_CHANGE_FAILED: "We couldn't change your password.",
    EMAIL_CHANGE_SUCCESS: "Your email address has been updated successfully.",
    EMAIL_CHANGE_FAILED: "We couldn't update your email address.",
    PHONE_CHANGE_SUCCESS: "Your phone number has been updated successfully.",
    PHONE_CHANGE_FAILED: "We couldn't update your phone number.",
    PROFILE_NOT_FOUND: "Your profile could not be found.",
    PROFILE_LOAD_FAILED: "Unable to load your profile. Please try again.",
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
    STORAGE_LIMIT:
      "You have reached the maximum number of saved addresses in this browser.",
    STORAGE_CLEAR_SUCCESS:
      "All saved addresses have been cleared from this browser's LocalStorage.",
    STORAGE_CLEAR_FAILED:
      "We couldn't clear your saved addresses from this browser's LocalStorage.",
  },

  // Products
  PRODUCT: {
    LOAD_SUCCESS: "Products loaded successfully.",
    LOAD_FAILED: "We couldn't load the products. Please try again.",
    SEARCH_FAILED: "Product search failed. Please try again.",
    NOT_FOUND: "This product could not be found.",
    OUT_OF_STOCK: "This product is currently out of stock.",
    UNAVAILABLE: "This product is currently unavailable.",
    EMPTY: "No products are available right now.",
    NO_SEARCH_RESULTS: "No products match your search.",
    FILTER_EMPTY: "No products match your selected filters.",
  },

  // Shop
  SHOP: {
    SEARCH_REQUIRED: "Please enter a product name to search.",
    FILTER_SUCCESS: "Products filtered successfully.",
    FILTER_RESET: "All filters have been cleared.",
    SORT_UPDATED: "Products have been sorted.",
  },

  // Cart
  CART: {
    ADD_SUCCESS: "Product added to your cart.",
    ADD_FAILED: "Unable to add this product to your cart.",
    REMOVE_SUCCESS: "Product removed from your cart.",
    UPDATE_SUCCESS: "Cart updated successfully.",
    EMPTY: "Your cart is currently empty.",
    LOAD_FAILED: "Unable to load your cart.",
    UPDATE_FAILED: "Unable to update your cart.",
    REMOVE_FAILED: "Unable to remove this product from your cart.",
    COUPON_SUCCESS: "Coupon applied successfully.",
    COUPON_REMOVED: "Coupon removed successfully.",
    COUPON_FAILED: "Unable to apply or remove the coupon.",
    CLEAR_SUCCESS: "Your cart has been cleared.",
    CLEAR_FAILED: "Unable to clear your cart.",
    OUT_OF_STOCK: "This product is currently out of stock.",
  },

  // Wishlist
  WISHLIST: {
    ADD_SUCCESS: "Product added to your wishlist.",
    ADD_FAILED: "Unable to add this product to your wishlist.",
    REMOVE_SUCCESS: "Product removed from your wishlist.",
    REMOVE_FAILED: "Unable to remove this product from your wishlist.",
    LOAD_FAILED: "Unable to load your wishlist.",
    UPDATE_FAILED: "Unable to update your wishlist.",
    CLEAR_SUCCESS: "Your wishlist has been cleared.",
  },

  SHARE: {
    LINK_COPIED: "Product link copied to your clipboard.",
    LINK_COPY_FAILED: "Unable to copy the product link.",
    SHARING_FAILED: "Unable to share this product right now.",
  },

  // Orders
  ORDER: {
    PLACE_SUCCESS: "Your order has been placed successfully!",
    PLACE_FAILED: "We couldn't place your order.",
    CANCEL_SUCCESS: "Your order has been cancelled.",
    CANCEL_FAILED: "Unable to cancel your order.",
    LOAD_FAILED: "Unable to load your orders. Please try again.",
    DETAILS_LOAD_FAILED: "Unable to load order details. Please try again.",
    NOT_FOUND: "This order could not be found.",
    ALREADY_CANCELLED: "This order has already been cancelled.",
    CANCELLATION_NOT_ALLOWED: "This order cannot be cancelled at this stage.",
    CANCELLATION_FORBIDDEN:
      "You are not allowed to cancel this order. Please contact support.",
    CANCELLATION_PENDING:
      "Your cancellation request is being processed. Please wait for confirmation.",
    CANCELLATION_SUCCESS:
      "Your cancellation request has been submitted successfully.",
    CANCELLATION_FAILED:
      "We couldn't process your cancellation request. Please try again.",
  },

  // Validation
  VALIDATION: {
    REQUIRED: "Please fill in all required fields.",
    INVALID_EMAIL: "Please enter a valid email address.",
    INVALID_PHONE: "Please enter a valid phone number.",
    PASSWORD_MISMATCH: "Passwords do not match.",
    INVALID_PRICE_RANGE: "Please enter a valid price range.",
    INVALID_QUANTITY: "Please enter a valid quantity.",
  },

  // Reviewss
  REVIEW: {
    LOAD_FAILED: "Unable to load product reviews.",
    SUBMIT_SUCCESS: "Your review has been submitted successfully!",
    SUBMIT_FAILED: "Unable to submit your review.",
    ALREADY_REVIEWED: "You have already reviewed this product.",
    LOGIN_REQUIRED: "Please log in to write a review.",
    PRODUCT_NOT_FOUND: "This product could not be found.",
    COMMENT_REQUIRED: "Please write a comment.",
    RATING_REQUIRED: "Please select a star rating.",
    DELETE_SUCCESS: "Your review has been deleted.",
    DELETE_FAILED: "Unable to delete your review.",
    DELETE_FORBIDDEN: "You are not allowed to delete this review.",
  },
};
