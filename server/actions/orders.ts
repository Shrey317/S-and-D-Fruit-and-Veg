"use server";

import { requireAuth } from "@/features/auth/helpers";
import { createOrder as createOrderData } from "@/server/data/orders";
import { sendOrderConfirmationEmail } from "@/server/services/email";
import { checkoutSchema } from "@/lib/validations/checkout";
import type { CartItem } from "@/types";

export async function createOrderAction(data: {
  fulfillmentType: "PICKUP" | "DELIVERY";
  addressId?: string;
  notes?: string;
  items: CartItem[];
}) {
  try {
    const user = await requireAuth();

    const parsed = checkoutSchema.safeParse({
      fulfillmentType: data.fulfillmentType,
      addressId: data.addressId,
      notes: data.notes,
    });

    if (!parsed.success) {
      return {
        error: parsed.error.issues.map((e: { message: string }) => e.message).join(", "),
      };
    }

    if (!data.items || data.items.length === 0) {
      return { error: "Your cart is empty." };
    }

    const subtotal = data.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const total = subtotal; // Free delivery

    const order = await createOrderData({
      userId: user.id,
      fulfillmentType: parsed.data.fulfillmentType,
      addressId: parsed.data.addressId || null,
      subtotal,
      total,
      notes: parsed.data.notes,
      items: data.items.map((item) => ({
        productId: item.id,
        productName: item.name,
        productImage: item.image,
        price: item.price,
        unit: item.unit,
        quantity: item.quantity,
      })),
    });

    // Send confirmation email (non-blocking)
    sendOrderConfirmationEmail(order).catch(() => {
      // Email failure shouldn't block order creation
    });

    return { success: true, orderId: order.id, orderNumber: order.orderNumber };
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return { error: "Please log in to place an order." };
    }
    return { error: "Something went wrong. Please try again." };
  }
}
