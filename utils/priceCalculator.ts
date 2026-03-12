import type { CartItem, CartTotals } from '@/types/cart';

function normalizeNumber(value: number): number {
  if (!Number.isFinite(value)) {
    throw new Error('Invalid numeric value');
  }

  return value;
}

export function calculateCartTotals(
  cartItems: CartItem[],
  shippingFee: number,
  discountApplied: number
): CartTotals {
  const safeShipping = normalizeNumber(shippingFee);
  const safeDiscount = normalizeNumber(discountApplied);

  if (safeShipping < 0 || safeDiscount < 0) {
    throw new Error('Negative totals are not allowed');
  }

  const subtotal = cartItems.reduce((sum, item) => {
    const quantity = Math.max(0, normalizeNumber(item.quantity));
    const price = Math.max(0, normalizeNumber(item.product_price));
    return sum + price * quantity;
  }, 0);

  const grandTotal = Math.max(0, subtotal + safeShipping - safeDiscount);

  return {
    subtotal,
    shippingFee: safeShipping,
    discountApplied: safeDiscount,
    grandTotal
  };
}
