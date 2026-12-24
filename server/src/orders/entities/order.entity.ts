import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  import { OrderItem } from './order-item.entity';
  
  export enum OrderStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    CANCELLED = 'cancelled',
  }
  
  @Entity()
  export class Order {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING })
    status: OrderStatus;
  
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    total: string;
  
    @CreateDateColumn()
    createdAt: Date;
  
    @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
    items: OrderItem[];
  }