"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { verifyOtpAction } from "@/features/auth/api";
import { PATHS } from "@repo/routes";
import { useTranslations } from "next-intl";
import { User } from "@/lib/types";
import { AuthActionResponse } from "@/lib/types/auth";
import { useAuthStore } from "@/store/authStore";
import { MailCheck, Loader2, AlertCircle, CheckCircle, ArrowLeft } from "@repo/design/lucide";
import styles from "./OtpVerification.module.css";

export interface OtpVerificationV2Props {
  /** Email address the OTP was sent to */
  email: string;
  /** Optional subtitle for the header */
  subtitle?: string;
  /** Callback when user clicks "Edit email" */
  onBack?: () => void;
  /** Custom resend OTP handler (e.g., for login flow) */
  onResend?: () => Promise<void> | void;
  /**
   * Custom OTP verification handler.
   * When provided (e.g., login flow re-calls `loginAction` with { email, password, otp }),
   * it is used instead of the default register `verifyOtpAction`.
   */
  onVerify?: (otp: string) => Promise<AuthActionResponse>;
  /** Called on successful verification */
  onSuccess?: (user?: User) => void;
  /** Redirect URL after successful verification */
  redirectUrl?: string;
  /** Initial countdown value in seconds */
  initialCountdown?: number;
  /** Auto-focus the first OTP slot on mount */
  autoFocus?: boolean;
}

const SLOT_COUNT = 6;
const REGEXP_ONLY_DIGITS = "^[0-9]+$";

export const OtpVerificationV2: React.FC<OtpVerificationV2Props> = ({
  email,
  subtitle,
  onBack,
  onResend,
  onVerify,
  onSuccess,
  redirectUrl = "/my-account",
  initialCountdown = 60,
  autoFocus = true,
}) => {
  const router = useRouter();
  const init = useAuthStore((state) => state.init);
  const t = useTranslations("Auth");

  // OTP state
  const [otp, setOtp] = useState("");
  const [slots, setSlots] = useState<string[]>(Array(SLOT_COUNT).fill(""));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  // Status states
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(initialCountdown);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  // Refs for slot inputs
  const slotRefs = useRef<(HTMLInputElement | null)[]>(Array(SLOT_COUNT).fill(null));

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  // Auto-focus first slot on mount
  useEffect(() => {
    if (autoFocus && slotRefs.current[0]) {
      slotRefs.current[0].focus();
      setFocusedIndex(0);
    }
  }, [autoFocus]);

  // Handle OTP input change
  const handleSlotChange = useCallback(
    (index: number, value: string) => {
      // Only allow digits
      if (value && !/^\d$/.test(value)) return;

      const newSlots = [...slots];
      newSlots[index] = value;
      setSlots(newSlots);

      const newOtp = newSlots.join("");
      setOtp(newOtp);
      setIsComplete(newOtp.length === SLOT_COUNT);

      // Clear error on new input
      if (errorMessage) setErrorMessage(null);
      if (successMessage) setSuccessMessage(null);

      // Auto-advance to next slot
      if (value && index < SLOT_COUNT - 1) {
        const nextIndex = index + 1;
        setFocusedIndex(nextIndex);
        slotRefs.current[nextIndex]?.focus();
      }

      // Auto-submit when complete
      if (newOtp.length === SLOT_COUNT && !isVerifying && !isResending) {
        handleSubmit(new Event("submit") as FormEvent);
      }
    },
    [slots, errorMessage, successMessage, isVerifying, isResending]
  );

  // Handle backspace navigation
  const handleKeyDown = useCallback(
    (index: number, e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !slots[index] && index > 0) {
        const prevIndex = index - 1;
        setFocusedIndex(prevIndex);
        slotRefs.current[prevIndex]?.focus();
        // Clear previous slot
        const newSlots = [...slots];
        newSlots[prevIndex] = "";
        setSlots(newSlots);
        const newOtp = newSlots.join("");
        setOtp(newOtp);
        setIsComplete(false);
      } else if (e.key === "ArrowLeft" && index > 0) {
        const prevIndex = index - 1;
        setFocusedIndex(prevIndex);
        slotRefs.current[prevIndex]?.focus();
      } else if (e.key === "ArrowRight" && index < SLOT_COUNT - 1) {
        const nextIndex = index + 1;
        setFocusedIndex(nextIndex);
        slotRefs.current[nextIndex]?.focus();
      } else if (e.key === "Home") {
        setFocusedIndex(0);
        slotRefs.current[0]?.focus();
      } else if (e.key === "End") {
        const lastIndex = SLOT_COUNT - 1;
        setFocusedIndex(lastIndex);
        slotRefs.current[lastIndex]?.focus();
      }
    },
    [slots]
  );

  // Handle paste event
  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, SLOT_COUNT);

      if (pasted.length === SLOT_COUNT) {
        const newSlots = pasted.split("");
        setSlots(newSlots);
        setOtp(pasted);
        setIsComplete(true);
        setErrorMessage(null);
        setSuccessMessage(null);

        // Focus last slot
        setFocusedIndex(SLOT_COUNT - 1);
        slotRefs.current[SLOT_COUNT - 1]?.focus();

        // Auto-submit
        handleSubmit(new Event("submit") as FormEvent);
      }
    },
    []
  );

  // Handle resend OTP
  const handleResend = useCallback(async () => {
    if (countdown > 0 || isResending || isVerifying) return;

    setIsResending(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      if (onResend) {
        await onResend();
      }
      setCountdown(60);
      setOtp("");
      setSlots(Array(SLOT_COUNT).fill(""));
      setIsComplete(false);
      setFocusedIndex(0);
      slotRefs.current[0]?.focus();
      notify.success(t("signUp.otpSent"));
    } catch (err: any) {
      const message = err?.message || t("signUp.errors.unexpected");
      setErrorMessage(message);
      notify.error(message);
    } finally {
      setIsResending(false);
    }
  }, [countdown, isResending, isVerifying, onResend, t]);

  // Handle form submit
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (otp.length !== SLOT_COUNT) {
        setErrorMessage(t("signUp.errors.otpRequired"));
        notify.error(t("signUp.errors.otpRequired"));
        return;
      }

      if (isVerifying || isResending) return;

      setIsVerifying(true);
      setErrorMessage(null);
      setSuccessMessage(null);

      try {
        const result = onVerify
          ? await onVerify(otp)
          : await verifyOtpAction({
              email: email.trim(),
              otp,
            });

        if (result.error) {
          setErrorMessage(result.error);
          notify.error(result.error);
          // Shake animation could be added here
        } else if (result.success) {
          const successMsg = onVerify ? t("signIn.success") : t("signUp.success");
          setSuccessMessage(successMsg);
          notify.success(successMsg);

          // Fetch client profile into Zustand store now that cookies are set
          await init(true);

          if (onSuccess) {
            onSuccess(result.user);
          } else {
            router.push(redirectUrl);
            router.refresh();
          }
        }
      } catch {
        const errorMsg = t("signUp.errors.unexpected");
        setErrorMessage(errorMsg);
        notify.error(errorMsg);
      } finally {
        setIsVerifying(false);
      }
    },
    [otp, isVerifying, isResending, onVerify, email, onSuccess, redirectUrl, router, init, t]
  );

  // Check if any slot has error (for styling)
  const hasError = !!errorMessage;

  return (
    <div className={styles.wrapper} role="region" aria-label={t("signUp.otpVerificationRegion")}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.brandBadge}>
          <MailCheck className="size-4" aria-hidden="true" />
          {t("signUp.otpSentTitle")}
        </div>
        <h1 className={styles.heading}>{t("signUp.verifyCode")}</h1>
        <p className={styles.subheading}>{t("signUp.verifyDescription")}</p>
      </header>

      {/* Email Badge */}
      <div className={styles.emailBadge} role="status" aria-live="polite">
        <div className={styles.emailBadgeIcon} aria-hidden="true">
          <MailCheck className="size-5" />
        </div>
        <div className={styles.emailBadgeContent}>
          <p className={styles.emailBadgeLabel}>{t("signUp.codeSentTo")}</p>
          <p className={styles.emailBadgeAddress}>{email}</p>
        </div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className={styles.emailBadgeAction}
            aria-label={t("signUp.changeEmail")}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>{t("signUp.edit")}</span>
          </button>
        )}
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className={styles.errorAlert} role="alert" aria-live="assertive">
          <AlertCircle className={`${styles.errorIcon} size-5`} aria-hidden="true" />
          <div className={styles.errorContent}>
            <p className={styles.errorTitle}>{t("signUp.errorTitle")}</p>
            <p className={styles.errorMessage}>{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Success Alert */}
      {successMessage && !isVerifying && (
        <div className={styles.successAlert} role="status" aria-live="polite">
          <CheckCircle className={`${styles.successIcon} size-5`} aria-hidden="true" />
          <div className={styles.successContent}>
            <p className={styles.successTitle}>{t("signUp.successTitle")}</p>
            <p className={styles.successMessage}>{successMessage}</p>
          </div>
        </div>
      )}

      {/* OTP Form */}
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {/* OTP Input Fieldset */}
        <fieldset className={styles.otpFieldset}>
          <legend className={styles.otpLabel}>{t("signUp.enterCode")}</legend>
          <div className={styles.otpInputWrapper}>
            <div
              className={`${styles.otpInputGroup} ${styles.otpInputGroupSplit}`}
              role="group"
              aria-label={t("signUp.otpInputGroupLabel")}
            >
              {Array.from({ length: SLOT_COUNT }, (_, i) => (
                <input
                  key={i}
                  ref={(el) => { slotRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  pattern={REGEXP_ONLY_DIGITS}
                  maxLength={1}
                  value={slots[i]}
                  onChange={(e) => handleSlotChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={handlePaste}
                  onFocus={() => setFocusedIndex(i)}
                  onBlur={() => setFocusedIndex(null)}
                  className={`${styles.otpSlot} ${
                    slots[i] ? styles.filled : ""
                  } ${hasError ? styles.error : ""} ${
                    isVerifying || isResending ? styles.disabled : ""
                  }`}
                  disabled={isVerifying || isResending}
                  autoComplete="one-time-code"
                  autoFocus={autoFocus && i === 0}
                  aria-label={`${t("signUp.digitLabel")} ${i + 1}`}
                  aria-describedby={
                    hasError ? "otp-error" : successMessage ? "otp-success" : undefined
                  }
                />
              ))}
              <span className={styles.otpSeparator} aria-hidden="true">
                {"\u2022"}
              </span>
              <span className={styles.otpSeparator} aria-hidden="true">
                {"\u2022"}
              </span>
            </div>
          </div>
          {errorMessage && (
            <p id="otp-error" className={styles.srOnly}>
              {t("signUp.errorTitle")}: {errorMessage}
            </p>
          )}
          {successMessage && (
            <p id="otp-success" className={styles.srOnly}>
              {t("signUp.successTitle")}: {successMessage}
            </p>
          )}
        </fieldset>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isVerifying || isResending || otp.length !== SLOT_COUNT}
          className={`${styles.submitButton} ${isVerifying ? styles.loading : ""}`}
          aria-busy={isVerifying}
          aria-disabled={isVerifying || isResending || otp.length !== SLOT_COUNT}
        >
          {isVerifying && <span className={styles.spinner} aria-hidden="true" />}
          <span>
            {isVerifying ? t("signUp.verifyingOtp") : t("signUp.verifyOtp")}
          </span>
        </button>

        {/* Resend Section */}
        <div className={styles.resendSection} aria-live="polite">
          {countdown > 0 ? (
            <p className={styles.resendCountdown}>
              {t("signUp.resendIn")}{" "}
              <span className={styles.resendCountdownValue}>{countdown}s</span>
            </p>
          ) : (
            <>
              <p className={styles.resendCountdown}>
                {t("signUp.didntReceive")}
              </p>
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || isVerifying}
                className={styles.resendAction}
                aria-busy={isResending}
                aria-disabled={isResending || isVerifying}
              >
                {isResending && (
                  <span className={styles.resendSpinner} aria-hidden="true" />
                )}
                <span>
                  {isResending
                    ? t("signUp.resendingOtp") || t("signUp.resending")
                    : t("signUp.resendOtp")}
                </span>
              </button>
            </>
          )}
        </div>

        {/* Support Link */}
        <div className={styles.supportSection}>
          <p className={styles.supportText}>
            {t("signUp.troubleRegistering")}{" "}
            <Link
              href={PATHS.HELP}
              className={styles.supportLink}
            >
              {t("signUp.contactSupport")}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default OtpVerificationV2;