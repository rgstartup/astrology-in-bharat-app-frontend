"use client";

import React, { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import { Card, Button, Skeleton } from "@/features/account";
import {
  fetchConsultationHistory,
  type ClientConsultationHistoryItem,
  type ClientConsultationHistoryPagination,
  type ClientConsultationMode,
} from "@/features/account/dashboard/api/account.api";
import {
  MessageSquare,
  Phone,
  Video,
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "@repo/design/lucide";

const MODE_LABEL: Record<ClientConsultationMode, string> = {
  chat: "Chat Consultation",
  voice: "Voice Consultation",
  video: "Video Consultation",
};

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return "0s";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

function ModeIcon({ mode }: { mode: ClientConsultationMode }) {
  if (mode === "voice") {
    return <Phone className="w-6 h-6" />;
  }
  if (mode === "video") {
    return <Video className="w-6 h-6" />;
  }
  return <MessageSquare className="w-6 h-6" />;
}

export default function MyConsultationsPage() {
  const [consultations, setConsultations] = useState<
    ClientConsultationHistoryItem[]
  >([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [hasNextPage, setHasNextPage] = useState<boolean>(false);
  const [hasPreviousPage, setHasPreviousPage] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const fetchConsultations = async () => {
      setIsLoading(true);
      const result = await fetchConsultationHistory({ page, limit: 10 });
      if (!isMounted) return;

      if (result.ok && result.data) {
        const items = result.data;
        const pagination = result.meta?.pagination as
          | ClientConsultationHistoryPagination
          | undefined;
        setConsultations(Array.isArray(items) ? items : []);
        setTotalPages(pagination?.totalPages ?? 1);
        setHasNextPage(Boolean(pagination?.hasNextPage));
        setHasPreviousPage(Boolean(pagination?.hasPreviousPage));
      } else {
        setConsultations([]);
        setTotalPages(1);
        setHasNextPage(false);
        setHasPreviousPage(false);
      }
      setIsLoading(false);
    };

    fetchConsultations();
    return () => {
      isMounted = false;
    };
  }, [page]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-5 border-slate-200 bg-white space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-32" />
            </Card>
          ))}
        </div>
      );
    }

    if (consultations.length === 0) {
      return (
        <Card className="p-12 text-center border-slate-200 bg-white">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">
            <MessageSquare className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 font-outfit mb-1">
            No Consultations Yet
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-6">
            You haven&apos;t consulted an expert yet. Connect with our verified
            astrologers for personalized Vedic guidance.
          </p>
          <Link href={PATHS.DASHBOARD.EXPERTS} className="no-underline">
            <Button variant="default" className="font-bold">
              <span>Find an Astrologer</span>
            </Button>
          </Link>
        </Card>
      );
    }

    return (
      <div className="space-y-4">
        {consultations.map((c) => {
          const expertName = c.expert?.name || "Astrology Expert";
          const modeLabel = MODE_LABEL[c.mode] ?? "Chat Consultation";
          const date = c.created_at
            ? new Date(c.created_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Recent";

          return (
            <Card
              key={c.id}
              className="p-5 border-slate-200 bg-white hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <ModeIcon mode={c.mode} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-slate-900 font-outfit">
                      {expertName}
                    </h4>
                    <span className="text-[11px] font-medium uppercase tracking-wide px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {modeLabel} · {c.display_id}
                  </p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{date}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatDuration(c.duration_seconds)}</span>
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href={`/consultation/${c.id}?session_id=${c.id}&expert_id=${c.expert.id}`}
                className="no-underline shrink-0"
              >
                <Button variant="outline" size="sm" className="font-bold">
                  <span>View Conversation</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </Link>
            </Card>
          );
        })}

        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!hasPreviousPage}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              <span>Previous</span>
            </Button>
            <span className="text-xs text-slate-500 font-medium">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={!hasNextPage}
              onClick={() => setPage((p) => p + 1)}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#301118] font-outfit">
            My Consultations
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Track your ongoing and past astrological consultations and advice
          </p>
        </div>

        <Link href={PATHS.DASHBOARD.EXPERTS} className="no-underline">
          <Button variant="default" size="sm" className="font-bold">
            <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
            <span>Consult an Expert</span>
          </Button>
        </Link>
      </div>

      {renderContent()}
    </div>
  );
}
