import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  login as loginRequest,
  logout as logoutRequest,
  getCurrentUser,
} from "../api/auth";

import { updateUserProfile } from "../api/users";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Check whether the customer has an active session.
   */
  const checkAuth = useCallback(async () => {
    try {
      const response = await getCurrentUser();

      setUser(response.user ?? response.data?.user ?? null);
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
      } else {
        console.error("Unable to verify authentication:", error);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Authenticate a customer.
   */
  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);

    const authenticatedUser = response.user ?? response.data?.user ?? null;

    if (!authenticatedUser) {
      throw new Error("Login succeeded but no user data was returned.");
    }

    setUser(authenticatedUser);

    return response;
  }, []);

  /**
   * Update the authenticated customer's profile.
   *
   * PATCH /users/:id
   *
   * Supported fields:
   * - username
   * - phone
   * - avatar
   */
  const updateProfile = useCallback(
    async (profileData) => {
      const userId = user?._id || user?.id;

      if (!userId) {
        throw new Error("You must be logged in to update your profile.");
      }

      const response = await updateUserProfile(userId, profileData);

      const updatedUser = response.user ?? response.data?.user ?? null;

      if (!updatedUser) {
        throw new Error(
          response.message || "The server did not return updated user data.",
        );
      }

      // Synchronize the authenticated user with the server response.
      setUser(updatedUser);

      return {
        ...response,
        user: updatedUser,
      };
    },
    [user],
  );

  /**
   * Log out the current customer.
   */
  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
    }
  }, []);

  // Check the existing session when the application starts.
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const isAuthenticated = Boolean(user);

  const contextValue = useMemo(
    () => ({
      user,
      isAuthenticated,
      isLoading,
      login,
      logout,
      checkAuth,
      updateProfile,
    }),
    [user, isAuthenticated, isLoading, login, logout, checkAuth, updateProfile],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
};
