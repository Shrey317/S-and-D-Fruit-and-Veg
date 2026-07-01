import db from "@/lib/db";

export async function toggleFavorite(userId: string, productId: string) {
  const existing = await db.favorite.findUnique({
    where: {
      userId_productId: { userId, productId },
    },
  });

  if (existing) {
    await db.favorite.delete({ where: { id: existing.id } });
    return { added: false };
  }

  await db.favorite.create({
    data: { userId, productId },
  });
  return { added: true };
}

export async function getFavoritesByUserId(userId: string) {
  return db.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      product: {
        include: {
          category: { select: { id: true, name: true, slug: true } },
          images: { orderBy: { sortOrder: "asc" }, take: 1 },
        },
      },
    },
  });
}

export async function isFavorite(userId: string, productId: string) {
  const fav = await db.favorite.findUnique({
    where: {
      userId_productId: { userId, productId },
    },
  });
  return !!fav;
}
