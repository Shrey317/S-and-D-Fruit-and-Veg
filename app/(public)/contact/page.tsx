import { Metadata } from "next";
import { ContactSection } from "@/components/storefront/contact-section";
import { HoursSection } from "@/components/storefront/hours-section";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with S & D Fruit and Veg. Visit us, call, or WhatsApp for orders.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactSection />
      <HoursSection />
    </div>
  );
}
