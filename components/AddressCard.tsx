'use client';

import type { ShippingAddress } from '@/types/address';

type Props = {
  address: ShippingAddress;
  selected: boolean;
  onSelect: () => void;
};

export default function AddressCard({ address, selected, onSelect }: Props) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer rounded-xl border p-4 transition ${
        selected
          ? 'border-green-600 bg-green-50'
          : 'border-gray-200 hover:border-gray-400'
      }`}
    >
      <p className="font-semibold">{address.fullName}</p>

     <p className="text-sm text-gray-600">{address.phoneNumber}</p>

<p className="text-sm text-gray-600">
  {address.city}, {address.state} - {address.pinCode}
</p>
    </div>
  );
}