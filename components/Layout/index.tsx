'use client';

import { CheckoutProvider } from '@/context/CheckoutContext';
import Link from 'next/link';

export function Providers({ children }: { children: React.ReactNode }) {
  return <CheckoutProvider>{children}</CheckoutProvider>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/cart" className="text-lg font-semibold text-slate-900">
            Ecoyaan Checkout
          </Link>
          <p className="text-xs text-slate-500 sm:text-sm">Sustainable shopping flow</p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
