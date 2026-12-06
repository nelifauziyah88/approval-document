"use client";

import * as React from "react";
import {
  APPROVAL_DONUT_SEGMENTS,
  APPROVAL_STATUS_LEGEND,
  DOCUMENTS_NEEDING_ATTENTION,
  REQUESTOR_USER_NAME,
  SIDEBAR_CATEGORIES,
  SUMMARY_STATS,
} from "../data/dashboardData";
import { ApprovalStatusChart } from "./ApprovalStatusChart";
import { DashboardHeader } from "./DashboardHeader";
import { DocumentAttentionCard } from "./DocumentAttentionCard";
import { RequestorFooter } from "./RequestorFooter";
import { RequestorNavbar } from "./RequestorNavbar";
import { RequestorSidebar } from "./RequestorSidebar";
import { RequestorSubNavbar } from "./RequestorSubNavbar";
import { SummaryStatCards } from "./SummaryStatCards";

export function RequestorDashboard() {
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = React.useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      setIsDesktopSidebarOpen((prev) => !prev);
      return;
    }

    setIsMobileSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F6F8FC] text-slate-900">
      <RequestorNavbar userName={REQUESTOR_USER_NAME} />
      <RequestorSubNavbar
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isDesktopSidebarOpen || isMobileSidebarOpen}
      />

      <div className="flex flex-1">
        <RequestorSidebar
          categories={SIDEBAR_CATEGORIES}
          isDesktopOpen={isDesktopSidebarOpen}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 bg-[#F6F8FC] px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">
            <DashboardHeader userName={REQUESTOR_USER_NAME} />

            <SummaryStatCards stats={SUMMARY_STATS} />

            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ApprovalStatusChart
                  segments={APPROVAL_DONUT_SEGMENTS}
                  legendItems={APPROVAL_STATUS_LEGEND}
                />
              </div>

              <div className="lg:col-span-5">
                <DocumentAttentionCard documents={DOCUMENTS_NEEDING_ATTENTION} />
              </div>
            </div>
          </div>
        </main>
      </div>

      <RequestorFooter />
    </div>
  );
}
