// Keep successful cart additions across removal retries in the current page session.
export async function moveWishlistProduct({ product, addToCart, removeFromWishlist, addedIds }) {
  const id = String(product?._id || product?.id || "");
  if (!id) return "invalid";
  if (!addedIds.has(id)) {
    if (!(await addToCart(product, 1))) return "add-failed";
    addedIds.add(id);
  }
  if (!(await removeFromWishlist(id))) return "remove-failed";
  addedIds.delete(id);
  return "moved";
}
