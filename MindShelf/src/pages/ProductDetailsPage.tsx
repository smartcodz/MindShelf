import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { ProductDetails } from "../components/products/ProductDetails";
import { ProductDetailsSkeleton } from "../components/products/ProductDetailsSkeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { useProduct } from "../hooks/useProduct";
import { isNotFoundError } from "../services/api";

// Turns the text from the address bar into a safe whole number.
// Returns null when the text is not a valid book number.
function parseId(value: string | undefined): number | null {
  if (value === undefined) return null;
  if (!/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

function BookNotFound() {
  return (
    <EmptyState
      title="We could not find that book"
      description="The address does not point to a book we have. Go back to the list and pick one."
      action={
        <Link
          to="/products"
          className="inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-5 font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          See all books
        </Link>
      }
    />
  );
}

export function ProductDetailsPage() {
  // Route params are always `string | undefined`, even when they look like numbers.
  const { id: rawId } = useParams();
  const productId = parseId(rawId);

  // With a null id the query is switched off (enabled: false), so no request is sent.
  const {
    data: product,
    isPending,
    isError,
    error,
    refetch,
  } = useProduct(productId);

  function handleRetry(): void {
    void refetch();
  }

  // Decide which ONE state to show.
  function renderContent() {
    // The address has no valid id: nothing to load.
    if (productId === null) {
      return <BookNotFound />;
    }
    // We have the book (from the cache or the server): show it.
    if (product !== undefined) {
      return <ProductDetails product={product} />;
    }
    if (isError) {
      // 404 means "no such book": not a network problem, so no retry button.
      if (isNotFoundError(error)) {
        return <BookNotFound />;
      }
      return (
        <ErrorMessage
          title="This book did not load"
          message="We could not load this book. Check your internet connection and try again."
          onRetry={handleRetry}
        />
      );
    }
    return <ProductDetailsSkeleton />;
  }

  const isLoading = productId !== null && isPending;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/products"
        className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to books
      </Link>

      <div className="mt-6">
        <p role="status" className="sr-only">
          {isLoading ? "Loading book..." : ""}
        </p>
        <div aria-busy={isLoading}>{renderContent()}</div>
      </div>
    </section>
  );
}
