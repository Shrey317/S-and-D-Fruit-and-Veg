import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Product name must be at least 2 characters"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().optional(),
  price: z
    .string()
    .refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0, {
      message: "Price must be a valid positive number",
    }),
  compareAtPrice: z.string().nullable().optional(),
  unit: z.enum(["EACH", "PER_KG"]),
  categoryId: z.string().min(1, "Category is required"),
  stockStatus: z.enum(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"]),
  isFeatured: z.boolean(),
  isAvailable: z.boolean(),
  isOnSale: z.boolean(),
});

export type ProductInput = z.infer<typeof productSchema>;

