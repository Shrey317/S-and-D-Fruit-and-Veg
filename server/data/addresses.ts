import db from "@/lib/db";

export async function getAddressesByUserId(userId: string) {
  return db.address.findMany({
    where: { userId },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
  });
}

export async function getAddressById(id: string) {
  return db.address.findUnique({
    where: { id },
  });
}

export async function createAddress(data: {
  userId: string;
  label: string;
  street: string;
  suburb: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}) {
  // If setting as default, unset other defaults
  if (data.isDefault) {
    await db.address.updateMany({
      where: { userId: data.userId },
      data: { isDefault: false },
    });
  }

  return db.address.create({ data });
}

export async function updateAddress(
  id: string,
  userId: string,
  data: {
    label?: string;
    street?: string;
    suburb?: string;
    city?: string;
    postalCode?: string;
    isDefault?: boolean;
  }
) {
  if (data.isDefault) {
    await db.address.updateMany({
      where: { userId },
      data: { isDefault: false },
    });
  }

  return db.address.update({
    where: { id },
    data,
  });
}

export async function deleteAddress(id: string) {
  return db.address.delete({ where: { id } });
}
