'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import type { ShippingAddress } from '@/types/address';
import type { CartResponse } from '@/types/cart';

type CheckoutState = {
  cart: CartResponse;
  addresses: ShippingAddress[];
  selectedAddressIndex: number | null;
};

type CheckoutAction =
  | { type: 'SET_CART'; payload: CartResponse }
  | { type: 'ADD_ADDRESS'; payload: ShippingAddress }
  | { type: 'SET_SELECTED_ADDRESS'; payload: number }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; payload: CheckoutState };

type CheckoutContextValue = {
  state: CheckoutState;
  hydrated: boolean;
  setCart: (cart: CartResponse) => void;
  addAddress: (address: ShippingAddress) => void;
  setSelectedAddress: (index: number) => void;
  clearCheckout: () => void;
};

const STORAGE_KEY = 'ecoyaan.checkout.state';

export const emptyCart: CartResponse = {
  cartItems: [],
  shipping_fee: 0,
  discount_applied: 0
};
let savedState: any = {};

if (typeof window !== "undefined") {
  const stored = localStorage.getItem("checkout");
  savedState = stored ? JSON.parse(stored) : {};
}
const initialState = {
  cart: savedState.cart || {
    cartItems: [],
    shipping_fee: 50,
    discount_applied: 0
  },
  addresses: savedState.addresses || [],
  selectedAddressIndex: savedState.selectedAddressIndex ?? null
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

function checkoutReducer(state: CheckoutState, action: CheckoutAction): CheckoutState {
  switch (action.type) {
    case 'SET_CART':
      return { ...state, cart: action.payload };
    case 'ADD_ADDRESS':
      return { ...state, addresses: [...(state.addresses || []), action.payload] };
    case 'SET_SELECTED_ADDRESS':
      return { ...state, selectedAddressIndex: action.payload };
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

  const addAddress = useCallback((address: ShippingAddress) => {
    dispatch({ type: 'ADD_ADDRESS', payload: address });
  }, []);

  const setSelectedAddress = useCallback((index: number) => {
    dispatch({ type: 'SET_SELECTED_ADDRESS', payload: index });
  }, []);

  const clearCheckout = useCallback(() => {
    dispatch({ type: 'CLEAR' });
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ state, hydrated, setCart, addAddress, setSelectedAddress, clearCheckout }),
    [clearCheckout, hydrated, setCart, addAddress, setSelectedAddress, state]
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
