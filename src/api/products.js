import { api } from "./axios";

const requireId = (value, name) => {
  if (!value) throw new Error(`${name} is required.`);
};

const cleanParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    ),
  );

/** Get the public, paginated product catalogue. GET /products */
export const getProducts = async (params = {}) => {
  const response = await api.get("/products", {
    params: cleanParams({
      page: params.page,
      limit: params.limit,
      category: params.category,
      brand: params.brand,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      search: params.search,
      sort: params.sort,
      featured: params.featured,
    }),
  });

  return response.data;
};

/** Search and filter the public product catalogue. GET /products/search */
export const searchProducts = async (params = {}) => {
  const response = await api.get("/products/search", {
    params: cleanParams({
      name: params.name,
      search: params.search,
      category: params.category,
      subcategory: params.subcategory,
      brand: params.brand,
      tags: params.tags,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      sort: params.sort,
      page: params.page,
      limit: params.limit,
    }),
  });

  return response.data;
};

/** Get one public product by ID. GET /products/:id */
export const getProductById = async (productId) => {
  requireId(productId, "Product ID");

  const response = await api.get(`/products/${encodeURIComponent(productId)}`);

  return response.data;
};
