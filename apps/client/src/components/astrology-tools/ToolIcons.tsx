"use client";

import React from "react";

interface ToolIconsProps {
  icon: string;
  className?: string;
}

const iconMap: Record<string, React.ReactNode> = {
  "fa-solid fa-sun": <i className="fa-solid fa-sun" aria-hidden="true" />,
  "fa-solid fa-circle": <i className="fa-solid fa-circle" aria-hidden="true" />,
  "fa-solid fa-moon": <i className="fa-solid fa-moon" aria-hidden="true" />,
  "fa-solid fa-calendar-days": <i className="fa-solid fa-calendar-days" aria-hidden="true" />,
  "fa-solid fa-heart": <i className="fa-solid fa-heart" aria-hidden="true" />,
  "fa-solid fa-star": <i className="fa-solid fa-star" aria-hidden="true" />,
  "fa-solid fa-fire": <i className="fa-solid fa-fire" aria-hidden="true" />,
  "fa-solid fa-location-crosshairs": <i className="fa-solid fa-location-crosshairs" aria-hidden="true" />,
  "fa-solid fa-route": <i className="fa-solid fa-route" aria-hidden="true" />,
  "fa-solid fa-ring": <i className="fa-solid fa-ring" aria-hidden="true" />,
  "fa-solid fa-globe": <i className="fa-solid fa-globe" aria-hidden="true" />,
  "fa-solid fa-calculator": <i className="fa-solid fa-calculator" aria-hidden="true" />,
  "fa-solid fa-key": <i className="fa-solid fa-key" aria-hidden="true" />,
  "fa-solid fa-dice": <i className="fa-solid fa-dice" aria-hidden="true" />,
  "fa-solid fa-timeline": <i className="fa-solid fa-timeline" aria-hidden="true" />,
  "fa-solid fa-heart-crack": <i className="fa-solid fa-heart-crack" aria-hidden="true" />,
  "fa-solid fa-indian-rupee-sign": <i className="fa-solid fa-indian-rupee-sign" aria-hidden="true" />,
  "fa-solid fa-people-group": <i className="fa-solid fa-people-group" aria-hidden="true" />,
  "fa-solid fa-heart-pulse": <i className="fa-solid fa-heart-pulse" aria-hidden="true" />,
  "fa-solid fa-search-location": <i className="fa-solid fa-search-location" aria-hidden="true" />,
  "fa-solid fa-om": <i className="fa-solid fa-om" aria-hidden="true" />,
  "fa-solid fa-dragon": <i className="fa-solid fa-dragon" aria-hidden="true" />,
  "fa-solid fa-gem": <i className="fa-solid fa-gem" aria-hidden="true" />,
  "fa-solid fa-hand": <i className="fa-solid fa-hand" aria-hidden="true" />,
  "fa-solid fa-question": <i className="fa-solid fa-question" aria-hidden="true" />,
  "fa-solid fa-shield-halved": <i className="fa-solid fa-shield-halved" aria-hidden="true" />,
  "fa-solid fa-home": <i className="fa-solid fa-home" aria-hidden="true" />,
  "fa-solid fa-hand-palm": <i className="fa-solid fa-hand-palm" aria-hidden="true" />,
  "fa-solid fa-chevron-right": <i className="fa-solid fa-chevron-right" aria-hidden="true" />,
};

export function ToolIcon({ icon, className = "w-8 h-8" }: ToolIconsProps) {
  const IconComponent = iconMap[icon];
  if (!IconComponent) {
    return <i className={`fa-solid fa-circle ${className}`} aria-hidden="true" />;
  }
  return <span className={className}>{IconComponent}</span>;
}