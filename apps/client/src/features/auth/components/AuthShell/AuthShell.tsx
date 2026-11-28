"use client";

import { Suspense, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import BackButton from "@/components/common/BackButton";
import { BrandPanel } from "../login/BrandPanel/BrandPanel";
import styles from "./AuthShell.module.css";

interface AuthShellProps {
  children: ReactNode;
  brandHeadline: string;
  brandDescription: string;
}

export const AuthShell: React.FC<AuthShellProps> = ({
  children,
  brandHeadline,
  brandDescription,
}) => {
  const t = useTranslations("Auth");

  return (
    <div className={styles.page}>
      <section className={styles.auth}>
        <div className={styles.authInner}>
          <div className={styles.topRow}>
            <span className={styles.wordmark}>{t("signIn.brandName")}</span>
            <BackButton className={styles.back} />
          </div>

          <Suspense
            fallback={
              <div className={styles.loading}>
                <span className={styles.spinner} />
              </div>
            }
          >
            {children}
          </Suspense>
        </div>
      </section>

      <BrandPanel
        className={styles.brand}
        headline={brandHeadline}
        description={brandDescription}
      />
    </div>
  );
};

export default AuthShell;
