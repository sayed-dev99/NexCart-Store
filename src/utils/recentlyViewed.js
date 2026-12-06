const STORAGE_KEY = "nexcart-recently-viewed";
const MAX_ITEMS = 8;

export const getRecentlyViewed = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

export const saveRecentlyViewed = (product) => {
  if (!product?._id) return;

  const entry = {
    _id: String(product._id),
    name: product.name || "Product",
    image:
      product.images?.[0]?.url ||
      product.images?.[0] ||
      product.image ||
      "",
    price: Number(product.price) || 0,
    discountPrice: Number(product.discountPrice) || 0,
    viewedAt: Date.now(),
  };

  try {
    const next = [
      entry,
      ...getRecentlyViewed().filter((item) => item._id !== entry._id),
    ].slice(0, MAX_ITEMS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Recently viewed is an optional, device-local convenience.
  }
};
