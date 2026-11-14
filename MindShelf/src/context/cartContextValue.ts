import { createContext } from "react";
import type { CartItem } from "../types/cart";
import type { NewCartItem } from "./cartReducer";

// Everything a component can read or do with the cart.
export interface CartContextValue {
  items: CartItem[];
  itemCount: number; // total number of books
  total: number; // naira
  addItem: (item: NewCartItem, quantity?: number) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

// `null` means "no provider above this component". useCart() checks for it.
export const CartContext = createContext<CartContextValue | null>(null);
