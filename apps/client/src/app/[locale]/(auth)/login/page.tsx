"use client";

import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { LoginForm, BrandPanel } from "@/features/auth/components/login";
import BackButton from "@/components/common/BackButton";
import styles from "./page.module.css";

export default function LoginPage() {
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
            <LoginForm />
          </Suspense>
        </div>
      </section>

      <BrandPanel className={styles.brand} />
    </div>
  );
}
