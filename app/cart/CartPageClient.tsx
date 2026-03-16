'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CartItem as CartItemComponent } from '@/components/CartItem';
import { CheckoutStepper } from '@/components/CheckoutStepper';
import { OrderSummary } from '@/components/OrderSummary';
import  StickyActionBar  from '@/components/StickyActionBar';
import { useCheckout } from '@/hooks/useCheckout';
import type { CartResponse } from '@/types/cart';

export function CartPageClient({ initialCart }: { initialCart: CartResponse }) {
  const { state, setCart } = useCheckout();

  useEffect(() => {
    setCart(initialCart);
  }, [initialCart, setCart]);

  const hasItems = state.cart.cartItems.length > 0;

  return (
    <section className="space-y-6 pb-24">
      <CheckoutStepper currentStep={1} />

      {!hasItems ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
          <p className="mt-2 text-sm text-gray-600">Add sustainable products to proceed.</p>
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
                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Proceed to Checkout
              </Link>
            }
          />
        </div>
      )}
{hasItems && (
  <StickyActionBar
    nextHref="/shipping"
  />
)}
    </section>
  );
}
