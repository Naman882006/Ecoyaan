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
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold">Order Summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-slate-600">Subtotal</dt>
          <dd>{formatCurrency(summary.totals.subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-600">Shipping Fee</dt>
          <dd>{formatCurrency(summary.totals.shippingFee)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-slate-600">Discount</dt>
          <dd>-{formatCurrency(summary.totals.discountApplied)}</dd>
        </div>
        <div className="mt-3 border-t border-slate-200 pt-3">
          <div className="flex items-center justify-between text-base font-semibold">
            <dt>Grand Total</dt>
            <dd>{formatCurrency(summary.totals.grandTotal)}</dd>
          </div>
        </div>
      </dl>

      {summary.hasError ? (
        <p className="mt-3 rounded-lg bg-red-50 p-2 text-xs text-red-700">
          Invalid total detected. Please re-check cart values.
        </p>
      ) : null}

      {action ? <div className="mt-5">{action}</div> : null}
    </aside>
  );
}
