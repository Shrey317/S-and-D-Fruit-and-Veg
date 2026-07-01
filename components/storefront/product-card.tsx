"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/features/cart/cart-store";
import { formatPrice, formatUnit, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description?: string | null;
    price: number | string;
    compareAtPrice?: number | string | null;
    unit: string;
    stockStatus: string;
    isFeatured: boolean;
    isOnSale: boolean;
    images: { url: string; altText: string }[];
    category: { name: string; slug: string };
  };
  isFavorited?: boolean;
  onToggleFavorite?: () => void;
}

export function ProductCard({
  product,
  isFavorited,
  onToggleFavorite,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const isOutOfStock = product.stockStatus === "OUT_OF_STOCK";
  const isLowStock = product.stockStatus === "LOW_STOCK";
  const price = Number(product.price);
  const compareAtPrice = product.compareAtPrice
    ? Number(product.compareAtPrice)
    : null;
  const imageUrl =
    product.images[0]?.url ||
    "https://res.cloudinary.com/demo/image/upload/v1/samples/food/spices";

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price,
      unit: product.unit,
      image: imageUrl,
      quantity: 1,
      stockStatus: product.stockStatus,
    });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-soft-white shadow-sm transition-shadow hover:shadow-md"
    >
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden">
        <Image
          src={imageUrl}
          alt={product.images[0]?.altText || product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isOnSale && (
            <Badge className="bg-brand-orange text-white border-0">
              On Sale
            </Badge>
          )}
          {isLowStock && (
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-0">
              Low Stock
            </Badge>
          )}
        </div>

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-earth">
              Out of Stock
            </span>
          </div>
        )}

        {/* Favourite Button */}
        {onToggleFavorite && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleFavorite();
            }}
            className="absolute right-3 top-3 rounded-full bg-white/80 p-2 backdrop-blur-sm transition-all hover:bg-white hover:scale-110"
            aria-label={isFavorited ? "Remove from favourites" : "Add to favourites"}
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                isFavorited
                  ? "fill-red-500 text-red-500"
                  : "text-earth-light"
              )}
            />
          </button>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-brand-green">
          {product.category.name}
        </p>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 font-body text-sm font-semibold text-brand-green-dark transition-colors hover:text-brand-green sm:text-base">
            {product.name}
          </h3>
        </Link>

        {product.description && (
          <p className="mt-1 line-clamp-2 text-xs text-earth-light">
            {product.description}
          </p>
        )}

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-brand-green">
              {formatPrice(price)}
            </span>
            <span className="text-xs text-earth-light">
              {formatUnit(product.unit)}
            </span>
          </div>

          {compareAtPrice && product.isOnSale && (
            <span className="text-xs text-earth-light line-through">
              {formatPrice(compareAtPrice)}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={cn(
            "mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-all",
            isOutOfStock
              ? "cursor-not-allowed bg-muted text-earth-light"
              : "bg-brand-green text-white hover:bg-brand-green-dark active:scale-[0.98]"
          )}
        >
          <ShoppingCart className="h-4 w-4" />
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </motion.div>
  );
}
