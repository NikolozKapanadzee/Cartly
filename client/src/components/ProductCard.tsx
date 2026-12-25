import { useState } from 'react';
import { useCart } from '../cart/useCart';
import { InfoMessage } from '../messages/info-messages';
import { SuccessMessage } from '../messages/success-messages';
import type { Product } from '../types/product';
import { Button } from './Button';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { items, addProduct, isSubmitting } = useCart();
  const [imageFailed, setImageFailed] = useState(false);
  const inCart = items.find((item) => item.productId === product.id);
  const outOfStock = product.stock === 0;
  const atMax = inCart !== undefined && inCart.quantity >= product.stock;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="aspect-square bg-stone-100">
        {imageFailed ? (
          <div className="flex h-full items-center justify-center text-sm text-stone-400">
            {InfoMessage.IMAGE_UNAVAILABLE}
          </div>
        ) : (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold text-stone-900">{product.name}</h2>
        {product.description ? (
          <p className="line-clamp-2 text-sm text-stone-500">
            {product.description}
          </p>
        ) : null}
        <div className="mt-auto flex items-end justify-between pt-2">
          <p className="text-base font-medium text-stone-900">
            ${product.price}
          </p>
          <p
            className={`text-sm ${outOfStock ? 'text-red-600' : 'text-stone-500'}`}
          >
            {outOfStock
              ? InfoMessage.OUT_OF_STOCK
              : InfoMessage.inStock(product.stock)}
          </p>
        </div>
        <span role="status" className="sr-only">
          {inCart && SuccessMessage.inCart(product.name, inCart.quantity)}
        </span>
        <Button
          className="mt-3"
          onClick={() => addProduct(product)}
          disabled={isSubmitting || outOfStock || atMax}
        >
          {outOfStock
            ? InfoMessage.OUT_OF_STOCK
            : atMax
              ? InfoMessage.MAX_IN_CART
              : inCart
                ? 'Add another'
                : 'Add to cart'}
        </Button>
      </div>
    </article>
  );
}
