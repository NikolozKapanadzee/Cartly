import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Coffee Mug' })
  name: string;

  @ApiProperty({ example: 'Ceramic mug, 350ml' })
  description: string;

  @ApiProperty({
    example: '12.99',
    description: 'Stored as a decimal string to avoid floating-point money errors',
  })
  price: string;

  @ApiProperty({ example: 20 })
  stock: number;

  @ApiProperty({ example: 'https://picsum.photos/seed/coffee-mug/400/400' })
  imageUrl: string;
}
