import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { getOrderById } from "@/server/data/orders";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Order Placed!",
  description: "Your order has been placed successfully.",
};

interface SuccessPageProps {
  searchParams: Promise<{ orderId?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const order = params.orderId ? await getOrderById(params.orderId) : null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <CheckCircle className="h-10 w-10 text-green-600" />
      </div>

      <h1 className="font-display text-3xl font-bold text-brand-green-dark">
        Order Placed!
      </h1>

      {order && (
        <>
          <p className="mt-3 text-lg text-earth-light">
            Order <span className="font-semibold text-brand-green">{order.orderNumber}</span>
          </p>

          <div className="mt-8 rounded-2xl bg-soft-white p-6 text-left shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-earth-light">
              Order Summary
            </h3>
            <div className="mt-4 space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-earth">
                    {item.productName} × {item.quantity}
                  </span>
                  <span className="font-medium text-brand-green">
                    {formatPrice(Number(item.price) * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="border-t border-muted pt-2">
                <div className="flex justify-between text-base">
                  <span className="font-semibold text-brand-green-dark">Total</span>
                  <span className="font-bold text-brand-green">
                    {formatPrice(Number(order.total))}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-cream p-3">
              <p className="text-xs font-medium text-earth-light">
                {order.fulfillmentType === "PICKUP" ? "📍 Pickup" : "🚚 Delivery"}
                {order.address && (
                  <span>
                    {" "}— {order.address.street}, {order.address.suburb}
                  </span>
                )}
              </p>
            </div>
          </div>
        </>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {order && (
          <Link
            href={`/account/orders/${order.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white hover:bg-brand-green-dark"
          >
            View Order
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-muted px-6 py-3 text-sm font-medium text-earth hover:bg-cream"
        >
          <ShoppingBag className="h-4 w-4" />
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
