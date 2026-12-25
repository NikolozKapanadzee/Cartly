import { ProductList } from '../components/ProductList';

export function CatalogPage() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold text-stone-900">Products</h1>
      <p className="mb-8 text-stone-500">Add items to your cart when you are ready.</p>
      <ProductList />
    </>
  );
}
