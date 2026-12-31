import { SettingsSectionShell } from "@/features/settings/shared";
import { NotificationsPreferencesSection } from "@/features/settings/sections/NotificationsPreferencesSection";

export default function NotificationsSettingsPage() {
  return (
    <SettingsSectionShell
      title="Notifications"
      description="Manage email, SMS and push notification preferences."
    >
      <NotificationsPreferencesSection />
    </SettingsSectionShell>
  );
}
