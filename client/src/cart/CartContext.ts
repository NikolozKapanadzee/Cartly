import { createContext } from 'react';
import type { CartItem } from '../types/cart';
import type { Order } from '../types/order';
import type { Product } from '../types/product';

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: string;
  isSubmitting: boolean;
  addProduct: (product: Product) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  checkout: () => Promise<Order | null>;
};

export const CartContext = createContext<CartContextValue | null>(null);
