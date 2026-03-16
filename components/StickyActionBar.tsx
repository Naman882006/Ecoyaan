'use client';

import Link from 'next/link';

type Props = {
  canProceed?: boolean;
  isLoading?: boolean;
  nextHref?: string;
  backHref?: string;
};

export default function StickyActionBar({
  canProceed = true,
  isLoading = false,
  nextHref = '#',
  backHref,
}: Props) {
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-white/95 backdrop-blur shadow-lg">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 p-4">

        {backHref ? (
          <Link
            href={backHref}
            className="flex-1 rounded-lg border px-4 py-3 text-center text-sm font-medium hover:bg-gray-50 transition"
          >
            Back
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        <Link
          href={canProceed && !isLoading ? nextHref : '#'}
          className={`flex-1 rounded-lg px-4 py-3 text-center text-sm font-semibold text-white transition ${
            canProceed
              ? 'bg-green-600 hover:bg-green-700'
              : 'cursor-not-allowed bg-gray-400'
          }`}
        >
          {isLoading ? 'Processing...' : 'Next Step'}
        </Link>

      </div>
    </div>
  );
}