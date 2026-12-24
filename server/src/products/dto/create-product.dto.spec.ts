import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ErrorMessage } from '../../common/error-messages';
import { CreateProductDto } from './create-product.dto';

describe('CreateProductDto', () => {
  it('accepts a valid product', async () => {
    const dto = plainToInstance(CreateProductDto, {
      name: 'Mug',
      price: 12.99,
      stock: 20,
      imageUrl: 'https://picsum.photos/id/30/400/400',
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('rejects an empty name', async () => {
    const dto = plainToInstance(CreateProductDto, {
      name: '',
      price: 12.99,
      stock: 20,
    });
    const errors = await validate(dto);
    const messages = errors.flatMap((error) =>
      Object.values(error.constraints ?? {}),
    );

    expect(messages).toContain(ErrorMessage.PRODUCT_NAME_REQUIRED);
  });

  it('rejects a negative price', async () => {
    const dto = plainToInstance(CreateProductDto, {
      name: 'Mug',
      price: -1,
      stock: 20,
      imageUrl: 'https://picsum.photos/id/30/400/400',
    });
    const errors = await validate(dto);
    const messages = errors.flatMap((error) =>
      Object.values(error.constraints ?? {}),
    );

    expect(messages).toContain(ErrorMessage.PRODUCT_PRICE_MIN);
  });

  it('rejects a missing image url', async () => {
    const dto = plainToInstance(CreateProductDto, {
      name: 'Mug',
      price: 12.99,
      stock: 20,
    });
    const errors = await validate(dto);
    const messages = errors.flatMap((error) =>
      Object.values(error.constraints ?? {}),
    );

    expect(messages).toContain(ErrorMessage.PRODUCT_IMAGE_URL_REQUIRED);
  });
});
