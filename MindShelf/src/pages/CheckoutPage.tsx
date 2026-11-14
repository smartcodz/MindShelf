import { useState } from "react";
import { Link } from "react-router";
import { BankDetailsCard } from "../components/checkout/BankDetailsCard";
import { CheckoutForm } from "../components/checkout/CheckoutForm";
import { OrderSummary } from "../components/checkout/OrderSummary";
import { EmptyState } from "../components/ui/EmptyState";
import { useCart } from "../hooks/useCart";
import { BANK_DETAILS } from "../lib/constants";
import type { CheckoutFormValues } from "../types/cart";

// TEMPORARY: this page only lets us test the form. In Step 4 it becomes the
// real checkout page that opens WhatsApp.
export function CheckoutPage() {
  const { items, total } = useCart();
  const [submitted, setSubmitted] = useState<CheckoutFormValues | null>(null);

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-gray-900">
          Checkout
        </h1>
        <div className="mt-8">
          <EmptyState
            title="Your cart is empty"
            description="Add a few books first, then come back to place your order."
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
        Checkout
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-12">
        <div>
          <CheckoutForm onSubmit={setSubmitted}>
            {/* The bank details sit just above the button, so the customer
                sees how to pay BEFORE sending the order. */}
            <BankDetailsCard bankDetails={BANK_DETAILS} total={total} />
          </CheckoutForm>

          {submitted !== null && (
            <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-4">
              <p className="text-sm font-semibold text-green-900">
                The form is valid. These are the tidied values:
              </p>
              <pre className="mt-2 overflow-x-auto text-sm text-green-900">
                {JSON.stringify(submitted, null, 2)}
              </pre>
            </div>
          )}
        </div>

        <OrderSummary items={items} total={total} />
      </div>
    </section>
  );
}
