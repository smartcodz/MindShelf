import type { Product } from "../types/product";

// Temporary. In Part 7 this moves to .env and a typed axios instance.
const PRODUCTS_URL = "http://localhost:3001/products";

// "async" means: this function waits for things and returns a Promise.
export async function fetchProducts(): Promise<Product[]> {
  // 1. Send the request and wait for the response (the waiter comes back).
  const res = await fetch(PRODUCTS_URL);

  // 2. fetch does NOT fail on 404 or 500, so we check the status ourselves.
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  // 3. Unwrap the body into real JavaScript data (this also takes time).
  //    We tell TypeScript what to expect. It cannot verify this for us.
  const data: Product[] = await res.json();

  return data;
}
