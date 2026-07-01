"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductInput } from "@/lib/validations/product";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import { createProductAction, updateProductAction } from "@/server/actions/products";

interface ProductFormProps {
  categories: { id: string; name: string }[];
  initialData?: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: string;
    compareAtPrice: string | null;
    unit: string;
    categoryId: string;
    stockStatus: string;
    isFeatured: boolean;
    isAvailable: boolean;
    isOnSale: boolean;
    images: { url: string }[];
  };
}

export function ProductForm({ categories, initialData }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState(initialData?.images[0]?.url || "");
  const isEdit = !!initialData;

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData ? {
      name: initialData.name,
      slug: initialData.slug,
      description: initialData.description || "",
      price: initialData.price,
      compareAtPrice: initialData.compareAtPrice,
      unit: initialData.unit as "EACH" | "PER_KG",
      categoryId: initialData.categoryId,
      stockStatus: initialData.stockStatus as "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK",
      isFeatured: initialData.isFeatured,
      isAvailable: initialData.isAvailable,
      isOnSale: initialData.isOnSale,
    } : {
      unit: "EACH",
      stockStatus: "IN_STOCK",
      isFeatured: false,
      isAvailable: true,
      isOnSale: false,
    },
  });

  const handleNameChange = (name: string) => {
    setValue("name", name);
    if (!isEdit) setValue("slug", slugify(name));
  };

  const onSubmit = async (data: ProductInput) => {
    setIsLoading(true);
    const images = imageUrl ? [imageUrl] : ["https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices"];
    const result = isEdit
      ? await updateProductAction(initialData!.id, data as unknown as Record<string, unknown>, images)
      : await createProductAction(data as unknown as Record<string, unknown>, images);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(isEdit ? "Product saved successfully." : "Product created successfully.");
      router.push("/admin/products");
      router.refresh();
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="rounded-2xl bg-soft-white p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-bold text-brand-green-dark">Product Details</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Name</Label>
            <Input {...register("name")} onChange={(e) => handleNameChange(e.target.value)} className="mt-1" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>
          <div>
            <Label>Slug</Label>
            <Input {...register("slug")} className="mt-1" />
            {errors.slug && <p className="mt-1 text-xs text-red-500">{errors.slug.message}</p>}
          </div>
        </div>
        <div>
          <Label>Description</Label>
          <Textarea {...register("description")} className="mt-1" rows={4} />
        </div>
      </div>

      <div className="rounded-2xl bg-soft-white p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-bold text-brand-green-dark">Pricing & Category</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <Label>Price (ZAR)</Label>
            <Input type="number" step="0.01" {...register("price")} className="mt-1" />
            {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
          </div>
          <div>
            <Label>Compare-at Price (optional)</Label>
            <Input type="number" step="0.01" {...register("compareAtPrice")} className="mt-1" />
          </div>
          <div>
            <Label>Unit</Label>
            <Select value={watch("unit")} onValueChange={(v) => v && setValue("unit", v as "EACH" | "PER_KG")}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="EACH">Each</SelectItem>
                <SelectItem value="PER_KG">Per KG</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Category</Label>
            <Select value={watch("categoryId")} onValueChange={(v) => v && setValue("categoryId", v)}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {categories.map((cat) => <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>)}
              </SelectContent>
            </Select>
            {errors.categoryId && <p className="mt-1 text-xs text-red-500">{errors.categoryId.message}</p>}
          </div>
          <div>
            <Label>Stock Status</Label>
            <Select value={watch("stockStatus")} onValueChange={(v) => v && setValue("stockStatus", v as "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK")}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="IN_STOCK">In Stock</SelectItem>
                <SelectItem value="LOW_STOCK">Low Stock</SelectItem>
                <SelectItem value="OUT_OF_STOCK">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-soft-white p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-bold text-brand-green-dark">Image</h2>
        <div>
          <Label>Image URL</Label>
          <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://res.cloudinary.com/..." className="mt-1" />
          <p className="mt-1 text-xs text-earth-light">Enter a Cloudinary image URL. Upload via Cloudinary dashboard.</p>
        </div>
      </div>

      <div className="rounded-2xl bg-soft-white p-6 shadow-sm space-y-4">
        <h2 className="font-display text-lg font-bold text-brand-green-dark">Visibility</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Featured</Label>
            <Switch checked={watch("isFeatured")} onCheckedChange={(v) => setValue("isFeatured", v)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>Available</Label>
            <Switch checked={watch("isAvailable")} onCheckedChange={(v) => setValue("isAvailable", v)} />
          </div>
          <div className="flex items-center justify-between">
            <Label>On Sale</Label>
            <Switch checked={watch("isOnSale")} onCheckedChange={(v) => setValue("isOnSale", v)} />
          </div>
        </div>
      </div>

      <button type="submit" disabled={isLoading} className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-green py-3 text-sm font-semibold text-white hover:bg-brand-green-dark disabled:opacity-50">
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {isEdit ? "Save Product" : "Create Product"}
      </button>
    </form>
  );
}
