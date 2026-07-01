import { Metadata } from "next";
import { getCategories } from "@/server/data/categories";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = { title: "Admin - New Product" };

export default async function NewProductPage() {
  const categories = await getCategories();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Add Product</h1>
      <div className="mt-6 max-w-3xl">
        <ProductForm categories={categories.map((c) => ({ id: c.id, name: c.name }))} />
      </div>
    </div>
  );
}
