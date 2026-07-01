import db from "@/lib/db";

export async function getBanners(activeOnly = false) {
  return db.banner.findMany({
    where: activeOnly ? { isActive: true } : undefined,
    orderBy: { sortOrder: "asc" },
  });
}

export async function getBannerById(id: string) {
  return db.banner.findUnique({ where: { id } });
}

export async function createBanner(data: {
  title: string;
  subtitle?: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
  isActive: boolean;
  sortOrder: number;
}) {
  return db.banner.create({ data });
}

export async function updateBanner(
  id: string,
  data: {
    title?: string;
    subtitle?: string;
    imageUrl?: string;
    ctaText?: string;
    ctaLink?: string;
    isActive?: boolean;
    sortOrder?: number;
  }
) {
  return db.banner.update({ where: { id }, data });
}

export async function deleteBanner(id: string) {
  return db.banner.delete({ where: { id } });
}
