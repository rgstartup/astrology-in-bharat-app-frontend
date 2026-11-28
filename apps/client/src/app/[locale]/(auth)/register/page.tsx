import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { PATHS } from "@repo/routes";
import { SignUpForm } from "@/features/auth";
import { AuthShell } from "@/features/auth/components/AuthShell/AuthShell";

export const metadata: Metadata = {
  title: "Register - Astrology Bharat",
  description: "Create your free account and start your cosmic journey today.",
};

export default async function RegisterPage() {
  const cookieStore = await cookies();
  const token = Boolean(cookieStore.get("accessToken")?.value);

  if (token) {
    const locale = await getLocale();
    redirect({ href: PATHS.DASHBOARD.ROOT, locale });
  }

  const t = await getTranslations("Auth");

  return (
    <AuthShell
      brandHeadline={t("signUp.brandHeadline")}
      brandDescription={t("signUp.brandDescription")}
    >
      <SignUpForm />
    </AuthShell>
  );
}
