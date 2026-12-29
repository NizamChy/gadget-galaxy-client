import { ShoppingCart } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/useAuth";
import type { Product } from "@/features/products/types";
import { MAX_QUANTITY, useCart, useSetQuantity } from "./queries";

export const AddToCartButton = ({ product, className }: { product: Product; className?: string }) => {
  const { user, loading } = useAuth();
  const { data: cart, isPending } = useCart();
  const setQuantity = useSetQuantity();
  const navigate = useNavigate();
  const location = useLocation();

  const inCart = cart?.find((line) => line.product._id === product._id)?.quantity ?? 0;
  const full = inCart >= MAX_QUANTITY;

  const add = () => {
    if (!user) {
      toast.info("Sign in to use your cart");
      navigate("/signin", { state: location.pathname + location.search });
      return;
    }
    setQuantity.mutate(
      { id: product._id, quantity: inCart + 1 },
      {
        onSuccess: () => toast.success(`${product.name} added to your cart`),
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <Button
      onClick={add}
      className={className}
      // Until the cart is known, adding could lower an amount that is already there.
      disabled={loading || setQuantity.isPending || full || Boolean(user && isPending)}
    >
      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
      {full ? "Maximum in cart" : inCart ? `Add another (${inCart} in cart)` : "Add to cart"}
    </Button>
  );
};
