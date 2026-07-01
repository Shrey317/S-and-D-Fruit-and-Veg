import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "S & D Fruit and Veg | Fresh Produce in Lenasia",
    template: "%s | S & D Fruit and Veg",
  },
  description:
    "Premium quality fruit and vegetables. Fresh daily. Free delivery in Lenasia. Pick up in-store or order online.",
  openGraph: {
    title: "S & D Fruit and Veg",
    description:
      "Premium quality fruit and vegetables delivered fresh in Lenasia.",
    type: "website",
    locale: "en_ZA",
    siteName: "S & D Fruit and Veg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Added suppressHydrationWarning here to silence extension injection errors
    <html 
      lang="en" 
      className={`${playfairDisplay.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-cream font-body text-earth antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: "var(--font-body)",
            },
          }}
          richColors
          closeButton
        />
      </body>
    </html>
  );
}