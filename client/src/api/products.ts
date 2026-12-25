import { API_URL } from './config';
import { ErrorMessage } from '../messages/error-messages';
import type { Page } from '../types/pagination';
import type { Product } from '../types/product';

export async function getProducts(
  page: number,
  signal: AbortSignal,
): Promise<Page<Product>> {
  const response = await fetch(`${API_URL}/products?page=${page}`, { signal });

  if (!response.ok) {
    throw new Error(ErrorMessage.PRODUCTS_LOAD);
  }

  return response.json();
}
