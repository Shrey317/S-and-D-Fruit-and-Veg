import { Metadata } from "next";
import { AboutSection } from "@/components/storefront/about-section";
import { DeliverySection } from "@/components/storefront/delivery-section";
import { HoursSection } from "@/components/storefront/hours-section";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about S & D Fruit and Veg — your local family-run fruit and vegetable store in Lenasia.",
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <AboutSection />
      <DeliverySection />
      <HoursSection />
    </div>
  );
}
