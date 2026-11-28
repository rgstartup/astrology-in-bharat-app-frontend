"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { CelestialChart } from "../CelestialChart/CelestialChart";
import styles from "./BrandPanel.module.css";

interface BrandPanelProps {
  className?: string;
  headline?: string;
  description?: string;
}

export const BrandPanel: React.FC<BrandPanelProps> = ({
  className,
  headline,
  description,
}) => {
  const t = useTranslations("Auth");

  return (
    <aside className={[styles.panel, className].filter(Boolean).join(" ")}>
      <div className={styles.inner}>
        <CelestialChart className={styles.chart} />
        <div className={styles.copy}>
          <h2 className={styles.headline}>
            {headline ?? t("signIn.brandHeadline")}
          </h2>
          <p className={styles.description}>
            {description ?? t("signIn.brandDescription")}
          </p>
        </div>
      </div>
    </aside>
  );
};

export default BrandPanel;
