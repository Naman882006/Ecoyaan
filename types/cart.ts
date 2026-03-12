export interface CartItem {
  product_id: number;
  product_name: string;
  product_price: number;
  quantity: number;
  image: string;
}

export interface CartResponse {
  cartItems: CartItem[];
  shipping_fee: number;
  discount_applied: number;
}

export interface CartTotals {
  subtotal: number;
  shippingFee: number;
  discountApplied: number;
  grandTotal: number;
}
