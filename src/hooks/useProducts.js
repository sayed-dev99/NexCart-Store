import { useCallback, useEffect, useState } from "react";

import { getProducts, searchProducts } from "../api/products";
import { MESSAGES } from "../constants/messages";

const INITIAL_PAGINATION = {
  totalProducts: 0,
  currentPage: 1,
  totalPages: 0,
};

const normalizeProductsResponse = (response) => {
  if (!response?.success) {
    throw new Error(response?.message || MESSAGES.PRODUCT.LOAD_FAILED);
  }

  return {
    products: Array.isArray(response.products)
      ? response.products.filter((product) => product.isActive !== false)
      : [],
    pagination: {
      totalProducts: Number(response.totalProducts) || 0,
      currentPage: Number(response.currentPage) || 1,
      totalPages: Number(response.totalPages) || 0,
    },
  };
};

const hasActiveFilters = ({
  name,
  search,
  category,
  subcategory,
  brand,
  tags,
  minPrice,
  maxPrice,
}) =>
  Boolean(
    name ||
    search ||
    category ||
    subcategory ||
    brand ||
    tags ||
    minPrice !== "" ||
    maxPrice !== "",
  );

export const useProducts = ({
  page = 1,
  limit = 12,
  name = "",
  search = "",
  category = "",
  subcategory = "",
  brand = "",
  tags = "",
  minPrice = "",
  maxPrice = "",
  sort = "",
  enabled = true,
} = {}) => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(INITIAL_PAGINATION);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const normalizedTags = Array.isArray(tags) ? tags.join(",") : tags;

  const queryKey = JSON.stringify([page, limit, name, search, category, subcategory, brand, normalizedTags, minPrice, maxPrice, sort, enabled, refreshKey]);
  const [previousQueryKey, setPreviousQueryKey] = useState(queryKey);
  if (queryKey !== previousQueryKey) {
    setPreviousQueryKey(queryKey);
    setIsLoading(enabled);
    setError(null);
  }

  const refetch = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let ignore = false;

    const fetchProducts = async () => {
      try {
        const params = {
          page,
          limit,
          name: name.trim(),
          search: search.trim(),
          category,
          subcategory,
          brand,
          tags: normalizedTags,
          minPrice,
          maxPrice,
          sort,
        };

        const response = hasActiveFilters(params) || sort === "popular"
          ? await searchProducts(params)
          : await getProducts({ page, limit, sort });

        const result = normalizeProductsResponse(response);

        if (ignore) return;

        setProducts(result.products);
        setPagination(result.pagination);
      } catch {
        if (ignore) return;

        setProducts([]);
        setPagination(INITIAL_PAGINATION);
        setError(MESSAGES.PRODUCT.LOAD_FAILED);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [
    page,
    limit,
    name,
    search,
    category,
    subcategory,
    brand,
    normalizedTags,
    minPrice,
    maxPrice,
    sort,
    enabled,
    refreshKey,
  ]);

  return {
    products,
    pagination,
    isLoading,
    error,
    refetch,
  };
};
