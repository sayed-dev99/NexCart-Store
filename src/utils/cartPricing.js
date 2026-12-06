export const TAX_RATE = 0.14;

export const calculateCartPricing = ({
  subtotal = 0,
  discountAmount = 0,
  total,
}) => {
  const safeSubtotal = Math.max(0, Number(subtotal) || 0);
  const safeDiscount = Math.max(0, Number(discountAmount) || 0);

  // The API total is the source of truth for the discounted amount.
  // Fallback is useful if the API doesn't provide total.
  const taxableAmount =
    total !== undefined && total !== null && Number.isFinite(Number(total))
      ? Math.max(0, Number(total))
      : Math.max(0, safeSubtotal - safeDiscount);

  const taxAmount = Number((taxableAmount * TAX_RATE).toFixed(2));
  const estimatedTotal = Number((taxableAmount + taxAmount).toFixed(2));

  return {
    subtotal: safeSubtotal,
    discountAmount: safeDiscount,
    taxableAmount,
    taxRate: TAX_RATE,
    taxAmount,
    estimatedTotal,
  };
};
