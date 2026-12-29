import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useMe } from "@/features/users/queries";
import { useDeleteProduct } from "./queries";
import type { Product } from "./types";

export const AdminActions = ({ product, onDeleted }: { product: Product; onDeleted?: () => void }) => {
  const { data: me } = useMe();
  const remove = useDeleteProduct();
  if (!me?.isAdmin) return null;

  const confirm = () =>
    remove.mutate(product._id, {
      onSuccess: () => {
        toast.success("Product deleted");
        onDeleted?.();
      },
      onError: (error) => toast.error(error.message),
    });

  return (
    <div className="flex gap-2">
      <Button asChild variant="outline" size="sm">
        <Link to={`/updateproduct/${product._id}`} aria-label={`Edit ${product.name}`}>
          <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
        </Link>
      </Button>
      <ConfirmDialog
        trigger={
          <Button
            variant="destructiveOutline"
            size="sm"
            disabled={remove.isPending}
            aria-label={`Delete ${product.name}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
          </Button>
        }
        title={`Delete ${product.name}?`}
        description="It also leaves every customer's cart. You won't be able to undo this."
        confirmLabel="Delete"
        onConfirm={confirm}
      />
    </div>
  );
};
