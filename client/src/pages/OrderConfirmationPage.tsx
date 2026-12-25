import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '../api/orders';
import { ErrorMessage } from '../messages/error-messages';
import { InfoMessage } from '../messages/info-messages';
import { SuccessMessage } from '../messages/success-messages';
import type { Order } from '../types/order';

function lineTotal(unitPrice: string, quantity: number): string {
  return (Number(unitPrice) * quantity).toFixed(2);
}

export function OrderConfirmationPage() {
  const { id } = useParams();
  const orderId = Number(id);

  if (
    !id ||
    !/^\d+$/.test(id) ||
    !Number.isSafeInteger(orderId) ||
    orderId < 1
  ) {
    return <OrderError message={ErrorMessage.ORDER_NOT_FOUND} />;
  }

  return <OrderDetails key={orderId} orderId={orderId} />;
}

function OrderError({ message }: { message: string }) {
  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold text-stone-900">Order</h1>
      <p
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800"
      >
        {message}
      </p>
      <Link to="/" className="mt-6 inline-block text-stone-900 underline">
        Back to catalog
      </Link>
    </>
  );
}

function OrderDetails({ orderId }: { orderId: number }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getOrder(orderId, controller.signal)
      .then(setOrder)
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            reason instanceof Error ? reason.message : ErrorMessage.ORDER_LOAD,
          );
        }
      });
    return () => controller.abort();
  }, [orderId]);

  if (error) return <OrderError message={error} />;
  if (!order) {
    return (
      <p role="status" className="text-stone-500">
        {InfoMessage.ORDER_LOADING}
      </p>
    );
  }

  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold text-stone-900">
        Order #{order.id}
      </h1>
      <p className="mb-8 text-stone-500">
        {order.status === 'confirmed'
          ? SuccessMessage.ORDER_CONFIRMED
          : InfoMessage.orderStatus(order.status)}
      </p>
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="rounded-2xl border border-stone-200 bg-white px-4 shadow-sm">
          {order.items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 border-b border-stone-200 py-4 last:border-b-0"
            >
              <div>
                <p className="font-medium text-stone-900">
                  {item.product.name}
                </p>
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
          <h2 className="text-lg font-semibold text-stone-900">
            {InfoMessage.ORDER_TOTAL}
          </h2>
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
