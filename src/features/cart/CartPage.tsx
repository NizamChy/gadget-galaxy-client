import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { formatPrice } from "@/lib/formatPrice";
import { MAX_QUANTITY, useCart, useSetQuantity, type CartLine } from "./queries";
import { countItems, totalPrice } from "./totals";

const Line = ({ product, quantity }: CartLine) => {
  const setQuantity = useSetQuantity();
  const change = (next: number) =>
    setQuantity.mutate(
      { id: product._id, quantity: next },
      { onError: (error) => toast.error(error.message) },
    );

  return (
    <li className="flex gap-4 p-4">
      <img src={product.image} alt="" className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24" />
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <Link to={`/product/${product._id}`} className="font-semibold hover:underline">
            {product.name}
          </Link>
          <p className="text-sm text-muted-foreground">{formatPrice(product.price)} each</p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            aria-label={`One less ${product.name}`}
            disabled={setQuantity.isPending || quantity === 1}
            onClick={() => change(quantity - 1)}
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </Button>
          <span className="w-8 text-center font-semibold" aria-label={`Quantity ${quantity}`}>
            {quantity}
          </span>
          <Button
            variant="outline"
            size="icon"
            aria-label={`One more ${product.name}`}
            disabled={setQuantity.isPending || quantity >= MAX_QUANTITY}
            onClick={() => change(quantity + 1)}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive"
            aria-label={`Remove ${product.name}`}
            disabled={setQuantity.isPending}
            onClick={() => change(0)}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </li>
  );
};

export default function CartPage() {
  const { data: cart, isPending, error, refetch } = useCart();
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;
  if (!cart.length)
    return (
      <EmptyState title="Your cart is empty">
        <Button asChild>
          <Link to="/products">Browse products</Link>
        </Button>
      </EmptyState>
    );

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="page-title mb-5">My cart</h1>
      <Card>
        <ul className="divide-y">
          {cart.map((line) => (
            <Line key={line.product._id} {...line} />
          ))}
        </ul>
        <div className="flex items-center justify-between border-t bg-muted p-4 text-lg font-bold">
          <span>
            Total, {countItems(cart)} {countItems(cart) === 1 ? "item" : "items"}
          </span>
          <span>{formatPrice(totalPrice(cart))}</span>
        </div>
      </Card>
    </div>
  );
}
