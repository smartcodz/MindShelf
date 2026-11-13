import { ArrowLeft } from "lucide-react";
import { Link, Outlet } from "react-router";
import logo from "../assets/logo.png";

// Heights and shades of the little "books on a shelf" drawing.
const SHELF_BOOKS: readonly { height: string; shade: string }[] = [
  { height: "h-24", shade: "bg-brand-300" },
  { height: "h-32", shade: "bg-brand-500" },
  { height: "h-28", shade: "bg-brand-200" },
  { height: "h-36", shade: "bg-brand-400" },
  { height: "h-24", shade: "bg-brand-600" },
  { height: "h-32", shade: "bg-brand-300" },
];

export function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel: only on large screens */}
      <aside className="hidden flex-col justify-between bg-brand-900 p-12 text-white lg:flex">
        {/* The logo is purple, so it sits on a white tile to stay visible */}
        <Link
          to="/"
          className="inline-flex w-fit rounded-lg bg-white px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
        >
          <img src={logo} alt="MindShelf logo" className="h-9 w-auto" />
        </Link>

        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight">
            Books and learning that help you grow.
          </h2>
          <p className="mt-4 max-w-md text-brand-100">
            Order your books on WhatsApp, pay by bank transfer, and join our
            trainings on finance, marriage and personal development.
          </p>

          {/* One memorable visual: books standing on a shelf line */}
          <div className="mt-12" aria-hidden="true">
            <div className="flex items-end gap-2">
              {SHELF_BOOKS.map((book, index) => (
                <div
                  key={index}
                  className={`w-8 rounded-t-sm ${book.height} ${book.shade}`}
                />
              ))}
            </div>
            <div className="h-1 rounded-full bg-brand-300" />
          </div>
        </div>

        <p className="text-sm text-brand-200">MindShelf</p>
      </aside>

      {/* Form panel */}
      <div className="flex min-h-screen flex-col bg-white px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 lg:invisible"
          >
            <img src={logo} alt="MindShelf logo" className="h-9 w-auto" />
          </Link>

          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to store
          </Link>
        </div>

        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
