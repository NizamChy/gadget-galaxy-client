import { Link, useNavigate, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { LoadError, Spinner } from "@/components/ui/states";
import { AddToCartButton } from "@/features/cart/AddToCartButton";
import { formatPrice } from "@/lib/formatPrice";
import { AdminActions } from "./AdminActions";
import { useProduct } from "./queries";
import { Rating } from "./Rating";

export default function ProductPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: product, isPending, error, refetch } = useProduct(id);
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  return (
    <Card className="grid overflow-hidden md:grid-cols-2">
      <div className="bg-white p-6 md:border-r">
        <img src={product.image} alt={product.name} className="mx-auto max-h-[28rem] w-full object-contain" />
      </div>
      <div className="flex flex-col items-start gap-4 border-t p-6 md:border-t-0 md:p-8">
        <div>
          <p className="text-muted-foreground">
            <Link
              to={`/products/${encodeURIComponent(product.brand)}`}
              className="underline underline-offset-4"
            >
              {product.brand}
            </Link>
            , {product.type}
          </p>
          <h1 className="page-title mt-1">{product.name}</h1>
        </div>
        <Rating value={product.rating} />
        <p className="text-3xl font-bold">{formatPrice(product.price)}</p>
        <p className="max-w-prose whitespace-pre-line break-words leading-relaxed">{product.description}</p>
        <AddToCartButton product={product} className="w-full sm:w-64" />
        <AdminActions product={product} onDeleted={() => navigate("/products", { replace: true })} />
      </div>
    </Card>
  );
}
