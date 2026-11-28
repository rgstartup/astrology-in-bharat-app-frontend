"use client";

import React, { useState, useEffect, FormEvent } from "react";
import { motion } from "framer-motion";
import { Link, useRouter } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { verifyOtpAction } from "@/features/auth/api";
import { useTranslations } from "next-intl";
import { User } from "@/lib/types";
import { AuthActionResponse } from "@/lib/types/auth";
import { useAuthStore } from "@/store/authStore";
import { Button, TextInput } from "@mantine/core";
import { Loader2, MailCheck, ArrowLeft, CheckCircle2, AlertCircle } from "@repo/design/lucide";
import { useWindowScroll } from "@mantine/hooks";
import styles from "./OtpVerification.module.css";

function useReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches);
    mediaQuery.addEventListener?.("change", handler);
    return () => mediaQuery.removeEventListener?.("change", handler);
  }, []);
  return reduce;
}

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
type InputState = "idle" | "filled" | "error" | "success";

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
  const reduceMotion = useReducedMotion();

  const [otp, setOtp] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(initialCountdown);
  const [serverError, setServerError] = useState<string | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<VerifyStatus>("idle");
  const [inputStates, setInputStates] = useState<InputState[]>(Array(6).fill("idle"));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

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

  useEffect(() => {
    const newStates: InputState[] = Array(6).fill("idle");
    for (let i = 0; i < otp.length; i++) {
      newStates[i] = "filled";
    }
    if (verifyStatus === "error") {
      newStates.fill("error");
    } else if (verifyStatus === "success") {
      newStates.fill("success");
    }
    setInputStates(newStates);
  }, [otp, verifyStatus]);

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

  const handleOtpChange = (index: number, value: string) => {
    const newOtp = otp.substring(0, index) + value + otp.substring(index + 1);
    setOtp(newOtp);
    if (serverError) setServerError(null);
    if (verifyStatus !== "idle") {
      setVerifyStatus("idle");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      notify.error(t("signUp.errors.otpRequired"));
      return;
    }

    setVerifyStatus("verifying");
    setServerError(null);
    try {
      const result = onVerify
        ? await onVerify(otp)
        : await verifyOtpAction({
            email: email.trim(),
            otp,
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

  const isSubmitDisabled = verifyStatus === "verifying" || isResending || otp.length !== 6 || verifyStatus === "success";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={styles.root}
    >
      {/* Success/Info Message Bar */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={styles.successBar}
        role="status"
      >
        <motion.div
          initial={reduceMotion ? false : { scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className={styles.successIcon}
          style={{
            backgroundColor: verifyStatus === "success" ? "rgba(38, 115, 77, 0.1)" : "rgba(38, 115, 77, 0.1)",
            borderColor: verifyStatus === "success" ? "rgba(38, 115, 77, 0.3)" : "rgba(38, 115, 77, 0.2)",
            color: verifyStatus === "success" ? "var(--app-success)" : "var(--app-success)",
          }}
        >
          {verifyStatus === "success" ? (
            <CheckCircle2 size={18} aria-hidden="true" />
          ) : (
            <MailCheck size={18} aria-hidden="true" />
          )}
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={styles.successText}
        >
          <p className={styles.successTitle}>
            {verifyStatus === "success" ? t("signUp.verified") : t("signUp.otpSentTitle")}
          </p>
          <p className={styles.successEmail}>{email}</p>
        </motion.div>
        {onBack && (
          <motion.button
            type="button"
            onClick={onBack}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={styles.editLink}
            title={t("signUp.changeEmail")}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{t("signUp.edit")}</span>
          </motion.button>
        )}
      </motion.div>

      {/* OTP Form */}
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={styles.otpField}
        >
          <label htmlFor="otp-0" className={styles.label}>
            {t("signUp.otpLabel")}
          </label>
          <div className={styles.otpInputWrapper} role="group" aria-label={t("signUp.otpLabel")}>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <motion.div
                key={index}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.04 * index, ease: [0.16, 1, 0.3, 1] }}
              >
                <TextInput
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={otp[index] || ""}
                  onChange={(e) => {
                    handleOtpChange(index, e.target.value);
                    if (e.target.value && index < 5) {
                      const nextInput = document.getElementById(`otp-${index + 1}`);
                      nextInput?.focus();
                    }
                    if (!e.target.value && index > 0) {
                      const prevInput = document.getElementById(`otp-${index - 1}`);
                      prevInput?.focus();
                    }
                  }}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onFocus={() => setFocusedIndex(index)}
                  onBlur={() => setFocusedIndex(null)}
                  autoFocus={index === 0}
                  autoComplete="one-time-code"
                  data-state={inputStates[index]}
                  data-focused={focusedIndex === index}
                  classNames={{
                    input: styles.otpInput,
                    error: styles.otpInputError,
                  }}
                  disabled={verifyStatus === "success" || verifyStatus === "verifying"}
                />
              </motion.div>
            ))}
          </div>
          {serverError && (
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={styles.errorText}
              role="alert"
            >
              <AlertCircle size={12} aria-hidden="true" style={{ display: "inline-block", marginRight: "4px", verticalAlign: "middle" }} />
              {serverError}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Button
            type="submit"
            disabled={isSubmitDisabled}
            loading={verifyStatus === "verifying"}
            className={styles.submit}
            fullWidth
            radius="sm"
          >
            {verifyStatus === "success" ? t("signUp.verified") : t("signUp.verifyOtp")}
          </Button>
        </motion.div>

        {/* Resend OTP */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className={styles.resend}
        >
          {countdown > 0 ? (
            <p className={styles.resendCountdown}>
              {t("signUp.resendIn")}{" "}
              <span className={styles.countdownValue}>{countdown}s</span>
            </p>
          ) : (
            <motion.button
              type="button"
              onClick={handleResend}
              disabled={isResending || verifyStatus === "verifying"}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={styles.resendLink}
            >
              {isResending ? (
                <>
                  <Loader2 className={styles.resendSpinner} size={14} aria-hidden="true" />
                  <span>{t("signUp.resendingOtp") || "Resending..."}</span>
                </>
              ) : (
                <>
                  <span>{t("signUp.didntReceive")}</span>
                  <span className={styles.resendAction}>{t("signUp.resendOtp")}</span>
                </>
              )}
            </motion.button>
          )}
        </motion.div>

        {/* Contact Support Link */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={styles.support}
        >
          <p>
            {t("signUp.troubleRegistering")}{" "}
            <Link
              href="/help"
              className={styles.supportLink}
            >
              {t("signUp.contactSupport")}
            </Link>
          </p>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default OtpVerification;