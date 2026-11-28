"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useWindowScroll } from "@mantine/hooks";
import { Button, PasswordInput, TextInput } from "@mantine/core";
import { useForm } from "@repo/design/mantine";
import { PATHS } from "@repo/routes";
import { notify } from "@/lib/notify";
import { registerAction } from "@/features/auth/api";
import { withCallbackUrl } from "@/utils/getPathnameOrDefault";
import { GoogleLoginButton } from "@/features/auth/components/GoogleLoginButton.component";
import { OtpVerification } from "@/features/auth/components/OtpVerification.component";
import styles from "../auth-form.module.css";

interface SignUpFormInputs {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const SignUpForm: React.FC = () => {
  const t = useTranslations("Auth");
  const [, scrollTo] = useWindowScroll();
  const searchParams = useSearchParams();
  const callback_url =
    searchParams.get("callback_url") ||
    searchParams.get("callbackUrl") ||
    PATHS.ONBOARDING.PROFILE;

  // Step 1: Register Form, Step 2: OTP Verification
  const [step, setStep] = useState<1 | 2>(1);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<SignUpFormInputs>({
    mode: "uncontrolled",
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validateInputOnBlur: true,
    validate: {
      first_name: (value) =>
        value.trim() ? null : t("signUp.errors.firstNameRequired"),
      email: (value) => {
        const email = value.trim();
        if (!email) return t("signUp.errors.emailRequired");
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? null
          : t("signUp.errors.emailRequired");
      },
      password: (value) =>
        value.length >= 6 ? null : t("signUp.errors.passLength"),
      confirmPassword: (value, values) => {
        if (!value) return t("signUp.confirmPasswordLabel");
        return value === values.password ? null : t("signUp.errors.passMatch");
      },
    },
  });

  // ─── REGISTER SUBMIT ──────────────────────────────────
  const onRegisterSubmit = form.onSubmit(async (values) => {
    try {
      const result = await registerAction({
        first_name: values.first_name.trim(),
        last_name: values.last_name?.trim() || undefined,
        email: values.email.trim(),
        password: values.password,
      });

      if (result.error) {
        notify.error(result.error);
      } else if (result.success) {
        notify.success(result.message || t("signUp.otpSent"));
        setRegisteredEmail(values.email.trim());
        setStep(2);
        scrollTo({ y: 0 });
      }
    } catch (err) {
      console.error("[SignUpForm] registerAction error:", err);
      notify.error(t("signUp.errors.unexpected"));
    }
  });

  // ─── RESEND OTP ACTION ────────────────────────────────
  const handleResendOtp = async () => {
    const values = form.getValues();
    const result = await registerAction({
      first_name: values.first_name.trim(),
      last_name: values.last_name?.trim() || undefined,
      email: values.email.trim(),
      password: values.password,
    });

    if (result.error) {
      throw new Error(result.error);
    }
  };

  // If step 2: render dedicated OTP verification component
  if (step === 2) {
    return (
      <OtpVerification
        email={registeredEmail}
        subtitle={t("signUp.header")}
        redirectUrl={callback_url}
        onBack={() => {
          setStep(1);
          scrollTo({ y: 0 });
        }}
        onResend={handleResendOtp}
      />
    );
  }

  return (
    <div className={styles.root}>
      <h1 className={styles.heading}>{t("signUp.header")}</h1>
      <p className={styles.subheading}>{t("signUp.subtitle")}</p>

      <div className={styles.google}>
        <GoogleLoginButton
          callback_url={callback_url}
          className={styles.googleBtn}
        />
      </div>

      <div className={styles.divider} role="separator">
        <span className={styles.dividerLabel}>{t("signUp.orDetails")}</span>
      </div>

      <form onSubmit={onRegisterSubmit} className={styles.form} noValidate>
        <div className={styles.nameRow}>
          <div className={styles.field}>
            <label htmlFor="first_name" className={styles.label}>
              {t("signUp.firstNameLabel")}
            </label>
            <TextInput
              id="first_name"
              autoComplete="given-name"
              placeholder={t("signUp.firstNamePlaceholder")}
              key={form.key("first_name")}
              {...form.getInputProps("first_name")}
              classNames={{ input: styles.input, error: styles.errorText }}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="last_name" className={styles.label}>
              {t("signUp.lastNameLabel")}
            </label>
            <TextInput
              id="last_name"
              autoComplete="family-name"
              placeholder={t("signUp.lastNamePlaceholder")}
              key={form.key("last_name")}
              {...form.getInputProps("last_name")}
              classNames={{ input: styles.input, error: styles.errorText }}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            {t("signUp.emailLabel")}
          </label>
          <TextInput
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("signUp.emailPlaceholder")}
            key={form.key("email")}
            {...form.getInputProps("email")}
            classNames={{ input: styles.input, error: styles.errorText }}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>
            {t("signUp.passwordLabel")}
          </label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder={t("signUp.passwordPlaceholder")}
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

        <div className={styles.field}>
          <label htmlFor="confirmPassword" className={styles.label}>
            {t("signUp.confirmPasswordLabel")}
          </label>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            placeholder={t("signUp.confirmPasswordPlaceholder")}
            visible={showConfirmPassword}
            onVisibilityChange={setShowConfirmPassword}
            key={form.key("confirmPassword")}
            {...form.getInputProps("confirmPassword")}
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
          {form.submitting ? t("signUp.creating") : t("signUp.submit")}
        </Button>
      </form>

      <p className={styles.registerRow}>
        {t("signUp.alreadyAccount")}{" "}
        <Link
          href={withCallbackUrl(
            PATHS.LOGIN,
            callback_url !== PATHS.ONBOARDING.ROOT &&
              callback_url !== PATHS.ONBOARDING.PROFILE &&
              callback_url !== PATHS.DASHBOARD.ROOT
              ? callback_url
              : undefined,
          )}
          className={styles.registerLink}
        >
          {t("signUp.signIn")}
        </Link>
      </p>
    </div>
  );
};

export default SignUpForm;
