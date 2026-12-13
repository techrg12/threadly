import { z } from "zod";
import { emailRegex } from "../utils/Regex";

export const checkoutSchema = z.object({
  first_name: z.string().trim().min(2, "Enter your first name"),
  last_name: z.string().trim().min(2, "Enter your last name"),
  email: z.string().regex(emailRegex, "Enter a valid email address"),
  address: z.string().trim().min(5, "Enter your full address"),
  city: z.string().trim().min(2, "Enter your city"),
  zip: z.string().regex(/^[A-Za-z0-9 -]{4,10}$/, "Enter a valid zip code"),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
