import { useSearchParams } from "react-router-dom";
import { ProductList } from "../components/ProductList";
import { InfoMessage } from "../messages/info-messages";

export function CatalogPage() {
  const [params] = useSearchParams();
  const requestedPage = Number(params.get("page"));
  const page =
    Number.isInteger(requestedPage) &&
    requestedPage > 0 &&
    requestedPage <= 2147483647
      ? requestedPage
      : 1;

  return (
    <>
      <h1 className="mb-2 text-3xl font-semibold text-stone-900">Products</h1>
      <p className="mb-8 text-stone-500">{InfoMessage.CATALOG_INTRO}</p>
      <ProductList key={page} page={page} />
    </>
  );
}
