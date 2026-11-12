// One formatter, created once, reused for every price.
const priceFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0, // naira prices in a bookstore need no kobo
});

// 12500 becomes "₦12,500"
export function formatPrice(amount: number): string {
  return priceFormatter.format(amount);
}
