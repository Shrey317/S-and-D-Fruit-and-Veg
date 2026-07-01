import db from "@/lib/db";

export async function getUserByEmail(email: string) {
  return db.user.findUnique({
    where: { email: email.toLowerCase() },
  });
}

export async function createUser(data: {
  name: string;
  email: string;
  hashedPassword: string;
  role?: "CUSTOMER" | "ADMIN";
}) {
  return db.user.create({
    data: {
      ...data,
      email: data.email.toLowerCase(),
      role: data.role || "CUSTOMER",
    },
  });
}

export async function getUserById(id: string) {
  return db.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
}

export async function updateUser(
  id: string,
  data: { name?: string; email?: string; hashedPassword?: string }
) {
  return db.user.update({
    where: { id },
    data,
  });
}
