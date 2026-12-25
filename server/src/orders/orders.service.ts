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
import { ErrorMessage } from '../common/error-messages';
import { paginate, PaginationQueryDto } from '../common/pagination';

@Injectable()
export class OrdersService {
  constructor(private readonly dataSource: DataSource) {}

  create(createOrderDto: CreateOrderDto) {
    const items = createOrderDto.items ?? [];
    if (items.length === 0) {
      throw new BadRequestException(ErrorMessage.ORDER_ITEMS_MIN);
    }

    return this.dataSource.transaction(async (manager) => {
      const orderItems: OrderItem[] = [];
      let total = 0;

      for (const item of items) {
        if (item.quantity < 1) {
          throw new BadRequestException(ErrorMessage.ORDER_QUANTITY_MIN);
        }

        const product = await manager.findOne(Product, {
          where: { id: item.productId },
          lock: { mode: 'pessimistic_write' },
        });

        if (!product) {
          throw new NotFoundException(
            ErrorMessage.productNotFound(item.productId),
          );
        }

        if (item.quantity > product.stock) {
          throw new BadRequestException(
            ErrorMessage.notEnoughStock(product.name),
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

  findAll(query: PaginationQueryDto) {
    return paginate(this.dataSource.getRepository(Order), query, {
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
      throw new NotFoundException(ErrorMessage.orderNotFound(id));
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
