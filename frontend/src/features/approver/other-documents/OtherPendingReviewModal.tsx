"use client";

import * as React from "react";
import { Textarea } from "@/components/ui/Textarea";
import type { OtherPendingDocumentItem } from "./otherPendingData";

export interface OtherPendingReviewModalProps {
  item: OtherPendingDocumentItem | null;
  onClose: () => void;
  onOpenDetail: (item: OtherPendingDocumentItem) => void;
  onSubmitDecision: (
    item: OtherPendingDocumentItem,
    decision: "Approved" | "Rejected",
    remarks: string
  ) => void;
}

function OtherPendingReviewDialog({
  item,
  onClose,
  onOpenDetail,
  onSubmitDecision,
}: {
  item: OtherPendingDocumentItem;
  onClose: () => void;
  onOpenDetail: (item: OtherPendingDocumentItem) => void;
  onSubmitDecision: (
    item: OtherPendingDocumentItem,
    decision: "Approved" | "Rejected",
    remarks: string
  ) => void;
}) {
  const [remarks, setRemarks] = React.useState("");
  const [remarksError, setRemarksError] = React.useState<string | undefined>();

  const handleReject = () => {
    if (!remarks.trim()) {
      setRemarksError(
        "Comment/Remarks is required before rejecting this document."
      );
      return;
    }
    onSubmitDecision(item, "Rejected", remarks.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="other-review-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <div className="max-h-[90vh] w-full max-w-[640px] overflow-hidden rounded-2xl border border-[#DEE2E6] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F4] px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                id="other-review-modal-title"
                className="text-[16px] font-bold tracking-tight text-slate-900"
              >
                Quick Review
              </h3>
              <span className="rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF]">
                Other Documents
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-[#505358]">
              {item.documentNumber} • {item.revision}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick review modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="max-h-[calc(90vh-140px)] space-y-4 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#E5E9F0] bg-[#F8FAFC] p-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Document Name
              </p>
              <p className="mt-0.5 text-[13.5px] font-semibold text-slate-900">
                {item.documentName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Requestor
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#505358]">
                {item.requestor} ({item.department})
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Related Project
              </p>
              <p className="mt-0.5 text-[13px] text-[#505358]">
                {item.relatedProject}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Authorized Approver
              </p>
              <p className="mt-0.5 text-[13px] text-[#505358]">
                {item.approverName} • {item.approverRole}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#DEE2E6] bg-white p-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <span className="text-[12.5px] font-semibold text-slate-800">
                Document Preview Summary
              </span>
              <button
                type="button"
                onClick={() => onOpenDetail(item)}
                className="cursor-pointer text-[12px] font-medium text-[#003EFF] hover:underline"
              >
                Open Full Detail
              </button>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#505358]">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-slate-500">
              <span>Submitted: {item.submittedDate}</span>
              <span>•</span>
              <span>
                Progress: {item.signedCount}/{item.totalApprovers} Signed
              </span>
            </div>
          </div>

          <div>
            <Textarea
              id="other-pending-review-remarks"
              name="reviewRemarks"
              label="Comment / Remarks"
              placeholder="Optional note for approval, or required reason if rejecting..."
              maxLength={500}
              showCount
              value={remarks}
              onChange={(event) => {
                setRemarks(event.target.value);
                if (remarksError) {
                  setRemarksError(undefined);
                }
              }}
              error={remarksError}
              labelClassName="text-[13px] font-semibold text-slate-800"
              className="min-h-[112px] rounded-lg border-[#CBD5E1] text-[13px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#EEF1F4] bg-[#FAFBFD] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#D0D7DE] bg-white px-4 text-[13px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleReject}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[#DC2626] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#B91C1C]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => onSubmitDecision(item, "Approved", remarks.trim())}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-[#003EFF] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#0033D6]"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}

export function OtherPendingReviewModal({
  item,
  onClose,
  onOpenDetail,
  onSubmitDecision,
}: OtherPendingReviewModalProps) {
  if (!item) {
    return null;
  }

  return (
    <OtherPendingReviewDialog
      key={item.id}
      item={item}
      onClose={onClose}
      onOpenDetail={onOpenDetail}
      onSubmitDecision={onSubmitDecision}
    />
  );
}
