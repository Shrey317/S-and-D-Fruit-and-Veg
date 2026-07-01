import { Metadata } from "next";
import { getProducts } from "@/server/data/products";
import { getCategories } from "@/server/data/categories";
import { ProductsClient } from "./products-client";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our full range of fresh fruit, vegetables, herbs, salads, and special offers. Free delivery in Lenasia.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    inStock?: string;
    featured?: string;
    sort?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts({
      search: params.search,
      categoryId: params.category,
      inStockOnly: params.inStock === "true",
      featuredOnly: params.featured === "true",
      sort: (params.sort as "newest" | "price-asc" | "price-desc" | "featured") || "newest",
    }),
    getCategories(),
  ]);

  const serializedProducts = products.map((p) => ({
    ...p,
    price: Number(p.price),
    compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
  }));

  return (
    <div className="pt-20">
      <ProductsClient
        products={serializedProducts}
        categories={categories}
        initialFilters={{
          search: params.search || "",
          category: params.category || "",
          inStock: params.inStock === "true",
          featured: params.featured === "true",
          sort: params.sort || "newest",
        }}
      />
    </div>
  );
}
