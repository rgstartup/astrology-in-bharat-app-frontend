"use client";

import React from "react";
import Link from "next/link";
import { ToolIcon } from "./ToolIcons";
import type { ToolCategoryConfig } from "./constants/astrology-tools";

export function ToolListSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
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

        {/* Full-width vertical list */}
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
    </section>
  );
}