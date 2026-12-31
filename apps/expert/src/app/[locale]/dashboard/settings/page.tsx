import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { SettingsOverview } from "@/features/settings/overview";
import type { OnboardingStatus } from "@/features/onboarding/types";
import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";

export default async function DashboardSettingsPage() {
  const [statusRes, accountRes] = await Promise.all([
    serverAPI.get<OnboardingStatus>(API_ROUTES.ONBOARDING.STATUS),
    serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT),
  ]);

  return (
    <SettingsOverview
      initialStatus={statusRes.ok ? statusRes.data : null}
      initialAccount={accountRes.ok ? accountRes.data : null}
    />
  );
}
