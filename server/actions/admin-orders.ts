"use server";

import { requireAdmin } from "@/features/auth/helpers";
import { updateOrderStatus } from "@/server/data/orders";

export async function updateOrderStatusAction(
  orderId: string,
  status: "PENDING" | "CONFIRMED" | "READY_FOR_PICKUP" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED"
) {
  try {
    await requireAdmin();
    await updateOrderStatus(orderId, status);
    return { success: true };
  } catch {
    return { error: "Failed to update order status." };
  }
}
