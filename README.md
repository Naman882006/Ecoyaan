# Ecoyaan Checkout Flow (Next.js 14)

Production-grade checkout flow inspired by Ecoyaan, built with Next.js App Router, TypeScript, SSR-first data loading, robust validation, error handling, and test coverage.

## Project Overview

This project implements a complete multi-step checkout flow:

- Cart summary
- Shipping address form with schema validation
- Payment confirmation with simulated processing
- Success page

It is optimized for maintainability with modular components, reusable utilities, typed contracts, and resilient edge-case handling.

## Tech Stack

- Next.js 14+ (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Context API for global checkout state
- React Hook Form + Zod for validation
- Jest + React Testing Library
- ESLint + Prettier

## Architecture

```text
/app
  /cart
  /shipping
  /payment
  /success
  /api/cart
/components
  /CartItem
  /OrderSummary
  /AddressForm
  /CheckoutStepper
  /Layout
  /Loader
  /ErrorBoundary
/context
  /CheckoutContext
/hooks
  useCart
  useCheckout
/utils
  priceCalculator
  validators
  formatCurrency
/types
  cart.ts
  address.ts
/data
  cartData.json
/tests
```

### Key Design Choices

- SSR cart loading: `app/cart/page.tsx` fetches cart data in a server component via `getCartData()`.
- Mock API route: `app/api/cart/route.ts` supports simulated latency/failure.
- Shared data source: API and SSR consume the same source for consistency.
- Global state persistence: Checkout state (cart + address) is persisted in `localStorage`.
- Defensive totals calculation: invalid/negative numbers are sanitized or blocked.
- Reusable error/loading primitives: `ErrorBoundary` and `Loader` are integrated globally.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open app:

```bash
http://localhost:3000
```

## Development Commands

- `npm run dev` - run local dev server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - lint checks
- `npm run test` - run unit tests

## Testing

Current tests cover:

- Cart item rendering logic
- Order summary calculations
- Shipping form validation schema
- Checkout context state flow
- API route success/failure response

Run tests:

```bash
npm run test
```

## Error and Edge Case Handling

Handled scenarios include:

- API failure and SSR fetch errors
- Empty cart state
- Negative quantity normalization
- Invalid totals rejection
- Partial/invalid form submissions
- Runtime UI crashes via `ErrorBoundary`
- Simulated API latency and payment processing latency
- Refresh during checkout through persisted state hydration

## Accessibility and UX

- Mobile-first responsive layout
- Semantic form labels and aria labels
- Clear focus styles and disabled states
- Stepper-based checkout progress
- Loading states and graceful error surfaces

## Deployment (Vercel)

1. Push repository to GitHub.
2. Import project in Vercel.
3. Use default Next.js settings.
4. Deploy.

No additional environment variables are required for the mock data flow.

## Notes

- Mock cart data is in `data/cartData.json`.
- API simulation flags:
- `/api/cart?latency=1000` for slower responses
- `/api/cart?fail=1` for forced errors
