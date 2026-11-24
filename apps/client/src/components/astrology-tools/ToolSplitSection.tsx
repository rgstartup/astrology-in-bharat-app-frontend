"use client";

import React from "react";
import Link from "next/link";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";

const ZodiacVisual = () => (
  <svg
    className="w-full h-auto max-w-[400px] mx-auto"
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="100" cy="100" r="90" stroke="#E8E0D6" strokeWidth="2" />
    <circle cx="100" cy="100" r="70" stroke="#E8E0D6" strokeWidth="1" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="50" stroke="#E8E0D6" strokeWidth="1" />
    <path
      d="M100 10 L100 30 M190 100 L170 100 M100 190 L100 170 M10 100 L30 100"
      stroke="#E8E0D6"
      strokeWidth="2"
    />
    <path
      d="M100 10 L141 141 M190 100 L141 141 M100 190 L141 141 M10 100 L141 141"
      stroke="#E8E0D6"
      strokeWidth="1"
      opacity="0.5"
    />
    {[
      [100, 12],
      [145, 35],
      [164, 80],
      [164, 120],
      [145, 165],
      [100, 188],
      [55, 165],
      [36, 120],
      [36, 80],
      [55, 35],
    ].map(([cx, cy], i) => (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r="6"
        fill="#C2410C"
        className="opacity-90"
      />
    ))}
  </svg>
);

export function ToolSplitSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
  return (
    <section className="relative pt-8 md:pt-10 pb-16 md:pb-24 bg-sand overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left: heading + vertical tool list */}
          <div className="space-y-6">
            <div>
              {showEyebrow && (
                <p className="inline-block px-3 py-1.5 rounded-pill bg-primary-soft text-primary font-bold text-[12px] mb-1 uppercase tracking-wider">
                  {category.label}
                </p>
              )}
              <h2 className="section-heading-premium">
                <span className="font-display text-ink">{category.headline}</span>
              </h2>
            </div>
            <div className="space-y-3">
              {category.tools.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.route}
                  className="block bg-surface border border-border rounded-lg px-5 py-4 flex items-center justify-between hover:border-primary hover:bg-primary-soft hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-pill bg-primary flex items-center justify-center flex-shrink-0">
                      <ToolIcon icon={tool.icon} className="text-surface text-lg" />
                    </div>
                    <div>
                      <h3 className="text-ink font-bold leading-tight group-hover:text-primary transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-ink-2 text-sm leading-relaxed">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-primary opacity-50 group-hover:opacity-100 transition-opacity font-bold">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: visual */}
          <div className="hidden lg:block flex items-center justify-center min-h-[400px] animate-wiggle">
            <ZodiacVisual />
          </div>
        </div>
      </div>
    </section>
  );
}