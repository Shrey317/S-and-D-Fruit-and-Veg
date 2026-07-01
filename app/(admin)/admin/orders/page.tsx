import { Metadata } from "next";
import { getAllOrders } from "@/server/data/orders";
import { AdminOrdersClient } from "./orders-client";

export const metadata: Metadata = { title: "Admin - Orders" };

export default async function AdminOrdersPage() {
  const orders = await getAllOrders();
  const serialized = orders.map((o) => ({
    ...o,
    total: Number(o.total),
    subtotal: Number(o.subtotal),
  }));
  return <AdminOrdersClient orders={serialized} />;
}
