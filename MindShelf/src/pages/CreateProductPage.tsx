import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { ProductForm } from "../components/products/ProductForm";
import { Toast } from "../components/ui/Toast";
import type { CreateProductInput, Product } from "../types/product";

// TEMPORARY: fetch lives in the page for now.
// Part 7 moves it into services/productService.ts.
const PRODUCTS_URL = "http://localhost:3001/products";

// How long the toast stays visible before we go to the books list.
const REDIRECT_DELAY_MS = 1500;

type SaveStatus = "idle" | "saving" | "saved";

// A book without an id goes in. The server gives it an id and sends it back.
async function postProduct(input: CreateProductInput): Promise<Product> {
  const res = await fetch(PRODUCTS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  // fetch does NOT throw on 404 or 500, so we check this ourselves.
  if (!res.ok) {
    throw new Error(`The server replied with status ${res.status}.`);
  }

  const created: Product = await res.json();
  return created;
}

export function CreateProductPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [savedTitle, setSavedTitle] = useState<string>("");
  const redirectTimer = useRef<number | undefined>(undefined);

  // If the user leaves the page early, cancel the pending redirect.
  useEffect(() => {
    return () => window.clearTimeout(redirectTimer.current);
  }, []);

  async function handleValidBook(product: CreateProductInput): Promise<void> {
    if (status !== "idle") return; // never save the same book twice

    setStatus("saving");
    setSubmitError(null);

    try {
      const created = await postProduct(product);
      setSavedTitle(created.name);
      setStatus("saved");
      redirectTimer.current = window.setTimeout(() => {
        navigate("/products");
      }, REDIRECT_DELAY_MS);
    } catch {
      // Back to idle so the user can try again. The form keeps what they typed.
      setStatus("idle");
      setSubmitError(
        "We could not save this book. Check that the server is running (npm run server), then try again.",
      );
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
            // Stay locked after success too, until the redirect happens.
            isSaving={status !== "idle"}
            submitError={submitError}
          />
        </div>
      </div>

      {status === "saved" && (
        <Toast message={`${savedTitle} was added to the shelf.`} />
      )}
    </section>
  );
}
