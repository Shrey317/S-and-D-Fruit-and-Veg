import { getProductCount, getOutOfStockCount } from "@/server/data/products";
import { getOrderCount, getPendingOrderCount } from "@/server/data/orders";

export async function getDashboardStats() {
  const [totalProducts, totalOrders, pendingOrders, outOfStockProducts] =
    await Promise.all([
      getProductCount(),
      getOrderCount(),
      getPendingOrderCount(),
      getOutOfStockCount(),
    ]);

  return {
    totalProducts,
    totalOrders,
    pendingOrders,
    outOfStockProducts,
  };
}
