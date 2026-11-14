import { Link } from "react-router";
import { formatPrice } from "../../lib/utils";

interface CartSummaryProps {
  itemCount: number;
  total: number;
}

export function CartSummary({ itemCount, total }: CartSummaryProps) {
  return (
    <aside
      aria-labelledby="cart-summary-heading"
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
    >
      <h2
        id="cart-summary-heading"
        className="font-display text-xl font-semibold text-gray-900"
      >
        Order summary
      </h2>

      <dl className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-gray-700">
          <dt>{itemCount === 1 ? "1 book" : `${itemCount} books`}</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 pt-3 text-lg font-semibold text-gray-900">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm leading-relaxed text-gray-600">
        You pay by bank transfer, then confirm your order with us on WhatsApp.
        We arrange delivery with you after that.
      </p>

      <Link
        to="/checkout"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand-600 px-5 font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
      >
        Go to checkout
      </Link>

      <Link
        to="/products"
        className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-lg px-5 text-sm font-semibold text-brand-700 transition-colors duration-200 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        Continue shopping
      </Link>
    </aside>
  );
}
