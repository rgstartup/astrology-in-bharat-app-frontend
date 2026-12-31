import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { serverAPI } from "@/actions/server-api";
import { API_ROUTES } from "@/utils/api.routes";
import { OnboardingProvider } from "@/features/onboarding/store";
import type { OnboardingStatus } from "@/features/onboarding/types";
import type {
  ExpertAccount,
  ProfessionItem,
  SpecializationItem,
} from "@repo/lib/contracts/expert/account-api";

export default async function OnboardingLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [statusRes, accountRes, profRes, specRes] = await Promise.all([
    serverAPI.get<OnboardingStatus>(API_ROUTES.ONBOARDING.STATUS),
    serverAPI.get<ExpertAccount>(API_ROUTES.ACCOUNT.ROOT),
    serverAPI.get<ProfessionItem[]>(API_ROUTES.PROFESSIONS.LIST),
    serverAPI.get<SpecializationItem[]>(API_ROUTES.SPECIALIZATIONS.LIST),
  ]);

  const status = statusRes.ok ? statusRes.data : null;
  // if (status?.onboarding_completed) {
  //   redirect("/dashboard");
  // }

  const initialData = {
    status,
    account: accountRes.ok ? accountRes.data : null,
    professions: profRes.ok && Array.isArray(profRes.data) ? profRes.data : [],
    specializations:
      specRes.ok && Array.isArray(specRes.data) ? specRes.data : [],
  };

  return (
    <OnboardingProvider initialData={initialData}>
      {children}
    </OnboardingProvider>
  );
}
