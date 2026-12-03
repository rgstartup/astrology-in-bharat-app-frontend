"use client";

import React from "react";
import Image from "next/image";
import { Progress, Text } from "@mantine/core";
import { Check, ShieldCheck } from "@repo/design/lucide";
import { PATHS } from "@repo/routes";
import { cx } from "@repo/design/cn";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import classes from "./onboard.module.css";

interface OnboardHeroProps {
  currentStep?: 1 | 2 | 3;
}

function resolveStep(pathname: string, propStep?: 1 | 2 | 3): 1 | 2 | 3 {
  if (propStep) return propStep;
  if (pathname.includes(PATHS.ONBOARDING.SPECIALIZATION)) return 3;
  if (pathname.includes(PATHS.ONBOARDING.PREFERENCE)) return 2;
  return 1;
}

/**
 * Desktop sanctuary rail displaying brand identity, 3-step timeline, and birth-data privacy assurance.
 */
export const OnboardHero: React.FC<OnboardHeroProps> = ({
  currentStep: propStep,
}) => {
  const pathname = usePathname();
  const t = useTranslations("Auth.onboard");
  const activeStep = resolveStep(pathname, propStep);

  const steps = [
    {
      step: 1 as const,
      title: t("step1Title"),
      description: t("step1Subtitle"),
    },
    {
      step: 2 as const,
      title: t("step2Title"),
      description: t("step2Subtitle"),
    },
    {
      step: 3 as const,
      title: t("step3Title"),
      description: t("step3Subtitle"),
    },
  ];

  return (
    <aside className={classes.heroPanel}>
      <div className={classes.heroBrand}>
        <Image
          src="/images/web-logo-white.png"
          alt={t("brandName")}
          width={44}
          height={44}
          style={{ objectFit: "contain" }}
          priority
        />
        <div>
          <h2 className={classes.heroTitle}>{t("brandName")}</h2>
        </div>
      </div>

      <p className={classes.heroSubtitle}>{t("brandTagline")}</p>

      <div className={classes.timeline}>
        {steps.map((item) => {
          const isCompleted = activeStep > item.step;
          const isActive = activeStep === item.step;

          let badgeContent: React.ReactNode = item.step;
          if (isCompleted) {
            badgeContent = <Check size={16} strokeWidth={2.5} aria-hidden />;
          }

          return (
            <div key={item.step} className={classes.timelineItem}>
              <span
                className={cx(
                  classes.stepBadge,
                  isActive && classes.stepBadgeActive,
                  isCompleted && classes.stepBadgeDone,
                )}
              >
                {badgeContent}
              </span>
              <div>
                <h3 className={classes.stepTitle}>{item.title}</h3>
                <p className={classes.stepDesc}>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className={classes.privacyCard}>
        <ShieldCheck size={18} aria-hidden style={{ flexShrink: 0, marginTop: 2 }} />
        <span>{t("privacyNote")}</span>
      </div>
    </aside>
  );
};

/**
 * Compact mobile header (< lg) preserving step progress and birth-data confidentiality notice.
 */
export const OnboardMobileHeader: React.FC<OnboardHeroProps> = ({
  currentStep: propStep,
}) => {
  const pathname = usePathname();
  const t = useTranslations("Auth.onboard");
  const activeStep = resolveStep(pathname, propStep);
  const progressValue = Math.round((activeStep / 3) * 100);

  return (
    <div className={classes.mobileHeader}>
      <div className={classes.mobileTopRow}>
        <Image
          src="/images/web-logo.png"
          alt={t("brandName")}
          width={120}
          height={32}
          style={{ objectFit: "contain", height: 28, width: "auto" }}
          priority
        />
        <Text size="xs" fw={600} c="aibOrange.7">
          {t("stepCounter", { current: activeStep, total: 3 })}
        </Text>
      </div>

      <Progress
        value={progressValue}
        color="aibOrange.6"
        size="sm"
        radius="xl"
        aria-label={t("stepCounter", { current: activeStep, total: 3 })}
      />

      <div className={classes.mobilePrivacy}>
        <ShieldCheck size={15} aria-hidden style={{ flexShrink: 0 }} />
        <span>{t("privacyNote")}</span>
      </div>
    </div>
  );
};
