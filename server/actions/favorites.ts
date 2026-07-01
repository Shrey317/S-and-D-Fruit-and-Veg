"use server";

import { requireAuth } from "@/features/auth/helpers";
import { toggleFavorite } from "@/server/data/favorites";

export async function toggleFavoriteAction(productId: string) {
  try {
    const user = await requireAuth();
    const result = await toggleFavorite(user.id, productId);
    return { success: true, added: result.added };
  } catch {
    return { success: false, error: "Please log in to manage favourites." };
  }
}
