'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { ShippingAddress } from '@/types/address';
import { shippingAddressSchema } from '@/utils/validators';

type AddressFormProps = {
  initialValues?: ShippingAddress;
  onSubmit: (values: ShippingAddress) => void;
};

export function AddressForm({ initialValues, onSubmit }: AddressFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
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

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h1 className="text-xl font-semibold">Shipping Address</h1>

      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Full Name
        <input
          aria-label="Full Name"
          {...register('fullName')}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        />
        {errors.fullName ? <span className="text-xs text-red-600">{errors.fullName.message}</span> : null}
      </label>

      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Email
        <input
          type="email"
          aria-label="Email"
          {...register('email')}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        />
        {errors.email ? <span className="text-xs text-red-600">{errors.email.message}</span> : null}
      </label>

      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Phone Number
        <input
          inputMode="numeric"
          aria-label="Phone Number"
          {...register('phoneNumber')}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        />
        {errors.phoneNumber ? (
          <span className="text-xs text-red-600">{errors.phoneNumber.message}</span>
        ) : null}
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-1 text-sm font-medium text-slate-700 sm:col-span-1">
          PIN Code
          <input
            inputMode="numeric"
            aria-label="PIN Code"
            {...register('pinCode')}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          {errors.pinCode ? <span className="text-xs text-red-600">{errors.pinCode.message}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700 sm:col-span-1">
          City
          <input
            aria-label="City"
            {...register('city')}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          {errors.city ? <span className="text-xs text-red-600">{errors.city.message}</span> : null}
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700 sm:col-span-1">
          State
          <input
            aria-label="State"
            {...register('state')}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
          />
          {errors.state ? <span className="text-xs text-red-600">{errors.state.message}</span> : null}
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Continue to Payment
      </button>
    </form>
  );
}
