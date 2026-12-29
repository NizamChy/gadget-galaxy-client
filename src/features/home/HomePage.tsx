import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LoadError, Spinner } from "@/components/ui/states";
import { BRANDS } from "@/features/products/brands";
import { ProductGrid } from "@/features/products/ProductCard";
import { useProducts } from "@/features/products/queries";

const NewArrivals = () => {
  const { data, isPending, error, refetch } = useProducts();
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;
  return <ProductGrid products={data.slice(0, 4)} />;
};

export default function HomePage() {
  return (
    <div className="flex flex-col gap-14">
      <section className="grid items-center overflow-hidden rounded-xl border bg-white md:grid-cols-2">
        <div className="p-6 md:p-10 lg:p-14">
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight lg:text-5xl">
            Phones, watches and earbuds from the brands you know
          </h1>
          <p className="mt-4 max-w-prose text-lg text-muted-foreground">
            Compare prices and ratings, then keep your picks in one cart.
          </p>
          <Button asChild className="mt-6">
            <Link to="/products">Browse products</Link>
          </Button>
        </div>
        <img
          src="/images/banner.webp"
          alt=""
          width={1600}
          height={1067}
          className="h-56 w-full object-cover md:h-full"
        />
      </section>

      <section aria-labelledby="brands">
        <h2 id="brands" className="page-title mb-5">
          Shop by brand
        </h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {BRANDS.map(({ name, image }) => (
            <li key={name}>
              <Link
                to={`/products/${name}`}
                className="group block overflow-hidden rounded-xl border bg-card"
              >
                <img src={image} alt="" width={480} height={300} loading="lazy" className="w-full" />
                <span className="block p-3 text-center font-semibold group-hover:underline">{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="new">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="new" className="page-title">
            New arrivals
          </h2>
          <Link to="/products" className="font-semibold text-primary underline underline-offset-4">
            See all
          </Link>
        </div>
        <NewArrivals />
      </section>
    </div>
  );
}
