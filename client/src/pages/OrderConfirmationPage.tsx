import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '../api/orders';
import type { Order } from '../types/order';

function lineTotal(unitPrice: string, quantity: number): string {
  return (Number(unitPrice) * quantity).toFixed(2);
}

export function OrderConfirmationPage() {
  const { id } = useParams();
  const orderId = Number(id);
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isInteger(orderId) || orderId < 1) {
      setError('Order not found');
      setIsLoading(false);
      return;
    }

    let cancelled = false;

    getOrder(orderId)
      .then((data) => {
        if (!cancelled) {
          setOrder(data);
        }
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          setError(
            reason instanceof Error ? reason.message : 'Could not load order',
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (isLoading) {
    return <p className="text-stone-500">Loading order…</p>;
  }

  if (error || !order) {
    return (
      <>
        <h1 className="mb-2 text-3xl font-semibold text-stone-900">Order</h1>
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800">
          {error ?? 'Order not found'}
        </p>
        <Link to="/" className="mt-6 inline-block text-stone-900 underline">
          Back to catalog
        </Link>
      </>
    );
  }

  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold text-stone-900">
        Order #{order.id}
      </h1>
      <p className="mb-8 text-stone-500">
        {order.status === 'confirmed'
          ? 'Your order is confirmed. Prices below are the ones the server charged.'
          : `Status: ${order.status}`}
      </p>
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="rounded-2xl border border-stone-200 bg-white px-4 shadow-sm">
          {order.items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 border-b border-stone-200 py-4 last:border-b-0"
            >
              <div>
                <p className="font-medium text-stone-900">{item.product.name}</p>
                <p className="text-sm text-stone-500">
                  {item.quantity} × ${item.unitPrice}
                </p>
              </div>
              <p className="font-medium text-stone-900">
                ${lineTotal(item.unitPrice, item.quantity)}
              </p>
            </li>
          ))}
        </ul>
        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-stone-900">Total paid</h2>
          <p className="mt-4 text-2xl font-semibold text-stone-900">
            ${order.total}
          </p>
          <Link
            to="/"
            className="mt-6 inline-block text-sm text-stone-900 underline"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </>
  );
}
