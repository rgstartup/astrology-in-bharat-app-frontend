"use client";

import { useTranslations } from "next-intl";
import { AuthShell } from "@/features/auth/components/AuthShell/AuthShell";
import { LoginForm } from "@/features/auth/components/login";

export default function LoginPage() {
  const t = useTranslations("Auth");

  return (
    <AuthShell
      brandHeadline={t("signIn.brandHeadline")}
      brandDescription={t("signIn.brandDescription")}
    >
      <LoginForm />
    </AuthShell>
  );
}
