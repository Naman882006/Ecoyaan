import { calculateCartTotals } from '@/utils/priceCalculator';

describe('OrderSummary calculations', () => {
  it('calculates totals correctly', () => {
    const totals = calculateCartTotals(
      [
        {
          product_id: 1,
          product_name: 'Item A',
          product_price: 100,
          quantity: 2,
          image: 'https://via.placeholder.com/150'
        },
        {
          product_id: 2,
          product_name: 'Item B',
          product_price: 50,
          quantity: 1,
          image: 'https://via.placeholder.com/150'
        }
      ],
      40,
      20
    );

    expect(totals.subtotal).toBe(250);
    expect(totals.grandTotal).toBe(270);
  });

  it('throws for invalid totals', () => {
    expect(() => calculateCartTotals([], -1, 0)).toThrow('Negative totals are not allowed');
  });
});
