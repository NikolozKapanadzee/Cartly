import { ErrorMessage } from '../messages/error-messages';
import type { Order } from '../types/order';
import { API_URL } from './config';
import { readApiError } from './errors';

export type CreateOrderPayload = {
  items: { productId: number; quantity: number }[];
};

async function requestOrder(
  path: string,
  fallback: string,
  options: RequestInit,
): Promise<Order> {
  const response = await fetch(`${API_URL}/orders${path}`, options).catch(
    () => {
      throw new Error(fallback);
    },
  );
  if (!response.ok) {
    throw new Error(await readApiError(response, fallback));
  }

  return response.json();
}

export function createOrder(payload: CreateOrderPayload): Promise<Order> {
  return requestOrder('', ErrorMessage.ORDER_CREATE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function getOrder(id: number, signal?: AbortSignal): Promise<Order> {
  return requestOrder(`/${id}`, ErrorMessage.ORDER_LOAD, { signal });
}
