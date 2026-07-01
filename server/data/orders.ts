import db from "@/lib/db";
import { generateOrderNumber } from "@/lib/utils";

export async function createOrder(data: {
  userId: string;
  fulfillmentType: "PICKUP" | "DELIVERY";
  addressId?: string | null;
  subtotal: number;
  total: number;
  notes?: string;
  items: {
    productId: string;
    productName: string;
    productImage: string;
    price: number;
    unit: string;
    quantity: number;
  }[];
}) {
  const orderCount = await db.order.count();
  const orderNumber = generateOrderNumber(orderCount);

  const { items, ...orderData } = data;
  return db.order.create({
    data: {
      ...orderData,
      orderNumber,
      items: {
        create: items,
      },
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
      address: true,
      items: true,
    },
  });
}

export async function getOrderById(id: string) {
  return db.order.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, email: true } },
      address: true,
      items: true,
    },
  });
}

export async function getOrderByNumber(orderNumber: string) {
  return db.order.findUnique({
    where: { orderNumber },
    include: {
      user: { select: { id: true, name: true, email: true } },
      address: true,
      items: true,
    },
  });
}

export async function getOrdersByUserId(userId: string) {
  return db.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      items: true,
      address: true,
    },
  });
}

export async function getAllOrders(filters?: {
  status?: string;
  fulfillmentType?: string;
}) {
  const where: Record<string, string> = {};
  if (filters?.status) where.status = filters.status;
  if (filters?.fulfillmentType)
    where.fulfillmentType = filters.fulfillmentType;

  return db.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: true,
      address: true,
    },
  });
}

export async function getRecentOrders(limit = 10) {
  return db.order.findMany({
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: true,
    },
  });
}

export async function updateOrderStatus(
  id: string,
  status:
    | "PENDING"
    | "CONFIRMED"
    | "READY_FOR_PICKUP"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "CANCELLED"
) {
  return db.order.update({
    where: { id },
    data: { status },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: true,
      address: true,
    },
  });
}

export async function getOrderCount() {
  return db.order.count();
}

export async function getPendingOrderCount() {
  return db.order.count({ where: { status: "PENDING" } });
}
