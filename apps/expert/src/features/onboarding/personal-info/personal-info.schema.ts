import { z } from "zod";

export const personalInfoStepSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(2, { message: "First name must be at least 2 characters" })
    .max(60, { message: "First name is too long" }),
  last_name: z
    .string()
    .trim()
    .max(60, { message: "Last name is too long" })
    .optional(),
  gender: z.enum(["male", "female", "other"], {
    message: "Select a gender",
  }),
  phone: z
    .string()
    .trim()
    .max(20, { message: "Phone number is too long" })
    .optional(),
  date_of_birth: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const parsed = new Date(val);
        if (Number.isNaN(parsed.getTime())) return false;
        const minAdult = new Date();
        minAdult.setFullYear(minAdult.getFullYear() - 18);
        return parsed <= minAdult;
      },
      { message: "Must be at least 18 years old" },
    ),
  experience_in_years: z.coerce
    .number()
    .int({ message: "Must be a whole number" })
    .min(0, { message: "Cannot be negative" })
    .max(80, { message: "Enter a valid number of years" }),
  languages: z.string().trim().optional(),
  about_me: z
    .string()
    .trim()
    .max(1500, { message: "Keep intro under 1500 chars" })
    .optional(),
});

export type PersonalInfoStepValues = z.infer<typeof personalInfoStepSchema>;
