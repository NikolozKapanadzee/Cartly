import { useState } from 'react';
import { useCart } from '../cart/useCart';
import { InfoMessage } from '../messages/info-messages';
import type { CartItem } from '../types/cart';
import { Button } from './Button';

type CartItemRowProps = {
  item: CartItem;
};

export function CartItemRow({ item }: CartItemRowProps) {
  const { setQuantity, removeItem, isSubmitting } = useCart();
  const [imageFailed, setImageFailed] = useState(false);
  const lineTotal = (Number(item.price) * item.quantity).toFixed(2);

  return (
    <li className="flex gap-4 border-b border-stone-200 py-4">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-stone-100">
        {imageFailed ? (
          <div className="flex h-full items-center justify-center text-xs text-stone-400">
            {InfoMessage.IMAGE_UNAVAILABLE}
          </div>
        ) : (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="font-medium text-stone-900">{item.name}</p>
          <p className="text-sm text-stone-500">${item.price} each</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-lg border border-stone-200">
            <Button
              variant="secondary"
              disabled={isSubmitting}
              onClick={() => setQuantity(item.productId, item.quantity - 1)}
              aria-label={`Decrease ${item.name}`}
            >
              −
            </Button>
            <span className="min-w-8 text-center text-sm">{item.quantity}</span>
            <Button
              variant="secondary"
              onClick={() => setQuantity(item.productId, item.quantity + 1)}
              disabled={isSubmitting || item.quantity >= item.stock}
              aria-label={`Increase ${item.name}`}
            >
              +
            </Button>
          </div>
          <p className="w-20 text-right font-medium text-stone-900">
            ${lineTotal}
          </p>
          <Button
            variant="danger"
            disabled={isSubmitting}
            onClick={() => removeItem(item.productId)}
          >
            Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
