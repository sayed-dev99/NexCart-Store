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
import { AUTH_TOKEN_KEY } from "../api/axios";

const AuthContext = createContext(null);

const getResponseUser = (response) =>
  response?.user ?? response?.data?.user ?? response?.data?.data?.user ?? null;

const getResponseToken = (response) =>
  response?.token ??
  response?.data?.token ??
  response?.data?.data?.token ??
  null;

const clearStoredSession = () => {
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    const token = window.localStorage.getItem(AUTH_TOKEN_KEY);

    if (!token) {
      setUser(null);
      setIsLoading(false);
      return null;
    }

    setIsLoading(true);

    try {
      const response = await getCurrentUser();
      const authenticatedUser = getResponseUser(response);

      if (!authenticatedUser) {
        throw new Error("The server did not return the authenticated user.");
      }

      setUser(authenticatedUser);
      return authenticatedUser;
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        clearStoredSession();
        setUser(null);
      } else {
        // Keep the token so a temporary network failure does not log the
        // customer out. Protected requests can retry when the network returns.
        console.error("Unable to verify authentication:", error);
      }
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);
    const token = getResponseToken(response);
    const authenticatedUser = getResponseUser(response);

    if (!token) {
      throw new Error(
        "Login response did not contain a JWT token. Check the login API response.",
      );
    }

    if (!authenticatedUser) {
      throw new Error("Login response did not contain user information.");
    }

    window.localStorage.setItem(AUTH_TOKEN_KEY, token);
    setUser(authenticatedUser);

    return response;
  }, []);

  const updateProfile = useCallback(
    async (profileData) => {
      const userId = user?._id || user?.id;

      if (!userId) {
        throw new Error("You must be logged in to update your profile.");
      }

      const response = await updateUserProfile(userId, profileData);
      const updatedUser = getResponseUser(response);

      if (!updatedUser) {
        throw new Error(
          response.message || "The server did not return updated user data.",
        );
      }

      setUser(updatedUser);
      return { ...response, user: updatedUser };
    },
    [user],
  );

  const logout = useCallback(async () => {
    try {
      // The endpoint may be protected; the Axios interceptor attaches the JWT.
      await logoutRequest();
    } finally {
      clearStoredSession();
      setUser(null);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
      checkAuth,
      updateProfile,
    }),
    [user, isLoading, login, logout, checkAuth, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider.");
  }

  return context;
};
