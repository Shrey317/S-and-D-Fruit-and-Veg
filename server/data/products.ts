import db from "@/lib/db";
import type { ProductFilters } from "@/types";
import { Prisma } from "@prisma/client";

export async function getProducts(filters?: ProductFilters) {
  const where: Prisma.ProductWhereInput = {
    isAvailable: true,
  };

  if (filters?.search) {
    where.name = { contains: filters.search, mode: "insensitive" };
  }

  if (filters?.categoryId) {
    where.categoryId = filters.categoryId;
  }

  if (filters?.inStockOnly) {
    where.stockStatus = { not: "OUT_OF_STOCK" };
  }

  if (filters?.featuredOnly) {
    where.isFeatured = true;
  }

  let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: "desc" };

  switch (filters?.sort) {
    case "price-asc":
      orderBy = { price: "asc" };
      break;
    case "price-desc":
      orderBy = { price: "desc" };
      break;
    case "featured":
      orderBy = { isFeatured: "desc" };
      break;
    default:
      orderBy = { createdAt: "desc" };
  }

  return db.product.findMany({
    where,
    orderBy,
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function getProductBySlug(slug: string, userId?: string) {
  return db.product.findUnique({
    where: { slug },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { sortOrder: "asc" } },
      favorites: userId
        ? { where: { userId }, select: { id: true } }
        : false,
    },
  });
}

export async function getFeaturedProducts(limit = 8) {
  return db.product.findMany({
    where: { isFeatured: true, isAvailable: true },
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function getRelatedProducts(
  categoryId: string,
  excludeProductId: string,
  limit = 4
) {
  return db.product.findMany({
    where: {
      categoryId,
      id: { not: excludeProductId },
      isAvailable: true,
    },
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function getProductById(id: string) {
  return db.product.findUnique({
    where: { id },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function getAllProducts() {
  return db.product.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
    },
  });
}

export async function createProduct(data: {
  name: string;
  slug: string;
  description?: string;
  price: number;
  compareAtPrice?: number | null;
  unit: "EACH" | "PER_KG";
  categoryId: string;
  stockStatus: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";
  isFeatured: boolean;
  isAvailable: boolean;
  isOnSale: boolean;
  images: { url: string; altText: string; sortOrder: number }[];
}) {
  const { images, ...productData } = data;
  return db.product.create({
    data: {
      ...productData,
      images: {
        create: images,
      },
    },
    include: {
      images: true,
      category: { select: { id: true, name: true, slug: true } },
    },
  });
}

export async function updateProduct(
  id: string,
  data: {
    name?: string;
    slug?: string;
    description?: string;
    price?: number;
    compareAtPrice?: number | null;
    unit?: "EACH" | "PER_KG";
    categoryId?: string;
    stockStatus?: "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";
    isFeatured?: boolean;
    isAvailable?: boolean;
    isOnSale?: boolean;
  }
) {
  return db.product.update({
    where: { id },
    data,
    include: {
      images: true,
      category: { select: { id: true, name: true, slug: true } },
    },
  });
}

export async function deleteProduct(id: string) {
  return db.product.delete({ where: { id } });
}

export async function getProductCount() {
  return db.product.count();
}

export async function getOutOfStockCount() {
  return db.product.count({ where: { stockStatus: "OUT_OF_STOCK" } });
}
