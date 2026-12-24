import { ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ErrorMessage } from '../../common/error-messages';
import { CreateOrderDto } from './create-order.dto';

function messagesOf(errors: ValidationError[]): string[] {
  return errors.flatMap((error) => [
    ...Object.values(error.constraints ?? {}),
    ...messagesOf(error.children ?? []),
  ]);
}

describe('CreateOrderDto', () => {
  it('accepts a valid order', async () => {
    const dto = plainToInstance(CreateOrderDto, {
      items: [{ productId: 1, quantity: 2 }],
    });

    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it('rejects an empty items list', async () => {
    const dto = plainToInstance(CreateOrderDto, { items: [] });
    const errors = await validate(dto);

    expect(messagesOf(errors)).toContain(ErrorMessage.ORDER_ITEMS_MIN);
  });

  it('rejects quantity below 1', async () => {
    const dto = plainToInstance(CreateOrderDto, {
      items: [{ productId: 1, quantity: 0 }],
    });
    const errors = await validate(dto);

    expect(messagesOf(errors)).toContain(ErrorMessage.ORDER_QUANTITY_MIN);
  });
});
