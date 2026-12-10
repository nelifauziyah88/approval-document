import * as React from "react";
import type { AttentionDocumentItem } from "../data/dashboardData";
import { StatusIconBadge } from "./StatusIconBadge";

export interface DocumentAttentionCardProps {
  documents: AttentionDocumentItem[];
}

const BADGE_STYLE_MAP: Record<
  AttentionDocumentItem["status"],
  { label: string; className: string }
> = {
  rejected: {
    label: "Rejected",
    className: "bg-red-50 text-red-700 ring-red-200/80",
  },
  pending: {
    label: "Pending Approval",
    className: "bg-amber-50 text-amber-700 ring-amber-200/80",
  },
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200/80",
  },
};

export function DocumentAttentionCard({
  documents,
}: DocumentAttentionCardProps) {
  return (
    <section
      aria-label="Documents needing attention"
      className="flex h-full flex-col rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-[16px] font-bold text-slate-900">
            Document Needing Attention
          </h2>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[11px] font-semibold text-[#505358]">
            {documents.length}
          </span>
        </div>

        <button
          type="button"
          className="shrink-0 cursor-pointer text-[12.5px] font-medium text-[#003EFF] transition-colors hover:text-[#0033D6] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
        >
          View All
        </button>
      </div>

      <ul className="mt-4 space-y-2.5">
        {documents.map((doc) => {
          const badge = BADGE_STYLE_MAP[doc.status];
          const extraNote =
            doc.status === "rejected" ? "Please revise and resubmit" : null;

          return (
            <li
              key={doc.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/75 bg-slate-50/45 p-3 transition-all hover:border-blue-200 hover:bg-blue-50/30"
            >
              <div className="flex min-w-0 items-start gap-3">
                <StatusIconBadge status={doc.status} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-slate-900">
                    {doc.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                    {extraNote ? (
                      <span className="truncate text-[11.5px] text-[#505358]">
                        {extraNote}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <span className="shrink-0 self-start text-[11px] font-medium whitespace-nowrap text-[#505358]">
                {doc.timeAgo}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
