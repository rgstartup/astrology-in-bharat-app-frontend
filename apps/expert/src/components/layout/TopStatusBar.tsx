"use client";

import Link from "next/link";
import { AlertTriangle } from "@repo/design/lucide";
import { useAuthStore } from "@/store/auth.store";
import { cx } from "@repo/design/cn";
import classes from "@/app/[locale]/dashboard/dashboard-shell.module.css";

export interface AccountStatusBanner {
  tone: "danger" | "warning";
  message: string;
  ctaLabel: string;
  ctaHref: string;
}

export function useAccountStatusBanner(): AccountStatusBanner | null {
  const user = useAuthStore((state) => state.user);
  if (!user) return null;

  const rawUser = user as unknown as Record<string, unknown>;
  const kycStatus = String(
    rawUser.kycStatus ?? rawUser.kyc_status ?? rawUser.status ?? "",
  ).toLowerCase();
  const reason = String(
    rawUser.rejectionReason ?? rawUser.rejection_reason ?? "",
  ).trim();

  if (kycStatus === "active" || kycStatus === "approved") {
    return null;
  }

  if (kycStatus === "rejected" || (kycStatus === "pending" && Boolean(reason))) {
    return {
      tone: "danger",
      message: reason
        ? `Profile rejected: ${reason}`
        : "Profile rejected. Please review and update your details.",
      ctaLabel: "Fix profile",
      ctaHref: "/dashboard/settings?tab=about-expert",
    };
  }

  return {
    tone: "warning",
    message:
      "Your account is inactive. Complete your profile and KYC for review.",
    ctaLabel: "Complete KYC",
    ctaHref: "/dashboard/settings?tab=kyc-documents",
  };
}

interface TopStatusBarProps {
  banner: AccountStatusBanner | null;
}

/**
 * Slim full-width top bar above the dashboard header showing account-level
 * KYC / verification blockers.
 */
export function TopStatusBar({ banner }: TopStatusBarProps) {
  if (!banner) return null;

  return (
    <div
      role="status"
      className={cx(
        classes.statusBar,
        banner.tone === "danger"
          ? classes.statusBarDanger
          : classes.statusBarWarning,
      )}
    >
      <AlertTriangle size={14} strokeWidth={2} className={classes.statusBarIcon} />
      <span className={classes.statusBarText}>{banner.message}</span>
      <Link href={banner.ctaHref} className={classes.statusBarCta}>
        {banner.ctaLabel}
      </Link>
    </div>
  );
}
