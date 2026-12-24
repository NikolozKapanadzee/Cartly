import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class OrdersService {
  constructor(private readonly dataSource: DataSource) {}

  create(createOrderDto: CreateOrderDto) {
    const items = createOrderDto.items ?? [];
    if (items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    return this.dataSource.transaction(async (manager) => {
      const orderItems: OrderItem[] = [];
      let total = 0;

      for (const item of items) {
        if (item.quantity < 1) {
          throw new BadRequestException('Quantity must be at least 1');
        }

        const product = await manager.findOne(Product, {
          where: { id: item.productId },
          lock: { mode: 'pessimistic_write' },
        });

        if (!product) {
          throw new NotFoundException(`Product ${item.productId} not found`);
        }

        if (item.quantity > product.stock) {
          throw new BadRequestException(
            `Not enough stock for ${product.name}`,
          );
        }

        const unitPrice = Number(product.price);
        total += unitPrice * item.quantity;
        product.stock -= item.quantity;
        await manager.save(product);

        const orderItem = manager.create(OrderItem, {
          quantity: item.quantity,
          unitPrice: unitPrice.toFixed(2),
          product,
        });
        orderItems.push(orderItem);
      }

      const order = manager.create(Order, {
        status: OrderStatus.CONFIRMED,
        total: total.toFixed(2),
        items: orderItems,
      });

      return manager.save(order);
    });
  }

  findAll() {
    return this.dataSource.getRepository(Order).find({
      relations: { items: { product: true } },
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const order = await this.dataSource.getRepository(Order).findOne({
      where: { id },
      relations: { items: { product: true } },
    });
    if (!order) {
      throw new NotFoundException(`Order ${id} not found`);
    }
    return order;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}