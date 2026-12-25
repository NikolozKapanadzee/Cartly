import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../cart/useCart';
import { ErrorMessage } from '../messages/error-messages';
import { InfoMessage } from '../messages/info-messages';
import { Button } from './Button';

export function CartSummary() {
  const { itemCount, subtotal, isSubmitting, checkout } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  async function placeOrder() {
    setError(null);

    try {
      const order = await checkout();
      if (order) navigate(`/orders/${order.id}`);
    } catch (reason: unknown) {
      setError(
        reason instanceof Error ? reason.message : ErrorMessage.ORDER_CREATE,
      );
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
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
        >
          {error}
        </p>
      ) : null}
      <Button
        className="mt-6 w-full"
        onClick={placeOrder}
        disabled={isSubmitting || itemCount === 0}
      >
        {isSubmitting ? InfoMessage.PLACING_ORDER : InfoMessage.PLACE_ORDER}
      </Button>
    </aside>
  );
}
