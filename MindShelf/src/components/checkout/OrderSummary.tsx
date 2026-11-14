import { Link } from "react-router";
import { formatPrice } from "../../lib/utils";
import type { CartItem } from "../../types/cart";

interface OrderSummaryProps {
  items: CartItem[];
  total: number;
}

export function OrderSummary({ items, total }: OrderSummaryProps) {
  return (
    <aside
      aria-labelledby="order-summary-heading"
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="order-summary-heading"
          className="font-display text-xl font-semibold text-gray-900"
        >
          Your order
        </h2>
        <Link
          to="/cart"
          className="inline-flex min-h-11 items-center rounded px-1 text-sm font-semibold text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          Edit cart
        </Link>
      </div>

      <ul role="list" className="mt-4 divide-y divide-gray-200">
        {items.map((item) => (
          <li
            key={item.productId}
            className="flex items-start justify-between gap-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900">{item.name}</p>
              <p className="mt-0.5 text-sm text-gray-600">
                {item.quantity} x {formatPrice(item.price)}
              </p>
            </div>
            <p className="shrink-0 text-sm font-semibold text-gray-900">
              {formatPrice(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-4 text-lg font-semibold text-gray-900">
        <span>Total to pay</span>
        <span>{formatPrice(total)}</span>
      </div>
    </aside>
  );
}
