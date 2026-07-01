"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ProductCard } from "@/components/storefront/product-card";
import type { CategoryWithCount } from "@/types";

interface ProductsClientProps {
  products: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    compareAtPrice: number | null;
    unit: string;
    stockStatus: string;
    isFeatured: boolean;
    isOnSale: boolean;
    images: { url: string; altText: string }[];
    category: { id: string; name: string; slug: string };
  }[];
  categories: CategoryWithCount[];
  initialFilters: {
    search: string;
    category: string;
    inStock: boolean;
    featured: boolean;
    sort: string;
  };
}

export function ProductsClient({
  products,
  categories,
  initialFilters,
}: ProductsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(initialFilters.search);

  const updateFilters = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/products?${params.toString()}`);
    },
    [router, searchParams]
  );

  const handleSearch = useCallback(
    (value: string) => {
      setSearch(value);
      const handler = setTimeout(() => updateFilters("search", value), 300);
      return () => clearTimeout(handler);
    },
    [updateFilters]
  );

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-brand-green-dark">
          Search
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-earth-light" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <label className="mb-3 block text-sm font-semibold text-brand-green-dark">
          Category
        </label>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox
              checked={!initialFilters.category}
              onCheckedChange={() => updateFilters("category", "")}
            />
            <span className="text-sm text-earth">All Categories</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex cursor-pointer items-center gap-2">
              <Checkbox
                checked={initialFilters.category === cat.id}
                onCheckedChange={() =>
                  updateFilters(
                    "category",
                    initialFilters.category === cat.id ? "" : cat.id
                  )
                }
              />
              <span className="text-sm text-earth">
                {cat.name}{" "}
                <span className="text-earth-light">({cat._count.products})</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Stock Filter */}
      <div>
        <label className="flex cursor-pointer items-center gap-2">
          <Checkbox
            checked={initialFilters.inStock}
            onCheckedChange={(checked) =>
              updateFilters("inStock", checked ? "true" : "")
            }
          />
          <span className="text-sm font-medium text-earth">In Stock Only</span>
        </label>
      </div>

      {/* Featured Filter */}
      <div>
        <label className="flex cursor-pointer items-center gap-2">
          <Checkbox
            checked={initialFilters.featured}
            onCheckedChange={(checked) =>
              updateFilters("featured", checked ? "true" : "")
            }
          />
          <span className="text-sm font-medium text-earth">Featured Only</span>
        </label>
      </div>

      {/* Clear Filters */}
      {(initialFilters.search ||
        initialFilters.category ||
        initialFilters.inStock ||
        initialFilters.featured) && (
        <button
          onClick={() => router.push("/products")}
          className="flex items-center gap-1 text-sm text-brand-green hover:underline"
        >
          <X className="h-3 w-3" />
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-brand-green-dark lg:text-4xl">
          Our Products
        </h1>
        <p className="mt-2 text-earth-light">
          Showing {products.length} product{products.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl bg-soft-white p-6 shadow-sm">
            <FilterPanel />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Mobile Filter + Sort */}
          <div className="mb-6 flex items-center justify-between gap-4">
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger className="flex items-center gap-2 rounded-lg border border-muted px-4 py-2 text-sm font-medium text-earth lg:hidden">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </SheetTrigger>
              <SheetContent side="left" className="bg-cream">
                <SheetHeader>
                  <SheetTitle className="font-display text-brand-green-dark">Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterPanel />
                </div>
              </SheetContent>
            </Sheet>

            {/* Sort */}
            <Select
              value={initialFilters.sort}
              onValueChange={(value) => value && updateFilters("sort", value)}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="featured">Featured First</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Product Grid */}
          {products.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ProductCard
                    product={{
                      ...product,
                      category: { name: product.category.name, slug: product.category.slug },
                    }}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search className="h-12 w-12 text-muted-dark" />
              <h3 className="mt-4 text-lg font-semibold text-brand-green-dark">
                No products found
              </h3>
              <p className="mt-1 text-sm text-earth-light">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
