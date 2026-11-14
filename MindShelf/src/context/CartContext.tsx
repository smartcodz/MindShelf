import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { loadCart, saveCart } from "../lib/cartStorage";
import { CartContext, type CartContextValue } from "./cartContextValue";
import {
  cartReducer,
  getCartCount,
  getCartTotal,
  type CartState,
  type NewCartItem,
} from "./cartReducer";

// Runs once, when the app starts: pick up the cart saved in the browser.
function createInitialState(): CartState {
  return { items: loadCart() };
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    createInitialState,
  );

  // Remember the cart every time it changes.
  useEffect(() => {
    saveCart(state.items);
  }, [state.items]);

  // `dispatch` never changes, so these functions stay the same between renders.
  const addItem = useCallback(
    (item: NewCartItem, quantity: number = 1): void => {
      dispatch({ type: "ADD_ITEM", item, quantity });
    },
    [],
  );

  const removeItem = useCallback((productId: number): void => {
    dispatch({ type: "REMOVE_ITEM", productId });
  }, []);

  const setQuantity = useCallback(
    (productId: number, quantity: number): void => {
      dispatch({ type: "SET_QUANTITY", productId, quantity });
    },
    [],
  );

  const clearCart = useCallback((): void => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      itemCount: getCartCount(state.items),
      total: getCartTotal(state.items),
      addItem,
      removeItem,
      setQuantity,
      clearCart,
    }),
    [state.items, addItem, removeItem, setQuantity, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
