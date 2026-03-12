import Link from 'next/link';

export default function SuccessPage() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-brand-100 bg-white p-10 text-center shadow-sm">
      <div className="success-ring mx-auto flex h-20 w-20 animate-pulseIn items-center justify-center rounded-full bg-brand-500 text-4xl text-white">
        ✓
      </div>
      <h1 className="mt-6 text-2xl font-semibold">Order Successful!</h1>
      <p className="mt-2 text-sm text-slate-600">
        Thank you for choosing sustainable products.
      </p>
      <Link
        href="/cart"
        className="mt-6 inline-flex rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
      >
        Start New Order
      </Link>
    </section>
  );
}
