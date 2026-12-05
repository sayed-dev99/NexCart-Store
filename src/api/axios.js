import axios from "axios";

// Read the API URL from the environment variables.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim();

// Fail early if the API URL is missing.
if (!API_BASE_URL) {
  throw new Error(
    "Missing VITE_API_BASE_URL. Please configure it in your .env.local file.",
  );
}

/**
 * Central Axios instance for all NexCart API requests.
 *
 * Authentication:
 * - Uses HttpOnly cookies as the primary mechanism.
 * - Does not store JWTs in localStorage or sessionStorage.
 * - Sends cookies with cross-origin requests when permitted
 *   by the browser and backend configuration.
 */
export const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
