export const ErrorMessage = {
  PAGE_INVALID: 'Page must be an integer between 1 and 2147483647',
  LIMIT_INVALID: 'Limit must be an integer between 1 and 100',

  PRODUCT_NAME_STRING: 'Name must be a string',
  PRODUCT_NAME_REQUIRED: 'Name must not be empty',
  PRODUCT_DESCRIPTION_STRING: 'Description must be a string',
  PRODUCT_PRICE_NUMBER: 'Price must be a number with at most 2 decimal places',
  PRODUCT_PRICE_MIN: 'Price cannot be negative',
  PRODUCT_STOCK_INT: 'Stock must be an integer',
  PRODUCT_STOCK_MIN: 'Stock cannot be negative',
  PRODUCT_IMAGE_URL_STRING: 'Image url must be a string',
  PRODUCT_IMAGE_URL_REQUIRED: 'Image url must not be empty',
  PRODUCT_IMAGE_URL: 'Image url must be a valid URL',

  ORDER_ITEMS_ARRAY: 'Items must be an array',
  ORDER_ITEMS_MIN: 'Order must contain at least one item',
  ORDER_PRODUCT_ID_INT: 'Product id must be an integer',
  ORDER_PRODUCT_ID_MIN: 'Product id must be at least 1',
  ORDER_QUANTITY_INT: 'Quantity must be an integer',
  ORDER_QUANTITY_MIN: 'Quantity must be at least 1',

  productNotFound: (id: number) => `Product ${id} not found`,
  orderNotFound: (id: number) => `Order ${id} not found`,
  notEnoughStock: (name: string) => `Not enough stock for ${name}`,
};
