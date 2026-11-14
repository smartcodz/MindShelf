import type { CartItem } from "../types/cart";

export interface CartState {
  items: CartItem[];
}

// What a page hands to the cart: a book, without the quantity.
export type NewCartItem = Omit<CartItem, "quantity">;

// Every thing that can happen to the cart. The `type` label tells TypeScript
// which other fields each action carries.
export type CartAction =
  | { type: "ADD_ITEM"; item: NewCartItem; quantity: number }
  | { type: "REMOVE_ITEM"; productId: number }
  | { type: "SET_QUANTITY"; productId: number; quantity: number }
  | { type: "CLEAR_CART" };

// A whole number from 1 up to the stock we have.
function clampQuantity(quantity: number, stock: number): number {
  return Math.min(Math.max(Math.floor(quantity), 1), stock);
}

// If a new kind of action is added and the switch forgets it, TypeScript
// reports an error here at build time.
function assertNever(value: never): never {
  throw new Error(`Unhandled cart action: ${JSON.stringify(value)}`);
}

// The rulebook. It never changes `state`; it always returns a NEW cart.
export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { item, quantity } = action;
      // Out of stock or a nonsense quantity: ignore the request.
      if (item.stock < 1 || !Number.isFinite(quantity) || quantity < 1) {
        return state;
      }

      const exists = state.items.some(
        (line) => line.productId === item.productId,
      );

      if (!exists) {
        return {
          items: [
            ...state.items,
            { ...item, quantity: clampQuantity(quantity, item.stock) },
          ],
        };
      }

      // Same book again: raise the quantity (never above stock) and refresh
      // the stock number we know about.
      return {
        items: state.items.map((line) =>
          line.productId === item.productId
            ? {
                ...line,
                stock: item.stock,
                quantity: clampQuantity(line.quantity + quantity, item.stock),
              }
            : line,
        ),
      };
    }

    case "REMOVE_ITEM":
      return {
        items: state.items.filter(
          (line) => line.productId !== action.productId,
        ),
      };

    case "SET_QUANTITY": {
      if (!Number.isFinite(action.quantity)) {
        return state;
      }
      // Going below 1 means "I do not want this book".
      if (action.quantity < 1) {
        return {
          items: state.items.filter(
            (line) => line.productId !== action.productId,
          ),
        };
      }
      return {
        items: state.items.map((line) =>
          line.productId === action.productId
            ? { ...line, quantity: clampQuantity(action.quantity, line.stock) }
            : line,
        ),
      };
    }

    case "CLEAR_CART":
      return { items: [] };

    default:
      return assertNever(action);
  }
}

// Total number of books (for the badge in the Navbar).
export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, line) => sum + line.quantity, 0);
}

// Total price in naira.
export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, line) => sum + line.price * line.quantity, 0);
}
