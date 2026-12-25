import { useState } from 'react';
import type { Product } from '../types/product';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const outOfStock = product.stock === 0;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="aspect-square bg-stone-100">
        {imageFailed ? (
          <div className="flex h-full items-center justify-center text-sm text-stone-400">
            No image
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
            {outOfStock ? 'Out of stock' : `${product.stock} in stock`}
          </p>
        </div>
      </div>
    </article>
  );
}
