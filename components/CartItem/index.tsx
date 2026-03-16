'use client';

import Image from 'next/image';
import { memo } from 'react';
import type { CartItem as CartItemType } from '@/types/cart';
import { formatCurrency } from '@/utils/formatCurrency';

function CartItemBase({ item, priority = false }: { item: CartItemType; priority?: boolean }) {
  const quantity = Math.max(0, item.quantity);
  const subtotal = item.product_price * quantity;

  return (
    <article className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <Image
        src={item.image}
        alt={item.product_name}
        width={100}
        height={100}
        priority={priority}
        className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24"
      />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{item.product_name}</h3>
          <p className="text-sm text-gray-600">Unit price: {formatCurrency(item.product_price)}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-700">Qty: {quantity}</p>
          <p className="text-lg font-bold text-gray-900">Subtotal: {formatCurrency(subtotal)}</p>
        </div>
      </div>
    </article>
  );
}

export const CartItem = memo(CartItemBase);
