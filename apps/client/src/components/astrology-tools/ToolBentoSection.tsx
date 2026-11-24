"use client";

import React from "react";
import Link from "next/link";
import { ToolIcon } from "./ToolIcons";
import type { AstrologyTool, ToolCategoryConfig } from "./constants/astrology-tools";

export function ToolBentoSection({ category, showEyebrow = false }: { category: ToolCategoryConfig; showEyebrow?: boolean }) {
  const tools = category.tools as [AstrologyTool, AstrologyTool, AstrologyTool, ...AstrologyTool[]];
  const [featured, wide1, wide2, ...regular] = tools;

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

        {/* Bento grid — asymmetric tile sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Featured large tile */}
          <Link
            key={featured.id}
            href={featured.route}
            className="group bg-surface border border-border rounded-lg p-6 md:p-8 flex flex-col items-start justify-start min-h-[200px] lg:col-span-2 lg:row-span-2 hover:border-primary hover:bg-primary-soft hover:shadow-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
          >
            <div className="w-12 h-12 rounded-pill bg-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
              <ToolIcon icon={featured.icon} className="text-surface text-xl" />
            </div>
            <h3 className="font-display text-ink text-lg md:text-xl leading-tight mb-2 group-hover:text-primary transition-colors">
              {featured.title}
            </h3>
            <p className="text-ink-2 text-sm leading-relaxed line-clamp-3">
              {featured.description}
            </p>
          </Link>

          {/* Wide tiles */}
          <Link
            key={wide1.id}
            href={wide1.route}
            className="group bg-surface border border-border rounded-lg p-5 md:p-6 flex flex-col items-start justify-start min-h-[160px] lg:col-span-2 hover:border-primary hover:bg-primary-soft hover:shadow-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
          >
            <div className="w-10 h-10 rounded-pill bg-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
              <ToolIcon icon={wide1.icon} className="text-surface text-lg" />
            </div>
            <h3 className="text-ink font-bold text-base leading-tight mb-2 group-hover:text-primary transition-colors">
              {wide1.title}
            </h3>
            <p className="text-ink-2 text-sm leading-relaxed line-clamp-2">
              {wide1.description}
            </p>
          </Link>

          <Link
            key={wide2.id}
            href={wide2.route}
            className="group bg-surface border border-border rounded-lg p-5 md:p-6 flex flex-col items-start justify-start min-h-[160px] lg:col-span-2 hover:border-primary hover:bg-primary-soft hover:shadow-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
          >
            <div className="w-10 h-10 rounded-pill bg-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
              <ToolIcon icon={wide2.icon} className="text-surface text-lg" />
            </div>
            <h3 className="text-ink font-bold text-base leading-tight mb-2 group-hover:text-primary transition-colors">
              {wide2.title}
            </h3>
            <p className="text-ink-2 text-sm leading-relaxed line-clamp-2">
              {wide2.description}
            </p>
          </Link>

          {/* Regular tiles */}
          {regular.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className="group bg-surface border border-border rounded-lg p-5 md:p-6 flex flex-col items-start justify-start min-h-[160px] hover:border-primary hover:bg-primary-soft hover:shadow-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
            >
              <div className="w-10 h-10 rounded-pill bg-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                <ToolIcon icon={tool.icon} className="text-surface text-lg" />
              </div>
              <h3 className="text-ink font-bold text-base leading-tight mb-2 group-hover:text-primary transition-colors">
                {tool.title}
              </h3>
              <p className="text-ink-2 text-sm leading-relaxed line-clamp-2">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}