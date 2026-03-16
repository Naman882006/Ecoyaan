'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AddressForm } from '@/components/AddressForm';
import AddressCard from '@/components/AddressCard';
import { CheckoutStepper } from '@/components/CheckoutStepper';
import StickyActionBar from '@/components/StickyActionBar';
import { useCheckout } from '@/hooks/useCheckout';
import type { ShippingAddress } from '@/types/address';

export default function ShippingPage() {
  const { state, addAddress, setSelectedAddress } = useCheckout();
  const [showForm, setShowForm] = useState(false);

  const hasItems = state.cart?.cartItems?.length > 0;
  const hasSelectedAddress = state.selectedAddressIndex !== null;

  const handleAddAddress = (address: ShippingAddress) => {
    addAddress(address);
    setShowForm(false);
  };

  const handleSelectAddress = (index: number) => {
    setSelectedAddress(index);
  };

  if (!hasItems) {
    return (
      <section className="space-y-6">
        <CheckoutStepper currentStep={2} />

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <p className="text-sm">
            Cart is empty. Add items before entering shipping details.
          </p>

          <Link
            href="/cart"
            className="mt-4 inline-block text-sm font-semibold underline"
          >
            Return to cart
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6 pb-32">
      <CheckoutStepper currentStep={2} />

      <div className="mx-auto max-w-4xl px-4">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          Shipping Address
        </h1>

        {state.addresses?.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Select an address
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {state.addresses?.map((address, index) => (
                <AddressCard
                  key={index}
                  address={address}
                  selected={state.selectedAddressIndex === index}
                  onSelect={() => handleSelectAddress(index)}
                />
              ))}
            </div>
          </div>
        )}

        {!showForm && (
          <div className="text-center">
            <button
              onClick={() => setShowForm(true)}
              className="rounded-xl border-2 border-dashed border-gray-300 bg-white px-6 py-4 text-sm font-medium text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
            >
              + Add New Address
            </button>
          </div>
        )}

        {showForm && (
          <div className="mt-8">
            <AddressForm onSubmit={handleAddAddress} />

            <div className="mt-4 text-center">
              <button
                onClick={() => setShowForm(false)}
                className="text-sm text-gray-600 underline hover:text-gray-800"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Action Bar */}
      <StickyActionBar
        canProceed={hasSelectedAddress}
        nextHref="/payment"
        backHref="/cart"
      />
    </section>
  );
}