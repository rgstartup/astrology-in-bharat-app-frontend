"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useWindowScroll } from "@mantine/hooks";
import { Button, PasswordInput, TextInput } from "@mantine/core";
import { useForm, schemaResolver } from "@repo/design/mantine";
import { z } from "zod";
import { loginAction } from "@/features/auth/api";
import { useAuthStore } from "@/store/authStore";
import { notify } from "@/lib/notify";
import { OtpVerification } from "@/features/auth/components/OtpVerification.component";
import { GoogleLoginButton } from "@/features/auth/components/GoogleLoginButton.component";
import styles from "../../auth-form.module.css";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignInFormValues = z.infer<typeof loginSchema>;

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callback_url = searchParams.get("callback_url") || "/my-account";
  const init = useAuthStore((state) => state.init);
  const t = useTranslations("Auth");
  const [, scrollTo] = useWindowScroll();

  const [showPassword, setShowPassword] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState("");
  const [unverifiedPassword, setUnverifiedPassword] = useState("");

  const form = useForm<SignInFormValues>({
    mode: "uncontrolled",
    initialValues: {
      email: "",
      password: "",
    },
    validate: schemaResolver(loginSchema, { sync: true }),
    validateInputOnBlur: true,
  });

  const handleResendOtp = async () => {
    const result = await loginAction({
      email: unverifiedEmail.trim(),
      password: unverifiedPassword,
    });
    if (result.error && !result.requiresVerification && !result.isUnverified) {
      throw new Error(result.error);
    }
    notify.success(t("signUp.otpSent"));
  };

  const handleVerifyLoginOtp = async (otp: string) => {
    return loginAction({
      email: unverifiedEmail.trim(),
      password: unverifiedPassword,
      otp,
    });
  };

  const onSignInSubmit = form.onSubmit(async (values) => {
    try {
      const result = await loginAction({
        email: values.email.trim(),
        password: values.password,
      });

      if (result.error) {
        if (
          result.requiresVerification ||
          result.isUnverified ||
          /not\s*verified|verify\s*otp|verify\s*email|verification\s*required/i.test(result.error)
        ) {
          setUnverifiedEmail(values.email.trim());
          setUnverifiedPassword(values.password);
          setShowOtp(true);
          notify.success(result.error);
          scrollTo({ y: 0 });
          return;
        }

        notify.error(result.error);
        return;
      }

      await init(true);
      router.push(callback_url);
      router.refresh();
    } catch {
      notify.error(t("signIn.errors.unexpected"));
    }
  });

  if (showOtp) {
    return (
      <OtpVerification
        email={unverifiedEmail || form.getValues().email.trim()}
        subtitle={t("signIn.header")}
        redirectUrl={callback_url}
        onBack={() => {
          setShowOtp(false);
          scrollTo({ y: 0 });
        }}
        onResend={handleResendOtp}
        onVerify={handleVerifyLoginOtp}
      />
    );
  }

  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>{t("signIn.welcomeHeading")}</h1>
      <p className={styles.subheading}>{t("signIn.subtitle")}</p>

      <div className={styles.google}>
        <GoogleLoginButton
          callback_url={callback_url}
          className={styles.googleBtn}
        />
      </div>

      <div className={styles.divider} role="separator">
        <span className={styles.dividerLabel}>{t("signIn.orEmail")}</span>
      </div>

      <form onSubmit={onSignInSubmit} className={styles.form} noValidate>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            {t("signIn.emailLabel")}
          </label>
          <TextInput
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("signIn.emailPlaceholder")}
            key={form.key("email")}
            {...form.getInputProps("email")}
            classNames={{ input: styles.input, error: styles.errorText }}
          />
        </div>

        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="password" className={styles.label}>
              {t("signIn.passwordLabel")}
            </label>
            <Link href="/forgot-password" className={styles.forgotLink}>
              {t("signIn.forgotPassword")}
            </Link>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder={t("signIn.passwordPlaceholder")}
            visible={showPassword}
            onVisibilityChange={setShowPassword}
            key={form.key("password")}
            {...form.getInputProps("password")}
            classNames={{
              input: styles.input,
              innerInput: styles.innerInput,
              error: styles.errorText,
            }}
          />
        </div>

        <Button
          type="submit"
          loading={form.submitting}
          disabled={form.submitting}
          className={styles.submit}
          fullWidth
          radius="sm"
        >
          {form.submitting ? t("signIn.signingIn") : t("signIn.submit")}
        </Button>
      </form>

      <p className={styles.registerRow}>
        {t("signIn.noAccount")}{" "}
        <Link href="/register" className={styles.registerLink}>
          {t("signIn.signUp")}
        </Link>
      </p>
    </div>
  );
};
