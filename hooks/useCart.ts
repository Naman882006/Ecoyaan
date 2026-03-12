import { useMemo } from 'react';
import { useCheckout } from './useCheckout';
import { calculateCartTotals } from '@/utils/priceCalculator';

export function useCart() {
  const { state } = useCheckout();

  const totals = useMemo(() => {
    try {
      return calculateCartTotals(
        state.cart.cartItems,
        state.cart.shipping_fee,
        state.cart.discount_applied
      );
    } catch {
      return {
        subtotal: 0,
        shippingFee: 0,
        discountApplied: 0,
        grandTotal: 0
      };
    }
  }, [state.cart.cartItems, state.cart.discount_applied, state.cart.shipping_fee]);

  return {
    items: state.cart.cartItems,
    ...totals
  };
}
