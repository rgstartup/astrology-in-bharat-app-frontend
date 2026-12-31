import { Alert } from "@mantine/core";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsSectionShell } from "@/features/settings/shared";
import {
  PersonalInfoForm,
  toProfileFromAccount,
} from "@/features/settings/personal-info";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";

export default async function AboutMeSettingsPage() {
  const accountRes = await serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT);

  return (
    <SettingsSectionShell
      title="About Me"
      description="Personal details, professional introduction, languages and experience."
    >
      {accountRes.ok && accountRes.data ? (
        <PersonalInfoForm profile={toProfileFromAccount(accountRes.data)} />
      ) : (
        <Alert color="red" variant="light" radius="md">
          Unable to load your profile details right now. Please refresh and try
          again.
        </Alert>
      )}
    </SettingsSectionShell>
  );
}
