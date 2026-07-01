"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice, formatStatus, getStatusColor } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { updateOrderStatusAction } from "@/server/actions/admin-orders";

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  total: number;
  fulfillmentType: string;
  createdAt: Date;
  user: { name: string; email: string };
}

const statuses = ["PENDING", "CONFIRMED", "READY_FOR_PICKUP", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];

export function AdminOrdersClient({ orders }: { orders: Order[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleStatusChange = async (orderId: string, status: string) => {
    setLoading(orderId);
    const result = await updateOrderStatusAction(
      orderId,
      status as "PENDING" | "CONFIRMED" | "READY_FOR_PICKUP" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED"
    );
    if (result.error) toast.error(result.error);
    else { toast.success("Status updated"); router.refresh(); }
    setLoading(null);
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Orders</h1>
      <p className="mt-1 text-earth-light">{orders.length} total orders</p>

      <div className="mt-6 overflow-hidden rounded-2xl bg-soft-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-muted">
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Order</th>
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Customer</th>
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Type</th>
                <th className="px-4 py-3 text-left font-semibold text-earth-light">Status</th>
                <th className="px-4 py-3 text-right font-semibold text-earth-light">Total</th>
                <th className="px-4 py-3 text-right font-semibold text-earth-light">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-muted last:border-0 hover:bg-cream/50">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${order.id}`} className="font-medium text-brand-green hover:underline">
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-earth">{order.user.name}</p>
                    <p className="text-xs text-earth-light">{order.user.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary" className="border-0">
                      {order.fulfillmentType === "PICKUP" ? "Pickup" : "Delivery"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Select
                      value={order.status}
                      onValueChange={(v) => v && handleStatusChange(order.id, v)}
                      disabled={loading === order.id}
                    >
                      <SelectTrigger className="h-8 w-44">
                        <SelectValue>
                          <Badge className={`border-0 ${getStatusColor(order.status)}`}>
                            {formatStatus(order.status)}
                          </Badge>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((s) => (
                          <SelectItem key={s} value={s}>
                            <Badge className={`border-0 ${getStatusColor(s)}`}>{formatStatus(s)}</Badge>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-brand-green">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3 text-right text-earth-light">
                    {new Date(order.createdAt).toLocaleDateString("en-ZA")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
