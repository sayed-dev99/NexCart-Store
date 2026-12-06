const trimTrailingSlashes = (value) => value.replace(/\/+$/, "");

export const getProductShareUrl = (productId) => {
  if (!productId) return "";

  const configuredBaseUrl = import.meta.env.VITE_PUBLIC_APP_URL?.trim();
  const configuredBase = configuredBaseUrl
    ? trimTrailingSlashes(configuredBaseUrl)
    : `${window.location.origin}${trimTrailingSlashes(import.meta.env.BASE_URL || "/")}`;

  return `${configuredBase}/product/${encodeURIComponent(productId)}`;
};
