import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "react-toastify";

import {
  getMyCart,
  addCartItem,
  updateCartItemQuantity,
  removeCartItem,
  applyCartCoupon,
  removeCartCoupon,
  clearCart as clearCartRequest,
} from "../api/cart";
import { useAuth } from "../hooks/useAuth";
import { MESSAGES } from "../constants/messages";

import { CartContext } from "./CartContextValue";

const EMPTY_CART = {
  items: [],
  itemCount: 0,
  subtotal: 0,
  discountAmount: 0,
  total: 0,
  coupon: null,
};

const unwrapCart = (response) =>
  response?.cart ?? response?.data?.cart ?? response?.data ?? response;

const normalizeCart = (response) => {
  const payload = unwrapCart(response);
  const items = Array.isArray(payload?.items) ? payload.items : [];
  const itemCount = Number.isFinite(Number(payload?.itemCount))
    ? Number(payload.itemCount)
    : items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);

  return {
    items,
    itemCount,
    subtotal: Number(payload?.subtotal) || 0,
    discountAmount: Number(payload?.discountAmount) || 0,
    total: Number(payload?.total) || 0,
    coupon: payload?.coupon ?? null,
  };
};

const errorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

export const CartProvider = ({ children }) => {
  const { user, isLoading } = useAuth();
  const session = isLoading ? "loading" : user?._id || user?.id || user?.email || "anonymous";
  return <CartSessionProvider key={session}>{children}</CartSessionProvider>;
};

const CartSessionProvider = ({ children }) => {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [cart, setCart] = useState(EMPTY_CART);
  const [isLoading, setIsLoading] = useState(isAuthenticated && !isAuthLoading);
  const [error, setError] = useState(null);
  const [pendingProductIds, setPendingProductIds] = useState([]);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      setError(null);
      return EMPTY_CART;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getMyCart();
      const nextCart = normalizeCart(response);
      setCart(nextCart);
      return nextCart;
    } catch (requestError) {
      setError(errorMessage(requestError, MESSAGES.CART.LOAD_FAILED));
      throw requestError;
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthLoading || !isAuthenticated) return undefined;
    let active = true;
    getMyCart().then((response) => {
      if (active) setCart(normalizeCart(response));
    }).catch((requestError) => {
      if (active) setError(errorMessage(requestError, MESSAGES.CART.LOAD_FAILED));
    }).finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [isAuthenticated, isAuthLoading]);

  const markPending = (productId, pending) => {
    const id = String(productId);
    setPendingProductIds((current) =>
      pending
        ? current.includes(id)
          ? current
          : [...current, id]
        : current.filter((item) => item !== id),
    );
  };

  const syncFromResponse = useCallback(
    async (response) => {
      const payload = unwrapCart(response);
      if (Array.isArray(payload?.items) || payload?.itemCount !== undefined) {
        setCart(normalizeCart(response));
      } else {
        await refreshCart();
      }
      return response;
    },
    [refreshCart],
  );

  const addToCart = useCallback(
    async (productOrId, quantity = 1) => {
      const productId =
        typeof productOrId === "object"
          ? (productOrId?._id ?? productOrId?.id)
          : productOrId;

      if (!isAuthenticated) {
        toast.info(MESSAGES.AUTH.LOGIN_REQUIRED);
        return false;
      }

      if (!productId) return false;

      if (typeof productOrId === "object" && Number(productOrId.stock) <= 0) {
        toast.error(MESSAGES.CART.OUT_OF_STOCK);
        return false;
      }

      markPending(productId, true);
      try {
        const response = await addCartItem({ productId, quantity });
        await syncFromResponse(response);
        toast.success(MESSAGES.CART.ADD_SUCCESS);
        return true;
      } catch (requestError) {
        toast.error(errorMessage(requestError, MESSAGES.CART.ADD_FAILED));
        return false;
      } finally {
        markPending(productId, false);
      }
    },
    [isAuthenticated, syncFromResponse],
  );

  const updateQuantity = useCallback(
    async (productId, quantity) => {
      try {
        const response = await updateCartItemQuantity({ productId, quantity });
        await syncFromResponse(response);
        toast.success(MESSAGES.CART.UPDATE_SUCCESS);
        return true;
      } catch (requestError) {
        toast.error(errorMessage(requestError, MESSAGES.CART.UPDATE_FAILED));
        return false;
      }
    },
    [syncFromResponse],
  );

  const removeFromCart = useCallback(
    async (productId, { silent = false } = {}) => {
      try {
        const response = await removeCartItem(productId);
        await syncFromResponse(response);

        if (!silent) {
          toast.success(MESSAGES.CART.REMOVE_SUCCESS);
        }

        return true;
      } catch (requestError) {
        toast.error(errorMessage(requestError, MESSAGES.CART.REMOVE_FAILED));
        return false;
      }
    },
    [syncFromResponse],
  );
  const applyCoupon = useCallback(
    async (code) => {
      try {
        const response = await applyCartCoupon({ code });
        await syncFromResponse(response);
        toast.success(response?.message || MESSAGES.CART.COUPON_SUCCESS);
        return true;
      } catch (requestError) {
        toast.error(errorMessage(requestError, MESSAGES.CART.COUPON_FAILED));
        return false;
      }
    },
    [syncFromResponse],
  );

  const removeCoupon = useCallback(async () => {
    try {
      const response = await removeCartCoupon();
      await syncFromResponse(response);
      toast.success(MESSAGES.CART.COUPON_REMOVED);
      return true;
    } catch (requestError) {
      toast.error(errorMessage(requestError, MESSAGES.CART.COUPON_FAILED));
      return false;
    }
  }, [syncFromResponse]);

  const clearCart = useCallback(async () => {
    try {
      await clearCartRequest();
      setCart(EMPTY_CART);
      toast.success(MESSAGES.CART.CLEAR_SUCCESS);
      return true;
    } catch (requestError) {
      toast.error(errorMessage(requestError, MESSAGES.CART.CLEAR_FAILED));
      return false;
    }
  }, []);

  const value = useMemo(
    () => ({
      cart,
      items: cart.items,
      itemCount: cart.itemCount,
      subtotal: cart.subtotal,
      discountAmount: cart.discountAmount,
      total: cart.total,
      coupon: cart.coupon,
      isLoading,
      error,
      pendingProductIds,
      refreshCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      applyCoupon,
      removeCoupon,
      clearCart,
    }),
    [
      cart,
      isLoading,
      error,
      pendingProductIds,
      refreshCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      applyCoupon,
      removeCoupon,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
