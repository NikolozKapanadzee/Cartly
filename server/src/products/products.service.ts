import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ErrorMessage } from '../common/error-messages';
import { paginate, PaginationQueryDto } from '../common/pagination';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  create(createProductDto: CreateProductDto) {
    const product = this.productsRepository.create(
      this.toProduct(createProductDto),
    );
    return this.productsRepository.save(product);
  }

  findAll(query: PaginationQueryDto) {
    return paginate(this.productsRepository, query, { order: { id: 'ASC' } });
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
