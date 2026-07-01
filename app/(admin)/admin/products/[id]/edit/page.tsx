import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById } from "@/server/data/products";
import { getCategories } from "@/server/data/categories";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = { title: "Admin - Edit Product" };

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getProductById(id), getCategories()]);
  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Edit Product</h1>
      <div className="mt-6 max-w-3xl">
        <ProductForm
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          initialData={{
            id: product.id,
            name: product.name,
            slug: product.slug,
            description: product.description,
            price: String(product.price),
            compareAtPrice: product.compareAtPrice ? String(product.compareAtPrice) : null,
            unit: product.unit,
            categoryId: product.categoryId,
            stockStatus: product.stockStatus,
            isFeatured: product.isFeatured,
            isAvailable: product.isAvailable,
            isOnSale: product.isOnSale,
            images: product.images,
          }}
        />
      </div>
    </div>
  );
}
