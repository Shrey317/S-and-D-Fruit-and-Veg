import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/helpers";
import { getOrdersByUserId } from "@/server/data/orders";
import { formatPrice, formatStatus, getStatusColor } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Package } from "lucide-react";

export const metadata: Metadata = {
  title: "My Orders",
  description: "View your order history.",
};

export default async function OrdersPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const orders = await getOrdersByUserId(user.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">My Orders</h1>
      <p className="mt-1 text-earth-light">{orders.length} order{orders.length !== 1 ? "s" : ""}</p>

      {orders.length === 0 ? (
        <div className="mt-12 text-center">
          <Package className="mx-auto h-12 w-12 text-muted-dark" />
          <p className="mt-4 text-earth-light">No orders yet. Start shopping!</p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-full bg-brand-green px-6 py-2.5 text-sm font-medium text-white hover:bg-brand-green-dark"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/account/orders/${order.id}`}
              className="flex items-center justify-between rounded-2xl bg-soft-white p-5 shadow-sm transition-all hover:shadow-md"
            >
              <div>
                <p className="font-semibold text-brand-green-dark">{order.orderNumber}</p>
                <p className="text-sm text-earth-light">
                  {new Date(order.createdAt).toLocaleDateString("en-ZA", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Badge className={`border-0 ${getStatusColor(order.status)}`}>
                  {formatStatus(order.status)}
                </Badge>
                <p className="font-semibold text-brand-green">
                  {formatPrice(Number(order.total))}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
