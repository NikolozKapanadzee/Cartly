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
  @IsString({ message: ErrorMessage.PRODUCT_NAME_STRING })
  @IsNotEmpty({ message: ErrorMessage.PRODUCT_NAME_REQUIRED })
  name: string;

  @IsOptional()
  @IsString({ message: ErrorMessage.PRODUCT_DESCRIPTION_STRING })
  description?: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: ErrorMessage.PRODUCT_PRICE_NUMBER },
  )
  @Min(0, { message: ErrorMessage.PRODUCT_PRICE_MIN })
  price: number;

  @Type(() => Number)
  @IsInt({ message: ErrorMessage.PRODUCT_STOCK_INT })
  @Min(0, { message: ErrorMessage.PRODUCT_STOCK_MIN })
  stock: number;

  @IsString({ message: ErrorMessage.PRODUCT_IMAGE_URL_STRING })
  @IsNotEmpty({ message: ErrorMessage.PRODUCT_IMAGE_URL_REQUIRED })
  @IsUrl({}, { message: ErrorMessage.PRODUCT_IMAGE_URL })
  imageUrl: string;
}
