import { useState } from "react";
import { BookOpen, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { formatPrice } from "../../lib/utils";
import type { CartItem } from "../../types/cart";
import { QuantitySelector } from "../ui/QuantitySelector";

interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItemRow({
  item,
  onQuantityChange,
  onRemove,
}: CartItemRowProps) {
  // true when the cover image could not be loaded
  const [imageFailed, setImageFailed] = useState<boolean>(false);

  // An empty `image` means "no real cover yet", so we show a plain cover.
  const showPhoto = item.image.trim() !== "" && !imageFailed;
  const hasAllCopies = item.quantity >= item.stock;

  return (
    <li className="flex gap-4 py-5 sm:gap-6">
      {/* Cover */}
      <Link
        to={`/products/${item.productId}`}
        className="block w-20 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:w-24"
        aria-label={`View ${item.name}`}
      >
        <div className="aspect-[2/3] overflow-hidden rounded-lg bg-brand-50 shadow-sm ring-1 ring-gray-900/5">
          {showPhoto ? (
            <img
              src={item.image}
              alt=""
              width={96}
              height={144}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-brand-600">
              <BookOpen className="h-8 w-8" aria-hidden="true" />
            </div>
          )}
        </div>
      </Link>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-base font-semibold leading-snug text-gray-900">
              <Link
                to={`/products/${item.productId}`}
                className="rounded hover:text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              {formatPrice(item.price)} each
            </p>
          </div>

          <p className="shrink-0 text-base font-semibold text-gray-900">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <QuantitySelector
            value={item.quantity}
            max={item.stock}
            onChange={(quantity) => onQuantityChange(item.productId, quantity)}
            label={`Quantity of ${item.name}`}
          />

          <button
            type="button"
            onClick={() => onRemove(item.productId)}
            aria-label={`Remove ${item.name} from cart`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Remove
          </button>
        </div>

        {hasAllCopies && (
          <p className="mt-2 text-sm text-amber-700">
            You have all {item.stock} copies we have.
          </p>
        )}
      </div>
    </li>
  );
}
