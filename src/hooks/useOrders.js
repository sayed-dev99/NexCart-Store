import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

import { cancelMyOrder, getMyOrders } from "../api/orders";

import { MESSAGES } from "../constants/messages";

const PAGE_SIZE = 6;

const INITIAL_STATE = {
  orders: [],
  total: 0,
  currentPage: 1,
  totalPages: 1,
};

const useOrders = () => {
  const [data, setData] = useState(INITIAL_STATE);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const requestVersion = useRef(0);
  const queryKey = `${page}:${status}`;
  const [previousQueryKey, setPreviousQueryKey] = useState(queryKey);
  if (queryKey !== previousQueryKey) {
    setPreviousQueryKey(queryKey);
    setLoading(true);
    setError("");
  }

  const fetchOrders = useCallback(() => {
    const version = ++requestVersion.current;
    return getMyOrders({
        page,
        limit: PAGE_SIZE,
        ...(status !== "all" ? { status } : {}),
      }).then((response) => {
      if (version !== requestVersion.current) return;
      const orders = Array.isArray(response?.orders) ? response.orders : [];

      const total = Number(response?.total) || 0;
      const totalPages = Math.max(1, Number(response?.totalPages) || 1);

      setData({
        orders,
        total,
        currentPage: Number(response?.currentPage) || page,
        totalPages,
      });
    }).catch((err) => {
      if (version !== requestVersion.current) return;
      const message =
        err.response?.data?.message ||
        "We couldn't load your orders. Please try again.";

      setError(message);
      setData(INITIAL_STATE);
    }).finally(() => {
      if (version === requestVersion.current) setLoading(false);
    });
  }, [page, status]);

  useEffect(() => {
    fetchOrders();
    return () => { requestVersion.current += 1; };
  }, [fetchOrders]);

  const changeStatus = (nextStatus) => {
    setStatus(nextStatus);
    setPage(1);
  };

  const changePage = (nextPage) => {
    setPage(nextPage);
  };

  const cancelOrder = async (orderId) => {
    if (!orderId || cancellingId) return;

    setCancellingId(orderId);

    try {
      await cancelMyOrder(orderId);

      toast.success(MESSAGES.ORDER.CANCEL_SUCCESS);

      await fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || MESSAGES.ORDER.CANCEL_FAILED);
    } finally {
      setCancellingId(null);
    }
  };

  const retry = () => { setLoading(true); setError(""); return fetchOrders(); };

  return {
    orders: data.orders,
    total: data.total,
    currentPage: data.currentPage,
    totalPages: data.totalPages,
    status,
    loading,
    error,
    cancellingId,
    changeStatus,
    changePage,
    cancelOrder,
    retry,
  };
};

export default useOrders;
