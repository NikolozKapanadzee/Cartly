import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ErrorMessage } from '../common/error-messages';
import { Product } from './entities/product.entity';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  const repository = {
    findAndCount: jest.fn(),
    findOneBy: jest.fn(),
    create: jest.fn((value: Partial<Product>) => value),
    save: jest.fn((value: Partial<Product>) => Promise.resolve(value)),
    remove: jest.fn(),
  };

  let service: ProductsService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ProductsService(repository as unknown as Repository<Product>);
  });

  it('returns a stable page of products with totals', async () => {
    const products = [{ id: 1, name: 'Mug', price: '12.99', stock: 20 }];
    repository.findAndCount.mockResolvedValue([products, 7]);

    await expect(service.findAll({ page: 2, limit: 6 })).resolves.toEqual({
      items: products,
      page: 2,
      limit: 6,
      total: 7,
      totalPages: 2,
    });
    expect(repository.findAndCount).toHaveBeenCalledWith({
      order: { id: 'ASC' },
      skip: 6,
      take: 6,
    });
  });

  it('creates a product with a decimal price string', async () => {
    await service.create({
      name: 'Mug',
      description: 'Ceramic',
      price: 12.9,
      stock: 5,
      imageUrl: 'https://picsum.photos/id/30/400/400',
    });

    expect(repository.create).toHaveBeenCalledWith({
      name: 'Mug',
      description: 'Ceramic',
      price: '12.90',
      stock: 5,
      imageUrl: 'https://picsum.photos/id/30/400/400',
    });
    expect(repository.save).toHaveBeenCalled();
  });

  it('leaves an empty catalog empty', async () => {
    repository.findAndCount.mockResolvedValue([[], 0]);
    await expect(service.findAll({ page: 1, limit: 6 })).resolves.toMatchObject(
      {
        items: [],
        total: 0,
        totalPages: 0,
      },
    );
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('throws when a product is missing', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.findOne(99)).rejects.toThrow(
      ErrorMessage.productNotFound(99),
    );
  });
});
