'use client';

import Image from 'next/image';
import { memo } from 'react';
import type { CartItem as CartItemType } from '@/types/cart';
import { formatCurrency } from '@/utils/formatCurrency';

function CartItemBase({ item, priority = false }: { item: CartItemType; priority?: boolean }) {
  const quantity = Math.max(0, item.quantity);
  const subtotal = item.product_price * quantity;

  return (
    <article className="grid grid-cols-[84px_1fr] gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[100px_1fr]">
      <Image
        src={item.image}
        alt={item.product_name}
        width={100}
        height={100}
        priority={priority}
        className="h-[84px] w-[84px] rounded-xl object-cover sm:h-[100px] sm:w-[100px]"
      />
      <div className="flex flex-col justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{item.product_name}</h3>
          <p className="text-sm text-slate-500">Unit price: {formatCurrency(item.product_price)}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">Qty: {quantity}</p>
          <p className="text-sm font-semibold text-slate-900">Subtotal: {formatCurrency(subtotal)}</p>
        </div>
      </div>
    </article>
  );
}

export const CartItem = memo(CartItemBase);
