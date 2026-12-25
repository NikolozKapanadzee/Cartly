import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getProducts } from "../api/products";
import { ErrorMessage } from "../messages/error-messages";
import { InfoMessage } from "../messages/info-messages";
import type { Page } from "../types/pagination";
import type { Product } from "../types/product";
import { Button } from "./Button";
import { Pagination } from "./Pagination";
import { ProductCard } from "./ProductCard";

export function ProductList({ page }: { page: number }) {
  const [result, setResult] = useState<Page<Product> | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getProducts(page, controller.signal)
      .then(setResult)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [page, attempt]);

  if (failed) {
    return (
      <div
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800"
      >
        <p>{ErrorMessage.PRODUCTS_LOAD}</p>
        <Button
          className="mt-3"
          onClick={() => {
            setFailed(false);
            setAttempt((current) => current + 1);
          }}
        >
          Retry
        </Button>
      </div>
    );
  }

  if (!result) {
    return (
      <p role="status" className="text-stone-500">
        {InfoMessage.PRODUCTS_LOADING}
      </p>
    );
  }

  if (page > Math.max(result.totalPages, 1)) {
    return <Navigate to="/" replace />;
  }

  if (result.total === 0) {
    return <p className="text-stone-500">{InfoMessage.PRODUCTS_EMPTY}</p>;
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination page={page} totalPages={result.totalPages} />
    </>
  );
}
