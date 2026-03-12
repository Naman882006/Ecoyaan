'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import type { ShippingAddress } from '@/types/address';
import type { CartResponse } from '@/types/cart';

type CheckoutState = {
  cart: CartResponse;
  address: ShippingAddress | null;
};

type CheckoutAction =
  | { type: 'SET_CART'; payload: CartResponse }
  | { type: 'SET_ADDRESS'; payload: ShippingAddress }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; payload: CheckoutState };

type CheckoutContextValue = {
  state: CheckoutState;
  hydrated: boolean;
  setCart: (cart: CartResponse) => void;
  setAddress: (address: ShippingAddress) => void;
  clearCheckout: () => void;
};

const STORAGE_KEY = 'ecoyaan.checkout.state';

export const emptyCart: CartResponse = {
  cartItems: [],
  shipping_fee: 0,
  discount_applied: 0
};

const initialState: CheckoutState = {
  cart: emptyCart,
  address: null
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

function checkoutReducer(state: CheckoutState, action: CheckoutAction): CheckoutState {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cart: action.payload };
    case 'SET_ADDRESS':
      return { ...state, address: action.payload };
    case 'HYDRATE':
      return action.payload;
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(checkoutReducer, initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const persisted = window.localStorage.getItem(STORAGE_KEY);
      if (persisted) {
        const parsed = JSON.parse(persisted) as CheckoutState;
        dispatch({ type: 'HYDRATE', payload: parsed });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const setCart = useCallback((cart: CartResponse) => {
    dispatch({ type: 'SET_CART', payload: cart });
  }, []);

  const setAddress = useCallback((address: ShippingAddress) => {
    dispatch({ type: 'SET_ADDRESS', payload: address });
  }, []);

  const clearCheckout = useCallback(() => {
    dispatch({ type: 'CLEAR' });
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ state, hydrated, setCart, setAddress, clearCheckout }),
    [clearCheckout, hydrated, setAddress, setCart, state]
  );

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckoutContext() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckoutContext must be used within CheckoutProvider');
  }
  return context;
}
