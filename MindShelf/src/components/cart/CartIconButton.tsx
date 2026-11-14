import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../hooks/useCart";

export function CartIconButton() {
  const { itemCount } = useCart();

  const label =
    itemCount === 0
      ? "Your cart is empty"
      : `Your cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  return (
    <Link
      to="/cart"
      aria-label={label}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-700 transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <ShoppingCart className="h-5 w-5" aria-hidden="true" />
      {itemCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-semibold text-white"
        >
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      )}
    </Link>
  );
}
