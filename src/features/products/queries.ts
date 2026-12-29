import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { ProductInput } from "./schema";
import type { Product } from "./types";

export const useProducts = () =>
  useQuery({ queryKey: ["products"], queryFn: () => api<Product[]>("/product") });

export const useProduct = (id: string) => {
  const client = useQueryClient();
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => api<Product>(`/product/${encodeURIComponent(id)}`),
    // Shown at once when the list was already loaded.
    placeholderData: () => client.getQueryData<Product[]>(["products"])?.find(({ _id }) => _id === id),
  });
};

// A changed product also changes what carts show.
const useRefresh = () => {
  const client = useQueryClient();
  return () =>
    Promise.all([
      client.invalidateQueries({ queryKey: ["products"] }),
      client.invalidateQueries({ queryKey: ["private", "cart"] }),
    ]);
};

export const useSaveProduct = (id?: string) => {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (body: ProductInput) =>
      api<Product>(id ? `/product/${id}` : "/product", { method: id ? "PUT" : "POST", body, signedIn: true }),
    onSuccess: refresh,
  });
};

export const useDeleteProduct = () => {
  const client = useQueryClient();
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (id: string) => api(`/product/${id}`, { method: "DELETE", signedIn: true }),
    onSuccess: (_, id) => {
      client.setQueryData<Product[]>(["products"], (list) => list?.filter(({ _id }) => _id !== id));
      // Without waiting: the open detail page would ask for the product that is gone.
      client.removeQueries({ queryKey: ["products", id] });
      void refresh();
    },
  });
};
