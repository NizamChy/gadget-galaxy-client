import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { BRANDS } from "./brands";
import { choices, filterProducts, SORTS } from "./filter";
import { ProductGrid } from "./ProductCard";
import { useProducts } from "./queries";

// The filters live in the address, so Back and shared links keep them.
export default function ProductsPage() {
  const { brandName = "" } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { data, isPending, error, refetch } = useProducts();

  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  const brands = choices([...data.map(({ brand }) => brand), ...BRANDS.map(({ name }) => name)]);
  const brand = brands.find((name) => name.toLowerCase() === brandName.toLowerCase()) ?? brandName;
  const filters = {
    search: params.get("q") ?? "",
    type: params.get("type") ?? "",
    sort: params.get("sort") ?? "newest",
    brand,
  };
  const products = filterProducts(data, filters);

  const set = (key: string, value: string) =>
    setParams(
      (old) => {
        if (value) old.set(key, value);
        else old.delete(key);
        return old;
      },
      { replace: true, preventScrollReset: true },
    );
  const setBrand = (name: string) =>
    navigate({
      pathname: name ? `/products/${encodeURIComponent(name)}` : "/products",
      search: params.toString(),
    });

  return (
    <>
      <h1 className="page-title">{brand ? `${brand} products` : "All products"}</h1>
      <p className="mt-1 text-muted-foreground" role="status">
        {products.length} {products.length === 1 ? "product" : "products"}
      </p>

      <div className="my-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          type="search"
          aria-label="Search products"
          placeholder="Search products"
          value={filters.search}
          onChange={(event) => set("q", event.target.value)}
        />
        <Select aria-label="Brand" value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option value="">All brands</option>
          {choices([...brands, ...(brand ? [brand] : [])]).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
        <Select aria-label="Type" value={filters.type} onChange={(event) => set("type", event.target.value)}>
          <option value="">All types</option>
          {choices(data.map(({ type }) => type)).map((type) => (
            <option key={type}>{type}</option>
          ))}
        </Select>
        <Select
          aria-label="Sort by"
          value={filters.sort}
          onChange={(event) => set("sort", event.target.value)}
        >
          {Object.entries(SORTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      {products.length ? (
        <ProductGrid products={products} />
      ) : (
        <EmptyState title="No products found">
          <Button variant="outline" size="sm" onClick={() => navigate("/products")}>
            Show all products
          </Button>
        </EmptyState>
      )}
    </>
  );
}
