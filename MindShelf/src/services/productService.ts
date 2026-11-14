import { api } from "./api";
import type { CreateProductInput, Product } from "../types/product";

// Get every book in the store.
export async function getProducts(): Promise<Product[]> {
  const response = await api.get<Product[]>("/products");
  return response.data;
}

// Get one book by its id. Throws an error with status 404 if it does not exist.
export async function getProductById(id: number): Promise<Product> {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
}

// Save a new book. json-server adds the id and sends back the saved book.
export async function createProduct(
  input: CreateProductInput,
): Promise<Product> {
  const response = await api.post<Product>("/products", input);
  return response.data;
}
