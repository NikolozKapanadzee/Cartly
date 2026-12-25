import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';
import type { FindManyOptions, ObjectLiteral, Repository } from 'typeorm';
import { ErrorMessage } from './error-messages';

export class PaginationQueryDto {
  @ApiPropertyOptional({ default: 1, minimum: 1, maximum: 2147483647 })
  @Type(() => Number)
  @IsInt({ message: ErrorMessage.PAGE_INVALID })
  @Min(1, { message: ErrorMessage.PAGE_INVALID })
  @Max(2147483647, { message: ErrorMessage.PAGE_INVALID })
  page: number = 1;

  @ApiPropertyOptional({ default: 6, minimum: 1, maximum: 100 })
  @Type(() => Number)
  @IsInt({ message: ErrorMessage.LIMIT_INVALID })
  @Min(1, { message: ErrorMessage.LIMIT_INVALID })
  @Max(100, { message: ErrorMessage.LIMIT_INVALID })
  limit: number = 6;
}

export class PageMetadataDto {
  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  total: number;

  @ApiProperty()
  totalPages: number;
}

export async function paginate<T extends ObjectLiteral>(
  repository: Repository<T>,
  { page, limit }: PaginationQueryDto,
  options: FindManyOptions<T>,
) {
  const [items, total] = await repository.findAndCount({
    ...options,
    skip: (page - 1) * limit,
    take: limit,
  });

  return { items, page, limit, total, totalPages: Math.ceil(total / limit) };
}
