import * as React from "react";
import type { SubmissionStatus } from "./mySubmissionData";

export interface SubmissionStatusBadgeProps {
  status: SubmissionStatus;
}

const STATUS_BADGE_CLASSES: Record<SubmissionStatus, string> = {
  "In Approval": "bg-[#3B6EF6] text-white",
  "Pending Approval": "bg-[#E8BA30] text-white",
  Draft: "bg-[#9CA3AF] text-white",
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
