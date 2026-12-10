"use client";

import {
  APPROVER_DONUT_SEGMENTS,
  APPROVER_STATUS_LEGEND,
  APPROVER_SUMMARY_STATS,
  APPROVER_USER_NAME,
  DOCUMENTS_AWAITING_REVIEW,
} from "../data/dashboardData";
import { ApproverDashboardHeader } from "./ApproverDashboardHeader";
import { ApproverOverviewChart } from "./ApproverOverviewChart";
import { ApproverShell } from "./ApproverShell";
import { ApproverSummaryStatCards } from "./ApproverSummaryStatCards";
import { DocumentsAwaitingReviewCard } from "./DocumentsAwaitingReviewCard";

export function ApproverDashboard() {
  return (
    <ApproverShell activeRoute="dashboard">
      <ApproverDashboardHeader userName={APPROVER_USER_NAME} />

      <ApproverSummaryStatCards stats={APPROVER_SUMMARY_STATS} />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ApproverOverviewChart
            segments={APPROVER_DONUT_SEGMENTS}
            legendItems={APPROVER_STATUS_LEGEND}
          />
        </div>

        <div className="lg:col-span-5">
          <DocumentsAwaitingReviewCard documents={DOCUMENTS_AWAITING_REVIEW} />
        </div>
      </div>
    </ApproverShell>
  );
}
