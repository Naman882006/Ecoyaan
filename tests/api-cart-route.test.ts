/**
 * @jest-environment node
 */

import { GET } from '@/app/api/cart/route';

describe('GET /api/cart', () => {
  it('returns cart payload', async () => {
    const response = await GET(new Request('http://localhost/api/cart?latency=0'));
    expect(response.status).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data.cartItems)).toBe(true);
    expect(data).toHaveProperty('shipping_fee');
  });

  it('returns 500 on failure simulation', async () => {
    const response = await GET(new Request('http://localhost/api/cart?fail=1&latency=0'));
    expect(response.status).toBe(500);
  });
});
