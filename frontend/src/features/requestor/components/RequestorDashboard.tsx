"use client";

import * as React from "react";
import {
  APPROVAL_DONUT_SEGMENTS,
  APPROVAL_STATUS_LEGEND,
  DOCUMENTS_NEEDING_ATTENTION,
  REQUESTOR_USER_NAME,
  SUMMARY_STATS,
} from "../data/dashboardData";
import { ApprovalStatusChart } from "./ApprovalStatusChart";
import { DashboardHeader } from "./DashboardHeader";
import { DocumentAttentionCard } from "./DocumentAttentionCard";
import { RequestorShell } from "./RequestorShell";
import { SummaryStatCards } from "./SummaryStatCards";

export function RequestorDashboard() {
  return (
    <RequestorShell activeRoute="dashboard">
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
    </RequestorShell>
  );
}
