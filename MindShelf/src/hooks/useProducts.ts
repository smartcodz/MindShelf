import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys";
import { getProducts } from "../services/productService";

// Gets the list of books and keeps it in the shared cache.
export function useProducts() {
  return useQuery({
    queryKey: queryKeys.products.all,
    queryFn: getProducts,
  });
}
