"use client";

import * as React from "react";
import { Textarea } from "@/components/ui/Textarea";
import type { OtherPendingDocumentItem } from "./otherPendingData";

export interface OtherDocumentDetailModalsProps {
  document: OtherPendingDocumentItem;
  isSubmitModalOpen: boolean;
  isRejectModalOpen: boolean;
  onCloseSubmit: () => void;
  onCloseReject: () => void;
  onConfirmSubmit: () => void;
  onConfirmReject: (reason: string) => void;
}

function OtherRejectDialog({
  document,
  onCloseReject,
  onConfirmReject,
}: {
  document: OtherPendingDocumentItem;
  onCloseReject: () => void;
  onConfirmReject: (reason: string) => void;
}) {
  const [reason, setReason] = React.useState("");
  const [reasonError, setReasonError] = React.useState<string | undefined>();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reason.trim()) {
      setReasonError(
        "Comment/Remarks is required before rejecting this document."
      );
      return;
    }
    onConfirmReject(reason.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="other-doc-reject-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#DEE2E6] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F4] px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <h3
                id="other-doc-reject-title"
                className="text-[16px] font-bold tracking-tight text-slate-900"
              >
                Reject Document
              </h3>
              <p className="mt-0.5 text-[12.5px] leading-snug text-[#505358]">
                Provide a clear reason before rejecting this document.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseReject}
            aria-label="Close reject modal"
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

        <div className="space-y-4 px-6 py-5">
          <div className="rounded-xl border border-[#E5E9F0] bg-[#F8FAFC] px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11.5px] font-semibold uppercase tracking-wide text-slate-500">
                Other Documents
              </span>
              <span className="rounded-md border border-[#DEE2E6] bg-white px-2 py-0.5 text-[11.5px] font-medium text-[#505358]">
                {document.documentNumber}
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] font-semibold text-slate-900">
              {document.documentName}
            </p>
            <p className="mt-1 text-[12px] text-[#505358]">
              Rejected by{" "}
              <span className="font-medium text-slate-800">
                {document.approverName}
              </span>{" "}
              ({document.approverRole})
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="other-doc-rejection-reason"
                className="text-[13px] font-semibold text-slate-800"
              >
                Comment / Remarks <span className="text-red-600">*</span>
              </label>
              <span className="text-[11.5px] text-slate-400">
                Visible to requester
              </span>
            </div>

            <Textarea
              id="other-doc-rejection-reason"
              name="rejectionReason"
              placeholder="Explain what needs to be revised or why this document is rejected..."
              maxLength={500}
              showCount
              value={reason}
              onChange={(event) => {
                setReason(event.target.value);
                if (reasonError) {
                  setReasonError(undefined);
                }
              }}
              error={reasonError}
              className="min-h-[136px] rounded-lg border-[#CBD5E1] text-[13.5px] leading-relaxed focus:border-red-500 focus:ring-red-500/15"
            />
          </div>

          <p className="text-[12px] leading-relaxed text-[#505358]">
            This remark will be displayed to the requester and recorded in the
            approval history.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#EEF1F4] bg-[#FAFBFD] px-6 py-3.5">
          <button
            type="button"
            onClick={onCloseReject}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#D0D7DE] bg-white px-4 text-[13px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#DC2626] px-4 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#B91C1C]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m15 9-6 6" />
              <path d="m9 9 6 6" />
            </svg>
            Confirm Reject
          </button>
        </div>
      </form>
    </div>
  );
}

export function OtherDocumentDetailModals({
  document,
  isSubmitModalOpen,
  isRejectModalOpen,
  onCloseSubmit,
  onCloseReject,
  onConfirmSubmit,
  onConfirmReject,
}: OtherDocumentDetailModalsProps) {
  return (
    <>
      {isSubmitModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="other-doc-submit-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
        >
          <div className="w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#DEE2E6] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
            <div className="flex items-start gap-3 border-b border-[#EEF1F4] px-6 py-4">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FF] text-[#003EFF] ring-1 ring-[#003EFF]/15">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3
                  id="other-doc-submit-title"
                  className="text-[16px] font-bold text-slate-900"
                >
                  Confirm Approve Document
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#505358]">
                  Approve and finalize your signature for this document?
                </p>
              </div>
            </div>

            <div className="px-6 py-4 text-[13px] leading-relaxed text-[#505358]">
              Your digital signature has been placed on{" "}
              <span className="font-semibold text-slate-900">
                {document.documentName}
              </span>{" "}
              ({document.documentNumber}) as{" "}
              <span className="font-medium text-slate-800">
                {document.approverName} ({document.approverRole})
              </span>
              . Once approved, this action cannot be undone.
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#EEF1F4] bg-[#FAFBFD] px-6 py-3.5">
              <button
                type="button"
                onClick={onCloseSubmit}
                className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#D0D7DE] bg-white px-4 text-[13px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirmSubmit}
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#003EFF] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#0033D6]"
              >
                Confirm Approve
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isRejectModalOpen ? (
        <OtherRejectDialog
          key={document.id}
          document={document}
          onCloseReject={onCloseReject}
          onConfirmReject={onConfirmReject}
        />
      ) : null}
    </>
  );
}
