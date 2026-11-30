import type { SVGProps } from "react";

/**
 * Filled geometric Sunrise SVG (8-point saffron sun rising over horizon).
 */
export function SunriseSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M25.5 21.5L29 18L25.5 14.5V9.5H20.5L16 5L11.5 9.5H6.5V14.5L3 18L6.5 21.5H25.5Z"
        fill="var(--mantine-color-carrot-4, #ffb15c)"
        stroke="var(--app-text, #162521)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="17"
        r="5.5"
        fill="var(--mantine-color-carrot-1, #ffe5c7)"
        stroke="var(--app-text, #162521)"
        strokeWidth="1.1"
      />
      <path
        d="M2 23H30"
        stroke="var(--mantine-color-carrot-2, #ffd5a2)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16 1V3.5M14 2.5L16 1L18 2.5"
        stroke="var(--app-accent, #f9a03f)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Filled geometric Sunset SVG (8-point amber sun descending below horizon).
 */
export function SunsetSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M25 22L28.5 18.5L25 15V10H20L16 6L12 10H7V15L3.5 18.5L7 22H25Z"
        fill="var(--app-accent, #f9a03f)"
        stroke="var(--app-text, #162521)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="18"
        r="5.2"
        fill="var(--mantine-color-carrot-1, #ffe5c7)"
        stroke="var(--app-text, #162521)"
        strokeWidth="1.1"
      />
      <path
        d="M2 22.5H30"
        stroke="var(--mantine-color-carrot-2, #ffd5a2)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M16 25V29M14 27.5L16 29.5L18 27.5"
        stroke="var(--app-accent, #f9a03f)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Filled geometric Moonrise SVG (filled crescent moon + stars rising).
 */
export function MoonriseSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M19.5 6.5A8.5 8.5 0 1 0 26.5 19.2A7 7 0 1 1 19.5 6.5Z"
        fill="var(--mantine-color-garnet-0, #fbeaea)"
        stroke="var(--app-text, #162521)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M24 7L24.7 8.8L26.5 9.5L24.7 10.2L24 12L23.3 10.2L21.5 9.5L23.3 8.8Z"
        fill="var(--app-accent, #f9a03f)"
      />
      <path
        d="M2 24H30"
        stroke="rgba(255, 255, 255, 0.45)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 16V10M4 12L6 10L8 12"
        stroke="var(--app-accent, #f9a03f)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Filled geometric Moonset SVG (filled crescent moon setting toward horizon).
 */
export function MoonsetSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M15.5 9.5A8 8 0 1 0 22.5 21.2A6.5 6.5 0 1 1 15.5 9.5Z"
        fill="var(--mantine-color-carrot-1, #ffe5c7)"
        fillOpacity="0.92"
        stroke="var(--app-text, #162521)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M2 23.5H30"
        stroke="rgba(255, 255, 255, 0.45)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M26 11V17M24 15L26 17L28 15"
        stroke="var(--app-accent, #f9a03f)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
