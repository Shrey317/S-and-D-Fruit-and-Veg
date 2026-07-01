import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/helpers";
import { getAddressesByUserId } from "@/server/data/addresses";
import { AddressesClient } from "./addresses-client";

export const metadata: Metadata = { title: "My Addresses" };

export default async function AddressesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const addresses = await getAddressesByUserId(user.id);
  return <AddressesClient addresses={addresses} />;
}
