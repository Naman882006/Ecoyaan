import { getCartData } from '@/utils/cartDataSource';
import { CartPageClient } from './CartPageClient';

export default async function CartPage({
  searchParams
}: {
  searchParams?: { fail?: string; latency?: string };
}) {
  try {
    const data = await getCartData({
      simulateFailure: searchParams?.fail === '1',
      latencyMs: Number(searchParams?.latency ?? 600)
    });

    return <CartPageClient initialCart={data} />;
  } catch {
    return (
      <section className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-red-700">Failed to load cart</h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not fetch your cart right now. Check your network and try again.
        </p>
      </section>
    );
  }
}
