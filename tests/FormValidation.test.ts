import { shippingAddressSchema } from '@/utils/validators';

describe('shippingAddressSchema', () => {
  it('accepts valid form values', () => {
    const parsed = shippingAddressSchema.safeParse({
      fullName: 'Naman Sharma',
      email: 'naman@example.com',
      phoneNumber: '9876543210',
      pinCode: '560001',
      city: 'Bengaluru',
      state: 'Karnataka'
    });

    expect(parsed.success).toBe(true);
  });

  it('rejects invalid phone and PIN', () => {
    const parsed = shippingAddressSchema.safeParse({
      fullName: 'Naman Sharma',
      email: 'naman@example.com',
      phoneNumber: '123',
      pinCode: '1',
      city: 'Bengaluru',
      state: 'Karnataka'
    });

    expect(parsed.success).toBe(false);
  });
});
