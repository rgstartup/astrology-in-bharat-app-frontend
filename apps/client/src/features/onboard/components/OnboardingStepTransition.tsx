"use client";

import React from "react";
import { cx } from "@repo/design/cn";
import classes from "./onboard.module.css";

interface OnboardingStepTransitionProps {
  children: React.ReactNode;
  className?: string;
  direction?: "forward" | "backward";
}

/**
 * Motion-safe step container respecting prefers-reduced-motion.
 */
export const OnboardingStepTransition: React.FC<
  OnboardingStepTransitionProps
> = ({ children, className }) => {
  return (
    <div className={cx(classes.stepTransition, className)}>{children}</div>
  );
};
