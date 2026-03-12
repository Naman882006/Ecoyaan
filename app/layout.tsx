import type { Metadata } from 'next';
import './globals.css';
import { AppShell, Providers } from '@/components/Layout';
import { ErrorBoundary } from '@/components/ErrorBoundary';

export const metadata: Metadata = {
  title: 'Ecoyaan Checkout',
  description: 'Production-grade checkout flow built with Next.js and TypeScript.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ErrorBoundary>
            <AppShell>{children}</AppShell>
          </ErrorBoundary>
        </Providers>
      </body>
    </html>
  );
}
