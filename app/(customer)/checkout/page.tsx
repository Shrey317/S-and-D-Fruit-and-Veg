import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/helpers";
import { getAddressesByUserId } from "@/server/data/addresses";
import { CheckoutClient } from "./checkout-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your order at S & D Fruit and Veg.",
};

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?callbackUrl=/checkout");

  const addresses = await getAddressesByUserId(user.id);

  return <CheckoutClient addresses={addresses} userName={user.name} />;
}
