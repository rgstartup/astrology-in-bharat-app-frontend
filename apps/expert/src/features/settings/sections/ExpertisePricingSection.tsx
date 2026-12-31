"use client";

import { useTransition } from "react";
import { notify } from "@/lib/notify";
import { Box, Button, NumberInput, TagsInput, TextInput } from "@mantine/core";
import { schemaResolver, useForm } from "@repo/design/mantine";
import {
  FileText,
  MessageSquare,
  Phone,
  Save,
  Sparkles,
  Video,
} from "@repo/design/lucide";
import { z } from "zod";
import { getErrorMessage } from "@repo/lib";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import { updatePricingApi } from "../expertise-pricing/api";
import classes from "./settings-sections.module.css";

const expertisePricingSchema = z.object({
  chat_price: z.coerce
    .number()
    .min(0, "Cannot be negative")
    .max(10000, "Max ₹10,000"),
  call_price: z.coerce
    .number()
    .min(0, "Cannot be negative")
    .max(10000, "Max ₹10,000"),
  video_call_price: z.coerce
    .number()
    .min(0, "Cannot be negative")
    .max(10000, "Max ₹10,000"),
  report_price: z.coerce
    .number()
    .min(0, "Cannot be negative")
    .max(50000, "Max ₹50,000"),
  horoscope_price: z.coerce
    .number()
    .min(0, "Cannot be negative")
    .max(50000, "Max ₹50,000"),
  specialization: z.string().trim().max(300, "Too long"),
  languages: z.array(z.string().trim().min(1)).max(20, "Max 20 languages"),
});

type PricingFormValues = z.infer<typeof expertisePricingSchema>;

function toInitialValues(account: ExpertAccount): PricingFormValues {
  const raw = account as ExpertAccount & {
    report_price?: number | null;
    horoscope_price?: number | null;
    specialization?: string | null;
  };
  const languages =
    typeof account.languages === "string"
      ? account.languages
          .split(",")
          .map((l) => l.trim())
          .filter(Boolean)
      : [];
  const specialization =
    raw.specialization ||
    (Array.isArray(account.specializations)
      ? account.specializations
          .map((s) => s.title)
          .filter(Boolean)
          .join(", ")
      : "");

  return {
    chat_price: Number(account.pricing?.chat_price) || 0,
    call_price: Number(account.pricing?.call_price) || 0,
    video_call_price: Number(account.pricing?.video_call_price) || 0,
    report_price: Number(raw.report_price) || 0,
    horoscope_price: Number(raw.horoscope_price) || 0,
    specialization,
    languages,
  };
}

export interface ExpertisePricingSectionProps {
  initialAccount: ExpertAccount;
}

/**
 * Expertise & Pricing settings form using Mantine `useForm` + Zod validation,
 * hydrated from server-fetched ExpertAccount.
 */
export function ExpertisePricingSection({
  initialAccount,
}: ExpertisePricingSectionProps) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<PricingFormValues>({
    mode: "uncontrolled",
    initialValues: toInitialValues(initialAccount),
    validate: schemaResolver(expertisePricingSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  const handleSubmit = (values: PricingFormValues) => {
    startTransition(async () => {
      const result = await updatePricingApi({
        chat_price: Number(values.chat_price) || 0,
        call_price: Number(values.call_price) || 0,
        video_call_price: String(Number(values.video_call_price) || 0),
        report_price: Number(values.report_price) || 0,
        horoscope_price: Number(values.horoscope_price) || 0,
        specialization: values.specialization,
        languages: values.languages,
      });

      if (!result.ok) {
        notify.error(getErrorMessage(result.error) || "Failed to save pricing");
        return;
      }

      form.resetDirty(values);
      notify.success("Expertise and pricing updated");
    });
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)} className={classes.stack}>
      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeader}>
          <Box className={classes.sectionHeading}>
            <h2 className={classes.sectionTitle}>
              Per-minute Consultation Rates
            </h2>
            <p className={classes.sectionDesc}>
              Set your live rates in INR for chat, audio, and video sessions.
            </p>
          </Box>
        </Box>

        <Box className={classes.rateGrid}>
          <Box className={classes.fieldCell}>
            <Box className={classes.fieldLabelRow}>
              <MessageSquare
                size={15}
                strokeWidth={1.9}
                className={classes.fieldIcon}
                aria-hidden
              />
              <span>Chat consultation</span>
            </Box>
            <NumberInput
              prefix="₹"
              suffix=" / min"
              min={0}
              max={10000}
              radius="md"
              aria-label="Chat rate per minute"
              key={form.key("chat_price")}
              {...form.getInputProps("chat_price")}
            />
          </Box>

          <Box className={classes.fieldCell}>
            <Box className={classes.fieldLabelRow}>
              <Phone
                size={15}
                strokeWidth={1.9}
                className={classes.fieldIcon}
                aria-hidden
              />
              <span>Voice call</span>
            </Box>
            <NumberInput
              prefix="₹"
              suffix=" / min"
              min={0}
              max={10000}
              radius="md"
              aria-label="Voice call rate per minute"
              key={form.key("call_price")}
              {...form.getInputProps("call_price")}
            />
          </Box>

          <Box className={classes.fieldCell}>
            <Box className={classes.fieldLabelRow}>
              <Video
                size={15}
                strokeWidth={1.9}
                className={classes.fieldIcon}
                aria-hidden
              />
              <span>Video call</span>
            </Box>
            <NumberInput
              prefix="₹"
              suffix=" / min"
              min={0}
              max={10000}
              radius="md"
              aria-label="Video call rate per minute"
              key={form.key("video_call_price")}
              {...form.getInputProps("video_call_price")}
            />
          </Box>
        </Box>
      </Box>

      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeading}>
          <h2 className={classes.sectionTitle}>Written Services</h2>
          <p className={classes.sectionDesc}>
            Optional flat-fee pricing for detailed reports and horoscope
            analysis.
          </p>
        </Box>

        <Box className={classes.rateGridTwo}>
          <Box className={classes.fieldCell}>
            <Box className={classes.fieldLabelRow}>
              <FileText
                size={15}
                strokeWidth={1.9}
                className={classes.fieldIcon}
                aria-hidden
              />
              <span>Detailed report</span>
            </Box>
            <NumberInput
              prefix="₹"
              min={0}
              max={50000}
              radius="md"
              aria-label="Detailed report price"
              key={form.key("report_price")}
              {...form.getInputProps("report_price")}
            />
          </Box>

          <Box className={classes.fieldCell}>
            <Box className={classes.fieldLabelRow}>
              <Sparkles
                size={15}
                strokeWidth={1.9}
                className={classes.fieldIcon}
                aria-hidden
              />
              <span>Horoscope matching</span>
            </Box>
            <NumberInput
              prefix="₹"
              min={0}
              max={50000}
              radius="md"
              aria-label="Horoscope matching price"
              key={form.key("horoscope_price")}
              {...form.getInputProps("horoscope_price")}
            />
          </Box>
        </Box>
      </Box>

      <Box component="section" className={classes.sectionCard}>
        <Box className={classes.sectionHeading}>
          <h2 className={classes.sectionTitle}>
            Specializations &amp; Languages
          </h2>
          <p className={classes.sectionDesc}>
            Help clients discover your expertise and preferred consultation
            languages.
          </p>
        </Box>

        <Box className={classes.rateGridTwo}>
          <TextInput
            label="Specializations"
            description="Comma-separated areas of practice"
            placeholder="Vedic Astrology, Numerology, Tarot"
            radius="md"
            key={form.key("specialization")}
            {...form.getInputProps("specialization")}
          />

          <TagsInput
            label="Languages"
            description="Press Enter after each language"
            placeholder="Add a language"
            radius="md"
            key={form.key("languages")}
            {...form.getInputProps("languages")}
          />
        </Box>

        <Box className={classes.actionsBar}>
          <Button
            type="button"
            variant="default"
            radius="md"
            disabled={!form.isDirty() || isPending}
            onClick={() => form.reset()}
          >
            Discard
          </Button>
          <Button
            type="submit"
            color="orange"
            radius="md"
            loading={isPending}
            disabled={!form.isDirty()}
            leftSection={<Save size={16} />}
          >
            Save Changes
          </Button>
        </Box>
      </Box>
    </form>
  );
}
