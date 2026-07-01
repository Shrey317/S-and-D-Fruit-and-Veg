import { getFeaturedProducts } from "@/server/data/products";
import { getCategories } from "@/server/data/categories";
import { HeroSection } from "@/components/storefront/hero-section";
import { TrustBar } from "@/components/storefront/trust-bar";
import { FeaturedProducts } from "@/components/storefront/featured-products";
import { CategoryGrid } from "@/components/storefront/category-grid";
import { AboutSection } from "@/components/storefront/about-section";
import { DeliverySection } from "@/components/storefront/delivery-section";
import { HoursSection } from "@/components/storefront/hours-section";
import { ContactSection } from "@/components/storefront/contact-section";

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(8),
    getCategories(),
  ]);

  // Serialize Decimal types for client components
  const serializedProducts = featuredProducts.map((p) => ({
    ...p,
    price: Number(p.price),
    compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
  }));

  return (
    <>
      <HeroSection />
      <TrustBar />
      <FeaturedProducts products={serializedProducts} />
      <CategoryGrid categories={categories} />
      <AboutSection />
      <DeliverySection />
      <HoursSection />
      <ContactSection />
    </>
  );
}
