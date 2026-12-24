"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { DOCUMENT_TYPE_CONFIGS } from "@/features/requestor/upload-document/constants";
import {
  ApproverFormatPreviewFrame,
  type ApproverReviewFormat,
} from "../components/ApproverFormatPreviewFrame";
import type { PendingApprovalItem } from "./pendingApprovalData";

export interface PendingApprovalModalsProps {
  approveTarget: PendingApprovalItem | null;
  reviewTarget: PendingApprovalItem | null;
  onCloseApprove: () => void;
  onCloseReview: () => void;
  onConfirmApprove: (item: PendingApprovalItem) => void;
  onConfirmReviewDecision: (
    item: PendingApprovalItem,
    decision: "Approved" | "Revision Requested" | "Rejected",
    remarks: string
  ) => void;
}

function ReviewDocumentDialog({
  reviewTarget,
  onCloseReview,
  onConfirmReviewDecision,
}: {
  reviewTarget: PendingApprovalItem;
  onCloseReview: () => void;
  onConfirmReviewDecision: (
    item: PendingApprovalItem,
    decision: "Approved" | "Revision Requested" | "Rejected",
    remarks: string
  ) => void;
}) {
  const [reviewFormat, setReviewFormat] =
    React.useState<ApproverReviewFormat>("docx");
  const [remarks, setRemarks] = React.useState("");
  const [remarksError, setRemarksError] = React.useState<string | undefined>();

  const handleRevisionOrReject = (
    decision: "Revision Requested" | "Rejected"
  ) => {
    if (!remarks.trim()) {
      setRemarksError(
        "Please enter review remarks before returning or rejecting."
      );
      return;
    }
    onConfirmReviewDecision(reviewTarget, decision, remarks.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3
              id="review-modal-title"
              className="text-[16px] font-bold text-slate-900"
            >
              Review Document
            </h3>
            <p className="mt-0.5 text-[12px] text-[#505358]">
              {reviewTarget.documentNumber} •{" "}
              {DOCUMENT_TYPE_CONFIGS[reviewTarget.documentType].label}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseReview}
            aria-label="Close review modal"
            className="cursor-pointer rounded p-1 text-[#505358] hover:bg-slate-100"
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

        <div className="mt-4 space-y-3 text-[13px] text-[#505358]">
          <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
            <div>
              <p className="text-[11px] font-medium">Document Name</p>
              <p className="font-semibold text-slate-900">
                {reviewTarget.documentName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium">Requestor</p>
              <p className="font-medium text-[#505358]">
                {reviewTarget.requestor}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium">Revision</p>
              <p>{reviewTarget.revision}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium">Submitted Date</p>
              <p>{reviewTarget.submittedDate}</p>
            </div>
          </div>

          <ApproverFormatPreviewFrame
            documentType={reviewTarget.documentType}
            documentNumber={reviewTarget.documentNumber}
            documentName={reviewTarget.documentName}
            revision={reviewTarget.revision}
            submittedDate={reviewTarget.submittedDate}
            requestor={reviewTarget.requestor}
            department={reviewTarget.department}
            relatedProject={reviewTarget.relatedProject}
            description={reviewTarget.description}
            statusLabel={reviewTarget.status}
            format={reviewFormat}
            onFormatChange={setReviewFormat}
          />

          <Textarea
            name="reviewRemarks"
            label="Review Remarks"
            placeholder="Write approval notes or required revisions..."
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
            labelClassName="text-[12.5px] font-semibold text-slate-800"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onCloseReview}
            className="h-9 px-3.5 text-[12.5px]"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={() => handleRevisionOrReject("Rejected")}
            className="h-9 px-3.5 text-[12.5px]"
          >
            Reject
          </Button>
          <Button
            type="button"
            onClick={() => handleRevisionOrReject("Revision Requested")}
            className="h-9 bg-amber-500 px-3.5 text-[12.5px] text-white hover:bg-amber-600"
          >
            Request Revision
          </Button>
          <Button
            type="button"
            onClick={() =>
              onConfirmReviewDecision(reviewTarget, "Approved", remarks.trim())
            }
            className="h-9 bg-emerald-600 px-4 text-[12.5px] hover:bg-emerald-700"
          >
            Approve
          </Button>
        </div>
      </div>
    </div>
  );
}

export function PendingApprovalModals({
  approveTarget,
  reviewTarget,
  onCloseApprove,
  onCloseReview,
  onConfirmApprove,
  onConfirmReviewDecision,
}: PendingApprovalModalsProps) {
  return (
    <>
      {approveTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="approve-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <h3
              id="approve-modal-title"
              className="text-[16px] font-bold text-slate-900"
            >
              Approve Document
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#505358]">
              Confirm approval for{" "}
              <span className="font-semibold text-slate-900">
                {approveTarget.documentName}
              </span>{" "}
              ({approveTarget.documentNumber})?
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <Button
                type="button"
                variant="secondary"
                onClick={onCloseApprove}
                className="h-9 px-4 text-[13px]"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => onConfirmApprove(approveTarget)}
                className="h-9 bg-emerald-600 px-4 text-[13px] hover:bg-emerald-700"
              >
                Approve
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {reviewTarget ? (
        <ReviewDocumentDialog
          key={reviewTarget.id}
          reviewTarget={reviewTarget}
          onCloseReview={onCloseReview}
          onConfirmReviewDecision={onConfirmReviewDecision}
        />
      ) : null}
    </>
  );
}
