import { Metadata } from "next";
import Link from "next/link";
import { getDashboardStats } from "@/server/data/dashboard";
import { getRecentOrders } from "@/server/data/orders";
import { formatPrice, formatStatus, getStatusColor } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Package, ShoppingCart, Clock, AlertTriangle } from "lucide-react";

export const metadata: Metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const [stats, recentOrders] = await Promise.all([
    getDashboardStats(),
    getRecentOrders(10),
  ]);

  const statCards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package, color: "bg-blue-100 text-blue-700" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingCart, color: "bg-green-100 text-green-700" },
    { label: "Pending Orders", value: stats.pendingOrders, icon: Clock, color: "bg-yellow-100 text-yellow-700" },
    { label: "Out of Stock", value: stats.outOfStockProducts, icon: AlertTriangle, color: "bg-red-100 text-red-700" },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-brand-green-dark">Dashboard</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="rounded-2xl bg-soft-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-earth-light">{card.label}</p>
                <p className="mt-1 text-3xl font-bold text-brand-green-dark">{card.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
                <card.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="font-display text-xl font-bold text-brand-green-dark">Recent Orders</h2>
        <div className="mt-4 overflow-hidden rounded-2xl bg-soft-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-muted">
                  <th className="px-4 py-3 text-left font-semibold text-earth-light">Order</th>
                  <th className="px-4 py-3 text-left font-semibold text-earth-light">Customer</th>
                  <th className="px-4 py-3 text-left font-semibold text-earth-light">Status</th>
                  <th className="px-4 py-3 text-right font-semibold text-earth-light">Total</th>
                  <th className="px-4 py-3 text-right font-semibold text-earth-light">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-muted last:border-0 hover:bg-cream/50">
                    <td className="px-4 py-3">
                      <Link href={`/admin/orders/${order.id}`} className="font-medium text-brand-green hover:underline">
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-earth">{order.user.name}</td>
                    <td className="px-4 py-3">
                      <Badge className={`border-0 ${getStatusColor(order.status)}`}>{formatStatus(order.status)}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-brand-green">{formatPrice(Number(order.total))}</td>
                    <td className="px-4 py-3 text-right text-earth-light">
                      {new Date(order.createdAt).toLocaleDateString("en-ZA")}
                    </td>
                  </tr>
                ))}
                {recentOrders.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-earth-light">No orders yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
