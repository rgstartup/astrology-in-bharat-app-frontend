"use client";

import { Breadcrumbs, Group, Text } from "@mantine/core";
import { ChevronRight, Home } from "@repo/design/lucide";
import { Link, usePathname } from "@/i18n/navigation";
import { useConsultantBreadcrumbStore } from "@/store/consultantBreadcrumbStore";

/**
 * Breadcrumb navigation for `/consultants` and `/consultants/[id]` pages.
 */
export function ConsultantsBreadcrumb() {
  const pathname = usePathname();
  const consultantName = useConsultantBreadcrumbStore((s) => s.consultantName);

  const segments = pathname.split("/").filter(Boolean);
  const isDetailPage = segments.length >= 2 && segments[0] === "consultants";
  const detailId = isDetailPage ? segments[1] : null;

  if (!isDetailPage || !detailId) {
    return null;
  }

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1320px] mx-auto px-4 md:px-8 lg:px-16 py-2.5">
        <nav aria-label="Breadcrumb">
          <Breadcrumbs
            separator={<ChevronRight className="w-3.5 h-3.5 text-[#7D8983]" />}
            fz="xs"
          >
            <Link
              href="/"
              className="flex items-center gap-1 text-[#58665F] hover:text-[#6E0505] transition-colors no-underline"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>

            {isDetailPage && detailId ? (
              <Link
                href="/consultants"
                className="text-[#58665F] hover:text-[#6E0505] transition-colors no-underline"
              >
                Consultants
              </Link>
            ) : (
              <Text fz="xs" fw={600} c="aibInk.7">
                Consultants
              </Text>
            )}

            {isDetailPage && detailId ? (
              <Text fz="xs" fw={600} c="aibInk.7" truncate="end" maw={240}>
                {consultantName || "Consultant Profile"}
              </Text>
            ) : null}
          </Breadcrumbs>
        </nav>
      </div>
    </div>
  );
}
