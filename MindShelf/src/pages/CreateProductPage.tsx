import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { ProductForm } from "../components/products/ProductForm";

export function CreateProductPage() {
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
          <ProductForm />
        </div>
      </div>
    </section>
  );
}
