import * as React from "react";
import type { ApprovalStageStatus } from "./documentDetailData";

export interface ApprovalStatusPillProps {
  status: ApprovalStageStatus;
}

const STATUS_CLASS_MAP: Record<ApprovalStageStatus, string> = {
  Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "In Approval": "border-[#3B6EF6] bg-[#3B6EF6] text-white",
  Pending: "border-amber-200 bg-amber-50 text-amber-800",
  Rejected: "border-red-200 bg-red-50 text-red-700",
};

export function ApprovalStatusPill({ status }: ApprovalStatusPillProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${STATUS_CLASS_MAP[status]}`}
    >
      {status}
    </span>
  );
}
