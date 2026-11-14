import { useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { ProductForm } from "../components/products/ProductForm";
import { Toast } from "../components/ui/Toast";
import { useCreateProduct } from "../hooks/useCreateProduct";
import type { CreateProductInput } from "../types/product";

// How long the toast stays visible before we go to the books list.
const REDIRECT_DELAY_MS = 1500;

export function CreateProductPage() {
  const navigate = useNavigate();
  const createMutation = useCreateProduct();
  const redirectTimer = useRef<number | undefined>(undefined);

  // If the user leaves the page early, cancel the pending redirect.
  useEffect(() => {
    return () => window.clearTimeout(redirectTimer.current);
  }, []);

  // Locked while saving, and also after success until the redirect happens.
  const isLocked = createMutation.isPending || createMutation.isSuccess;
  // The saved book comes back from the server (with its new id).
  const savedBook = createMutation.data;

  async function handleValidBook(product: CreateProductInput): Promise<void> {
    if (isLocked) return; // never save the same book twice

    try {
      await createMutation.mutateAsync(product);
      redirectTimer.current = window.setTimeout(() => {
        navigate("/products");
      }, REDIRECT_DELAY_MS);
    } catch (err: unknown) {
      // The error is kept inside the mutation (isError), and the form keeps
      // what the user typed. We only log it for you, the developer.
      console.error(err);
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/products"
        className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to books
      </Link>

      <div className="mt-6 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-gray-900">
          Add a book
        </h1>

        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <ProductForm
            onSubmit={handleValidBook}
            isSaving={isLocked}
            submitError={
              createMutation.isError
                ? "We could not save this book. Check that the server is running (npm run server), then try again."
                : null
            }
          />
        </div>
      </div>

      {savedBook !== undefined && (
        <Toast message={`${savedBook.name} was added to the shelf.`} />
      )}
    </section>
  );
}
