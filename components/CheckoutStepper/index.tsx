'use client';

const steps = [
  { id: 1, label: 'Cart' },
  { id: 2, label: 'Shipping' },
  { id: 3, label: 'Payment' },
  { id: 4, label: 'Success' }
];

export function CheckoutStepper({ currentStep }: { currentStep: number }) {
  return (
    <nav aria-label="Checkout Steps" className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;

          return (
            <li key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : isDone
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {isDone ? '✓' : step.id}
                </span>
                <span
                  className={`mt-2 text-xs font-medium ${
                    isActive ? 'text-blue-600' : isDone ? 'text-green-600' : 'text-gray-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`mx-4 h-0.5 w-12 sm:w-16 lg:w-24 ${
                    currentStep > step.id ? 'bg-green-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
