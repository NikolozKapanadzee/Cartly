import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

const SEED_PRODUCTS: CreateProductDto[] = [
  {
    name: 'Coffee Mug',
    description: 'Ceramic mug, 350ml',
    price: '12.99',
    stock: 20,
  },
  {
    name: 'T-Shirt',
    description: 'Unisex cotton tee',
    price: '24.50',
    stock: 15,
  },
  {
    name: 'Sticker Pack',
    description: 'Set of 8 vinyl stickers',
    price: '4.99',
    stock: 50,
  },
  {
    name: 'Notebook',
    description: 'A5 dotted notebook',
    price: '9.00',
    stock: 8,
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
      await this.productsRepository.save(SEED_PRODUCTS);
    }
  }

  create(createProductDto: CreateProductDto) {
    const product = this.productsRepository.create(createProductDto);
    return this.productsRepository.save(product);
  }

  findAll() {
    return this.productsRepository.find();
  }

  async findOne(id: number) {
    const product = await this.productsRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(`Product ${id} not found`);
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id);
    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async remove(id: number) {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
    return product;
  }
}
