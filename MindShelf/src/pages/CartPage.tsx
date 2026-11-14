import { useState } from "react";
import { Link } from "react-router";
import { CartItemRow } from "../components/cart/CartItemRow";
import { CartSummary } from "../components/cart/CartSummary";
import { EmptyState } from "../components/ui/EmptyState";
import { useCart } from "../hooks/useCart";

export function CartPage() {
  const { items, itemCount, total, setQuantity, removeItem, clearCart } =
    useCart();
  // The first tap on "Clear cart" only asks. The second one really clears.
  const [isConfirmingClear, setIsConfirmingClear] = useState<boolean>(false);

  function handleClearCart(): void {
    clearCart();
    setIsConfirmingClear(false);
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-gray-900">
          Your cart
        </h1>
        <div className="mt-8">
          <EmptyState
            title="Your cart is empty"
            description="Pick a few books and they will wait for you here."
            action={
              <Link
                to="/products"
                className="inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-5 font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Browse books
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-gray-900">
        Your cart
      </h1>
      <p role="status" className="mt-2 text-sm text-gray-600">
        {itemCount === 1 ? "1 book" : `${itemCount} books`} in your cart
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-12">
        <div>
          <ul
            role="list"
            className="divide-y divide-gray-200 border-y border-gray-200"
          >
            {items.map((item) => (
              <CartItemRow
                key={item.productId}
                item={item}
                onQuantityChange={setQuantity}
                onRemove={removeItem}
              />
            ))}
          </ul>

          <div className="mt-4">
            {isConfirmingClear ? (
              <div
                role="group"
                aria-label="Confirm clearing the cart"
                className="flex flex-wrap items-center gap-2"
              >
                <p className="text-sm font-medium text-gray-900">
                  Remove all books from your cart?
                </p>
                <button
                  type="button"
                  onClick={handleClearCart}
                  className="inline-flex min-h-11 items-center rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                  Yes, clear cart
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfirmingClear(false)}
                  className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  Keep my books
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsConfirmingClear(true)}
                className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                Clear cart
              </button>
            )}
          </div>
        </div>

        <CartSummary itemCount={itemCount} total={total} />
      </div>
    </section>
  );
}
