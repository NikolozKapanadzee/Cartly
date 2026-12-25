import * as request from 'supertest';
import type { CreateOrderItemDto } from '../../src/orders/dto/create-order.dto';
import type {
  OrderPageDto,
  OrderResponseDto,
} from '../../src/orders/dto/order-response.dto';
import type { ProductResponseDto } from '../../src/products/dto/product-response.dto';
import { startStack, stopStack } from './test-stack';

describe('Checkout API with PostgreSQL', () => {
  let api: ReturnType<typeof request>;

  beforeAll(async () => {
    api = request(await startStack());
  }, 300_000);

  afterAll(stopStack, 60_000);

  async function createProduct(name: string, price: number, stock: number) {
    const response = await api
      .post('/products')
      .send({ name, price, stock, imageUrl: 'https://example.com/item.jpg' })
      .expect(201);
    return (response.body as ProductResponseDto).id;
  }

  function checkout(...items: CreateOrderItemDto[]) {
    return api.post('/orders').send({ items });
  }

  async function expectStock(id: number, stock: number) {
    const response = await api.get(`/products/${id}`).expect(200);
    expect(response.body).toMatchObject({ id, stock });
  }

  // Each test owns its products. Measure changes against the existing rows so
  // tests can run in any order without clearing tables between cases.
  async function count(resource: 'products' | 'orders'): Promise<number> {
    const response = await api.get(`/${resource}?limit=1`).expect(200);
    return (response.body as { total: number }).total;
  }

  it('persists checkout prices and quantities and deducts stock', async () => {
    const mug = await createProduct('Mug', 12.99, 5);
    const pen = await createProduct('Pen', 1.5, 8);
    const created = await checkout(
      { productId: mug, quantity: 2 },
      { productId: pen, quantity: 3 },
    ).expect(201);
    const order = created.body as OrderResponseDto;
    expect(order).toMatchObject({ status: 'confirmed', total: '30.48' });

    await expectStock(mug, 3);
    await expectStock(pen, 5);
    await api.patch(`/products/${mug}`).send({ price: 20 }).expect(200);

    const saved = await api.get(`/orders/${order.id}`).expect(200);
    expect(saved.body).toMatchObject({
      id: order.id,
      status: 'confirmed',
      total: '30.48',
    });
    const items = (saved.body as OrderResponseDto).items;
    expect(items).toHaveLength(2);
    expect(items.find((item) => item.product.id === mug)).toMatchObject({
      product: { price: '20.00' },
      quantity: 2,
      unitPrice: '12.99',
    });
    expect(items.find((item) => item.product.id === pen)).toMatchObject({
      quantity: 3,
      unitPrice: '1.50',
    });
  });

  it('rejects client-supplied prices before changing stock', async () => {
    const productId = await createProduct('Watch', 40, 1);
    const before = await count('orders');
    await api
      .post('/orders')
      .send({ items: [{ productId, quantity: 1, unitPrice: 0 }] })
      .expect(400);
    await expectStock(productId, 1);
    expect(await count('orders')).toBe(before);
  });

  it('rejects an order above available stock without saving it', async () => {
    const productId = await createProduct('Notebook', 9, 2);
    const before = await count('orders');
    const response = await checkout({ productId, quantity: 3 }).expect(400);
    expect(response.body).toMatchObject({
      message: 'Not enough stock for Notebook',
    });
    await expectStock(productId, 2);
    expect(await count('orders')).toBe(before);
  });

  it('rolls back the first stock deduction if the next line fails', async () => {
    const available = await createProduct('Bag', 15, 3);
    const soldOut = await createProduct('Bottle', 8, 0);
    const before = await count('orders');
    await checkout(
      { productId: available, quantity: 2 },
      { productId: soldOut, quantity: 1 },
    ).expect(400);
    await expectStock(available, 3);
    await expectStock(soldOut, 0);
    expect(await count('orders')).toBe(before);
  });

  it('sells the last unit exactly once under concurrent checkout', async () => {
    const productId = await createProduct('Camera', 100, 1);
    const before = await count('orders');
    const item = { productId, quantity: 1 };
    const responses = await Promise.all([checkout(item), checkout(item)]);
    expect(responses.map((response) => response.status).sort()).toEqual([
      201, 400,
    ]);
    await expectStock(productId, 0);
    expect(await count('orders')).toBe(before + 1);
  });

  it('completes simultaneous carts submitted in opposite product order', async () => {
    const a = { productId: await createProduct('Tea', 4, 2), quantity: 1 };
    const b = { productId: await createProduct('Coffee', 6, 2), quantity: 1 };
    await Promise.all([checkout(a, b).expect(201), checkout(b, a).expect(201)]);
    await expectStock(a.productId, 0);
    await expectStock(b.productId, 0);
  });

  it('paginates products oldest first and reports the last page', async () => {
    const before = await count('products');
    await createProduct('First', 1, 1);
    const last = await createProduct('Last', 2, 1);
    const total = before + 2;
    const page = await api.get(`/products?page=${total}&limit=1`).expect(200);
    expect(page.body).toMatchObject({
      items: [{ id: last }],
      page: total,
      limit: 1,
      total,
      totalPages: total,
    });
    await api.get('/products?limit=0').expect(400);
  });

  it('paginates orders newest first without splitting order items', async () => {
    const a = { productId: await createProduct('Pencil', 1, 2), quantity: 1 };
    const b = { productId: await createProduct('Eraser', 2, 2), quantity: 1 };
    const before = await count('orders');
    const first = await checkout(a).expect(201);
    const latest = await checkout(a, b).expect(201);

    const pageOne = await api.get('/orders?page=1&limit=1').expect(200);
    const pageTwo = await api.get('/orders?page=2&limit=1').expect(200);
    expect(pageOne.body).toMatchObject({
      items: [{ id: (latest.body as OrderResponseDto).id, total: '3.00' }],
      page: 1,
      limit: 1,
      total: before + 2,
      totalPages: before + 2,
    });
    expect((pageOne.body as OrderPageDto).items[0].items).toHaveLength(2);
    expect(pageTwo.body).toMatchObject({
      items: [{ id: (first.body as OrderResponseDto).id }],
      page: 2,
    });
    await api.get('/orders?page=0').expect(400);
  });
});
