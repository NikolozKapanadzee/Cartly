import { useSearchParams } from "react-router-dom";
import { InfoMessage } from "../messages/info-messages";
import { Button } from "./Button";

type PaginationProps = {
  page: number;
  totalPages: number;
};

export function Pagination({ page, totalPages }: PaginationProps) {
  const [params, setParams] = useSearchParams();
  if (totalPages <= 1) return null;

  function goToPage(nextPage: number) {
    const next = new URLSearchParams(params);
    if (nextPage === 1) next.delete("page");
    else next.set("page", String(nextPage));
    setParams(next);
    window.scrollTo(0, 0);
  }

  return (
    <nav
      aria-label="Product pages"
      className="mt-8 flex items-center justify-center gap-3 text-sm sm:gap-6"
    >
      <Button
        variant="secondary"
        className="min-h-10 rounded-lg border border-stone-200 bg-white focus-visible:outline-offset-2"
        disabled={page === 1}
        onClick={() => goToPage(page - 1)}
      >
        Previous
      </Button>
      <span className="text-center text-stone-600 tabular-nums">
        {InfoMessage.page(page, totalPages)}
      </span>
      <Button
        variant="secondary"
        className="min-h-10 rounded-lg border border-stone-200 bg-white focus-visible:outline-offset-2"
        disabled={page === totalPages}
        onClick={() => goToPage(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
