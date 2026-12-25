export const SuccessMessage = {
  inCart: (name: string, quantity: number) =>
    `${name} added to cart. Quantity: ${quantity}.`,
} as const;
