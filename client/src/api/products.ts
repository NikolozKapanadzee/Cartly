import { API_URL } from './config';
import type { Product } from '../types/product';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error('Could not load products');
  }

  return response.json();
}
