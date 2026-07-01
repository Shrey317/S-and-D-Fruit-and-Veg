import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllProducts } from "@/server/data/products";
import { formatPrice, formatStatus, getStatusColor } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { DeleteProductButton } from "./delete-product-button";

export const metadata: Metadata = { title: "Admin - Products" };

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold text-brand-green-dark">Products</h1>
        <Link href="/admin/products/new" className="flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-sm font-medium text-white hover:bg-brand-green-dark">
          <Plus className="h-4 w-4" /> Add Product
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl bg-soft-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-muted">
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Product</th>
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Category</th>
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Price</th>
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Stock</th>
                <th className="px-4 py-3 text-center font-semibold text-earth-light">Featured</th>
                <th className="px-4 py-3 text-right font-semibold text-earth-light">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-muted last:border-0 hover:bg-cream/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={product.images[0]?.url || "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices"}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <span className="font-medium text-brand-green-dark">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-earth">{product.category.name}</td>
                  <td className="px-4 py-3 font-medium text-brand-green">{formatPrice(Number(product.price))}</td>
                  <td className="px-4 py-3">
                    <Badge className={`border-0 ${getStatusColor(product.stockStatus === "IN_STOCK" ? "DELIVERED" : product.stockStatus === "LOW_STOCK" ? "PENDING" : "CANCELLED")}`}>
                      {formatStatus(product.stockStatus)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-center">{product.isFeatured ? "⭐" : "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/products/${product.id}/edit`} className="rounded-lg px-3 py-1.5 text-xs font-medium text-brand-green hover:bg-brand-green/10">
                        Edit
                      </Link>
                      <DeleteProductButton productId={product.id} productName={product.name} />
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-earth-light">No products yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
