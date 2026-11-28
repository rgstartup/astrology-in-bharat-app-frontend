import React from "react";
import styles from "./CelestialChart.module.css";

const CENTER = 280;
const RING_OUTER = 264;
const RING_INNER = 240;
const NAKSHATRA_INNER = 228;
const NODE_RADIUS = 253;

/** North Indian chart square, inscribed in the ring. */
const CHART_MIN = 141;
const CHART_MAX = 419;

const polar = (radius: number, degrees: number) => {
  const angle = ((degrees - 90) * Math.PI) / 180;
  return {
    x: Math.round((CENTER + radius * Math.cos(angle)) * 100) / 100,
    y: Math.round((CENTER + radius * Math.sin(angle)) * 100) / 100,
  };
};

const RASHIS = Array.from({ length: 12 }, (_, index) => index * 30);
const NAKSHATRAS = Array.from({ length: 27 }, (_, index) => (index * 360) / 27);

const SPARKLES = [
  { x: 46, y: 76, size: 7 },
  { x: 502, y: 58, size: 5 },
  { x: 62, y: 496, size: 5 },
  { x: 508, y: 486, size: 7 },
];

const sparklePath = (size: number) =>
  `M0 ${-size}Q0 0 ${size} 0Q0 0 0 ${size}Q0 0 ${-size} 0Q0 0 0 ${-size}Z`;

const tick = (fromRadius: number, toRadius: number, degrees: number) => {
  const from = polar(fromRadius, degrees);
  const to = polar(toRadius, degrees);
  return { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
};

export const CelestialChart: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    viewBox="0 0 560 560"
    className={[styles.chart, className].filter(Boolean).join(" ")}
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <radialGradient id="celestial-sun">
        <stop offset="0%" stopColor="#F9A03F" stopOpacity="0.34" />
        <stop offset="55%" stopColor="#F9A03F" stopOpacity="0.09" />
        <stop offset="100%" stopColor="#F9A03F" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Nakshatra divisions */}
    {NAKSHATRAS.map((degrees, index) => (
      <line
        key={`nak-${index}`}
        {...tick(NAKSHATRA_INNER, RING_INNER, degrees)}
        stroke="rgba(255,255,255,0.22)"
      />
    ))}

    {/* Zodiac ring */}
    <circle
      cx={CENTER}
      cy={CENTER}
      r={RING_OUTER}
      stroke="rgba(255,255,255,0.36)"
    />
    <circle
      cx={CENTER}
      cy={CENTER}
      r={RING_INNER}
      stroke="rgba(255,255,255,0.2)"
    />

    {RASHIS.map((degrees) => (
      <line
        key={`rashi-${degrees}`}
        {...tick(RING_INNER, RING_OUTER, degrees)}
        stroke="rgba(255,255,255,0.46)"
      />
    ))}

    {RASHIS.filter((degrees) => degrees % 90 === 0).map((degrees) => (
      <line
        key={`axis-${degrees}`}
        {...tick(216, RING_INNER, degrees)}
        stroke="rgba(255,255,255,0.55)"
      />
    ))}

    {RASHIS.map((degrees) => {
      const point = polar(NODE_RADIUS, degrees);
      const isAscendant = degrees === 0;
      return (
        <circle
          key={`node-${degrees}`}
          cx={point.x}
          cy={point.y}
          r={isAscendant ? 4 : 3}
          fill={isAscendant ? "#F9A03F" : "none"}
          stroke={isAscendant ? "none" : "rgba(255,255,255,0.55)"}
        />
      );
    })}

    {/* Kundli chart */}
    <g stroke="rgba(255,255,255,0.64)" strokeLinejoin="round">
      <path d={`M${CHART_MIN} ${CHART_MIN}H${CHART_MAX}V${CHART_MAX}H${CHART_MIN}Z`} />
      <path d={`M${CHART_MIN} ${CHART_MIN}L${CHART_MAX} ${CHART_MAX}`} />
      <path d={`M${CHART_MAX} ${CHART_MIN}L${CHART_MIN} ${CHART_MAX}`} />
    </g>
    <path
      d={`M${CENTER} ${CHART_MIN}L${CHART_MAX} ${CENTER}L${CENTER} ${CHART_MAX}L${CHART_MIN} ${CENTER}Z`}
      stroke="rgba(255,255,255,0.82)"
      strokeLinejoin="round"
    />

    {/* The still point */}
    <circle
      cx={CENTER}
      cy={CENTER}
      r={112}
      fill="url(#celestial-sun)"
      className={styles.glow}
    />
    <circle
      cx={CENTER}
      cy={CENTER}
      r={24}
      stroke="rgba(249,160,63,0.45)"
    />
    <circle cx={CENTER} cy={CENTER} r={6} fill="#F9A03F" />

    {SPARKLES.map(({ x, y, size }) => (
      <path
        key={`${x}-${y}`}
        d={sparklePath(size)}
        transform={`translate(${x} ${y})`}
        fill="rgba(255,255,255,0.45)"
      />
    ))}
  </svg>
);

export default CelestialChart;
