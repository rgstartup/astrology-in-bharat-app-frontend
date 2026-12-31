"use client";

import React, { useState, useEffect } from "react";
import EarningsStats from "./EarningsStats";
import EarningsCharts from "./EarningsCharts";
import TopInsights from "./TopInsights";
import { EarningsDashboardData } from "./types";
import { ChevronDown, Calendar as CalendarIcon, Download } from "@repo/design/lucide";
import { getEarningsStats } from "@/lib/earnings";
import { Button } from "@repo/ui";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { createPortal } from "react-dom";
import { X, Check } from "@repo/design/lucide";
import "./earnings.css";
import { exportElementToPDF } from "@/lib/export-utils";
import { notifications } from "@repo/design/mantine";
import { StatsSkeleton, ChartSkeleton, InsightsSkeleton } from "../dashboard/DashboardSkeletons";
import { getErrorMessage } from "@repo/lib/utils/error";

export default function EarningsPage() {
  const [timeRange, setTimeRange] = useState("last_6_months");
  const [isExporting, setIsExporting] = useState(false);
  const [data, setData] = useState<EarningsDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Custom Date Range State
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tempRange, setTempRange] = useState<[Date | null, Date | null]>([null, null]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [stats, error] = await getEarningsStats(
          timeRange, 
          timeRange === 'custom' ? startDate || undefined : undefined,
          timeRange === 'custom' ? endDate || undefined : undefined
        );
        if (error) {
           console.error("[EarningsPage] Failed to load earnings stats:", error);
           notifications.show({ message: getErrorMessage(error), color: "red" });
           setData(null);
        } else {
           setData(stats);
        }
      } catch (error) {
        console.error("[EarningsPage] Failed to load earnings stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [timeRange, startDate, endDate]);

  const handleExport = async () => {
    if (!data) return;
    setIsExporting(true);
    try {
      // Small delay to ensure any transient UI states are settled
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const dateRangeStr = timeRangeLabels[timeRange] ?? "Custom Range";
      const fileName = `Earnings_Report_${dateRangeStr.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
      
      const { exportDataToPDF } = await import('@/lib/export-utils');
      await exportDataToPDF(data, dateRangeStr, fileName);
      
      notifications.show({ message: "PDF Downloaded Successfully!", color: "green" });
    } catch (error) {
      console.error("Export failed:", error);
      notifications.show({ message: getErrorMessage(error) || "Failed to generate PDF. Please try again.", color: "red" });
    } finally {
      setIsExporting(false);
    }
  };

  // Removed early return spinner for skeletons implementation

  const timeRangeLabels: Record<string, string> = {
    "last_6_months": "Last 6 Months",
    "today": "Today",
    "last_month": "Last Month",
    "custom": startDate && endDate 
      ? `${new Date(startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${new Date(endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`
      : "Custom Range"
  };

  const handleApplyCustomRange = () => {
    if (tempRange[0] && tempRange[1]) {
      const s = tempRange[0].toISOString().slice(0, 10);
      const e = tempRange[1].toISOString().slice(0, 10);
      setStartDate(s);
      setEndDate(e);
      setTimeRange("custom");
      setShowDatePicker(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8 relative">
       {/* Subtle Progress Bar for background loading */}
       {loading && data && (
        <div className="absolute top-0 left-0 right-0 h-1 z-50 overflow-hidden bg-orange-50">
          <div className="h-full bg-orange-500 animate-pulse w-full"></div>
        </div>
      )}

      {/* Header Section */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Revenue & Analytics</h1>
          <p className="text-gray-700 mt-1">Detailed breakdown of your earnings and service performance</p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 mt-4 md:mt-0 flex-wrap justify-end">
          <div className="relative group" ref={dropdownRef}>
            <Button
              variant="outline"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="justify-center whitespace-nowrap bg-white border-gray-200 hover:border-orange-400 text-gray-700 shadow-sm rounded-xl px-2 sm:px-4 py-2 font-semibold text-xs sm:text-sm cursor-pointer transition-all"
            >
              <CalendarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500 shrink-0 mr-1 sm:mr-1.5" />
              <span className="truncate">{timeRangeLabels[timeRange]}</span>
              <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 shrink-0 ml-1 sm:ml-1.5" />
            </Button>

            <div className={`absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50 transition-all ${isDropdownOpen ? 'opacity-100 visible' : 'invisible opacity-0 md:group-hover:opacity-100 md:group-hover:visible'}`}>
              {Object.entries(timeRangeLabels).map(([key, label]) => (
                <Button
                  key={key}
                  onClick={() => {
                    if (key === 'custom') {
                      setShowDatePicker(true);
                    } else {
                      setTimeRange(key);
                    }
                    setIsDropdownOpen(false);
                  }}
                  variant="ghost"
                  className={`w-full justify-start px-4 py-2 text-sm font-medium hover:bg-orange-50 transition-colors rounded-lg cursor-pointer hover:cursor-pointer ${timeRange === key ? 'text-orange-600 bg-orange-50' : 'text-gray-600'}`}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleExport}
            disabled={isExporting}
            loading={isExporting}
            variant="primary"
            className="justify-center whitespace-nowrap shadow-md rounded-xl px-2 sm:px-5 py-2 text-xs sm:text-sm font-semibold cursor-pointer transition-all"
          >
            <Download className={`w-3 h-3 sm:w-4 sm:h-4 shrink-0 mr-1 sm:mr-1.5 ${isExporting ? 'animate-bounce' : ''}`} />
            <span className="truncate">{isExporting ? 'Exporting...' : 'Export PDF'}</span>
          </Button>
        </div>
      </header>

      {/* Dashboard Content */}
      <div 
        id="earnings-report"
        className={`max-w-7xl mx-auto space-y-8 transition-all duration-300 ${loading ? "opacity-60 blur-[0.5px]" : "opacity-100"} bg-gray-50/50 p-4 rounded-3xl`}
      >
        {/* Stats Section */}
        <div className="pdf-export-section">
          {loading && !data ? (
            <StatsSkeleton />
          ) : (
            data && data.stats && <EarningsStats stats={data.stats} />
          )}
        </div>

        {/* Charts Section */}
        <div className="pdf-export-section">
          {loading && !data ? (
            <ChartSkeleton />
          ) : (
            data && (
              <EarningsCharts
                incomeTrends={data.incomeTrends}
                revenueBreakdown={data.revenueBreakdown}
              />
            )
          )}
        </div>

        {/* Top Insights Section */}
        <div className="pdf-export-section pb-12">
          {loading && !data ? (
            <InsightsSkeleton />
          ) : (
            data && (
              <TopInsights
                topUsers={data.topUsers}
                topServices={data.topServices}
              />
            )
          )}
        </div>
      </div>

      {/* Custom Date Range Modal */}
      {showDatePicker && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDatePicker(false)} />
          <div className="bg-white rounded-[2.5rem] shadow-2xl relative z-10 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6 bg-[#fd6410] text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black tracking-tight">Select Date Range</h3>
                <p className="text-white/80 text-xs font-bold uppercase tracking-widest mt-1">Choose start & end dates</p>
              </div>
              <button 
                onClick={() => setShowDatePicker(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all cursor-pointer hover:cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="custom-calendar-wrapper">
                <Calendar
                  selectRange={true}
                  onChange={(value: any) => setTempRange(value)}
                  value={tempRange[0] && tempRange[1] ? [tempRange[0], tempRange[1]] : null}
                  className="w-full border-0 shadow-none font-sans"
                />
              </div>

              <div className="mt-8 flex gap-3">
                <Button 
                  className="flex-1 rounded-2xl py-3 font-black text-sm transition-all border-2 border-gray-100 hover:bg-gray-50 text-gray-500 cursor-pointer hover:cursor-pointer"
                  onClick={() => setShowDatePicker(false)}
                >
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  className="flex-1 rounded-2xl py-3 font-black text-sm shadow-lg shadow-orange-200 cursor-pointer hover:cursor-pointer"
                  disabled={!tempRange[0] || !tempRange[1]}
                  onClick={handleApplyCustomRange}
                >
                  <Check size={18} className="mr-2" />
                  Apply Range
                </Button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}


