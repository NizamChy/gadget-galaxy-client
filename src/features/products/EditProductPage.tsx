import { useParams } from "react-router-dom";
import { LoadError, Spinner } from "@/components/ui/states";
import { ProductForm } from "./ProductForm";
import { useProduct } from "./queries";

export default function EditProductPage() {
  const { id = "" } = useParams();
  const { data, isPending, isPlaceholderData, error, refetch } = useProduct(id);
  // The form keeps its first values, so it waits for fresh ones.
  if (isPending || isPlaceholderData) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;
  return <ProductForm key={id} product={data} />;
}
