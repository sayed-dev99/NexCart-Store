import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim();
export const AUTH_TOKEN_KEY = "nexcart-auth-token";

if (!API_BASE_URL) {
  throw new Error(
    "Missing VITE_API_BASE_URL. Please configure it in your .env.local file.",
  );
}

export const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  timeout: 15000,
  withCredentials: false,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Attach the JWT to every protected API request.
api.interceptors.request.use((config) => {
  const token = window.localStorage.getItem(AUTH_TOKEN_KEY);

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  } else if (config.headers?.Authorization) {
    delete config.headers.Authorization;
  }

  return config;
});

// Normalize API errors for consistent user-facing feedback.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    const status = error.response?.status;

    // End the current session when its JWT is rejected.
    const currentToken = window.localStorage.getItem(AUTH_TOKEN_KEY);
    const requestToken = error.config?.headers?.Authorization;
    const requestUrl = error.config?.url || "";

    if (
      status === 401 &&
      currentToken &&
      requestToken === `Bearer ${currentToken}` &&
      !requestUrl.includes("/auth/login")
    ) {
      window.localStorage.removeItem(AUTH_TOKEN_KEY);
      window.dispatchEvent(new Event("nexcart:session-expired"));
    }

    const data = error.response?.data;

    const backendMessage =
      typeof data?.message === "string" ? data.message : "";

    const validationErrors = Array.isArray(data?.errors)
      ? data.errors.filter((item) => typeof item === "string")
      : [];

    const technicalMessage = [
      backendMessage,
      ...validationErrors,
      error.message,
    ].join(" ");

    let message;

    if (/535-5\.7\.8|BadCredentials|gsmtp|EAUTH|SMTP/i.test(technicalMessage)) {
      message =
        "Email service is temporarily unavailable. Please try again later.";
    } else if (
      error.code === "ECONNABORTED" ||
      error.code === "ETIMEDOUT"
    ) {
      message = "The request timed out. Please try again.";
    } else if (!error.response && error.code === "ERR_NETWORK") {
      message =
        "Unable to connect. Please check your internet connection.";
    } else if (status === 401) {
      message = backendMessage || "Please sign in again.";
    } else if (status === 403) {
      message = "You do not have permission to perform this action.";
    } else if (status === 404) {
      message = backendMessage || "The requested resource was not found.";
    } else if (status === 429) {
      message = "Too many requests. Please try again later.";
    } else if (status >= 500) {
      message =
        "Something went wrong on the server. Please try again later.";
    } else if (status === 400 || status === 422) {
      message =
        validationErrors[0] ||
        backendMessage ||
        "Please check your information and try again.";
    } else {
      message =
        backendMessage ||
        error.message ||
        "Something went wrong. Please try again.";
    }

    error.message = message;

    if (error.response) {
      const responseData =
        data && typeof data === "object" && !Array.isArray(data)
          ? data
          : {};

      error.response.data = {
        ...responseData,
        message,
      };

      if (
        status >= 500 ||
        /535-5\.7\.8|BadCredentials|gsmtp|EAUTH|SMTP/i.test(technicalMessage)
      ) {
        delete error.response.data.errors;
      }
    }

    return Promise.reject(error);
  }
);
