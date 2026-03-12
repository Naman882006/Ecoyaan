'use client';

const steps = [
  { id: 1, label: 'Cart' },
  { id: 2, label: 'Shipping' },
  { id: 3, label: 'Payment' },
  { id: 4, label: 'Success' }
];

export function CheckoutStepper({ currentStep }: { currentStep: number }) {
  return (
    <nav aria-label="Checkout Steps" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((step) => {
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;

          return (
            <li key={step.id} className="text-center text-xs sm:text-sm">
              <span
                className={[
                  'inline-flex w-full items-center justify-center rounded-lg px-2 py-2 font-medium',
                  isActive ? 'bg-brand-500 text-white' : '',
                  isDone ? 'bg-brand-100 text-brand-700' : '',
                  !isActive && !isDone ? 'bg-slate-100 text-slate-500' : ''
                ].join(' ')}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
