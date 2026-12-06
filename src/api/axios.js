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
