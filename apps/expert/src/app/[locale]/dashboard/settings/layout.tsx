import type { ReactNode } from "react";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsProvider } from "@/features/settings/store";
import type { OnboardingStatus } from "@/features/onboarding/types";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import type { PayoutAccountLink } from "@/features/payout-accounts/api";

export default async function SettingsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [statusRes, accountRes, linksRes] = await Promise.all([
    serverAPI.get<OnboardingStatus>(API_ROUTES.ONBOARDING.STATUS),
    serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT),
    serverAPI.get<PayoutAccountLink[]>(API_ROUTES.PAYOUT_ACCOUNTS.LINKS),
  ]);

  const initialData = {
    onboardingStatus: statusRes.ok ? statusRes.data : null,
    account: accountRes.ok ? accountRes.data : null,
    payoutAccounts:
      linksRes.ok && Array.isArray(linksRes.data) ? linksRes.data : [],
  };

  return (
    <SettingsProvider initialData={initialData}>{children}</SettingsProvider>
  );
}
