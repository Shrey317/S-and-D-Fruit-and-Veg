"use server";

import { signIn } from "@/auth";
import bcrypt from "bcryptjs";
import { registerSchema, loginSchema } from "@/lib/validations/auth";
import { getUserByEmail, createUser } from "@/server/data/users";
import { AuthError } from "next-auth";

export async function loginAction(formData: {
  email: string;
  password: string;
}) {
  const parsed = loginSchema.safeParse(formData);
  if (!parsed.success) {
    return { error: "Invalid email or password." };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid email or password." };
    }
    throw error;
  }
}

export async function registerAction(formData: {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}) {
  const parsed = registerSchema.safeParse(formData);
  if (!parsed.success) {
    return {
      error: parsed.error.issues.map((e: { message: string }) => e.message).join(", "),
    };
  }

  const { name, email, password } = parsed.data;

  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    return { error: "An account with this email already exists." };
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await createUser({ name, email, hashedPassword });

  // Auto sign in after registration
  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch {
    return { success: true, message: "Account created. Please log in." };
  }
}
