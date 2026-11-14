import type { CartItem } from "../types/cart";

const CART_STORAGE_KEY = "mindshelf-cart";

// Checks ONE unknown value. After this returns true, TypeScript knows it is a CartItem.
function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.productId === "number" &&
    Number.isInteger(item.productId) &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.image === "string" &&
    typeof item.stock === "number" &&
    Number.isInteger(item.stock) &&
    item.stock >= 1 &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 1
  );
}

// Reads the saved cart. Anything missing, broken or edited gives an empty cart
// (or just drops the bad lines) instead of crashing the app.
export function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<number>();
    const items: CartItem[] = [];

    for (const entry of parsed as unknown[]) {
      if (!isCartItem(entry) || seen.has(entry.productId)) continue;
      seen.add(entry.productId);
      items.push({ ...entry, quantity: Math.min(entry.quantity, entry.stock) });
    }

    return items;
  } catch {
    // localStorage blocked (private mode) or the text is not valid JSON.
    return [];
  }
}

// Saves the cart. If the browser refuses (storage full or blocked), the cart
// still works for this visit; it just will not be remembered.
export function saveCart(items: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Nothing to do.
  }
}
