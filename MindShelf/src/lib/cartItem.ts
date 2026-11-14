import type { CartItem } from "../types/cart";
import type { Product } from "../types/product";

// Turns a Product into a cart line. The cart only keeps what it needs.
export function productToCartItem(
  product: Product,
  quantity: number,
): CartItem {
  return {
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    stock: product.stock,
    quantity,
  };
}
