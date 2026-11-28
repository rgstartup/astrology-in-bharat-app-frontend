"use client";

import React, { useState, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
  Button,
} from "@repo/design/shadcn";
import { MailCheck, Loader2, ShieldAlert, ArrowLeft, CheckCircle2, AlertCircle } from "@repo/design/lucide";

const REGEXP_ONLY_DIGITS = "^[0-9]+$";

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

const slotClassName =
  "h-11 w-10 sm:h-12 sm:w-11 rounded-xl border-2 border-stone-300 bg-white text-stone-900 text-base sm:text-lg font-bold shadow-2xs transition-all duration-150 first:rounded-xl last:rounded-xl first:border-2 ring-stone-200 hover:border-stone-400 focus-within:ring-2 focus-within:ring-amber-500/30 focus-within:border-amber-500 active:scale-[0.98] data-[state=filled]:border-amber-600 data-[state=filled]:bg-amber-50 data-[state=error]:border-red-500 data-[state=error]:bg-red-50 data-[state=success]:border-emerald-500 data-[state=success]:bg-emerald-50";

export interface OtpVerificationProps {
  email: string;
  onBack: () => void;
  onResend: () => Promise<void>;
  onVerify: (otp: string) => Promise<void>;
  loading?: boolean;
  errorMessage?: string;
  onSuccess?: () => void;
}

type SlotState = "idle" | "filled" | "error" | "success";

/**
 * OtpVerification component for the Expert Portal.
 * Renders a 6-digit OTP entry form with countdown resend and validation state.
 *
 * @param props - Component configuration props
 * @returns React component for verifying 6-digit email OTP
 */
export const OtpVerification: React.FC<OtpVerificationProps> = ({
  email,
  onBack,
  onResend,
  onVerify,
  loading = false,
  errorMessage,
  onSuccess,
}) => {
  const [otp, setOtp] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [slotStates, setSlotStates] = useState<SlotState[]>(Array(6).fill("idle"));
  const [verifyStatus, setVerifyStatus] = useState<"idle" | "success" | "error">("idle");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  useEffect(() => {
    const newStates: SlotState[] = Array(6).fill("idle");
    for (let i = 0; i < otp.length; i++) {
      newStates[i] = "filled";
    }
    if (verifyStatus === "error") {
      newStates.fill("error");
    } else if (verifyStatus === "success") {
      newStates.fill("success");
    }
    setSlotStates(newStates);
  }, [otp, verifyStatus]);

  const handleResend = async () => {
    if (countdown > 0 || isResending || loading) return;
    setIsResending(true);
    setVerifyStatus("idle");
    try {
      await onResend();
      setCountdown(60);
      setOtp("");
    } finally {
      setIsResending(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6 || loading || isResending) return;

    setVerifyStatus("idle");
    try {
      await onVerify(otp);
      setVerifyStatus("success");
      onSuccess?.();
    } catch {
      setVerifyStatus("error");
    }
  };

  const handleOtpChange = (value: string) => {
    setOtp(value);
    if (verifyStatus !== "idle") {
      setVerifyStatus("idle");
    }
  };

  return (
    <div className="w-full">
      <div className="mb-6 sm:mb-6 text-center">
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-[28px] font-semibold text-stone-900 tracking-tight mb-2 sm:mb-1.5"
        >
          Verify Your Email
        </motion.h1>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-sm text-stone-500 leading-normal"
        >
          Enter the 6-digit code sent to your email to complete verification.
        </motion.p>
      </div>

      {errorMessage && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mb-3.5 p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2 animate-in fade-in slide-in-from-top-2"
          role="alert"
        >
          <AlertCircle className="size-4 text-red-500 shrink-0 mt-0.5" />
          <p className="text-xs text-red-700 font-semibold">{errorMessage}</p>
        </motion.div>
      )}

      {/* Target Email Badge */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="mb-4 flex items-center justify-between gap-3 p-3 rounded-2xl bg-stone-50 border border-stone-200 shadow-2xs"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="size-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200/60 shadow-2xs">
            <MailCheck className="size-4.5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-stone-900 leading-snug">
              Verification Code Sent
            </p>
            <p className="text-xs text-stone-500 font-medium truncate leading-snug">
              {email}
            </p>
          </div>
        </div>
        <motion.button
          type="button"
          onClick={onBack}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="text-sm sm:text-xs font-semibold text-amber-600 hover:text-amber-700 hover:underline shrink-0 px-2 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="size-3.5" />
          <span>Edit</span>
        </motion.button>
      </motion.div>

      {/* OTP Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center w-full py-1"
        >
          <InputOTP
            maxLength={6}
            value={otp}
            onChange={handleOtpChange}
            pattern={REGEXP_ONLY_DIGITS}
            autoFocus
            disabled={loading || verifyStatus === "success"}
          >
            <InputOTPGroup className="gap-1.5 sm:gap-2" role="group" aria-label="OTP digits">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  <InputOTPSlot
                    index={i}
                    className={slotClassName}
                    data-state={slotStates[i]}
                  />
                </motion.div>
              ))}
            </InputOTPGroup>
            <InputOTPSeparator className="mx-0.5 sm:mx-1 text-stone-400" aria-hidden="true" />
            <InputOTPGroup className="gap-1.5 sm:gap-2" role="group" aria-label="OTP digits">
              {Array.from({ length: 3 }).map((_, i) => {
                const idx = i + 3;
                return (
                  <motion.div
                    key={idx}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.04 * idx, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <InputOTPSlot
                      index={idx}
                      className={slotClassName}
                      data-state={slotStates[idx]}
                    />
                  </motion.div>
                );
              })}
            </InputOTPGroup>
          </InputOTP>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          <Button
            type="submit"
            disabled={loading || isResending || otp.length !== 6 || verifyStatus === "success"}
            className="w-full h-14 sm:h-12 lg:h-10 rounded-2xl lg:rounded-xl bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white text-base lg:text-sm font-semibold shadow-sm hover:shadow active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
            aria-busy={loading}
          >
            {loading ? (
              <>
                <Loader2 className="size-5 lg:size-4 animate-spin text-white" aria-hidden="true" />
                <span>Verifying Code...</span>
              </>
            ) : verifyStatus === "success" ? (
              <>
                <CheckCircle2 className="size-5 lg:size-4 text-white" aria-hidden="true" />
                <span>Verified!</span>
              </>
            ) : (
              <span>Verify & Sign In</span>
            )}
          </Button>
        </motion.div>

        {/* Resend Countdown */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-center pt-1 text-sm sm:text-xs font-medium text-stone-500"
        >
          {countdown > 0 ? (
            <p>
              Resend code in{" "}
              <span className="text-amber-600 font-bold font-mono">
                {countdown}s
              </span>
            </p>
          ) : (
            <p className="flex items-center justify-center gap-1">
              <span>Didn&apos;t receive code?</span>
              <motion.button
                type="button"
                onClick={handleResend}
                disabled={isResending || loading}
                whileHover={{ textDecoration: "underline" }}
                whileTap={{ scale: 0.97 }}
                className="text-amber-600 font-bold hover:underline cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
              >
                {isResending ? (
                  <>
                    <Loader2 className="size-3 animate-spin text-amber-600" aria-hidden="true" />
                    <span>Resending...</span>
                  </>
                ) : (
                  <span>Resend Code</span>
                )}
              </motion.button>
            </p>
          )}
        </motion.div>
      </form>
    </div>
  );
};

export default OtpVerification;