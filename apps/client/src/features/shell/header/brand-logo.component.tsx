"use client";

import { useState } from "react";
import Image from "next/image";
import { useComputedColorScheme } from "@mantine/core";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import styles from "./shell-header.module.css";

interface BrandLogoProps {
  /** Force the white logo variant regardless of color scheme (e.g., dark footer). */
  variant?: "auto" | "light" | "dark";
  width?: number;
  height?: number;
}

export function BrandLogo({
  variant = "auto",
  width = 175,
  height = 54,
}: BrandLogoProps) {
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });
  const [failed, setFailed] = useState(false);

  const isDark =
    variant === "dark" ||
    (variant === "auto" && computedColorScheme === "dark");

  const src = isDark ? "/images/web-logo-white.png" : "/images/web-logo.png";

  if (failed) {
    return (
      <Link href={PATHS.HOME} className={styles.brand}>
        <span className={styles.logoFallback}>
          Astrology<span> in Bharat</span>
        </span>
      </Link>
    );
  }

  return (
    <Link href={PATHS.HOME} className={styles.brand}>
      <Image
        src={src}
        alt="Astrology in Bharat"
        width={width}
        height={height}
        priority
        className={styles.logo}
        onError={() => setFailed(true)}
      />
    </Link>
  );
}
