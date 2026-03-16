'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckoutStepper } from '@/components/CheckoutStepper';
import { OrderSummary } from '@/components/OrderSummary';
import StickyActionBar  from '@/components/StickyActionBar';
import { useCheckout } from '@/hooks/useCheckout';

export default function PaymentPage() {
  const router = useRouter();
  const { state } = useCheckout();
  const [isProcessing, setIsProcessing] = useState(false);
  const [networkError, setNetworkError] = useState<string | null>(null);

  const selectedAddress = state.selectedAddressIndex !== null ? state.addresses[state.selectedAddressIndex] : null;

  const canPay = useMemo(
    () => state.cart.cartItems.length > 0 && Boolean(selectedAddress),
    [selectedAddress, state.cart.cartItems.length]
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

    if (!selectedAddress) {
      router.replace('/shipping');
    }
  }, [router, selectedAddress, state.cart.cartItems.length]);

  if (state.cart.cartItems.length === 0 || !selectedAddress) {
    return (
      <section className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-600 shadow-lg">
        Redirecting to the appropriate checkout step...
      </section>
    );
  }

  return (
    <section className="space-y-6 pb-24">
      <CheckoutStepper currentStep={3} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900">Shipping Address</h2>
            <div className="mt-4 space-y-2 text-sm text-gray-700">
              <p className="font-medium">{selectedAddress.fullName}</p>
              <p>{selectedAddress.email}</p>
              <p>{selectedAddress.phoneNumber}</p>
              <p>
                {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pinCode}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
            <div className="mt-4">
              <p className="text-sm text-gray-600">Secure payment processing will be handled by our payment gateway.</p>
            </div>
          </div>

          {networkError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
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
              className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing Payment...' : 'Pay Securely'}
            </button>
          }
        />
      </div>

      <StickyActionBar canProceed={canPay} isLoading={isProcessing} backHref="/shipping"
  nextHref="/success" />
    </section>
  );
}
