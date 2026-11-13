// Grey placeholder shaped like the real details page, so nothing jumps
// when the book arrives. Keep the grid classes the same as ProductDetails.
export function ProductDetailsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start lg:gap-12"
    >
      <div className="mx-auto w-full max-w-xs animate-pulse motion-reduce:animate-none lg:max-w-none">
        <div className="aspect-[2/3] rounded-xl bg-gray-200" />
      </div>

      <div className="animate-pulse motion-reduce:animate-none">
        <div className="h-4 w-24 rounded bg-gray-200" />
        <div className="mt-3 h-9 w-3/4 rounded bg-gray-200" />
        <div className="mt-4 h-5 w-24 rounded bg-gray-200" />
        <div className="mt-6 h-9 w-36 rounded bg-gray-200" />
        <div className="mt-3 h-6 w-24 rounded-full bg-gray-200" />
        <div className="mt-6 space-y-2">
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-2/3 rounded bg-gray-200" />
        </div>
        <div className="mt-8 h-11 w-64 rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}
