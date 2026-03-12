import type { CartItem, CartResponse } from '@/types/cart';
import cartData from '@/data/cartData.json';

export async function getCartData({
  simulateFailure = false,
  latencyMs = 600
}: {
  simulateFailure?: boolean;
  latencyMs?: number;
} = {}): Promise<CartResponse> {
  await new Promise((resolve) => setTimeout(resolve, Math.max(0, latencyMs)));

  if (simulateFailure) {
    throw new Error('Failed to fetch cart data');
  }

  return {
    cartItems: cartData.cartItems.map((item) => ({
      ...item,
      quantity: Math.max(0, item.quantity)
    })) as CartItem[],
    shipping_fee: Math.max(0, cartData.shipping_fee),
    discount_applied: Math.max(0, cartData.discount_applied)
  };
}
