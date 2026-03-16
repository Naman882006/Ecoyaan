'use client';

import { ReactNode, useMemo } from 'react';
import type { CartResponse } from '@/types/cart';
import { calculateCartTotals } from '@/utils/priceCalculator';
import { formatCurrency } from '@/utils/formatCurrency';

export function OrderSummary({ cart, action }: { cart: CartResponse; action?: ReactNode }) {
  const summary = useMemo(() => {
    try {
      return {
        totals: calculateCartTotals(cart.cartItems, cart.shipping_fee, cart.discount_applied),
        hasError: false
      };
    } catch {
      return {
        totals: { subtotal: 0, shippingFee: 0, discountApplied: 0, grandTotal: 0 },
        hasError: true
      };
    }
  }, [cart.cartItems, cart.discount_applied, cart.shipping_fee]);

  return (
    <aside className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
      <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-gray-600">Subtotal</dt>
          <dd className="font-medium text-gray-900">{formatCurrency(summary.totals.subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-gray-600">Shipping Fee</dt>
          <dd className="font-medium text-gray-900">{formatCurrency(summary.totals.shippingFee)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-gray-600">Discount</dt>
          <dd className="font-medium text-green-600">-{formatCurrency(summary.totals.discountApplied)}</dd>
        </div>
        <div className="mt-4 border-t border-gray-200 pt-4">
          <div className="flex items-center justify-between text-lg font-bold text-gray-900">
            <dt>Grand Total</dt>
            <dd>{formatCurrency(summary.totals.grandTotal)}</dd>
          </div>
        </div>
      </dl>

      {summary.hasError ? (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          Invalid total detected. Please re-check cart values.
        </p>
      ) : null}

      {action ? <div className="mt-6">{action}</div> : null}
    </aside>
  );
}
