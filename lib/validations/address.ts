import { z } from "zod";

export const addressSchema = z.object({
  label: z.string().min(1, "Label is required (e.g. Home, Work)"),
  street: z.string().min(3, "Street address is required"),
  suburb: z.string().min(2, "Suburb is required"),
  city: z.string().min(2, "City is required"),
  postalCode: z
    .string()
    .min(4, "Postal code is required")
    .max(5, "Invalid postal code"),
  isDefault: z.boolean(),
});

export type AddressInput = z.infer<typeof addressSchema>;
