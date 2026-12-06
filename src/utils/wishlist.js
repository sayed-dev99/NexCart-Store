export const getWishlistProductId = (entry) => {
  if (entry === null || entry === undefined) return null;

  // The API may return a product ID directly.
  if (typeof entry === "string" || typeof entry === "number") {
    const id = String(entry).trim();
    return id || null;
  }

  // Support populated and nested product objects.
  const product = entry.product ?? entry;

  if (typeof product === "string" || typeof product === "number") {
    const id = String(product).trim();
    return id || null;
  }

  const rawId =
    product?._id ??
    product?.id ??
    product?.productId ??
    entry?.productId ??
    entry?.product?._id;

  if (rawId === null || rawId === undefined) return null;

  const id = String(rawId).trim();
  return id || null;
};
