import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  Min,
  ValidateNested,
} from 'class-validator';
import { ErrorMessage } from '../../common/error-messages';

export class CreateOrderItemDto {
  @ApiProperty({ example: 1, description: 'Existing product id' })
  @Type(() => Number)
  @IsInt({ message: ErrorMessage.ORDER_PRODUCT_ID_INT })
  @Min(1, { message: ErrorMessage.ORDER_PRODUCT_ID_MIN })
  productId: number;

  @ApiProperty({
    example: 2,
    description: 'Must be at least 1 and not exceed stock',
  })
  @Type(() => Number)
  @IsInt({ message: ErrorMessage.ORDER_QUANTITY_INT })
  @Min(1, { message: ErrorMessage.ORDER_QUANTITY_MIN })
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({
    type: [CreateOrderItemDto],
    description:
      'Cart lines. Do not send prices; the server reads them from the product table.',
  })
  @IsArray({ message: ErrorMessage.ORDER_ITEMS_ARRAY })
  @ArrayMinSize(1, { message: ErrorMessage.ORDER_ITEMS_MIN })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
}
