import { z } from "zod";

export const bannerSchema = z.object({
  title: z.string().min(2, "Title is required"),
  subtitle: z.string().optional(),
  imageUrl: z.string().url("Please enter a valid image URL"),
  ctaText: z.string().optional(),
  ctaLink: z.string().optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const settingSchema = z.object({
  key: z.string().min(1, "Key is required"),
  value: z.string().min(1, "Value is required"),
});

export const settingsFormSchema = z.object({
  openingHours: z.string().min(1, "Opening hours are required"),
  phone1: z.string().min(10, "Phone number is required"),
  phone2: z.string().optional(),
  email: z.string().email("Valid email required"),
  address: z.string().min(5, "Address is required"),
  deliveryArea: z.string().min(5, "Delivery area info is required"),
  whatsapp1: z.string().min(10, "WhatsApp number is required"),
  whatsapp2: z.string().optional(),
});

export type BannerInput = z.infer<typeof bannerSchema>;
export type SettingInput = z.infer<typeof settingSchema>;
export type SettingsFormInput = z.infer<typeof settingsFormSchema>;
