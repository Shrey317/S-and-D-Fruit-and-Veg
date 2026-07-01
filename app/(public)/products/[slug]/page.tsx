import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/server/data/products";
import { getCurrentUser } from "@/features/auth/helpers";
import { ProductDetailClient } from "./product-detail-client";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description:
      product.description ||
      `Buy fresh ${product.name} from S & D Fruit and Veg. Free delivery in Lenasia.`,
    openGraph: {
      title: `${product.name} | S & D Fruit and Veg`,
      description:
        product.description ||
        `Fresh ${product.name} available at S & D Fruit and Veg.`,
      images: product.images[0]?.url
        ? [{ url: product.images[0].url }]
        : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const product = await getProductBySlug(slug, user?.id);

  if (!product) notFound();

  const relatedProducts = await getRelatedProducts(
    product.categoryId,
    product.id,
    4
  );

  const serializedProduct = {
    ...product,
    price: Number(product.price),
    compareAtPrice: product.compareAtPrice
      ? Number(product.compareAtPrice)
      : null,
  };

  const serializedRelated = relatedProducts.map((p) => ({
    ...p,
    price: Number(p.price),
    compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
  }));

  return (
    <div className="pt-20">
      <ProductDetailClient
        product={serializedProduct}
        relatedProducts={serializedRelated}
        isFavorited={
          product.favorites ? product.favorites.length > 0 : false
        }
        isLoggedIn={!!user}
      />
    </div>
  );
}
