"use client";

import { useEffect } from "react";
import { OnboardingUnavailable } from "@/features/onboarding/shared";

export default function OnboardingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[OnboardingError]", error);
  }, [error]);

  return <OnboardingUnavailable onRetry={reset} />;
}
