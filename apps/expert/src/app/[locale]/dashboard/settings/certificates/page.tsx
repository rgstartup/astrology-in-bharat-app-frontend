import { Alert } from "@mantine/core";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsSectionShell } from "@/features/settings/shared";
import { CertificatesSection } from "@/features/settings/sections/CertificatesSection";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";

export default async function CertificatesSettingsPage() {
  const accountRes = await serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT);

  return (
    <SettingsSectionShell
      title="Certificates"
      description="Manage professional credentials, certificates and supporting documents."
    >
      {accountRes.ok && accountRes.data ? (
        <CertificatesSection initialAccount={accountRes.data} />
      ) : (
        <Alert color="red" variant="light" radius="md">
          Unable to load your certificates right now. Please refresh and try
          again.
        </Alert>
      )}
    </SettingsSectionShell>
  );
}
