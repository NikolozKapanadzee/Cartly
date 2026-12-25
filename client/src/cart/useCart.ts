import { useContext } from 'react';
import { ErrorMessage } from '../messages/error-messages';
import { CartContext } from './CartContext';

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error(ErrorMessage.CART_PROVIDER_REQUIRED);
  }
  return cart;
}
