import type { Prisma } from "@prisma/client";
type Decimal = Prisma.Decimal;

export type SafeUser = {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
};

export type CartItem = {
  id: string;
  name: string;
  slug: string;
  price: number;
  unit: string;
  image: string;
  quantity: number;
  stockStatus: string;
};

export type ProductWithImages = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: Decimal;
  compareAtPrice: Decimal | null;
  unit: string;
  categoryId: string;
  stockStatus: string;
  isFeatured: boolean;
  isAvailable: boolean;
  isOnSale: boolean;
  createdAt: Date;
  updatedAt: Date;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  images: {
    id: string;
    url: string;
    altText: string;
    sortOrder: number;
  }[];
  favorites?: {
    id: string;
  }[];
};

export type CategoryWithCount = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  sortOrder: number;
  _count: {
    products: number;
  };
};

export type OrderWithItems = {
  id: string;
  orderNumber: string;
  userId: string;
  fulfillmentType: string;
  addressId: string | null;
  status: string;
  subtotal: Decimal;
  total: Decimal;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  user: {
    id: string;
    name: string;
    email: string;
  };
  address: {
    id: string;
    label: string;
    street: string;
    suburb: string;
    city: string;
    postalCode: string;
  } | null;
  items: {
    id: string;
    productName: string;
    productImage: string;
    price: Decimal;
    unit: string;
    quantity: number;
  }[];
};

export type ProductFilters = {
  search?: string;
  categoryId?: string;
  inStockOnly?: boolean;
  featuredOnly?: boolean;
  sort?: "newest" | "price-asc" | "price-desc" | "featured";
};
