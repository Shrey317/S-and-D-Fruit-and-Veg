"use server";

import { requireAuth } from "@/features/auth/helpers";
import { createAddress, deleteAddress } from "@/server/data/addresses";
import { addressSchema } from "@/lib/validations/address";

export async function addAddressAction(data: {
  label: string;
  street: string;
  suburb: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}) {
  try {
    const user = await requireAuth();
    const parsed = addressSchema.safeParse(data);
    if (!parsed.success) {
      return { error: parsed.error.issues.map((e: { message: string }) => e.message).join(", ") };
    }
    await createAddress({ ...parsed.data, userId: user.id });
    return { success: true };
  } catch {
    return { error: "Failed to add address." };
  }
}

export async function deleteAddressAction(id: string) {
  try {
    await requireAuth();
    await deleteAddress(id);
    return { success: true };
  } catch {
    return { error: "Failed to delete address." };
  }
}
