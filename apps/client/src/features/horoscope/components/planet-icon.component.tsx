interface PlanetIconProps {
  name: string;
  size?: number;
  className?: string;
}

/**
 * Geometric astronomical/Navagraha SVG glyphs rendered at uniform stroke weight
 * (`strokeWidth=1.8`, `stroke="currentColor"`) for Planetary Positions rows.
 */
export function PlanetIcon({ name, size = 14, className }: PlanetIconProps) {
  const key = name.trim().toLowerCase();

  switch (key) {
    case "sun":
    case "surya":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
        </svg>
      );

    case "moon":
    case "chandra":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M15.5 4.5a8 8 0 1 0 0 15 6.5 6.5 0 0 1 0-15Z" />
        </svg>
      );

    case "mars":
    case "mangal":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="10" cy="14" r="5.5" />
          <path d="M14 10l5.5-5.5M14.5 4.5h5v5" />
        </svg>
      );

    case "mercury":
    case "budh":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M8 3.5a4.5 4.5 0 0 0 8 0" />
          <circle cx="12" cy="11" r="4.5" />
          <path d="M12 15.5v6M9 19h6" />
        </svg>
      );

    case "jupiter":
    case "guru":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M6.5 8.5a4 4 0 0 1 7.5 1.8c0 3-4 4.7-7.5 5.7h11" />
          <path d="M15 5v15" />
        </svg>
      );

    case "venus":
    case "shukra":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="9" r="5" />
          <path d="M12 14v7M9 18h6" />
        </svg>
      );

    case "saturn":
    case "shani":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M6.5 6.5h6M9.5 3.5v15" />
          <path d="M9.5 12.5c1.5-2 5.5-2 6 1.5.4 2.8-1.8 4.8-1.2 6.5" />
        </svg>
      );

    case "rahu":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M7.5 16.5V11a4.5 4.5 0 0 1 9 0v5.5" />
          <circle cx="7.5" cy="18" r="1.75" />
          <circle cx="16.5" cy="18" r="1.75" />
        </svg>
      );

    case "ketu":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M7.5 7.5V13a4.5 4.5 0 0 0 9 0V7.5" />
          <circle cx="7.5" cy="6" r="1.75" />
          <circle cx="16.5" cy="6" r="1.75" />
        </svg>
      );

    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-24 12 12)" />
        </svg>
      );
  }
}
