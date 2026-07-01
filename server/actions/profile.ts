"use server";

import { requireAuth } from "@/features/auth/helpers";
import { updateUser, getUserByEmail } from "@/server/data/users";
import bcrypt from "bcryptjs";
import db from "@/lib/db";

export async function updateProfileAction(data: { name: string; email: string }) {
  try {
    const user = await requireAuth();
    const existing = await getUserByEmail(data.email);
    if (existing && existing.id !== user.id) {
      return { error: "Email is already in use." };
    }
    await updateUser(user.id, { name: data.name, email: data.email.toLowerCase() });
    return { success: true };
  } catch {
    return { error: "Failed to update profile." };
  }
}

export async function changePasswordAction(data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) {
  try {
    const currentUser = await requireAuth();
    const user = await db.user.findUnique({ where: { id: currentUser.id } });
    if (!user) return { error: "User not found." };

    const isValid = await bcrypt.compare(data.currentPassword, user.hashedPassword);
    if (!isValid) return { error: "Current password is incorrect." };

    if (data.newPassword !== data.confirmPassword) return { error: "Passwords do not match." };

    const hashedPassword = await bcrypt.hash(data.newPassword, 12);
    await updateUser(currentUser.id, { hashedPassword });
    return { success: true };
  } catch {
    return { error: "Failed to change password." };
  }
}
