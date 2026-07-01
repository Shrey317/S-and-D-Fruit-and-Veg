"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Trash2, Loader2 } from "lucide-react";
import { deleteProductAction } from "@/server/actions/products";

export function DeleteProductButton({ productId, productName }: { productId: string; productName: string }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    setIsLoading(true);
    const result = await deleteProductAction(productId);
    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success("Product deleted.");
      setIsOpen(false);
      router.refresh();
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50">
        <Trash2 className="h-3.5 w-3.5" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Product</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-earth">
          Are you sure you want to delete <strong>{productName}</strong>? This action cannot be undone.
        </p>
        <div className="mt-4 flex gap-3">
          <button onClick={() => setIsOpen(false)} className="flex-1 rounded-lg border border-muted py-2 text-sm font-medium text-earth hover:bg-cream">
            Cancel
          </button>
          <button onClick={handleDelete} disabled={isLoading} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-50">
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />} Delete
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
