import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ProductCard } from "../products/ProductCard";
import { ProductSkeleton } from "../products/ProductSkeleton";
import { EmptyState } from "../ui/EmptyState";
import { ErrorMessage } from "../ui/ErrorMessage";
import type { Product } from "../../types/product";

// TEMPORARY: we fetch inside the component for now (the same pattern as
// ProductsPage). The address and the fetch code are copied from there. In
// Part 7 they move to a service file, and in Part 8 TanStack Query shares
// the data between pages.
const PRODUCTS_URL = "http://localhost:3001/products";
const FEATURED_COUNT = 4;
// Two columns on phones, four from large screens. Used by the list AND the
// skeleton, so the page does not jump when the books arrive.
const FEATURED_GRID_CLASSES = "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4";

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Changing this number makes the effect run again (our "Try again").
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    // Set to true if the page is left before the books arrive.
    let isCancelled = false;

    async function loadProducts(): Promise<void> {
      try {
        const res = await fetch(PRODUCTS_URL);
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data: Product[] = await res.json();
        // We only need the first few books for the home page.
        if (!isCancelled) setProducts(data.slice(0, FEATURED_COUNT));
      } catch (err: unknown) {
        console.error(err); // for you, the developer
        if (!isCancelled) {
          setError(
            "We could not load the books. Check your internet connection and try again.",
          );
        }
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      isCancelled = true;
    };
  }, [reloadCount]);

  function handleRetry(): void {
    setError(null);
    setIsLoading(true);
    setReloadCount((count) => count + 1);
  }

  // Decide which ONE state to show.
  function renderContent() {
    if (isLoading) {
      return (
        <ProductSkeleton
          count={FEATURED_COUNT}
          gridClassName={FEATURED_GRID_CLASSES}
        />
      );
    }
    if (error) {
      return (
        <ErrorMessage
          title="Popular books did not load"
          message={error}
          onRetry={handleRetry}
        />
      );
    }
    if (products.length === 0) {
      return (
        <EmptyState
          title="No books on the shelf yet"
          description="Books will appear here as soon as they are added to the store."
        />
      );
    }
    return (
      <ul role="list" className={FEATURED_GRID_CLASSES}>
        {products.map((product) => (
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
          {isLoading ? "Loading popular books..." : ""}
        </p>

        <div className="mt-8" aria-busy={isLoading}>
          {renderContent()}
        </div>
      </div>
    </section>
  );
}
