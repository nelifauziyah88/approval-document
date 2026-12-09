import * as React from "react";
import type { SubmissionStatus } from "./mySubmissionData";

export interface SubmissionStatusBadgeProps {
  status: SubmissionStatus;
}

const STATUS_BADGE_CLASSES: Record<SubmissionStatus, string> = {
  "In Approval":
    "border border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF]",
  "Pending Approval":
    "border border-amber-200 bg-amber-50 text-amber-700",
  Draft: "border border-slate-200 bg-slate-100 text-slate-600",
};

export function SubmissionStatusBadge({ status }: SubmissionStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-0.5 text-[11px] font-medium whitespace-nowrap ${STATUS_BADGE_CLASSES[status]}`}
    >
      {status}
    </span>
  );
}
