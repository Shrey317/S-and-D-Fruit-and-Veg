import { z } from "zod";

export const checkoutSchema = z
  .object({
    fulfillmentType: z.enum(["PICKUP", "DELIVERY"]),
    addressId: z.string().optional(),
    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.fulfillmentType === "DELIVERY" && !data.addressId) {
        return false;
      }
      return true;
    },
    {
      message: "Please select a delivery address",
      path: ["addressId"],
    }
  );

export const paymentSchema = z.object({
  cardholderName: z
    .string()
    .min(2, "Cardholder name is required"),
  cardNumber: z
    .string()
    .regex(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/, "Enter a valid 16-digit card number"),
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Enter a valid expiry (MM/YY)"),
  cvv: z
    .string()
    .regex(/^\d{3}$/, "Enter a valid 3-digit CVV"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type PaymentInput = z.infer<typeof paymentSchema>;
