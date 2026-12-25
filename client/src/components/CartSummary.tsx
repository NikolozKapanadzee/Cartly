import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../api/orders';
import { useCart } from '../cart/useCart';
import { InfoMessage } from '../messages/info-messages';
import { Button } from './Button';

export function CartSummary() {
  const { items, itemCount, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function placeOrder() {
    setIsSubmitting(true);
    setError(null);

    try {
      const order = await createOrder({
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      });
      clearCart();
      navigate(`/orders/${order.id}`);
    } catch (reason: unknown) {
      setError(
        reason instanceof Error ? reason.message : 'Could not place order',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-stone-900">Summary</h2>
      <div className="mt-4 flex justify-between text-sm text-stone-500">
        <span>{InfoMessage.itemCount(itemCount)}</span>
        <span>${subtotal}</span>
      </div>
      <div className="mt-4 flex justify-between border-t border-stone-200 pt-4 text-base font-medium text-stone-900">
        <span>Total</span>
        <span>${subtotal}</span>
      </div>
      <p className="mt-4 text-sm text-stone-500">
        {InfoMessage.CHECKOUT_PRICES}
      </p>
      {error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      ) : null}
      <Button
        className="mt-6 w-full"
        onClick={() => {
          void placeOrder();
        }}
        disabled={isSubmitting || items.length === 0}
      >
        {isSubmitting ? 'Placing order…' : 'Place order'}
      </Button>
    </aside>
  );
}
