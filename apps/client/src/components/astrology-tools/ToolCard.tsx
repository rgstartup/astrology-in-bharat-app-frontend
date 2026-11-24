"use client";

import React from "react";
import Link from "next/link";
import { ToolIcon } from "./ToolIcons";
import type { AstrologyTool } from "./constants/astrology-tools";

interface ToolCardProps {
  tool: AstrologyTool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={tool.route}
      className="block group bg-surface border border-border rounded-lg p-5 md:p-6 flex flex-col items-start justify-start min-h-[160px] hover:border-primary hover:bg-primary-soft hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lunar focus-visible:ring-offset-2 focus-visible:ring-offset-cream flex-shrink-0"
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
  );
}