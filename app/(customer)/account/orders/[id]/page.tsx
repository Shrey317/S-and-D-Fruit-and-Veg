import { Metadata } from "next";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/features/auth/helpers";
import { getOrderById } from "@/server/data/orders";
import { formatPrice, formatStatus, getStatusColor } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Order Details" };

interface OrderDetailProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: OrderDetailProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const order = await getOrderById(id);
  if (!order || order.userId !== user.id) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-green-dark">
            {order.orderNumber}
          </h1>
          <p className="text-sm text-earth-light">
            {new Date(order.createdAt).toLocaleDateString("en-ZA", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <Badge className={`border-0 text-sm ${getStatusColor(order.status)}`}>
          {formatStatus(order.status)}
        </Badge>
      </div>

      <div className="mt-8 rounded-2xl bg-soft-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-earth-light">Items</h3>
        <div className="mt-4 space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                <Image src={item.productImage} alt={item.productName} fill className="object-cover" sizes="56px" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-brand-green-dark">{item.productName}</p>
                <p className="text-xs text-earth-light">
                  {formatPrice(Number(item.price))} × {item.quantity}
                </p>
              </div>
              <p className="text-sm font-semibold text-brand-green">
                {formatPrice(Number(item.price) * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-muted pt-4">
          <div className="flex justify-between text-base">
            <span className="font-semibold text-brand-green-dark">Total</span>
            <span className="font-bold text-brand-green">{formatPrice(Number(order.total))}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-soft-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-earth-light">
          Fulfilment
        </h3>
        <p className="mt-2 text-sm text-earth">
          {order.fulfillmentType === "PICKUP" ? "📍 In-Store Pickup" : "🚚 Delivery"}
        </p>
        {order.address && (
          <p className="mt-1 text-sm text-earth-light">
            {order.address.street}, {order.address.suburb}, {order.address.city}, {order.address.postalCode}
          </p>
        )}
        {order.notes && (
          <p className="mt-2 text-sm text-earth-light italic">Notes: {order.notes}</p>
        )}
      </div>
    </div>
  );
}
