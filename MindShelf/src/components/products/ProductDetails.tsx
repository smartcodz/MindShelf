import { useState } from "react";
import { ShoppingCart, Star } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { QuantitySelector } from "../ui/QuantitySelector";
import { Toast } from "../ui/Toast";
import { BookCover } from "./BookCover";
import { useAddToCart } from "../../hooks/useAddToCart";
import { formatPrice } from "../../lib/utils";
import type { Product } from "../../types/product";

interface ProductDetailsProps {
  product: Product;
}

// Same number ProductCard uses for "Only N left".
const LOW_STOCK_THRESHOLD = 3;
// Nobody needs to order more than this at once in one click.
const MAX_QUANTITY = 10;

export function ProductDetails({ product }: ProductDetailsProps) {
  // true when the cover image could not be loaded
  const [imageFailed, setImageFailed] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(1);
  const { addToCart, toast } = useAddToCart(product);

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= LOW_STOCK_THRESHOLD;
  const maxQuantity = Math.min(product.stock, MAX_QUANTITY);
  // An empty `image` means "no real cover yet", so we draw one instead.
  const showPhoto = product.image.trim() !== "" && !imageFailed;

  function handleAddToCart(): void {
    addToCart(quantity);
  }

  return (
    <article className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start lg:gap-12">
      {/* Cover */}
      <div className="mx-auto w-full max-w-xs lg:max-w-none">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-brand-50 shadow-md ring-1 ring-gray-900/5">
          {showPhoto ? (
            <img
              src={product.image}
              alt={`Cover of ${product.name}`}
              width={400}
              height={600}
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <BookCover title={product.name} category={product.category} />
          )}
        </div>
      </div>

      {/* Information */}
      <div>
        <p className="text-sm font-medium text-brand-700">{product.category}</p>

        <h1 className="mt-1 font-display text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
          {product.name}
        </h1>

        <p className="mt-3 flex items-center gap-1.5 text-gray-700">
          <Star
            className="h-5 w-5 fill-amber-400 text-amber-400"
            aria-hidden="true"
          />
          <span aria-hidden="true">{product.rating.toFixed(1)}</span>
          <span className="sr-only">
            Rated {product.rating.toFixed(1)} out of 5
          </span>
        </p>

        <p className="mt-5 text-3xl font-semibold text-brand-700">
          {formatPrice(product.price)}
        </p>

        <div className="mt-3">
          {isOutOfStock ? (
            <Badge variant="danger">Out of stock</Badge>
          ) : isLowStock ? (
            <Badge variant="warning">Only {product.stock} left</Badge>
          ) : (
            <Badge variant="success">In stock</Badge>
          )}
        </div>

        <p className="mt-6 max-w-prose text-base leading-relaxed text-gray-700">
          {product.description}
        </p>

        {/* Purchase area */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          {isOutOfStock ? (
            <div className="flex flex-col gap-4">
              <p className="text-gray-700">
                This book is out of stock right now. Please check back soon.
              </p>
              <div>
                <Button type="button" disabled>
                  Out of stock
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-1.5 text-sm font-medium text-gray-900">
                  Quantity
                </p>
                <QuantitySelector
                  value={quantity}
                  max={maxQuantity}
                  onChange={setQuantity}
                  label={`Quantity of ${product.name}`}
                />
              </div>
              <Button type="button" onClick={handleAddToCart}>
                <span className="inline-flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                  Add to cart
                </span>
              </Button>
            </div>
          )}
        </div>
      </div>

      {toast && <Toast message={toast.message} variant={toast.variant} />}
    </article>
  );
}
