import { SettingsSectionShell } from "@/features/settings/shared";
import { SecurityPrivacySection } from "@/features/settings/sections/SecurityPrivacySection";

export default function SecuritySettingsPage() {
  return (
    <SettingsSectionShell
      title="Security & Privacy"
      description="Manage password, active sessions and account security."
    >
      <SecurityPrivacySection />
    </SettingsSectionShell>
  );
}
