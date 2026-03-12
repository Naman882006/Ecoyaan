'use client';

import React from 'react';

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {
      hasError: true
    };
  }

  componentDidCatch(error: Error) {
    // eslint-disable-next-line no-console
    console.error('Runtime ErrorBoundary captured an error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-red-700">Unexpected Error</h2>
          <p className="mt-2 text-sm text-slate-600">Please refresh and try again.</p>
        </section>
      );
    }

    return this.props.children;
  }
}
