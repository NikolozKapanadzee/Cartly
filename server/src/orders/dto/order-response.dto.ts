import { ApiProperty } from '@nestjs/swagger';
import { PageMetadataDto } from '../../common/pagination';
import { OrderStatus } from '../entities/order.entity';
import { OrderItemResponseDto } from './order-item-response.dto';

export class OrderResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ enum: OrderStatus, example: OrderStatus.CONFIRMED })
  status: OrderStatus;

  @ApiProperty({
    example: '25.98',
    description: 'Sum of unitPrice × quantity, calculated on the server',
  })
  total: string;

  @ApiProperty({ example: '2026-12-25T13:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ type: [OrderItemResponseDto] })
  items: OrderItemResponseDto[];
}

export class OrderPageDto extends PageMetadataDto {
  @ApiProperty({ type: [OrderResponseDto] })
  items: OrderResponseDto[];
}
