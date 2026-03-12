'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckoutStepper } from '@/components/CheckoutStepper';
import { OrderSummary } from '@/components/OrderSummary';
import { useCheckout } from '@/hooks/useCheckout';

export default function PaymentPage() {
  const router = useRouter();
  const { state } = useCheckout();
  const [isProcessing, setIsProcessing] = useState(false);
  const [networkError, setNetworkError] = useState<string | null>(null);

  const canPay = useMemo(
    () => state.cart.cartItems.length > 0 && Boolean(state.address),
    [state.address, state.cart.cartItems.length]
  );

  const handlePay = async () => {
    setNetworkError(null);
    setIsProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      router.push('/success');
    } catch {
      setNetworkError('Payment gateway is unreachable. Please retry.');
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (state.cart.cartItems.length === 0) {
      router.replace('/cart');
      return;
    }

    if (!state.address) {
      router.replace('/shipping');
    }
  }, [router, state.address, state.cart.cartItems.length]);

  if (state.cart.cartItems.length === 0 || !state.address) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
        Redirecting to the appropriate checkout step...
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <CheckoutStepper currentStep={3} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Shipping Address</h2>
            <div className="mt-3 space-y-1 text-sm text-slate-700">
              <p>{state.address.fullName}</p>
              <p>{state.address.email}</p>
              <p>{state.address.phoneNumber}</p>
              <p>
                {state.address.city}, {state.address.state} - {state.address.pinCode}
              </p>
            </div>
          </div>

          {networkError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {networkError}
            </div>
          ) : null}
        </div>

        <OrderSummary
          cart={state.cart}
          action={
            <button
              type="button"
              aria-label="Pay securely"
              disabled={!canPay || isProcessing}
              onClick={handlePay}
              className="inline-flex w-full items-center justify-center rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isProcessing ? 'Processing Payment...' : 'Pay Securely'}
            </button>
          }
        />
      </div>
    </section>
  );
}
