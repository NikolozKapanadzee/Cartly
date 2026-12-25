import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createOrder } from '../api/orders';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';
import { CartContext } from './CartContext';
import { loadCart, saveCart } from './cart-storage';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addProduct = useCallback(
    (product: Product) => {
      if (isSubmitting || product.stock < 1) return;

      setItems((current) => {
        const existing = current.find((item) => item.productId === product.id);
        if (existing) {
          if (existing.quantity >= product.stock) return current;

          return current.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1, stock: product.stock }
              : item,
          );
        }
        return [
          ...current,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            stock: product.stock,
            quantity: 1,
          },
        ];
      });
    },
    [isSubmitting],
  );

  const setQuantity = useCallback(
    (productId: number, quantity: number) => {
      if (isSubmitting) return;

      setItems((current) =>
        current
          .map((item) => {
            if (item.productId !== productId) return item;
            return { ...item, quantity: Math.min(quantity, item.stock) };
          })
          .filter((item) => item.quantity > 0),
      );
    },
    [isSubmitting],
  );

  const removeItem = useCallback(
    (productId: number) => {
      setQuantity(productId, 0);
    },
    [setQuantity],
  );

  const checkout = useCallback(async () => {
    if (isSubmitting || items.length === 0) return null;

    setIsSubmitting(true);
    try {
      const order = await createOrder({
        items: items.map(({ productId, quantity }) => ({
          productId,
          quantity,
        })),
      });
      setItems([]);
      return order;
    } finally {
      setIsSubmitting(false);
    }
  }, [isSubmitting, items]);

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items
      .reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
      .toFixed(2);

    return {
      items,
      itemCount,
      subtotal,
      isSubmitting,
      addProduct,
      setQuantity,
      removeItem,
      checkout,
    };
  }, [addProduct, checkout, isSubmitting, items, removeItem, setQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
