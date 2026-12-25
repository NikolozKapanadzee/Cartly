import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ErrorMessage } from '../common/error-messages';
import { Product } from './entities/product.entity';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  const repository = {
    count: jest.fn().mockResolvedValue(1),
    find: jest.fn(),
    findOneBy: jest.fn(),
    create: jest.fn((value) => value),
    save: jest.fn(async (value) => value),
    remove: jest.fn(),
  };

  let service: ProductsService;

  beforeEach(() => {
    jest.clearAllMocks();
    repository.count.mockResolvedValue(1);
    repository.find.mockResolvedValue([]);
    service = new ProductsService(
      repository as unknown as Repository<Product>,
    );
  });

  it('returns all products', async () => {
    const products = [{ id: 1, name: 'Mug', price: '12.99', stock: 20 }];
    repository.find.mockResolvedValue(products);

    await expect(service.findAll()).resolves.toEqual(products);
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

  it('rewrites random picsum urls to stable seed urls', async () => {
    repository.find.mockResolvedValue([
      { id: 1, imageUrl: 'https://picsum.photos/400/400' },
      { id: 2, imageUrl: 'https://picsum.photos/seed/coffee-mug/400/400' },
    ]);

    await service.onModuleInit();

    expect(repository.save).toHaveBeenCalledTimes(1);
    expect(repository.save).toHaveBeenCalledWith({
      id: 1,
      imageUrl: 'https://picsum.photos/seed/product-1/400/400',
    });
  });

  it('throws when a product is missing', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toBeInstanceOf(NotFoundException);
    await expect(service.findOne(99)).rejects.toThrow(
      ErrorMessage.productNotFound(99),
    );
  });
});
