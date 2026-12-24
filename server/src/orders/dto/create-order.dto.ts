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
  @Type(() => Number)
  @IsInt({ message: ErrorMessage.ORDER_PRODUCT_ID_INT })
  @Min(1, { message: ErrorMessage.ORDER_PRODUCT_ID_MIN })
  productId: number;

  @Type(() => Number)
  @IsInt({ message: ErrorMessage.ORDER_QUANTITY_INT })
  @Min(1, { message: ErrorMessage.ORDER_QUANTITY_MIN })
  quantity: number;
}

export class CreateOrderDto {
  @IsArray({ message: ErrorMessage.ORDER_ITEMS_ARRAY })
  @ArrayMinSize(1, { message: ErrorMessage.ORDER_ITEMS_MIN })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
}
