import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Min,
} from 'class-validator';
import { ErrorMessage } from '../../common/error-messages';

export class CreateProductDto {
  @ApiProperty({ example: 'Coffee Mug' })
  @IsString({ message: ErrorMessage.PRODUCT_NAME_STRING })
  @IsNotEmpty({ message: ErrorMessage.PRODUCT_NAME_REQUIRED })
  name: string;

  @ApiPropertyOptional({ example: 'Ceramic mug, 350ml' })
  @IsOptional()
  @IsString({ message: ErrorMessage.PRODUCT_DESCRIPTION_STRING })
  description?: string;

  @ApiProperty({ example: 12.99, description: 'Unit price. Max 2 decimal places.' })
  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: ErrorMessage.PRODUCT_PRICE_NUMBER },
  )
  @Min(0, { message: ErrorMessage.PRODUCT_PRICE_MIN })
  price: number;

  @ApiProperty({ example: 20, description: 'Units available to sell' })
  @Type(() => Number)
  @IsInt({ message: ErrorMessage.PRODUCT_STOCK_INT })
  @Min(0, { message: ErrorMessage.PRODUCT_STOCK_MIN })
  stock: number;

  @ApiProperty({
    example: 'https://picsum.photos/seed/coffee-mug/400/400',
    description: 'Public image URL (no file upload)',
  })
  @IsString({ message: ErrorMessage.PRODUCT_IMAGE_URL_STRING })
  @IsNotEmpty({ message: ErrorMessage.PRODUCT_IMAGE_URL_REQUIRED })
  @IsUrl({}, { message: ErrorMessage.PRODUCT_IMAGE_URL })
  imageUrl: string;
}
