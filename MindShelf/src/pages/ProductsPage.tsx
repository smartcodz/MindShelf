import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import { ProductFilters } from "../components/products/ProductFilters";
import { ProductGrid } from "../components/products/ProductGrid";
import { ProductSkeleton } from "../components/products/ProductSkeleton";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import { Spinner } from "../components/ui/Spinner";
import { useDebounce } from "../hooks/useDebounce";
import type { Category, Product } from "../types/product";

// TEMPORARY: the address is written here for now. In Part 7 it moves to .env
// and a service file, so the page never knows where the API lives.
const PRODUCTS_URL = "http://localhost:3001/products";

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Changing this number makes the effect run again (our "Try again").
  const [reloadCount, setReloadCount] = useState<number>(0);

  // Filter state. `searchTerm` updates on every keystroke so the box feels
  // instant; `debouncedSearch` updates only after a 300ms pause.
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [category, setCategory] = useState<Category | "All">("All");
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    // Set to true if the page is left before the books arrive.
    let isCancelled = false;

    async function loadProducts(): Promise<void> {
      try {
        const res = await fetch(PRODUCTS_URL);
        // fetch only fails on network problems. A 404 or 500 still "succeeds",
        // so we check res.ok ourselves.
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        // This type tells TypeScript what we EXPECT. It does not check the data.
        const data: Product[] = await res.json();
        if (!isCancelled) setProducts(data);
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

    // Cleanup: runs when the page closes or before the effect runs again.
    return () => {
      isCancelled = true;
    };
  }, [reloadCount]);

  function handleRetry(): void {
    setError(null);
    setIsLoading(true);
    setReloadCount((count) => count + 1);
  }

  function handleClearFilters(): void {
    setSearchTerm("");
    setCategory("All");
  }

  // Client-side filtering: we already have all the books in memory.
  const query = debouncedSearch.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  const hasActiveFilters = query !== "" || category !== "All";

  // Decide which ONE state to show.
  function renderContent() {
    if (isLoading) {
      return <ProductSkeleton />;
    }
    if (error) {
      return (
        <ErrorMessage
          title="Books did not load"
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
          action={
            <Button type="button" onClick={handleRetry}>
              Reload books
            </Button>
          }
        />
      );
    }
    if (filteredProducts.length === 0) {
      return (
        <EmptyState
          title="No books match your search"
          description="Try a different word, or choose another category."
          action={
            <Button type="button" onClick={handleClearFilters}>
              Clear filters
            </Button>
          }
        />
      );
    }
    return <ProductGrid products={filteredProducts} />;
  }

  // Small status line under the heading (read aloud by screen readers).
  let statusText: string | null = null;
  if (!isLoading && !error) {
    const bookWord = products.length === 1 ? "book" : "books";
    statusText = hasActiveFilters
      ? `Showing ${filteredProducts.length} of ${products.length} ${bookWord}`
      : `${products.length} ${bookWord}`;
  }

  // Show the filters unless there was an error or the store is truly empty.
  const showFilters = !error && (isLoading || products.length > 0);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Heading on the left, "Add a book" on the right (stacked on phones) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-gray-900">
            Books
          </h1>

          {/* min-h-5 keeps the space reserved, so the grid does not jump */}
          <p
            role="status"
            className="mt-2 flex min-h-5 items-center gap-2 text-sm text-gray-600"
          >
            {isLoading ? (
              <>
                <Spinner className="h-4 w-4" />
                Loading books...
              </>
            ) : (
              statusText
            )}
          </p>
        </div>

        <Link
          to="/products/new"
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-brand-600 px-5 font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add a book
        </Link>
      </div>

      {showFilters && (
        <div className="mt-6">
          <ProductFilters
            search={searchTerm}
            onSearchChange={setSearchTerm}
            category={category}
            onCategoryChange={setCategory}
            disabled={isLoading}
          />
        </div>
      )}

      <div className="mt-8" aria-busy={isLoading}>
        {renderContent()}
      </div>
    </section>
  );
}
