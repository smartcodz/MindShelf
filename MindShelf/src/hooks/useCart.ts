import { useContext } from "react";
import {
  CartContext,
  type CartContextValue,
} from "../context/cartContextValue";

// The one way components read or change the cart.
export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (context === null) {
    throw new Error(
      "useCart must be used inside <CartProvider>. Check that AppProviders wraps your app.",
    );
  }

  return context;
}
