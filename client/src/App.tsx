import { ProductList } from './components/ProductList';

function App() {
  return (
    <div className="min-h-svh">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p className="text-xl font-semibold tracking-tight text-stone-900">
            Cartly
          </p>
          <p className="text-sm text-stone-500">Catalog</p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="mb-2 text-3xl font-semibold text-stone-900">
          Products
        </h1>
        <p className="mb-8 text-stone-500">
          Browse the catalog. Cart comes next.
        </p>
        <ProductList />
      </main>
    </div>
  );
}

export default App
