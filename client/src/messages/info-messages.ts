import type { OrderStatus } from '../types/order';

export const InfoMessage = {
  CATALOG_INTRO: 'Add items to your cart when you are ready.',
  PRODUCTS_LOADING: 'Loading products…',
  PRODUCTS_EMPTY: 'No products are available yet.',
  IMAGE_UNAVAILABLE: 'No image',
  OUT_OF_STOCK: 'Out of stock',
  MAX_IN_CART: 'Max in cart',
  CART_EMPTY: 'Your cart is empty.',
  CHECKOUT_PRICES: 'Prices are checked again when you place your order.',
  PLACE_ORDER: 'Place order',
  PLACING_ORDER: 'Placing order…',
  ORDER_LOADING: 'Loading order…',
  ORDER_TOTAL: 'Order total',
  orderStatus: (status: OrderStatus) => `Status: ${status}`,
  inStock: (stock: number) => `${stock} in stock`,
  itemCount: (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`,
  page: (current: number, total: number) => `Page ${current} of ${total}`,
} as const;
