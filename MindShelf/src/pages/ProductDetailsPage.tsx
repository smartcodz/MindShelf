import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";
import { ProductDetails } from "../components/products/ProductDetails";
import { ProductDetailsSkeleton } from "../components/products/ProductDetailsSkeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorMessage } from "../components/ui/ErrorMessage";
import type { Product } from "../types/product";

// TEMPORARY: the address is written here for now (a third copy!). In Part 7
// it moves to .env and a service file.
const PRODUCTS_URL = "http://localhost:3001/products";

// ONE state instead of four separate true/false values. TypeScript only lets
// us read `state.product` after we checked that the status is "success".
type LoadState =
  | { status: "loading" }
  | { status: "not-found" }
  | { status: "error" }
  | { status: "success"; product: Product };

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

interface ProductDetailsContentProps {
  productId: number;
}

// Loads ONE book and decides what to show. The parent gives it a `key`, so
// when the id changes this component starts fresh (back to "loading").
function ProductDetailsContent({ productId }: ProductDetailsContentProps) {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  // Changing this number makes the effect run again (our "Try again").
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    // Set to true if the page is left before the book arrives.
    let isCancelled = false;

    async function loadProduct(): Promise<void> {
      try {
        const res = await fetch(`${PRODUCTS_URL}/${productId}`);
        // 404 means "no such book": not a network problem, so no retry.
        if (res.status === 404) {
          if (!isCancelled) setState({ status: "not-found" });
          return;
        }
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const product: Product = await res.json();
        if (!isCancelled) setState({ status: "success", product });
      } catch (err: unknown) {
        console.error(err); // for you, the developer
        if (!isCancelled) setState({ status: "error" });
      }
    }

    loadProduct();

    return () => {
      isCancelled = true;
    };
  }, [productId, reloadCount]);

  function handleRetry(): void {
    setState({ status: "loading" });
    setReloadCount((count) => count + 1);
  }

  function renderContent() {
    switch (state.status) {
      case "loading":
        return <ProductDetailsSkeleton />;
      case "not-found":
        return <BookNotFound />;
      case "error":
        return (
          <ErrorMessage
            title="This book did not load"
            message="We could not load this book. Check your internet connection and try again."
            onRetry={handleRetry}
          />
        );
      case "success":
        return <ProductDetails product={state.product} />;
    }
  }

  return (
    <>
      <p role="status" className="sr-only">
        {state.status === "loading" ? "Loading book..." : ""}
      </p>
      <div aria-busy={state.status === "loading"}>{renderContent()}</div>
    </>
  );
}

export function ProductDetailsPage() {
  // Route params are always `string | undefined`, even when they look like numbers.
  const { id: rawId } = useParams();
  const productId = parseId(rawId);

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
        {productId === null ? (
          <BookNotFound />
        ) : (
          <ProductDetailsContent key={productId} productId={productId} />
        )}
      </div>
    </section>
  );
}
