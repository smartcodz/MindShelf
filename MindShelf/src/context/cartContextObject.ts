import { createContext } from "react";
import type { CartItem } from "../types/cart";

export interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

// null means "no provider above this component".
export const CartContext = createContext<CartContextValue | null>(null);
