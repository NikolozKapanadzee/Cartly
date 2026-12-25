export const SWAGGER_PATH = 'docs';

export const swaggerDocumentOptions = {
  title: 'Cartly API',
  version: '1.0',
  description: [
    'Mini e-commerce checkout API.',
    '',
    '- **Products** live in the database (name, price, stock, image URL).',
    '- **Cart** is not stored on the server. The client sends `productId` and `quantity` only.',
    '- **Orders** recalculate totals from database prices, check stock, and persist items in a transaction.',
  ].join('\n'),
};
