import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys";
import { isNotFoundError } from "../services/api";
import { getProductById } from "../services/productService";

// Gets ONE book. Pass `null` when the address has no valid id: the query
// then waits instead of sending a request.
export function useProduct(id: number | null) {
  return useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => {
      if (id === null) {
        throw new Error("A book id is required.");
      }
      return getProductById(id);
    },
    // Do not fetch until we have a valid id.
    enabled: id !== null,
    // A missing book will not appear if we ask again, so never retry a 404.
    // For other errors (like a weak network), try up to 2 more times.
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < 2,
  });
}
