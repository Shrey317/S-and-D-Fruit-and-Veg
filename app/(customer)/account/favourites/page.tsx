import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/helpers";
import { getFavoritesByUserId } from "@/server/data/favorites";
import { FavouritesClient } from "./favourites-client";

export const metadata: Metadata = { title: "My Favourites" };

export default async function FavouritesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const favorites = await getFavoritesByUserId(user.id);
  const serialized = favorites.map((f) => ({
    ...f,
    product: {
      ...f.product,
      price: Number(f.product.price),
      compareAtPrice: f.product.compareAtPrice ? Number(f.product.compareAtPrice) : null,
    },
  }));
  return <FavouritesClient favorites={serialized} />;
}
