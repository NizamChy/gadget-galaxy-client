import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import type { Product } from "@/features/products/types";
import { api } from "@/lib/api";

export const MAX_QUANTITY = 10;

export interface CartLine {
  product: Product;
  quantity: number;
}

const useCartKey = () => ["private", "cart", useAuth().user?.uid];

export const useCart = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: useCartKey(),
    queryFn: () => api<CartLine[]>("/mycart", { signedIn: true }),
    enabled: Boolean(user),
  });
};

// Quantity 0 takes the product out. The server answers with the whole cart.
export const useSetQuantity = () => {
  const client = useQueryClient();
  const queryKey = useCartKey();
  return useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      quantity
        ? api<CartLine[]>(`/mycart/${id}`, { method: "PUT", body: { quantity }, signedIn: true })
        : api<CartLine[]>(`/mycart/${id}`, { method: "DELETE", signedIn: true }),
    // One change at a time, so an older answer cannot replace a newer one.
    scope: { id: "cart" },
    onMutate: () => client.cancelQueries({ queryKey }),
    onSuccess: (cart) => client.setQueryData(queryKey, cart),
  });
};
