import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { OrderItem } from '../../orders/entities/order-item.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', default: '' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: string;

  @Column({ type: 'int' })
  stock: number;

  @Column({ default: 'https://picsum.photos/seed/cartly/400/400' })
  imageUrl: string;

  @OneToMany(() => OrderItem, (item) => item.product)
  orderItems: OrderItem[];
}