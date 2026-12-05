import { api } from "./axios";

/**
 * USERS SERVICE
 *
 * Handles customer profile-related API requests.
 */

/**
 * Update an existing user's profile.
 *
 * PATCH /users/:id
 *
 * Supported fields:
 * - username
 * - phone
 * - avatar
 *
 * @param {string} userId
 * @param {Object} profileData
 * @returns {Promise<Object>}
 */
export const updateUserProfile = async (userId, profileData) => {
  if (!userId) {
    throw new Error("User ID is required to update the profile.");
  }

  if (!profileData || typeof profileData !== "object" || Array.isArray(profileData)) {
    throw new TypeError("Profile data must be an object.");
  }

  const allowedFields = ["username", "phone", "avatar"];

  const payload = Object.fromEntries(
    Object.entries(profileData).filter(
      ([key, value]) => allowedFields.includes(key) && value !== undefined,
    ),
  );

  if (Object.keys(payload).length === 0) {
    throw new Error("Please provide at least one profile field to update.");
  }

  const response = await api.patch(
    `/users/${encodeURIComponent(userId)}`,
    payload,
  );

  return response.data;
};
