import { ProductCard } from "./ProductCard";
import type { Product } from "../../types/product";

interface ProductGridProps {
  products: Product[];
}

// Layout only. Loading, error and empty states belong to the page.
export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul
      role="list"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6"
    >
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
