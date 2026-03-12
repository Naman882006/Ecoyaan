import { z } from 'zod';

export const shippingAddressSchema = z.object({
  fullName: z.string().trim().min(1, 'Full Name is required'),
  email: z.string().trim().email('Enter a valid email'),
  phoneNumber: z.string().regex(/^\d{10}$/, 'Phone Number must be 10 digits'),
  pinCode: z.string().regex(/^\d{6}$/, 'PIN Code must be 6 digits'),
  city: z.string().trim().min(1, 'City is required'),
  state: z.string().trim().min(1, 'State is required')
});

export type ShippingAddressFormValues = z.infer<typeof shippingAddressSchema>;
