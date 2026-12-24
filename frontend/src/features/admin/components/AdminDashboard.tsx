"use client";

import {
  ADMIN_DOCUMENT_STATUS_LEGEND,
  ADMIN_DOCUMENT_STATUS_SEGMENTS,
  ADMIN_NEWEST_ACTIVITIES,
  ADMIN_NEWEST_DOCUMENTS,
  ADMIN_SUMMARY_STATS,
  ADMIN_USER_NAME,
} from "../data/dashboardData";
import { AdminDashboardHeader } from "./AdminDashboardHeader";
import { AdminDocumentStatusChart } from "./AdminDocumentStatusChart";
import { AdminDocumentTrendChart } from "./AdminDocumentTrendChart";
import { AdminNewestActivityCard } from "./AdminNewestActivityCard";
import { AdminNewestDocumentCard } from "./AdminNewestDocumentCard";
import { AdminShell } from "./AdminShell";
import { AdminSummaryStatCards } from "./AdminSummaryStatCards";

export function AdminDashboard() {
  return (
    <AdminShell activeRoute="dashboard">
      <AdminDashboardHeader userName={ADMIN_USER_NAME} />

      <AdminSummaryStatCards stats={ADMIN_SUMMARY_STATS} />

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AdminDocumentTrendChart />
        </div>

        <div className="lg:col-span-5">
          <AdminDocumentStatusChart
            segments={ADMIN_DOCUMENT_STATUS_SEGMENTS}
            legendItems={ADMIN_DOCUMENT_STATUS_LEGEND}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <AdminNewestDocumentCard documents={ADMIN_NEWEST_DOCUMENTS} />
        </div>

        <div className="lg:col-span-4">
          <AdminNewestActivityCard activities={ADMIN_NEWEST_ACTIVITIES} />
        </div>
      </div>
    </AdminShell>
  );
}
