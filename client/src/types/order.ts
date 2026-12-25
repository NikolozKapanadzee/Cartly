import type { Product } from './product';

export type OrderStatus = 'pending' | 'confirmed' | 'cancelled';

export type OrderLine = {
  id: number;
  quantity: number;
  unitPrice: string;
  product: Product;
};

export type Order = {
  id: number;
  status: OrderStatus;
  total: string;
  createdAt: string;
  items: OrderLine[];
};
