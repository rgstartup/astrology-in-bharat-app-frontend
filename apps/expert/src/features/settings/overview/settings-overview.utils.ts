import type { ExpertAccount } from "@repo/lib/contracts/expert/account-api";
import type { OnboardingStatus, OnboardingTaskKey } from "@/features/onboarding/types";

export type SettingsStatusVariant =
  | "complete"
  | "incomplete"
  | "required"
  | "optional"
  | "pending_verification";

export interface SettingsStatusMeta {
  variant: SettingsStatusVariant;
  label: string;
}

export interface SettingsOverviewSummary {
  completedRequiredCount: number;
  totalRequiredCount: number;
  remainingRequiredCount: number;
  completionPercent: number;
  statuses: {
    aboutExpert: SettingsStatusMeta;
    expertisePricing: SettingsStatusMeta;
    portfolioMedia: SettingsStatusMeta;
    payoutBank: SettingsStatusMeta;
    certificates: SettingsStatusMeta;
  };
}

const REQUIRED_KEYS: Array<Exclude<OnboardingTaskKey, "expert_documents">> = [
  "setup_profile",
  "consultation_pricing",
  "payout_account",
];

function isTaskDone(
  status: OnboardingStatus | null,
  key: OnboardingTaskKey,
): boolean {
  if (!status) return false;
  if (status.status === "completed") return true;
  return status.tasks?.[key]?.status === "completed";
}

function hasMedia(account: ExpertAccount | null): boolean {
  if (!account) return false;
  return Boolean(
    account.intro_video ||
      account.intro_video_media?.url ||
      account.avatar ||
      account.avatar_media?.url,
  );
}

/**
 * Computes real completion progress and per-section status badges from
 * the backend onboarding status and expert account snapshot.
 */
export function buildSettingsOverviewSummary(
  status: OnboardingStatus | null,
  account: ExpertAccount | null,
): SettingsOverviewSummary {
  const totalRequiredCount = REQUIRED_KEYS.length;
  const completedRequiredCount = REQUIRED_KEYS.filter((key) =>
    isTaskDone(status, key),
  ).length;
  const remainingRequiredCount = Math.max(
    0,
    totalRequiredCount - completedRequiredCount,
  );
  const completionPercent =
    totalRequiredCount > 0
      ? Math.round((completedRequiredCount / totalRequiredCount) * 100)
      : 0;

  const profileDone = isTaskDone(status, "setup_profile");
  const pricingDone = isTaskDone(status, "consultation_pricing");
  const payoutDone = isTaskDone(status, "payout_account");
  const mediaDone = hasMedia(account);
  const certDone = isTaskDone(status, "expert_documents");

  return {
    completedRequiredCount,
    totalRequiredCount,
    remainingRequiredCount,
    completionPercent,
    statuses: {
      aboutExpert: profileDone
        ? { variant: "complete", label: "Complete" }
        : { variant: "required", label: "Required" },
      expertisePricing: pricingDone
        ? { variant: "complete", label: "Complete" }
        : { variant: "required", label: "Required" },
      portfolioMedia: mediaDone
        ? { variant: "complete", label: "Complete" }
        : { variant: "optional", label: "Optional" },
      payoutBank: payoutDone
        ? { variant: "complete", label: "Complete" }
        : { variant: "incomplete", label: "Incomplete" },
      certificates: certDone
        ? { variant: "complete", label: "Complete" }
        : { variant: "optional", label: "Optional" },
    },
  };
}
