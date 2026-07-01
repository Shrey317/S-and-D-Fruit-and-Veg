"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import { useCartStore } from "@/features/cart/cart-store";
import {
  formatPrice,
  formatUnit,
  getWhatsAppUrl,
  cn,
} from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/storefront/product-card";
import { toast } from "sonner";
import { toggleFavoriteAction } from "@/server/actions/favorites";

interface ProductDetailClientProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    compareAtPrice: number | null;
    unit: string;
    categoryId: string;
    stockStatus: string;
    isFeatured: boolean;
    isOnSale: boolean;
    images: { id: string; url: string; altText: string; sortOrder: number }[];
    category: { id: string; name: string; slug: string };
  };
  relatedProducts: {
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
    category: { name: string; slug: string };
  }[];
  isFavorited: boolean;
  isLoggedIn: boolean;
}

export function ProductDetailClient({
  product,
  relatedProducts,
  isFavorited: initialFavorited,
  isLoggedIn,
}: ProductDetailClientProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorited, setIsFavorited] = useState(initialFavorited);

  const isOutOfStock = product.stockStatus === "OUT_OF_STOCK";
  const imageUrl =
    product.images[selectedImage]?.url ||
    "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices";

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      unit: product.unit,
      image: product.images[0]?.url || imageUrl,
      quantity,
      stockStatus: product.stockStatus,
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleToggleFavorite = async () => {
    if (!isLoggedIn) {
      toast.error("Please log in to add favourites");
      return;
    }
    const result = await toggleFavoriteAction(product.id);
    if (result.success) {
      setIsFavorited(!isFavorited);
      toast.success(
        isFavorited ? "Removed from favourites" : "Added to favourites"
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-earth-light">
        <Link href="/" className="hover:text-brand-green">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/products" className="hover:text-brand-green">
          Products
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link
          href={`/products?category=${product.category.id}`}
          className="hover:text-brand-green"
        >
          {product.category.name}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-earth">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-soft-white">
            <Image
              src={imageUrl}
              alt={product.images[selectedImage]?.altText || product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.isOnSale && (
              <Badge className="absolute left-4 top-4 bg-brand-orange text-white border-0">
                On Sale
              </Badge>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, index) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "relative h-20 w-20 overflow-hidden rounded-lg border-2 transition-all",
                    selectedImage === index
                      ? "border-brand-green"
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img.url}
                    alt={img.altText || product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col"
        >
          <p className="text-sm font-medium uppercase tracking-wider text-brand-green">
            {product.category.name}
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold text-brand-green-dark lg:text-4xl">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-brand-green">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-earth-light">
              {formatUnit(product.unit)}
            </span>
            {product.compareAtPrice && product.isOnSale && (
              <span className="text-lg text-earth-light line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Stock Badge */}
          <div className="mt-4">
            {product.stockStatus === "IN_STOCK" && (
              <Badge className="bg-green-100 text-green-800 border-0">In Stock</Badge>
            )}
            {product.stockStatus === "LOW_STOCK" && (
              <Badge className="bg-yellow-100 text-yellow-800 border-0">Low Stock</Badge>
            )}
            {isOutOfStock && (
              <Badge className="bg-red-100 text-red-800 border-0">Out of Stock</Badge>
            )}
          </div>

          {/* Description */}
          {product.description && (
            <p className="mt-6 leading-relaxed text-earth">
              {product.description}
            </p>
          )}

          {/* Quantity + Add to Cart */}
          <div className="mt-8 space-y-4">
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-earth">Quantity:</span>
                <div className="flex items-center gap-1 rounded-lg bg-soft-white p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-cream"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-cream"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-all",
                  isOutOfStock
                    ? "cursor-not-allowed bg-muted text-earth-light"
                    : "bg-brand-green text-white hover:bg-brand-green-dark active:scale-[0.98]"
                )}
              >
                <ShoppingCart className="h-5 w-5" />
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                onClick={handleToggleFavorite}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all",
                  isFavorited
                    ? "border-red-200 bg-red-50 text-red-500"
                    : "border-muted text-earth-light hover:border-red-200 hover:text-red-400"
                )}
                aria-label={
                  isFavorited ? "Remove from favourites" : "Add to favourites"
                }
              >
                <Heart
                  className={cn("h-5 w-5", isFavorited && "fill-current")}
                />
              </button>
            </div>

            <a
              href={getWhatsAppUrl(
                `Hi, I'd like to order ${product.name} (${formatPrice(product.price)} ${formatUnit(product.unit)})`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand-orange py-3 text-sm font-semibold text-brand-orange transition-all hover:bg-brand-orange hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Order via WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 font-display text-2xl font-bold text-brand-green-dark">
            You Might Also Like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  category: { name: product.category.name, slug: product.category.slug },
                }}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
