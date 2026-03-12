'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CartItem as CartItemComponent } from '@/components/CartItem';
import { CheckoutStepper } from '@/components/CheckoutStepper';
import { OrderSummary } from '@/components/OrderSummary';
import { useCheckout } from '@/hooks/useCheckout';
import type { CartResponse } from '@/types/cart';

export function CartPageClient({ initialCart }: { initialCart: CartResponse }) {
  const { state, setCart } = useCheckout();

  useEffect(() => {
    setCart(initialCart);
  }, [initialCart, setCart]);

  const hasItems = state.cart.cartItems.length > 0;

  return (
    <section className="space-y-6">
      <CheckoutStepper currentStep={1} />

      {!hasItems ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold">Your cart is empty</h1>
          <p className="mt-2 text-sm text-slate-600">Add sustainable products to proceed.</p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {state.cart.cartItems.map((item, index) => (
              <CartItemComponent key={item.product_id} item={item} priority={index === 0} />
            ))}
          </div>
          <OrderSummary
            cart={state.cart}
            action={
              <Link
                href="/shipping"
                className="inline-flex w-full items-center justify-center rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Proceed to Checkout
              </Link>
            }
          />
        </div>
      )}
    </section>
  );
}
