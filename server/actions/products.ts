"use server";

import { requireAdmin } from "@/features/auth/helpers";
import { createProduct, updateProduct, deleteProduct } from "@/server/data/products";
import { productSchema } from "@/lib/validations/product";
import db from "@/lib/db";

export async function createProductAction(data: Record<string, unknown>, imageUrls: string[]) {
  try {
    await requireAdmin();
    const parsed = productSchema.safeParse(data);
    if (!parsed.success) return { error: parsed.error.issues.map((e: { message: string }) => e.message).join(", ") };

    const product = await createProduct({
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description,
      price: parseFloat(parsed.data.price),
      compareAtPrice: parsed.data.compareAtPrice ? parseFloat(parsed.data.compareAtPrice) : null,
      unit: parsed.data.unit,
      categoryId: parsed.data.categoryId,
      stockStatus: parsed.data.stockStatus,
      isFeatured: parsed.data.isFeatured,
      isAvailable: parsed.data.isAvailable,
      isOnSale: parsed.data.isOnSale,
      images: imageUrls.map((url, i) => ({ url, altText: parsed.data.name, sortOrder: i })),
    });
    return { success: true, productId: product.id };
  } catch {
    return { error: "Failed to create product." };
  }
}

export async function updateProductAction(id: string, data: Record<string, unknown>, imageUrls?: string[]) {
  try {
    await requireAdmin();
    const parsed = productSchema.safeParse(data);
    if (!parsed.success) return { error: parsed.error.issues.map((e: { message: string }) => e.message).join(", ") };

    await updateProduct(id, {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description,
      price: parseFloat(parsed.data.price),
      compareAtPrice: parsed.data.compareAtPrice ? parseFloat(parsed.data.compareAtPrice) : null,
      unit: parsed.data.unit,
      categoryId: parsed.data.categoryId,
      stockStatus: parsed.data.stockStatus,
      isFeatured: parsed.data.isFeatured,
      isAvailable: parsed.data.isAvailable,
      isOnSale: parsed.data.isOnSale,
    });

    if (imageUrls) {
      await db.productImage.deleteMany({ where: { productId: id } });
      await db.productImage.createMany({
        data: imageUrls.map((url, i) => ({ productId: id, url, altText: parsed.data.name, sortOrder: i })),
      });
    }

    return { success: true };
  } catch {
    return { error: "Failed to update product." };
  }
}

export async function deleteProductAction(id: string) {
  try {
    await requireAdmin();
    await deleteProduct(id);
    return { success: true };
  } catch {
    return { error: "Failed to delete product." };
  }
}
