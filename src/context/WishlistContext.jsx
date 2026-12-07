/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { toast } from "react-toastify";

import {
  getMyWishlist,
  addToWishlist as addToWishlistRequest,
  removeFromWishlist as removeFromWishlistRequest,
  clearWishlist as clearWishlistRequest,
} from "../api/wishlist";

import { useAuth } from "../hooks/useAuth";
import { MESSAGES } from "../constants/messages";
import { getWishlistProductId } from "../utils/wishlist";

const WishlistContext = createContext(null);

const CLEAR_KEY = "__wishlist_clear__";

const unwrapWishlist = (response) => {
  let payload = response;

  // Support Axios-style and nested API response shapes.
  for (let index = 0; index < 3; index += 1) {
    if (payload?.wishlist) {
      payload = payload.wishlist;
      continue;
    }

    if (payload?.data) {
      payload = payload.data;
      continue;
    }

    break;
  }

  return payload;
};

const normalizeWishlist = (response) => {
  const payload = unwrapWishlist(response);

  const entries = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.products)
      ? payload.products
      : Array.isArray(payload?.items)
        ? payload.items
        : [];

  const uniqueProducts = new Map();

  entries.forEach((entry) => {
    const product = entry?.product ?? entry;
    const id = getWishlistProductId(product);

    if (!id || uniqueProducts.has(id)) return;

    // Keep the complete populated product when available.
    uniqueProducts.set(
      id,
      typeof product === "object" && product !== null ? product : { _id: id },
    );
  });

  return Array.from(uniqueProducts.values());
};

const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

export const WishlistProvider = ({ children }) => {
  const { user, isLoading } = useAuth();
  const session = isLoading ? "loading" : user?._id || user?.id || user?.email || "anonymous";
  return <WishlistSessionProvider key={session}>{children}</WishlistSessionProvider>;
};

const WishlistSessionProvider = ({ children }) => {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();


  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(isAuthenticated && !isAuthLoading);
  const [error, setError] = useState(null);
  const [pendingIds, setPendingIds] = useState([]);

  // Keep the latest state available to async callbacks.
  const productsRef = useRef([]);
  const pendingRef = useRef(new Set());
  const requestVersion = useRef(0);

  const updateProducts = useCallback((updater) => {
    const nextProducts =
      typeof updater === "function" ? updater(productsRef.current) : updater;

    productsRef.current = nextProducts;
    setProducts(nextProducts);
  }, []);

  const markPending = useCallback((id, pending) => {
    const nextPending = new Set(pendingRef.current);

    if (pending) {
      nextPending.add(id);
    } else {
      nextPending.delete(id);
    }

    pendingRef.current = nextPending;
    setPendingIds(Array.from(nextPending));
  }, []);

  const wishlistIds = useMemo(
    () => products.map(getWishlistProductId).filter(Boolean),
    [products],
  );

  const isWishlisted = useCallback(
    (productId) => {
      const id = getWishlistProductId(productId);
      return Boolean(id && wishlistIds.includes(id));
    },
    [wishlistIds],
  );

  const refreshWishlist = useCallback(async () => {
    const version = ++requestVersion.current;

    if (!isAuthenticated) {
      updateProducts([]);
      setError(null);
      setIsLoading(false);
      return [];
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getMyWishlist();
      const nextProducts = normalizeWishlist(response);

      // Ignore outdated responses.
      if (version !== requestVersion.current) {
        return productsRef.current;
      }

      updateProducts(nextProducts);
      return nextProducts;
    } catch (requestError) {
      if (version === requestVersion.current) {
        setError(getErrorMessage(requestError, MESSAGES.WISHLIST.LOAD_FAILED));
      }

      throw requestError;
    } finally {
      if (version === requestVersion.current) {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated, updateProducts]);

  useEffect(() => {
    if (isAuthLoading || !isAuthenticated) return undefined;
    const version = ++requestVersion.current;
    getMyWishlist().then((response) => {
      if (version === requestVersion.current) updateProducts(normalizeWishlist(response));
    }).catch((requestError) => {
      if (version === requestVersion.current) setError(getErrorMessage(requestError, MESSAGES.WISHLIST.LOAD_FAILED));
    }).finally(() => { if (version === requestVersion.current) setIsLoading(false); });
    return () => { requestVersion.current += 1; };
  }, [isAuthenticated, isAuthLoading, updateProducts]);

  const addToWishlist = useCallback(
    async (productOrId, { silent = false } = {}) => {
      if (!isAuthenticated) {
        toast.info(MESSAGES.AUTH.LOGIN_REQUIRED);
        return false;
      }

      const productId = getWishlistProductId(productOrId);

      if (!productId) return false;

      if (
        pendingRef.current.has(productId) ||
        pendingRef.current.has(CLEAR_KEY)
      ) {
        return false;
      }

      const alreadyAdded = productsRef.current.some(
        (item) => getWishlistProductId(item) === productId,
      );

      if (alreadyAdded) return true;

      const optimisticProduct =
        typeof productOrId === "object" && productOrId !== null
          ? (productOrId.product ?? productOrId)
          : { _id: productId };

      const requestVersionAtStart = requestVersion.current;

      markPending(productId, true);

      // Update immediately without waiting for the API.
      updateProducts((current) =>
        normalizeWishlist({
          products: [...current, optimisticProduct],
        }),
      );

      try {
        await addToWishlistRequest(productId);

        if (!silent) {
          toast.success(MESSAGES.WISHLIST.ADD_SUCCESS);
        }
        return true;
      } catch (requestError) {
        if (requestVersionAtStart === requestVersion.current) {
          updateProducts((current) =>
            current.filter((item) => getWishlistProductId(item) !== productId),
          );
        }

        toast.error(
          getErrorMessage(requestError, MESSAGES.WISHLIST.ADD_FAILED),
        );

        return false;
      } finally {
        markPending(productId, false);
      }
    },
    [isAuthenticated, markPending, updateProducts],
  );

  const removeFromWishlist = useCallback(
    async (productOrId) => {
      if (!isAuthenticated) {
        toast.info(MESSAGES.AUTH.LOGIN_REQUIRED);
        return false;
      }

      const productId = getWishlistProductId(productOrId);

      if (!productId) return false;

      if (
        pendingRef.current.has(productId) ||
        pendingRef.current.has(CLEAR_KEY)
      ) {
        return false;
      }

      const currentProducts = productsRef.current;
      const previousIndex = currentProducts.findIndex(
        (item) => getWishlistProductId(item) === productId,
      );

      const previousProduct =
        previousIndex >= 0 ? currentProducts[previousIndex] : null;

      const requestVersionAtStart = requestVersion.current;

      markPending(productId, true);

      // Remove immediately from every component using this context.
      updateProducts((current) =>
        current.filter((item) => getWishlistProductId(item) !== productId),
      );

      try {
        await removeFromWishlistRequest(productId);

        toast.success(MESSAGES.WISHLIST.REMOVE_SUCCESS);
        return true;
      } catch (requestError) {
        // Restore only this product, not an outdated full wishlist.
        if (
          requestVersionAtStart === requestVersion.current &&
          previousProduct
        ) {
          updateProducts((current) => {
            if (
              current.some((item) => getWishlistProductId(item) === productId)
            ) {
              return current;
            }

            const restored = [...current];
            restored.splice(
              Math.min(previousIndex, restored.length),
              0,
              previousProduct,
            );

            return restored;
          });
        }

        toast.error(
          getErrorMessage(requestError, MESSAGES.WISHLIST.REMOVE_FAILED),
        );

        return false;
      } finally {
        markPending(productId, false);
      }
    },
    [isAuthenticated, markPending, updateProducts],
  );

  const toggleWishlist = useCallback(
    async (product) => {
      const productId = getWishlistProductId(product);

      if (!productId || pendingRef.current.has(productId)) {
        return false;
      }

      const alreadyAdded = productsRef.current.some(
        (item) => getWishlistProductId(item) === productId,
      );

      return alreadyAdded
        ? removeFromWishlist(productId)
        : addToWishlist(product);
    },
    [addToWishlist, removeFromWishlist],
  );

  const clearWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      toast.info(MESSAGES.AUTH.LOGIN_REQUIRED);
      return false;
    }

    if (pendingRef.current.size > 0) return false;

    const previousProducts = productsRef.current;
    const requestVersionAtStart = requestVersion.current;

    markPending(CLEAR_KEY, true);
    updateProducts([]);

    try {
      await clearWishlistRequest();

      toast.success(MESSAGES.WISHLIST.CLEAR_SUCCESS);
      return true;
    } catch (requestError) {
      if (requestVersionAtStart === requestVersion.current) {
        updateProducts(previousProducts);
      }

      toast.error(
        getErrorMessage(requestError, MESSAGES.WISHLIST.UPDATE_FAILED),
      );

      return false;
    } finally {
      markPending(CLEAR_KEY, false);
    }
  }, [isAuthenticated, markPending, updateProducts]);

  const value = useMemo(
    () => ({
      products,
      wishlistIds,
      wishlistCount: wishlistIds.length,
      isWishlisted,
      isLoading,
      error,
      pendingIds,
      refreshWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
    }),
    [
      products,
      wishlistIds,
      isWishlisted,
      isLoading,
      error,
      pendingIds,
      refreshWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider.");
  }

  return context;
};
