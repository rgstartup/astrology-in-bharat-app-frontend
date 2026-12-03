import React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import {
  OnboardHero,
  OnboardMobileHeader,
} from "@/features/onboard/components/OnboardHero";
import classes from "@/features/onboard/components/onboard.module.css";

export const metadata: Metadata = {
  title: "Complete Your Profile - Astrology in Bharat",
  description: "Personalize your astrological journey and natal birth chart.",
};

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) {
    redirect({
      href: withCallbackUrl(PATHS.LOGIN, PATHS.ONBOARDING.PROFILE),
      locale,
    });
  }

  return (
    <main className={classes.pageShell}>
      <div className={classes.container}>
        <OnboardMobileHeader />
        <div className={classes.heroRail}>
          <OnboardHero />
        </div>
        <section className={classes.formCard}>{children}</section>
      </div>
    </main>
  );
}
