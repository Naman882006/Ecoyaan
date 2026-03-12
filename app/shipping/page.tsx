'use client';

import Link from 'next/link';
import { AddressForm } from '@/components/AddressForm';
import { CheckoutStepper } from '@/components/CheckoutStepper';
import { useCheckout } from '@/hooks/useCheckout';
import { useRouter } from 'next/navigation';

export default function ShippingPage() {
  const router = useRouter();
  const { state, setAddress } = useCheckout();

  const hasItems = state.cart.cartItems.length > 0;

  return (
    <section className="space-y-6">
      <CheckoutStepper currentStep={2} />
      {!hasItems ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <p className="text-sm">Cart is empty. Add items before entering shipping details.</p>
          <Link className="mt-4 inline-block text-sm font-semibold underline" href="/cart">
            Return to cart
          </Link>
        </div>
      ) : (
        <AddressForm
          initialValues={state.address ?? undefined}
          onSubmit={(address) => {
            setAddress(address);
            router.push('/payment');
          }}
        />
      )}
    </section>
  );
}
