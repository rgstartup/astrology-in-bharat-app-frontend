"use client";

import { Box, Button, Switch } from "@mantine/core";
import { notify } from "@/lib/notify";
import { schemaResolver, useForm } from "@repo/design/mantine";
import { Save } from "@repo/design/lucide";
import { z } from "zod";
import classes from "../shared/settings-section.module.css";

const notificationPrefsSchema = z.object({
  emailAlerts: z.boolean(),
  smsAlerts: z.boolean(),
  pushAlerts: z.boolean(),
});

type NotificationPrefsValues = z.infer<typeof notificationPrefsSchema>;

/**
 * Notification preferences form using Mantine `useForm` + Zod validation.
 */
export function NotificationsPreferencesSection() {
  const form = useForm<NotificationPrefsValues>({
    mode: "uncontrolled",
    initialValues: {
      emailAlerts: true,
      smsAlerts: false,
      pushAlerts: true,
    },
    validate: schemaResolver(notificationPrefsSchema, { sync: true }),
  });

  const handleSubmit = (values: NotificationPrefsValues) => {
    form.resetDirty(values);
    notify.success("Notification preferences saved");
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Box className={classes.panelCard}>
        <Box className={classes.prefRow}>
          <Box className={classes.prefText}>
            <p className={classes.prefTitle}>Email notifications</p>
            <p className={classes.prefDesc}>
              Consultation bookings, payout summaries, and account updates.
            </p>
          </Box>
          <Switch
            color="orange"
            aria-label="Toggle email notifications"
            key={form.key("emailAlerts")}
            {...form.getInputProps("emailAlerts", { type: "checkbox" })}
          />
        </Box>

        <Box className={classes.prefRow}>
          <Box className={classes.prefText}>
            <p className={classes.prefTitle}>SMS notifications</p>
            <p className={classes.prefDesc}>
              Urgent appointment reminders sent to your registered mobile number.
            </p>
          </Box>
          <Switch
            color="orange"
            aria-label="Toggle SMS notifications"
            key={form.key("smsAlerts")}
            {...form.getInputProps("smsAlerts", { type: "checkbox" })}
          />
        </Box>

        <Box className={classes.prefRow}>
          <Box className={classes.prefText}>
            <p className={classes.prefTitle}>Push notifications</p>
            <p className={classes.prefDesc}>
              Live incoming consultation requests and client messages.
            </p>
          </Box>
          <Switch
            color="orange"
            aria-label="Toggle push notifications"
            key={form.key("pushAlerts")}
            {...form.getInputProps("pushAlerts", { type: "checkbox" })}
          />
        </Box>

        <Box
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            paddingTop: 16,
            borderTop: "1px solid var(--app-border)",
          }}
        >
          <Button
            type="button"
            variant="default"
            radius="md"
            disabled={!form.isDirty()}
            onClick={() => form.reset()}
          >
            Discard
          </Button>
          <Button
            type="submit"
            color="orange"
            radius="md"
            disabled={!form.isDirty()}
            leftSection={<Save size={16} />}
          >
            Save Preferences
          </Button>
        </Box>
      </Box>
    </form>
  );
}
