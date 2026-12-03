"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { PATHS } from "@repo/routes";
import { Loading } from "@repo/ui";
import { Card, Button } from "@/features/account";
import {
  Wallet,
  MessageSquare,
  FileText,
  User,
  Settings,
  ArrowRight,
} from "@repo/design/lucide";
import { useAccountOverview } from "@/features/account";

export default function MyAccountPage() {
  const {
    user,
    authLoading,
    balance,
    recentConsultations,
    isLoadingRecentConsultations: isLoadingConsultations,
  } = useAccountOverview();

  if (authLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loading />
      </div>
    );
  }

  const name = user?.first_name || user?.name || "there";

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. Greeting */}
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#301118] font-outfit">
          My Account
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
          Welcome back, {name}. Manage your wallet, consultations, reports, and settings.
        </p>
      </div>

      {/* 2. Wallet summary */}
      <Card className="p-5 border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Wallet Balance</p>
              <p className="text-xl font-bold text-[#301118]">₹{Number(balance).toFixed(2)}</p>
            </div>
          </div>
          <Link href={PATHS.DASHBOARD.WALLET} className="no-underline">
            <Button variant="default" size="sm" className="font-bold">
              Recharge
            </Button>
          </Link>
        </div>
      </Card>

      {/* 3. Recent consultations */}
      <Card className="p-5 border-slate-200 bg-white">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#ff6b00]" />
            <h3 className="text-base font-bold text-slate-900 font-outfit">
              Recent Consultations
            </h3>
          </div>
          <Link href={PATHS.DASHBOARD.CONSULTATIONS} className="no-underline text-sm font-semibold text-[#ff6b00]">
            View all
          </Link>
        </div>
        {isLoadingConsultations ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 rounded-lg bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : !recentConsultations || recentConsultations.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">No consultations yet.</p>
        ) : (
          <ul className="space-y-2">
            {recentConsultations.map((c: any, idx: number) => (
              <li
                key={c?.id ?? idx}
                className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-0"
              >
                <span className="text-sm font-medium text-slate-800 truncate">
                  {c?.expert?.name || c?.expert_name || c?.expertName || "Consultation"}
                </span>
                <span className="text-xs text-slate-500 shrink-0">
                  {c?.status || ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* 4. Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href={PATHS.DASHBOARD.REPORTS} className="no-underline">
          <Card className="p-5 border-slate-200 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Saved Reports</p>
                  <p className="text-xs text-slate-500">View and download your reports</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>
          </Card>
        </Link>

        <Link href={PATHS.DASHBOARD.SETTINGS} className="no-underline">
          <Card className="p-5 border-slate-200 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Preferences & Settings</p>
                  <p className="text-xs text-slate-500">Notifications, language, security</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>
          </Card>
        </Link>

        <Link href={PATHS.DASHBOARD.PROFILE} className="no-underline">
          <Card className="p-5 border-slate-200 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Vedic Profile</p>
                  <p className="text-xs text-slate-500">Birth details and account info</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>
          </Card>
        </Link>

        <Link href={PATHS.DASHBOARD.WALLET} className="no-underline">
          <Card className="p-5 border-slate-200 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Wallet & Credits</p>
                  <p className="text-xs text-slate-500">History and recharge</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}
