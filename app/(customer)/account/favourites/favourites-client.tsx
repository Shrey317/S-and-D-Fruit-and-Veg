"use client";

import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { toggleFavoriteAction } from "@/server/actions/favorites";
import { toast } from "sonner";

interface FavouritesClientProps {
  favorites: {
    id: string;
    productId: string;
    product: {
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
    };
  }[];
}

export function FavouritesClient({ favorites }: FavouritesClientProps) {
  const router = useRouter();

  const handleToggleFavorite = async (productId: string) => {
    const result = await toggleFavoriteAction(productId);
    if (result.success) {
      toast.info("Removed from favourites");
      router.refresh();
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">My Favourites</h1>
      <p className="mt-1 text-earth-light">{favorites.length} saved item{favorites.length !== 1 ? "s" : ""}</p>

      {favorites.length === 0 ? (
        <div className="mt-12 text-center">
          <Heart className="mx-auto h-12 w-12 text-muted-dark" />
          <p className="mt-4 text-earth-light">No favourites yet. Browse products and save your favourites!</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((fav) => (
            <ProductCard
              key={fav.id}
              product={fav.product}
              isFavorited
              onToggleFavorite={() => handleToggleFavorite(fav.productId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
