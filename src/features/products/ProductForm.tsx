import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { BRANDS } from "./brands";
import { useSaveProduct } from "./queries";
import { productSchema, type ProductFields, type ProductInput } from "./schema";
import type { Product } from "./types";

export const ProductForm = ({ product }: { product?: Product }) => {
  const navigate = useNavigate();
  const save = useSaveProduct(product?._id);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFields, unknown, ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: product ?? { rating: 5 },
  });

  const submit = handleSubmit((values) =>
    save.mutate(values, {
      onSuccess: ({ _id }) => {
        toast.success(product ? "Product updated" : "Product added");
        navigate(`/product/${_id}`);
      },
      onError: (error) => toast.error(error.message),
    }),
  );

  return (
    <Card className="mx-auto max-w-3xl p-5 md:p-8">
      <h1 className="page-title mb-5">{product ? `Edit ${product.name}` : "Add a product"}</h1>
      <form onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          {(field) => <Input {...field} {...register("name")} />}
        </Field>
        <Field label="Image link" error={errors.image?.message}>
          {(field) => <Input {...field} {...register("image")} type="url" placeholder="https://" />}
        </Field>
        <Field label="Brand" error={errors.brand?.message}>
          {(field) => <Input {...field} {...register("brand")} list="brands" />}
        </Field>
        <datalist id="brands">
          {BRANDS.map(({ name }) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <Field label="Type" error={errors.type?.message}>
          {(field) => <Input {...field} {...register("type")} placeholder="Phone, Watch, Air Buds" />}
        </Field>
        <Field label="Price (USD)" error={errors.price?.message}>
          {(field) => (
            <Input {...field} {...register("price")} type="number" inputMode="decimal" min="0" step="0.01" />
          )}
        </Field>
        <Field label="Rating" error={errors.rating?.message}>
          {(field) => (
            <Select {...field} {...register("rating")}>
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating}>{rating}</option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Description" error={errors.description?.message} className="md:col-span-2">
          {(field) => <Textarea {...field} {...register("description")} rows={4} />}
        </Field>
        <Button type="submit" disabled={save.isPending} className="md:col-span-2">
          {save.isPending ? "Saving..." : product ? "Save changes" : "Add product"}
        </Button>
      </form>
    </Card>
  );
};
