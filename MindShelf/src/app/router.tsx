import { createBrowserRouter } from "react-router";
import type { RouteObject } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { CreateProductPage } from "../pages/CreateProductPage";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { PlaceholderPage } from "../pages/PlaceholderPage";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";
import { ProductsPage } from "../pages/ProductsPage";

// The "directory board": each address and the page that shows there.
// As we build real pages, we replace each PlaceholderPage with the real one.
const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductsPage /> },
      { path: "products/new", element: <CreateProductPage /> },
      { path: "products/:id", element: <ProductDetailsPage /> },
      { path: "cart", element: <PlaceholderPage title="Your cart" /> },
      { path: "checkout", element: <PlaceholderPage title="Checkout" /> },
      { path: "events", element: <PlaceholderPage title="Events" /> },
      { path: "login", element: <PlaceholderPage title="Log in" /> },
      { path: "register", element: <PlaceholderPage title="Create account" /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
