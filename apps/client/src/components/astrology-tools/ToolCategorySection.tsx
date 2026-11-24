"use client";

import React from "react";
import Link from "next/link";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";

interface ToolCategorySectionProps {
  category: ToolCategoryConfig;
  showEyebrow?: boolean;
}

export function ToolCategorySection({ category, showEyebrow = false }: ToolCategorySectionProps) {
  return (
    <section className={`relative pt-8 md:pt-10 pb-16 md:pb-24 bg-sand overflow-hidden`}>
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

        {/* Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {category.tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className="block group bg-surface border border-border rounded-lg p-5 md:p-6 flex flex-col items-start justify-start min-h-[160px] hover:border-primary hover:bg-primary-soft hover:shadow-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
            >
              <div className="w-10 h-10 rounded-pill bg-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <ToolIcon icon={tool.icon} className="text-surface text-lg" />
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-ink text-base font-bold leading-tight mb-2 group-hover:text-primary transition-colors">
                  {tool.title}
                </h3>
                <p className="text-ink-2 text-sm leading-relaxed line-clamp-2">
                  {tool.description}
                </p>
              </div>
              <ToolIcon
                icon="fa-solid fa-chevron-right"
                className="w-4 h-4 text-ink-3 group-hover:text-lunar opacity-50 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}