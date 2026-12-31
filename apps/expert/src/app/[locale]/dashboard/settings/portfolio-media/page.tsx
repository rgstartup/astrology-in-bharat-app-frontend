import { Alert } from "@mantine/core";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsSectionShell } from "@/features/settings/shared";
import { PortfolioMediaSection } from "@/features/settings/sections/PortfolioMediaSection";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";

export default async function PortfolioMediaSettingsPage() {
  const accountRes = await serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT);

  return (
    <SettingsSectionShell
      title="Portfolio & Media"
      description="Manage profile photographs, videos and professional portfolio."
    >
      {accountRes.ok && accountRes.data ? (
        <PortfolioMediaSection initialAccount={accountRes.data} />
      ) : (
        <Alert color="red" variant="light" radius="md">
          Unable to load your portfolio and media right now. Please refresh and
          try again.
        </Alert>
      )}
    </SettingsSectionShell>
  );
}
