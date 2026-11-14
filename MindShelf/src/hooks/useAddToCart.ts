import type { Product } from "../types/product";
import { useCart } from "./useCart";
import { useToastMessage } from "./useToastMessage";

// Adds one book to the cart, but only as many copies as we really have.
// Pages call addToCart(quantity) and show the `toast` it returns.
export function useAddToCart(product: Product) {
  const { items, addItem } = useCart();
  const { toast, showToast } = useToastMessage();

  function addToCart(quantity: number): void {
    if (product.stock < 1) {
      showToast(`${product.name} is out of stock right now.`, "error");
      return;
    }

    const alreadyInCart =
      items.find((item) => item.productId === product.id)?.quantity ?? 0;
    const stillAvailable = product.stock - alreadyInCart;

    if (stillAvailable < 1) {
      showToast(
        `You already have all ${product.stock} available copies in your cart.`,
        "error",
      );
      return;
    }

    // Never add more than what is left in stock.
    const amountToAdd = Math.min(quantity, stillAvailable);

    // The book goes in WITHOUT a quantity. The quantity is the second value.
    addItem(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        stock: product.stock,
      },
      amountToAdd,
    );

    if (amountToAdd < quantity) {
      showToast(
        `Added ${amountToAdd}. You now have all ${product.stock} available copies in your cart.`,
      );
      return;
    }

    showToast(
      amountToAdd === 1
        ? `${product.name} added to your cart.`
        : `${amountToAdd} copies of ${product.name} added to your cart.`,
    );
  }

  return { addToCart, toast };
}
