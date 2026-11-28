"use client";

import React, { useState, useEffect, FormEvent } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { notify } from "@/lib/notify";
import { verifyOtpAction } from "@/features/auth/api";
import { PATHS } from "@repo/routes";
import { useTranslations } from "next-intl";
import { User } from "@/lib/types";
import { AuthActionResponse } from "@/lib/types/auth";
import { useAuthStore } from "@/store/authStore";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@repo/design/shadcn";
import { REGEXP_ONLY_DIGITS } from "@repo/design/shadcn/input-otp";
import { MailCheck, Loader2 } from "@repo/design/lucide";
import { Button } from "@repo/design/shadcn";
import { useWindowScroll } from "@mantine/hooks";
import { AuthHeader } from "./AuthHeader";

export interface OtpVerificationProps {
  email: string;
  subtitle?: string;
  onBack?: () => void;
  onResend?: () => Promise<void> | void;
  /**
   * Custom OTP verification handler.
   * When provided (e.g. login flow re-calls `loginAction` with
   * { email, password, otp }), it is used instead of the default
   * register `verifyOtpAction`. Lets the user see the same OTP UI
   * while the request goes to the login endpoint.
   */
  onVerify?: (otp: string) => Promise<AuthActionResponse>;
  onSuccess?: (user?: User) => void;
  redirectUrl?: string;
  initialCountdown?: number;
}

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
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(initialCountdown);

  const [, scrollTo] = useWindowScroll();

  // Scroll to top on mount (especially useful on mobile)
  useEffect(() => {
    scrollTo({ y: 0 });
  }, [scrollTo]);

  // Countdown timer for resending OTP
  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  const handleResend = async () => {
    if (countdown > 0 || isResending || isVerifying) return;

    setIsResending(true);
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      notify.error(t("signUp.errors.otpRequired"));
      return;
    }

    setIsVerifying(true);
    try {
      const result = onVerify
        ? await onVerify(otp)
        : await verifyOtpAction({
            email: email.trim(),
            otp,
          });

      if (result.error) {
        notify.error(result.error);
      } else if (result.success) {
        notify.success(onVerify ? t("signIn.success") : t("signUp.success"));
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
      notify.error(t("signUp.errors.unexpected"));
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="w-full max-w-[460px] sm:max-w-[480px] mx-auto lg:mx-0 py-0">
      {/* Top Header */}
      <AuthHeader subtitle={subtitle || t("signUp.header")} />

      {/* Clean Verification Message Notification Bar */}
      <div className="mb-7 sm:mb-7 flex items-center justify-between gap-3 p-3 sm:p-3.5 rounded-xl bg-stone-50 border border-stone-200/90 shadow-2xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/60 shadow-2xs">
            <MailCheck className="size-4.5 text-emerald-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-stone-900 leading-snug">
              {t("signUp.otpSentTitle")}
            </p>
            <p className="text-[11px] sm:text-xs text-stone-500 font-medium truncate leading-snug mt-0.5">
              {email}
            </p>
          </div>
        </div>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-bold text-orange hover:text-[#EA580C] hover:underline shrink-0 px-2 py-1 rounded-md transition-colors cursor-pointer"
            title={t("signUp.changeEmail")}
          >
            {t("signUp.edit")}
          </button>
        )}
      </div>

      {/* OTP Form with Shadcn InputOTP */}
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        <div className="flex justify-center w-full">
          <InputOTP
            maxLength={6}
            value={otp}
            onChange={setOtp}
            pattern={REGEXP_ONLY_DIGITS}
            autoFocus
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button
          type="submit"
          disabled={isVerifying || isResending || otp.length !== 6}
          className="w-full h-11 sm:h-11.5 rounded-full bg-gradient-to-r from-orange to-[#EA580C] hover:from-orange/95 hover:to-[#C2410C] text-white text-sm font-bold shadow-md shadow-orange/20 hover:shadow-lg hover:shadow-orange/25 active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer gap-2"
        >
          {isVerifying ? (
            <>
              <Loader2 className="size-4 animate-spin text-white" />
              <span>{t("signUp.verifyingOtp")}</span>
            </>
          ) : (
            <span>{t("signUp.verifyOtp")}</span>
          )}
        </Button>

        {/* Resend OTP */}
        <div className="text-center pt-1 text-xs font-medium text-stone-500">
          {countdown > 0 ? (
            <p>
              {t("signUp.resendIn")}{" "}
              <span className="text-orange font-bold font-mono">
                {countdown}s
              </span>
            </p>
          ) : (
            <p className="flex items-center justify-center gap-1">
              <span>Didn&apos;t receive the code?</span>
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || isVerifying}
                className="text-orange font-bold hover:underline cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                {isResending ? (
                  <>
                    <Loader2 className="size-3 animate-spin text-orange" />
                    <span>{t("signUp.resendingOtp") || "Resending..."}</span>
                  </>
                ) : (
                  <span>{t("signUp.resendOtp")}</span>
                )}
              </button>
            </p>
          )}
        </div>

        {/* Contact Support Link */}
        <div className="text-center pt-2.5 border-t border-stone-100">
          <p className="text-xs text-stone-600">
            {t("signUp.troubleRegistering")}{" "}
            <Link
              href={PATHS.HELP}
              className="font-bold text-orange hover:text-[#EA580C] underline-offset-2 hover:underline transition-colors"
            >
              {t("signUp.contactSupport")}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default OtpVerification;
