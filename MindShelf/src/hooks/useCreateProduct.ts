import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys";
import { createProduct } from "../services/productService";

// Saves a new book, then tells the cache that the book list is out of date.
export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      // Marks ["products"] (the list) and every ["products", id] as stale.
      // Returning the promise makes the mutation wait until the list is fresh.
      return queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      });
    },
  });
}
