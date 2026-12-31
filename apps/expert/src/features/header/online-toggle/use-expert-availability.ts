"use client";

import { notify } from "@/lib/notify";
import {
  useState,
  useEffect,
  useCallback,
  useOptimistic,
  useTransition,
} from "react";
import { getMyAvailability, updateAvailability } from "../api";
import { getOnboardingStatus } from "@/features/onboarding/api";
import type { OnboardingTaskKey } from "@/features/onboarding/types";
import { useSocketEvent } from "@/realtime/hooks/use-socket-event";
import { PRESENCE_EVENTS } from "@/realtime/topics/presence";
import {
  ExpertClientStatus,
  type PresenceChangedEventPayload,
} from "@/realtime/types/presence";
import { useAuthStore } from "@/store/auth.store";

type RequiredTaskKey = Exclude<OnboardingTaskKey, "expert_documents">;

const REQUIRED_ONBOARDING_TASKS: RequiredTaskKey[] = [
  "setup_profile",
  "consultation_pricing",
  "payout_account",
];

const TASK_RECOVERY_HREF: Record<RequiredTaskKey, string> = {
  setup_profile: "/onboarding",
  consultation_pricing: "/dashboard/service-pricing",
  payout_account: "/dashboard/payout-accounts",
};

export interface UseExpertAvailabilityResult {
  isOnline: boolean;
  loading: boolean;
  canGoOnline: boolean;
  pendingRequiredCount: number;
  recoveryHref: string;
  toggleAvailability: () => void;
  setIsOnline: (value: boolean) => void;
}

export function useExpertAvailability(): UseExpertAvailabilityResult {
  const { user, isAuthenticated } = useAuthStore();
  const [isOnline, setIsOnline] = useState(false);
  const [canGoOnline, setCanGoOnline] = useState(true);
  const [pendingRequiredCount, setPendingRequiredCount] = useState(0);
  const [recoveryHref, setRecoveryHref] = useState("/onboarding");
  const [optimisticOnline, setOptimisticOnline] = useOptimistic(isOnline);
  const [isPending, startTransition] = useTransition();

  // Sync initial availability mode and required onboarding status from server
  useEffect(() => {
    if (!isAuthenticated || !user) {
      setIsOnline(false);
      setCanGoOnline(false);
      setPendingRequiredCount(0);
      setRecoveryHref("/onboarding");
      return;
    }

    let isSubscribed = true;

    const fetchInitial = async () => {
      const [availabilityRes, onboardingRes] = await Promise.all([
        getMyAvailability(),
        getOnboardingStatus(),
      ]);

      if (!isSubscribed) return;

      if (onboardingRes.ok && onboardingRes.data) {
        const status = onboardingRes.data;
        const pendingKeys =
          status.status === "completed"
            ? []
            : REQUIRED_ONBOARDING_TASKS.filter((key) => {
                const task = status.tasks?.[key];
                return task?.required !== false && task?.status !== "completed";
              });

        if (pendingKeys.length > 0) {
          setCanGoOnline(false);
          setPendingRequiredCount(pendingKeys.length);
          setRecoveryHref(TASK_RECOVERY_HREF[pendingKeys[0]!]);
        } else {
          setCanGoOnline(true);
          setPendingRequiredCount(0);
          setRecoveryHref("/onboarding");
        }
      }

      if (availabilityRes.ok && availabilityRes.data) {
        setIsOnline(availabilityRes.data.availabilityMode === "available");
      } else if (user.isAvailable !== undefined) {
        setIsOnline(Boolean(user.isAvailable));
      }
    };

    void fetchInitial();

    return () => {
      isSubscribed = false;
    };
  }, [isAuthenticated, user]);

  // Sync own realtime presence (auto-joined `expert:{id}` room)
  const currentExpertId = user?.userId || user?.id;

  const handlePresenceChanged = useCallback(
    (payload: PresenceChangedEventPayload) => {
      if (payload && String(payload.expertId) === String(currentExpertId)) {
        setIsOnline(payload.status === ExpertClientStatus.ONLINE);
      }
    },
    [currentExpertId],
  );

  useSocketEvent(
    PRESENCE_EVENTS.UPDATED,
    handlePresenceChanged,
    isAuthenticated && !!user,
  );

  const toggleAvailability = useCallback(() => {
    if (!canGoOnline) {
      notify.warning("Complete profile setup first");
      return;
    }

    const nextOnline = !isOnline;
    const mode = nextOnline ? "available" : "unavailable";

    startTransition(async () => {
      setOptimisticOnline(nextOnline);

      const result = await updateAvailability(mode);

      if (!result.ok) {
        notify.error(result.error?.message || "Failed to update availability");
        return;
      }

      setIsOnline(nextOnline);
    });
  }, [canGoOnline, isOnline, setOptimisticOnline]);

  return {
    isOnline: optimisticOnline,
    loading: isPending,
    canGoOnline,
    pendingRequiredCount,
    recoveryHref,
    toggleAvailability,
    setIsOnline,
  };
}

export default useExpertAvailability;
