import type { ComponentType, ReactNode } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { Spinner } from "@/components/ui/states";
import { PrivateRoute } from "@/features/auth/PrivateRoute";
import HomePage from "@/features/home/HomePage";
import { AdminRoute } from "@/features/users/AdminRoute";
import { ErrorPage } from "./ErrorPage";
import { MainLayout } from "./MainLayout";

type Importer = () => Promise<{ default: ComponentType }>;
type Guard = ComponentType<{ children: ReactNode }>;

// Each page is downloaded when it is first visited.
const page = (path: string, load: Importer, Guard?: Guard) => ({
  path,
  lazy: async () => {
    const { default: Page } = await load();
    return {
      element: Guard ? (
        <Guard>
          <Page />
        </Guard>
      ) : (
        <Page />
      ),
    };
  },
});

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <Spinner />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: "/", element: <HomePage /> },
          // An address from the first version of the site.
          { path: "/newarrivals", element: <Navigate to="/products" replace /> },
          page("/products/:brandName?", () => import("@/features/products/ProductsPage")),
          page("/product/:id", () => import("@/features/products/ProductPage")),
          page("/signin", () => import("@/features/auth/SignInPage")),
          page("/signup", () => import("@/features/auth/SignUpPage")),
          page("/mycart", () => import("@/features/cart/CartPage"), PrivateRoute),
          page("/addproduct", () => import("@/features/products/AddProductPage"), AdminRoute),
          page("/updateproduct/:id", () => import("@/features/products/EditProductPage"), AdminRoute),
          page("/users", () => import("@/features/users/UsersPage"), AdminRoute),
        ],
      },
    ],
  },
]);
