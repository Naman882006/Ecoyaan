'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { ShippingAddress } from '@/types/address';
import { shippingAddressSchema } from '@/utils/validators';

type AddressFormProps = {
  initialValues?: ShippingAddress;
  onSubmit: (values: ShippingAddress) => void;
  title?: string;
  submitText?: string;
};

export function AddressForm({ initialValues, onSubmit, title = "Add New Address", submitText = "Add Address" }: AddressFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ShippingAddress>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: initialValues ?? {
      fullName: '',
      email: '',
      phoneNumber: '',
      pinCode: '',
      city: '',
      state: ''
    }
  });

  const handleFormSubmit = (values: ShippingAddress) => {
    onSubmit(values);
    reset();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-6">{title}</h2>

      <div className="grid gap-4">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Full Name</span>
          <input
            aria-label="Full Name"
            {...register('fullName')}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {errors.fullName && <span className="text-xs text-red-600 mt-1 block">{errors.fullName.message}</span>}
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input
            type="email"
            aria-label="Email"
            {...register('email')}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {errors.email && <span className="text-xs text-red-600 mt-1 block">{errors.email.message}</span>}
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Phone Number</span>
          <input
            inputMode="numeric"
            aria-label="Phone Number"
            {...register('phoneNumber')}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {errors.phoneNumber && <span className="text-xs text-red-600 mt-1 block">{errors.phoneNumber.message}</span>}
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block sm:col-span-1">
            <span className="text-sm font-medium text-gray-700">PIN Code</span>
            <input
              inputMode="numeric"
              aria-label="PIN Code"
              {...register('pinCode')}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.pinCode && <span className="text-xs text-red-600 mt-1 block">{errors.pinCode.message}</span>}
          </label>

          <label className="block sm:col-span-1">
            <span className="text-sm font-medium text-gray-700">City</span>
            <input
              aria-label="City"
              {...register('city')}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.city && <span className="text-xs text-red-600 mt-1 block">{errors.city.message}</span>}
          </label>

          <label className="block sm:col-span-1">
            <span className="text-sm font-medium text-gray-700">State</span>
            <input
              aria-label="State"
              {...register('state')}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {errors.state && <span className="text-xs text-red-600 mt-1 block">{errors.state.message}</span>}
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Adding...' : submitText}
      </button>
    </form>
  );
}
