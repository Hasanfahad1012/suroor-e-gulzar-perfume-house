import { z } from "zod";

export const orderInputSchema = z.object({
  customerName: z.string().trim().min(2, "Enter your name.").max(100),
  phone: z.string().trim().regex(/^[0-9+() -]{7,20}$/, "Enter a valid phone number."),
  city: z.string().trim().min(2, "Enter your city.").max(100),
  deliveryAddress: z.string().trim().min(8, "Enter your delivery address.").max(500),
  customerNote: z.string().trim().max(500).optional(),
  items: z.array(z.object({
    productId: z.string().uuid(),
    size: z.enum(["50ml", "100ml"]),
    quantity: z.number().int().min(1).max(10),
  })).min(1, "Your cart is empty.").max(12),
});

export type OrderInput = z.infer<typeof orderInputSchema>;