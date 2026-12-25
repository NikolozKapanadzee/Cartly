import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { ErrorMessage } from '../common/error-messages';
import { Product } from '../products/entities/product.entity';
import { OrderStatus } from './entities/order.entity';
import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  let service: OrdersService;

  const mug = {
    id: 1,
    name: 'Coffee Mug',
    price: '12.99',
    stock: 10,
  };

  const manager = {
    findOne: jest.fn(),
    save: jest.fn((value: object) => Promise.resolve(value)),
    create: jest.fn((_entity: unknown, data: object) => data),
  };

  const dataSource = {
    transaction: jest.fn((work: (em: typeof manager) => Promise<unknown>) =>
      work(manager),
    ),
    getRepository: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: DataSource,
          useValue: dataSource,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('paginates orders newest first and includes their product details', async () => {
    const findAndCount = jest.fn().mockResolvedValue([[], 4]);
    dataSource.getRepository.mockReturnValue({ findAndCount });

    await expect(service.findAll({ page: 3, limit: 2 })).resolves.toEqual({
      items: [],
      page: 3,
      limit: 2,
      total: 4,
      totalPages: 2,
    });
    expect(findAndCount).toHaveBeenCalledWith({
      order: { id: 'DESC' },
      relations: { items: { product: true } },
      skip: 4,
      take: 2,
    });
  });

  it('creates an order using the database price and decrements stock', async () => {
    manager.findOne.mockResolvedValue({ ...mug });

    const order = await service.create({
      items: [{ productId: 1, quantity: 2 }],
    });

    expect(order.status).toBe(OrderStatus.CONFIRMED);
    expect(order.total).toBe('25.98');
    expect(order.items[0]).toMatchObject({
      quantity: 2,
      unitPrice: '12.99',
    });
    expect(manager.save).toHaveBeenCalledWith(
      expect.objectContaining({ id: 1, stock: 8 }),
    );
  });

  it('locks products by ascending ID without rearranging the submitted cart', async () => {
    const items = [
      { productId: 10, quantity: 1 },
      { productId: 2, quantity: 1 },
    ];
    manager.findOne
      .mockResolvedValueOnce({ ...mug, id: 2 })
      .mockResolvedValueOnce({ ...mug, id: 10 });

    await service.create({ items });

    expect(manager.findOne).toHaveBeenNthCalledWith(1, Product, {
      where: { id: 2 },
      lock: { mode: 'pessimistic_write' },
    });
    expect(manager.findOne).toHaveBeenNthCalledWith(2, Product, {
      where: { id: 10 },
      lock: { mode: 'pessimistic_write' },
    });
    expect(items.map((item) => item.productId)).toEqual([10, 2]);
  });

  it('rejects orders that exceed stock', async () => {
    manager.findOne.mockResolvedValue({ ...mug, stock: 1 });

    await expect(
      service.create({ items: [{ productId: 1, quantity: 5 }] }),
    ).rejects.toBeInstanceOf(BadRequestException);

    await expect(
      service.create({ items: [{ productId: 1, quantity: 5 }] }),
    ).rejects.toThrow(ErrorMessage.notEnoughStock('Coffee Mug'));
  });

  it('rejects a missing product', async () => {
    manager.findOne.mockResolvedValue(null);

    await expect(
      service.create({ items: [{ productId: 99, quantity: 1 }] }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects an empty cart', () => {
    expect(() => service.create({ items: [] })).toThrow(
      ErrorMessage.ORDER_ITEMS_MIN,
    );
    expect(dataSource.transaction).not.toHaveBeenCalled();
  });
});
