import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { AddToCartButton } from "@/features/cart/AddToCartButton";
import { formatPrice } from "@/lib/formatPrice";
import { AdminActions } from "./AdminActions";
import { Rating } from "./Rating";
import type { Product } from "./types";

export const ProductCard = ({ product }: { product: Product }) => (
  <Card className="flex flex-col overflow-hidden">
    <Link to={`/product/${product._id}`} className="group flex flex-1 flex-col">
      <div className="relative aspect-[4/3] bg-white">
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-4 transition-transform group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 border-t p-4 pb-0">
        <p className="text-sm text-muted-foreground">
          {product.brand}, {product.type}
        </p>
        <h3 className="font-semibold group-hover:underline">{product.name}</h3>
        <Rating value={product.rating} />
        <p className="mt-auto pt-2 text-lg font-bold">{formatPrice(product.price)}</p>
      </div>
    </Link>
    <div className="flex flex-col gap-2 p-4 pt-3">
      <AddToCartButton product={product} />
      <AdminActions product={product} />
    </div>
  </Card>
);

export const ProductGrid = ({ products }: { products: Product[] }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {products.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
  </div>
);
