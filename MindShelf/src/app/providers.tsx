import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { CartProvider } from "../context/CartContext";

// Created ONCE, outside the component. If we created it inside, every
// re-render would make a new empty cache and the librarian would forget everything.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // For 1 minute after a fetch, stored data counts as fresh: no new request.
      staleTime: 60 * 1000,
      // After a failed request, try 2 more times before showing an error.
      retry: 2,
    },
  },
});

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {/* The cart is UI state (lives in the browser), so it sits beside the
          server-state provider. */}
      <CartProvider>{children}</CartProvider>
      {/* Developer tool. It is left out of the production build automatically.
          Bottom-left keeps it away from the WhatsApp button. */}
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}
