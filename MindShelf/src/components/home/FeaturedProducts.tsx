import { Link } from "react-router";
import { ProductCard } from "../products/ProductCard";
import { ProductSkeleton } from "../products/ProductSkeleton";
import { EmptyState } from "../ui/EmptyState";
import { ErrorMessage } from "../ui/ErrorMessage";
import { useProducts } from "../../hooks/useProducts";
import { getErrorMessage } from "../../services/api";

const FEATURED_COUNT = 4;
// Two columns on phones, four from large screens. Used by the list AND the
// skeleton, so the page does not jump when the books arrive.
const FEATURED_GRID_CLASSES = "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4";

export function FeaturedProducts() {
  // The SAME hook as the Books page, so both share one cached list.
  const { data, isPending, isError, error, refetch } = useProducts();

  // We only need the first few books for the home page.
  const featured = (data ?? []).slice(0, FEATURED_COUNT);

  function handleRetry(): void {
    void refetch();
  }

  // Decide which ONE state to show.
  function renderContent() {
    if (isPending) {
      return (
        <ProductSkeleton
          count={FEATURED_COUNT}
          gridClassName={FEATURED_GRID_CLASSES}
        />
      );
    }
    if (isError) {
      return (
        <ErrorMessage
          title="Popular books did not load"
          message={getErrorMessage(error)}
          onRetry={handleRetry}
        />
      );
    }
    if (featured.length === 0) {
      return (
        <EmptyState
          title="No books on the shelf yet"
          description="Books will appear here as soon as they are added to the store."
        />
      );
    }
    return (
      <ul role="list" className={FEATURED_GRID_CLASSES}>
        {featured.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section aria-labelledby="featured-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="featured-heading"
              className="text-2xl font-semibold text-gray-900 sm:text-3xl"
            >
              Popular books
            </h2>
            <p className="mt-1 text-gray-600">A few good places to start.</p>
          </div>
          <Link
            to="/products"
            className="inline-flex min-h-11 items-center font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 hover:underline"
          >
            View all books
          </Link>
        </div>

        {/* Always in the page, so screen readers announce the change */}
        <p role="status" className="sr-only">
          {isPending ? "Loading popular books..." : ""}
        </p>

        <div className="mt-8" aria-busy={isPending}>
          {renderContent()}
        </div>
      </div>
    </section>
  );
}
