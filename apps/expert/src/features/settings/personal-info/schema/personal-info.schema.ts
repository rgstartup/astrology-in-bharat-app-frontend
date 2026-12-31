import { z } from "zod";
import type { Profile } from "@/types/profile";

export const personalInfoSchema = z.object({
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
  date_of_birth: z
    .string()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const parsed = new Date(val);
        if (Number.isNaN(parsed.getTime())) return false;
        const minAdultDate = new Date();
        minAdultDate.setFullYear(minAdultDate.getFullYear() - 18);
        return parsed <= minAdultDate;
      },
      { message: "Must be at least 18 years old" },
    ),
  phoneNumber: z
    .string()
    .trim()
    .max(20, { message: "Phone number is too long" })
    .optional(),
  languages: z.string().trim().optional(),
  experience_in_years: z.coerce
    .number()
    .int({ message: "Must be a whole number" })
    .min(0, { message: "Cannot be negative" })
    .max(80, { message: "Enter a valid number of years" }),
  specialization: z.string().trim().max(300).optional(),
  about: z.string().trim().max(2000).optional(),
  bio: z.string().trim().max(1000).optional(),
  houseNo: z.string().trim().max(200).optional(),
  district: z.string().trim().max(100).optional(),
  state: z.string().trim().max(100).optional(),
  country: z.string().trim().max(100).optional(),
  pincode: z.string().trim().max(12).optional(),
});

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;

export interface PersonalInfoApiPayload {
  first_name?: string;
  last_name?: string;
  name?: string;
  gender: "male" | "female" | "other";
  date_of_birth?: string;
  phone_number?: string;
  languages: string[];
  experience_in_years: number;
  specialization?: string;
  about?: string;
  bio?: string;
  addresses: Array<{
    line1: string;
    house_no: string;
    city: string;
    district: string;
    state: string;
    country: string;
    zip_code: string;
    pincode: string;
  }>;
}

export function toPersonalInfoFormValues(
  profile: Profile,
): PersonalInfoFormValues {
  const genderValue =
    profile.gender === "male" ||
    profile.gender === "female" ||
    profile.gender === "other"
      ? profile.gender
      : "other";

  const raw = profile as unknown as Record<string, unknown>;
  const nameParts = (profile.name || "").trim().split(/\s+/);

  return {
    first_name:
      typeof raw.first_name === "string" && raw.first_name.trim()
        ? raw.first_name
        : nameParts[0] || "",
    last_name:
      typeof raw.last_name === "string" && raw.last_name.trim()
        ? raw.last_name
        : nameParts.slice(1).join(" ") || "",
    gender: genderValue,
    date_of_birth: profile.date_of_birth
      ? profile.date_of_birth.split("T")[0]
      : "",
    phoneNumber: profile.phoneNumber || "",
    languages: Array.isArray(profile.languages)
      ? profile.languages.filter(Boolean).join(", ")
      : "",
    experience_in_years: Number(profile.experience_in_years) || 0,
    specialization: profile.specialization || "",
    about: profile.about || "",
    bio: profile.bio || "",
    houseNo: profile.houseNo || "",
    district: profile.district || "",
    state: profile.state || "",
    country: profile.country || "",
    pincode: profile.pincode || "",
  };
}

export function toPersonalInfoPayload(
  values: PersonalInfoFormValues,
  originalName?: string,
): PersonalInfoApiPayload {
  const hasAddress =
    values.houseNo ||
    values.district ||
    values.state ||
    values.country ||
    values.pincode;

  const languages = (values.languages || "")
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  const payload: PersonalInfoApiPayload = {
    first_name: values.first_name.trim(),
    last_name: values.last_name?.trim() || undefined,
    gender: values.gender,
    date_of_birth: values.date_of_birth || undefined,
    phone_number: values.phoneNumber || undefined,
    languages,
    experience_in_years: Number(values.experience_in_years) || 0,
    specialization: values.specialization || undefined,
    about: values.about || undefined,
    bio: values.bio || undefined,
    addresses: hasAddress
      ? [
          {
            line1: values.houseNo || "",
            house_no: values.houseNo || "",
            city: values.district || "",
            district: values.district || "",
            state: values.state || "",
            country: values.country || "",
            zip_code: values.pincode || "",
            pincode: values.pincode || "",
          },
        ]
      : [],
  };

  const derivedName = [values.first_name.trim(), values.last_name?.trim()]
    .filter(Boolean)
    .join(" ");
  if (derivedName && derivedName !== (originalName || "").trim()) {
    payload.name = derivedName;
  }

  return payload;
}
