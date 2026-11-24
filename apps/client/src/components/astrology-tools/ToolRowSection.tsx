"use client";

import React from "react";
import Link from "next/link";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";

export function ToolRowSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
  return (
    <section className="relative pt-8 md:pt-10 pb-16 md:pb-24 bg-sand overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="mb-8 md:mb-12 w-full">
          {showEyebrow && (
            <p className="inline-block px-3 py-1.5 rounded-pill bg-primary-soft text-primary font-bold text-[12px] mb-1 uppercase tracking-wider">
              {category.label}
            </p>
          )}
          <h2 className="section-heading-premium">
            <span className="font-display text-ink">{category.headline}</span>
          </h2>
        </div>

        {/* Horizontal row of mini-cards */}
        <div className="flex flex-wrap gap-4 md:gap-6">
          {category.tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className="group flex-1 min-w-[180px] bg-surface border border-border rounded-lg p-4 md:p-5 flex flex-col items-start justify-start hover:border-primary hover:bg-primary-soft hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
            >
              <div className="w-8 h-8 rounded-pill bg-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <ToolIcon icon={tool.icon} className="text-surface text-sm" />
              </div>
              <h3 className="text-ink font-semibold text-sm md:text-base leading-tight mb-1 group-hover:text-primary transition-colors">
                {tool.title}
              </h3>
              <p className="text-ink-2 text-[11px] md:text-sm leading-tight line-clamp-2">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}