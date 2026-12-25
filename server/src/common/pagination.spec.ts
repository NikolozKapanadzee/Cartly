import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { PaginationQueryDto } from './pagination';

describe('PaginationQueryDto', () => {
  const pipe = new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  });
  const parse = (query: Record<string, string>) =>
    pipe.transform(query, { type: 'query', metatype: PaginationQueryDto });

  it('defaults to the first page and converts query strings', async () => {
    await expect(parse({})).resolves.toEqual({ page: 1, limit: 6 });
    await expect(parse({ page: '2', limit: '100' })).resolves.toEqual({
      page: 2,
      limit: 100,
    });
  });

  it.each([
    ['page', '0'],
    ['page', '1.5'],
    ['page', 'abc'],
    ['limit', '-1'],
    ['limit', '101'],
    ['limit', ''],
    ['unknown', '1'],
  ])('rejects %s=%s', async (key, value) => {
    await expect(parse({ [key]: value })).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});
