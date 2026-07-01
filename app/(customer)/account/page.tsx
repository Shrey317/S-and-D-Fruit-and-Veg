import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/helpers";
import { getOrdersByUserId } from "@/server/data/orders";
import { getFavoritesByUserId } from "@/server/data/favorites";
import { getAddressesByUserId } from "@/server/data/addresses";
import { Package, MapPin, Heart, User, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your S & D Fruit and Veg account.",
};

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [orders, favorites, addresses] = await Promise.all([
    getOrdersByUserId(user.id),
    getFavoritesByUserId(user.id),
    getAddressesByUserId(user.id),
  ]);

  const cards = [
    {
      href: "/account/orders",
      icon: Package,
      label: "My Orders",
      count: orders.length,
      description: "View your order history",
    },
    {
      href: "/account/addresses",
      icon: MapPin,
      label: "Addresses",
      count: addresses.length,
      description: "Manage delivery addresses",
    },
    {
      href: "/account/favourites",
      icon: Heart,
      label: "Favourites",
      count: favorites.length,
      description: "Your saved products",
    },
    {
      href: "/account/profile",
      icon: User,
      label: "Profile",
      count: null,
      description: "Edit your details",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">
        Welcome, {user.name.split(" ")[0]}
      </h1>
      <p className="mt-1 text-earth-light">Manage your account and orders</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex items-center gap-4 rounded-2xl bg-soft-white p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 transition-colors group-hover:bg-brand-green/20">
              <card.icon className="h-6 w-6 text-brand-green" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-brand-green-dark">{card.label}</h3>
                {card.count !== null && (
                  <span className="rounded-full bg-cream px-2 py-0.5 text-xs font-medium text-earth-light">
                    {card.count}
                  </span>
                )}
              </div>
              <p className="text-sm text-earth-light">{card.description}</p>
            </div>
            <ArrowRight className="h-4 w-4 text-earth-light transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}
