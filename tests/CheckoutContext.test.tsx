import { act, renderHook } from '@testing-library/react';
import { CheckoutProvider } from '@/context/CheckoutContext';
import { useCheckout } from '@/hooks/useCheckout';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CheckoutProvider>{children}</CheckoutProvider>
);

describe('CheckoutContext', () => {
  it('stores cart and address state', () => {
    const { result } = renderHook(() => useCheckout(), { wrapper });

    act(() => {
      result.current.setCart({
        cartItems: [
          {
            product_id: 1,
            product_name: 'Item',
            product_price: 100,
            quantity: 1,
            image: 'https://via.placeholder.com/150'
          }
        ],
        shipping_fee: 10,
        discount_applied: 0
      });

      result.current.setAddress({
        fullName: 'User',
        email: 'user@example.com',
        phoneNumber: '9999999999',
        pinCode: '560001',
        city: 'Bengaluru',
        state: 'Karnataka'
      });
    });

    expect(result.current.state.cart.cartItems).toHaveLength(1);
    expect(result.current.state.address?.city).toBe('Bengaluru');
  });
});
