export const SuccessMessage = {
  ORDER_CONFIRMED: 'Your order is confirmed.',
  inCart: (name: string, quantity: number) =>
    `${name} added to cart. Quantity: ${quantity}.`,
} as const;
