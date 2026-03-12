import { render, screen } from '@testing-library/react';
import { CartItem } from '@/components/CartItem';

const sampleItem = {
  product_id: 101,
  product_name: 'Bamboo Toothbrush (Pack of 4)',
  product_price: 299,
  quantity: 2,
  image: 'https://via.placeholder.com/150'
};

describe('CartItem', () => {
  it('renders product and subtotal details', () => {
    render(<CartItem item={sampleItem} />);

    expect(screen.getByText(sampleItem.product_name)).toBeInTheDocument();
    expect(screen.getByText(/Qty: 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Subtotal:/i)).toBeInTheDocument();
  });

  it('normalizes negative quantity to zero', () => {
    render(<CartItem item={{ ...sampleItem, quantity: -3 }} />);
    expect(screen.getByText(/Qty: 0/i)).toBeInTheDocument();
  });
});
