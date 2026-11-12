interface ProductSkeletonProps {
  count?: number;
}

// Grey placeholder cards shaped like real ProductCards, so the page does not
// jump when the books arrive. Keep the grid classes the same as ProductGrid.
export function ProductSkeleton({ count = 8 }: ProductSkeletonProps) {
  return (
    <ul
      role="list"
      aria-hidden="true"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
    >
      {Array.from({ length: count }, (_, index) => (
        // Index as key is fine here: the placeholders never reorder.
        <li key={index}>
          <div className="animate-pulse motion-reduce:animate-none">
            <div className="aspect-[2/3] rounded-lg bg-gray-200" />
            <div className="mt-3 h-4 w-1/3 rounded bg-gray-200" />
            <div className="mt-2 h-4 w-full rounded bg-gray-200" />
            <div className="mt-1.5 h-4 w-2/3 rounded bg-gray-200" />
            <div className="mt-3 flex items-center justify-between">
              <div className="h-5 w-16 rounded bg-gray-200" />
              <div className="h-5 w-10 rounded bg-gray-200" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
