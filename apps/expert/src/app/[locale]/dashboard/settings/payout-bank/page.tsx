import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsSectionShell } from "@/features/settings/shared";
import { PayoutBankSection } from "@/features/settings/sections/PayoutBankSection";
import type { PayoutAccountLink } from "@/features/payout-accounts/api";

export default async function PayoutBankSettingsPage() {
  const linksRes = await serverAPI.get<PayoutAccountLink[]>(
    API_ROUTES.PAYOUT_ACCOUNTS.LINKS,
  );
  const initialAccounts =
    linksRes.ok && Array.isArray(linksRes.data) ? linksRes.data : [];

  return (
    <SettingsSectionShell
      title="Payout & Bank Info"
      description="Manage bank account information and payout configuration."
    >
      <PayoutBankSection initialAccounts={initialAccounts} />
    </SettingsSectionShell>
  );
}
