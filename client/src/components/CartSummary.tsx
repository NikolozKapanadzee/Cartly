import { useCart } from '../cart/useCart';
import { InfoMessage } from '../messages/info-messages';

export function CartSummary() {
  const { itemCount, subtotal } = useCart();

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
    </aside>
  );
}
