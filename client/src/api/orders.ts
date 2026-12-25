import type { Order } from '../types/order';
import { API_URL } from './config';
import { readApiError } from './errors';

export type CreateOrderPayload = {
  items: { productId: number; quantity: number }[];
};

export async function createOrder(
  payload: CreateOrderPayload,
): Promise<Order> {
  const response = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await readApiError(response, 'Could not place order'));
  }

  return response.json();
}

export async function getOrder(id: number): Promise<Order> {
  const response = await fetch(`${API_URL}/orders/${id}`);

  if (!response.ok) {
    throw new Error(await readApiError(response, 'Could not load order'));
  }

  return response.json();
}
