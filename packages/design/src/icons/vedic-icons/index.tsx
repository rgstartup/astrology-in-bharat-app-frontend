"use client";

import { forwardRef } from "react";

// Import the vedic icons CSS directly (font faces + all icon classes)
// @ts-ignore - CSS module type declarations not available, but runtime works
import "@yantrakit/vedic-icons/dist/vedic-icons.css";

export type VedicIconStyle = "solid" | "outlined";
export type VedicIconSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | number;

// Simplified props - just what we need
export interface VedicIconProps {
  name: string;
  style?: VedicIconStyle;
  size?: VedicIconSize;
  className?: string;
  "aria-label"?: string;
}

const sizeMap: Record<string, string> = {
  xs: "0.75rem",
  sm: "1rem",
  md: "1.25rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
};

export const VedicIcon = forwardRef<HTMLElement, VedicIconProps>(
  (
    {
      name,
      style = "solid",
      size = "md",
      className,
      "aria-label": ariaLabel,
      ...props
    }: VedicIconProps,
    ref,
  ) => {
    const fontSize =
      typeof size === "number" ? `${size}px` : sizeMap[size] || sizeMap.md;

    // Build class name: vi vi-solid vi-[icon-name] or vi vi-outlined vi-[icon-name]
    // The CSS from @yantrakit/vedic-icons provides: .vi, .vi-solid, .vi-outlined, .vi-[name]
    const styleModifier = style === "solid" ? "vi-solid" : "vi-outlined";

    return (
      <i
        ref={ref}
        className={`vi vi-${styleModifier} vi-${name} ${className || ""}`}
        style={{ fontSize }}
        aria-label={ariaLabel}
        aria-hidden={!ariaLabel}
        {...props}
      />
    );
  },
);

VedicIcon.displayName = "VedicIcon";

export interface VedicIconSolidProps extends Pick<
  VedicIconProps,
  "size" | "className" | "aria-label"
> {
  name: string;
}

export const VedicIconSolid = forwardRef<HTMLElement, VedicIconSolidProps>(
  (
    { name, size = "md", className, "aria-label": ariaLabel, ...props },
    ref,
  ) => (
    <VedicIcon
      ref={ref}
      name={name}
      style="solid"
      size={size}
      className={className}
      aria-label={ariaLabel}
      {...props}
    />
  ),
);

VedicIconSolid.displayName = "VedicIconSolid";

export interface VedicIconOutlinedProps extends Pick<
  VedicIconProps,
  "size" | "className" | "aria-label"
> {
  name: string;
}

export const VedicIconOutlined = forwardRef<
  HTMLElement,
  VedicIconOutlinedProps
>(
  (
    { name, size = "md", className, "aria-label": ariaLabel, ...props },
    ref,
  ) => (
    <VedicIcon
      ref={ref}
      name={name}
      style="outlined"
      size={size}
      className={className}
      aria-label={ariaLabel}
      {...props}
    />
  ),
);

VedicIconOutlined.displayName = "VedicIconOutlined";

export const createVedicIcon = (
  name: string,
  style: VedicIconStyle = "solid",
): React.ReactElement => {
  const element = <VedicIcon name={name} style={style} />;
  return element;
};

// No VedicIconsCSS needed since we're not using CSS modules
export const VedicIconsCSS = {};
