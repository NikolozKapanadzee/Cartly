import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ErrorMessage } from '../common/error-messages';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

const SEED_PRODUCTS: CreateProductDto[] = [
  {
    name: 'Coffee Mug',
    description: 'Ceramic mug, 350ml',
    price: 12.99,
    stock: 20,
    imageUrl: 'https://picsum.photos/seed/coffee-mug/400/400',
  },
  {
    name: 'T-Shirt',
    description: 'Unisex cotton tee',
    price: 24.5,
    stock: 15,
    imageUrl: 'https://picsum.photos/seed/t-shirt/400/400',
  },
  {
    name: 'Sticker Pack',
    description: 'Set of 8 vinyl stickers',
    price: 4.99,
    stock: 50,
    imageUrl: 'https://picsum.photos/seed/sticker-pack/400/400',
  },
  {
    name: 'Notebook',
    description: 'A5 dotted notebook',
    price: 9,
    stock: 8,
    imageUrl: 'https://picsum.photos/seed/notebook/400/400',
  },
];

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  async onModuleInit() {
    const count = await this.productsRepository.count();
    if (count === 0) {
      await this.productsRepository.save(
        SEED_PRODUCTS.map((product) => this.toProduct(product)),
      );
    }
    await this.stabilizeImageUrls();
  }

  private isUnstablePicsumUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      if (parsed.hostname !== 'picsum.photos') {
        return false;
      }
      return (
        !parsed.pathname.includes('/seed/') && !parsed.pathname.includes('/id/')
      );
    } catch {
      return false;
    }
  }

  private async stabilizeImageUrls() {
    const products = await this.productsRepository.find();
    for (const product of products) {
      if (!this.isUnstablePicsumUrl(product.imageUrl)) {
        continue;
      }
      product.imageUrl = `https://picsum.photos/seed/product-${product.id}/400/400`;
      await this.productsRepository.save(product);
    }
  }

  create(createProductDto: CreateProductDto) {
    const product = this.productsRepository.create(
      this.toProduct(createProductDto),
    );
    return this.productsRepository.save(product);
  }

  findAll() {
    return this.productsRepository.find();
  }

  async findOne(id: number) {
    const product = await this.productsRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(ErrorMessage.productNotFound(id));
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id);
    const { price, ...rest } = updateProductDto;
    Object.assign(product, rest);
    if (price !== undefined) {
      product.price = price.toFixed(2);
    }
    return this.productsRepository.save(product);
  }

  async remove(id: number) {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
    return product;
  }

  private toProduct(dto: CreateProductDto) {
    return {
      name: dto.name,
      description: dto.description ?? '',
      price: dto.price.toFixed(2),
      stock: dto.stock,
      imageUrl: dto.imageUrl,
    };
  }
}
