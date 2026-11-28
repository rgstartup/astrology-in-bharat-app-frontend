"use client";

import React, { useState, useEffect, SubmitEvent } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { verifyOtpAction } from "@/features/auth/api";
import { useTranslations } from "next-intl";
import { User } from "@/lib/types";
import { AuthActionResponse } from "@/lib/types/auth";
import { useAuthStore } from "@/store/authStore";
import { Button, PinInput, Transition } from "@mantine/core";
import {
  MailCheck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "@repo/design/lucide";
import { useWindowScroll } from "@mantine/hooks";
import css from "./OtpVerification.module.css";

export interface OtpVerificationProps {
  email: string;
  subtitle?: string;
  onBack?: () => void;
  onResend?: () => Promise<void> | void;
  onVerify?: (otp: string) => Promise<AuthActionResponse>;
  onSuccess?: (user?: User) => void;
  redirectUrl?: string;
  initialCountdown?: number;
}

type VerifyStatus = "idle" | "verifying" | "success" | "error";

export const OtpVerification: React.FC<OtpVerificationProps> = ({
  email,
  subtitle,
  onBack,
  onResend,
  onVerify,
  onSuccess,
  redirectUrl = "/my-account",
  initialCountdown = 60,
}) => {
  const router = useRouter();
  const init = useAuthStore((state) => state.init);
  const t = useTranslations("Auth");

  const [otp, setOtp] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(initialCountdown);
  const [serverError, setServerError] = useState<string | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<VerifyStatus>("idle");

  const [, scrollTo] = useWindowScroll();

  useEffect(() => {
    scrollTo({ y: 0 });
  }, [scrollTo]);

  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  const handleResend = async () => {
    if (countdown > 0 || isResending || verifyStatus === "verifying") return;

    setIsResending(true);
    setVerifyStatus("idle");
    setServerError(null);
    try {
      if (onResend) {
        await onResend();
      }
      setCountdown(60);
      setOtp("");
    } catch (err: any) {
      notify.error(err?.message || t("signUp.errors.unexpected"));
    } finally {
      setIsResending(false);
    }
  };

  const handleOtpChange = (value: string) => {
    setOtp(value);
    if (serverError) setServerError(null);
    if (verifyStatus !== "idle") {
      setVerifyStatus("idle");
    }
  };

  const verifyOtp = async (value: string) => {
    if (value.length !== 6) {
      notify.error(t("signUp.errors.otpRequired"));
      return;
    }
    setVerifyStatus("verifying");
    setServerError(null);
    try {
      const result = onVerify
        ? await onVerify(value)
        : await verifyOtpAction({
            email: email.trim(),
            otp: value,
          });

      if (result.error) {
        setVerifyStatus("error");
        setServerError(result.error);
        notify.error(result.error);
      } else if (result.success) {
        setVerifyStatus("success");
        notify.success(onVerify ? t("signIn.success") : t("signUp.success"));
        await init(true);

        if (onSuccess) {
          onSuccess(result.user);
        } else {
          router.push(redirectUrl);
          router.refresh();
        }
      }
    } catch {
      const msg = t("signUp.errors.unexpected");
      setVerifyStatus("error");
      setServerError(msg);
      notify.error(msg);
    }
  };

  const handleComplete = (value: string) => {
    verifyOtp(value);
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    verifyOtp(otp);
  };

  const isSubmitDisabled =
    verifyStatus === "verifying" ||
    isResending ||
    otp.length !== 6 ||
    verifyStatus === "success";

  return (
    <div className={css.root}>
      {/* Success/Info Message Bar */}
      <Transition mounted transition="pop" duration={400} keepMounted>
        {(tStyles) => (
          <div className={css.successBar} role="status" style={tStyles}>
            <Transition mounted transition="scale" duration={300} keepMounted>
              {(iconStyles) => (
                <div
                  className={css.successIcon}
                  style={{
                    ...iconStyles,
                    backgroundColor:
                      verifyStatus === "success"
                        ? "rgba(38, 115, 77, 0.1)"
                        : "rgba(38, 115, 77, 0.1)",
                    borderColor:
                      verifyStatus === "success"
                        ? "rgba(38, 115, 77, 0.3)"
                        : "rgba(38, 115, 77, 0.2)",
                    color:
                      verifyStatus === "success"
                        ? "var(--app-success)"
                        : "var(--app-success)",
                  }}
                >
                  {verifyStatus === "success" ? (
                    <CheckCircle2 size={18} aria-hidden="true" />
                  ) : (
                    <MailCheck size={18} aria-hidden="true" />
                  )}
                </div>
              )}
            </Transition>
            <Transition mounted transition="pop" duration={400} keepMounted>
              {(textStyles) => (
                <div className={css.successText} style={textStyles}>
                  <p className={css.successTitle}>
                    {verifyStatus === "success"
                      ? t("signUp.verified")
                      : t("signUp.otpSentTitle")}
                  </p>
                  <p className={css.successEmail}>{email}</p>
                </div>
              )}
            </Transition>
            {onBack && (
              <Transition mounted transition="pop" duration={300} keepMounted>
                {() => (
                  <button
                    type="button"
                    onClick={onBack}
                    className={css.editLink}
                    title={t("signUp.changeEmail")}
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>{t("signUp.edit")}</span>
                  </button>
                )}
              </Transition>
            )}
          </div>
        )}
      </Transition>

      {/* OTP Form */}
      <form onSubmit={handleSubmit} className={css.form} noValidate>
        <Transition mounted transition="fade" duration={500} keepMounted>
          {(fieldStyles) => (
            <div className={css.otpField} style={fieldStyles}>
              <label htmlFor="otp" className={css.label}>
                {t("signUp.otpLabel")}
              </label>
              <PinInput
                id="otp"
                length={6}
                value={otp}
                onChange={handleOtpChange}
                onComplete={handleComplete}
                autoFocus
                manageFocus
                disabled={
                  verifyStatus === "success" || verifyStatus === "verifying"
                }
                classNames={{
                  input: css.pinInput,
                  root: css.pinRoot,
                }}
              />
              {serverError && (
                <Transition
                  mounted
                  transition="fade"
                  duration={200}
                  keepMounted
                >
                  {(errorStyles) => (
                    <p
                      className={css.errorText}
                      role="alert"
                      style={errorStyles}
                    >
                      <AlertCircle
                        size={12}
                        aria-hidden="true"
                        style={{
                          display: "inline-block",
                          marginRight: "4px",
                          verticalAlign: "middle",
                        }}
                      />
                      {serverError}
                    </p>
                  )}
                </Transition>
              )}
            </div>
          )}
        </Transition>

        <Transition mounted transition="fade" duration={400} keepMounted>
          {(btnStyles) => (
            <Button
              type="submit"
              disabled={isSubmitDisabled}
              loading={verifyStatus === "verifying"}
              className={css.submit}
              fullWidth
              radius="sm"
              style={btnStyles}
            >
              {verifyStatus === "success"
                ? t("signUp.verified")
                : t("signUp.verifyOtp")}
            </Button>
          )}
        </Transition>

        {/* Resend OTP */}
        <Transition mounted transition="fade" duration={400} keepMounted>
          {(resendStyles) => (
            <div className={css.resend} style={resendStyles}>
              {countdown > 0 ? (
                <p className={css.resendCountdown}>
                  {t("signUp.resendIn")}{" "}
                  <span className={css.countdownValue}>{countdown}s</span>
                </p>
              ) : (
                <Button
                  type="button"
                  onClick={handleResend}
                  loading={isResending}
                  disabled={verifyStatus === "verifying"}
                  className={css.resendLink}
                >
                  {isResending ? (
                    <>
                      <span>{t("signUp.resendingOtp") || "Resending..."}</span>
                    </>
                  ) : (
                    <>
                      <span>{t("signUp.didntReceive")}</span>
                      <span className={css.resendAction}>
                        {t("signUp.resendOtp")}
                      </span>
                    </>
                  )}
                </Button>
              )}
            </div>
          )}
        </Transition>

        {/* Contact Support Link */}
        <Transition mounted transition="fade" duration={400} keepMounted>
          {(supportStyles) => (
            <div className={css.support} style={supportStyles}>
              <p>
                {t("signUp.troubleRegistering")}{" "}
                <Link href="/help" className={css.supportLink}>
                  {t("signUp.contactSupport")}
                </Link>
              </p>
            </div>
          )}
        </Transition>
      </form>
    </div>
  );
};

export default OtpVerification;
