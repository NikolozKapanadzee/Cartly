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
    imageUrl: 'https://picsum.photos/id/30/400/400',
  },
  {
    name: 'T-Shirt',
    description: 'Unisex cotton tee',
    price: 24.5,
    stock: 15,
    imageUrl: 'https://picsum.photos/id/1011/400/400',
  },
  {
    name: 'Sticker Pack',
    description: 'Set of 8 vinyl stickers',
    price: 4.99,
    stock: 50,
    imageUrl: 'https://picsum.photos/id/20/400/400',
  },
  {
    name: 'Notebook',
    description: 'A5 dotted notebook',
    price: 9,
    stock: 8,
    imageUrl: 'https://picsum.photos/id/24/400/400',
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
