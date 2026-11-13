import { useState } from "react";
import { Link } from "react-router";
import { Star } from "lucide-react";
import { Badge } from "../ui/Badge";
import { BookCover } from "./BookCover";
import { formatPrice } from "../../lib/utils";
import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
}

// Show "Only N left" when stock is this low.
const LOW_STOCK_THRESHOLD = 3;

export function ProductCard({ product }: ProductCardProps) {
  // true when the cover image could not be loaded
  const [imageFailed, setImageFailed] = useState<boolean>(false);

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;

  // An empty `image` means "no real cover yet", so we draw one instead.
  const showPhoto = product.image.trim() !== "" && !imageFailed;

  return (
    <article className="group relative flex h-full flex-col">
      {/* Cover */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-brand-50 shadow-sm ring-1 ring-gray-900/5 transition-shadow duration-200 group-hover:shadow-lg motion-reduce:transition-none">
        {showPhoto ? (
          <img
            src={product.image}
            alt={`Cover of ${product.name}`}
            width={400}
            height={600}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
              isOutOfStock ? "opacity-60" : ""
            }`}
          />
        ) : (
          <div
            className={`h-full w-full transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
              isOutOfStock ? "opacity-60" : ""
            }`}
          >
            <BookCover title={product.name} category={product.category} />
          </div>
        )}

        {(isOutOfStock || isLowStock) && (
          <div className="absolute left-2 top-2">
            {isOutOfStock ? (
              <Badge variant="danger">Out of stock</Badge>
            ) : (
              <Badge variant="warning">Only {product.stock} left</Badge>
            )}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-sm text-gray-600">{product.category}</p>

        <h3 className="mt-0.5 line-clamp-2 font-display text-base font-semibold leading-snug text-gray-900">
          {/* Stretched link: the ::after layer makes the whole card clickable. */}
          <Link
            to={`/products/${product.id}`}
            className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-brand-500 focus-visible:after:ring-offset-2"
          >
            {product.name}
          </Link>
        </h3>

        {/* mt-auto pushes this row to the bottom so all cards line up */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="text-base font-semibold text-brand-700">
            {formatPrice(product.price)}
          </p>
          <p className="flex items-center gap-1 text-sm text-gray-700">
            <Star
              className="h-4 w-4 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            <span aria-hidden="true">{product.rating.toFixed(1)}</span>
            <span className="sr-only">
              Rated {product.rating.toFixed(1)} out of 5
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}
