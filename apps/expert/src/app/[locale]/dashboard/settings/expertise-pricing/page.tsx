import { Alert } from "@mantine/core";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsSectionShell } from "@/features/settings/shared";
import { ExpertisePricingSection } from "@/features/settings/sections/ExpertisePricingSection";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";

export default async function ExpertisePricingSettingsPage() {
  const accountRes = await serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT);

  return (
    <SettingsSectionShell
      title="Expertise & Pricing"
      description="Specializations, consultation services and pricing configuration."
    >
      {accountRes.ok && accountRes.data ? (
        <ExpertisePricingSection initialAccount={accountRes.data} />
      ) : (
        <Alert color="red" variant="light" radius="md">
          Unable to load your expertise and pricing details right now. Please
          refresh and try again.
        </Alert>
      )}
    </SettingsSectionShell>
  );
}
