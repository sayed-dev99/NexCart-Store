import { api } from "./axios";

const requireObject = (value, name) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(`${name} must be an object.`);
  }
};

/**
 * AUTHENTICATION SERVICE
 *
 * Handles all authentication-related API requests.
 * Authentication state is managed separately by AuthContext.
 */

/**
 * Login an existing customer.
 *
 * POST /auth/login
 *
 * @param {Object} credentials
 * @param {string} credentials.email
 * @param {string} credentials.password
 */
export const login = async (credentials) => {
  requireObject(credentials, "Login credentials");

  const response = await api.post("/auth/login", credentials);

  return response.data;
};

/**
 * Logout the current customer.
 *
 * POST /auth/logout
 */
export const logout = async () => {
  const response = await api.post("/auth/logout");

  return response.data;
};

/**
 * Retrieve the currently authenticated customer.
 *
 * GET /auth/me
 */
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

/**
 * Send registration OTP to the customer's email.
 *
 * POST /auth/register/send-otp
 *
 * @param {Object} registrationData
 * @param {string} registrationData.username
 * @param {string} registrationData.email
 * @param {string} registrationData.password
 * @param {string} [registrationData.phone]
 */
export const sendRegistrationOtp = async (registrationData) => {
  requireObject(registrationData, "Registration data");

  const response = await api.post("/auth/register/send-otp", registrationData);

  return response.data;
};

/**
 * Verify registration OTP and create the customer account.
 *
 * POST /auth/register/verify-otp
 *
 * @param {Object} verificationData
 * @param {string} verificationData.email
 * @param {string} verificationData.otp
 */
export const verifyRegistrationOtp = async (verificationData) => {
  requireObject(verificationData, "Registration verification data");

  const response = await api.post(
    "/auth/register/verify-otp",
    verificationData,
  );

  return response.data;
};

/**
 * Send password-reset OTP to the customer's email.
 *
 * POST /auth/forgot-password/send-otp
 *
 * @param {Object} data
 * @param {string} data.email
 */
export const sendPasswordResetOtp = async (data) => {
  requireObject(data, "Password reset data");

  const response = await api.post("/auth/forgot-password/send-otp", data);

  return response.data;
};

/**
 * Verify password-reset OTP and update the password.
 *
 * POST /auth/forgot-password/verify-otp
 *
 * @param {Object} resetData
 * @param {string} resetData.email
 * @param {string} resetData.otp
 * @param {string} resetData.newPassword
 */
export const resetPassword = async (resetData) => {
  requireObject(resetData, "Password reset verification data");

  const response = await api.post(
    "/auth/forgot-password/verify-otp",
    resetData,
  );

  return response.data;
};
