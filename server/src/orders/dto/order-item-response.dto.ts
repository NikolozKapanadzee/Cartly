import { ApiProperty } from '@nestjs/swagger';
import { ProductResponseDto } from '../../products/dto/product-response.dto';

export class OrderItemResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({
    example: '12.99',
    description: 'Product price at purchase time, from the database',
  })
  unitPrice: string;

  @ApiProperty({ type: ProductResponseDto })
  product: ProductResponseDto;
}
