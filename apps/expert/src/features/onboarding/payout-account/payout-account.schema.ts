import { z } from "zod";

export const payoutAccountStepSchema = z.object({
  account_holder_name: z
    .string()
    .trim()
    .min(2, { message: "Account holder name is required" })
    .max(120, { message: "Name is too long" }),
  account_number: z
    .string()
    .trim()
    .regex(/^\d{6,20}$/, { message: "Enter a valid bank account number" }),
  ifsc: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, {
      message: "Enter a valid 11-character IFSC code (e.g. HDFC0001234)",
    }),
});

export type PayoutAccountStepValues = z.infer<typeof payoutAccountStepSchema>;
