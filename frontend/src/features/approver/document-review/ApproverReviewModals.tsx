"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { DOCUMENT_TYPE_CONFIGS } from "@/features/requestor/upload-document/constants";
import {
  ApproverFormatPreviewFrame,
  type ApproverReviewFormat,
} from "../components/ApproverFormatPreviewFrame";
import type {
  ApproverDocumentReviewRecord,
  ApproverSequentialStage,
} from "./documentReviewData";

export interface ApproverReviewModalsProps {
  record: ApproverDocumentReviewRecord;
  acceptStage: ApproverSequentialStage | null;
  rejectStage: ApproverSequentialStage | null;
  isReviewModalOpen: boolean;
  isFinalStage: boolean;
  onCloseAccept: () => void;
  onCloseReject: () => void;
  onCloseReviewModal: () => void;
  onConfirmAccept: (stage: ApproverSequentialStage) => void;
  onConfirmReject: (stage: ApproverSequentialStage, reason: string) => void;
  onSaveReviewNotes: (notes: string) => void;
}

function RejectReasonDialog({
  record,
  rejectStage,
  onCloseReject,
  onConfirmReject,
}: {
  record: ApproverDocumentReviewRecord;
  rejectStage: ApproverSequentialStage;
  onCloseReject: () => void;
  onConfirmReject: (stage: ApproverSequentialStage, reason: string) => void;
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
    onConfirmReject(rejectStage, reason.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="approver-reject-modal-title"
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
                id="approver-reject-modal-title"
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
                {DOCUMENT_TYPE_CONFIGS[record.documentType].label}
              </span>
              <span className="rounded-md border border-[#DEE2E6] bg-white px-2 py-0.5 text-[11.5px] font-medium text-[#505358]">
                {record.documentNumber}
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] font-semibold text-slate-900">
              {record.documentName}
            </p>
            <p className="mt-1 text-[12px] text-[#505358]">
              Rejected by{" "}
              <span className="font-medium text-slate-800">
                {rejectStage.approverName}
              </span>{" "}
              ({rejectStage.roleTitle})
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="approver-rejection-reason"
                className="text-[13px] font-semibold text-slate-800"
              >
                Comment / Remarks <span className="text-red-600">*</span>
              </label>
              <span className="text-[11.5px] text-slate-400">
                Visible to requester
              </span>
            </div>

            <Textarea
              id="approver-rejection-reason"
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

function DocumentNotesDialog({
  record,
  onCloseReviewModal,
  onSaveReviewNotes,
}: {
  record: ApproverDocumentReviewRecord;
  onCloseReviewModal: () => void;
  onSaveReviewNotes: (notes: string) => void;
}) {
  const [reviewFormat, setReviewFormat] =
    React.useState<ApproverReviewFormat>("docx");
  const [notes, setNotes] = React.useState("");
  const isOtherDocument = record.documentType === "other-documents";

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSaveReviewNotes(notes.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="approver-notes-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <form
        onSubmit={handleSave}
        className={`max-h-[90vh] w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-xl ${
          isOtherDocument ? "max-w-lg" : "max-w-3xl"
        }`}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3
              id="approver-notes-modal-title"
              className="text-[16px] font-bold text-slate-900"
            >
              Review Document
            </h3>
            <p className="mt-0.5 text-[12px] text-[#505358]">
              {record.documentNumber} •{" "}
              {DOCUMENT_TYPE_CONFIGS[record.documentType].label}
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseReviewModal}
            aria-label="Close review document modal"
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
          {!isOtherDocument ? (
            <ApproverFormatPreviewFrame
              documentType={record.documentType}
              documentNumber={record.documentNumber}
              documentName={record.documentName}
              revision={record.revision}
              submittedDate={record.uploadedDate}
              requestor={record.uploadedBy}
              department={record.department}
              relatedProject={record.relatedProject}
              description={record.description}
              statusLabel={record.overallStatus}
              format={reviewFormat}
              onFormatChange={setReviewFormat}
            />
          ) : (
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              <p className="text-[11.5px] font-semibold text-slate-800">
                Document Summary
              </p>
              <p className="mt-1 leading-relaxed">{record.description}</p>
            </div>
          )}

          <Textarea
            name="reviewNotes"
            label="Reviewer Notes (Optional)"
            placeholder="Add review notes or document comments..."
            maxLength={500}
            showCount
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            labelClassName="text-[12.5px] font-semibold text-slate-800"
          />
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={onCloseReviewModal}
            className="h-9 px-4 text-[13px]"
          >
            Close
          </Button>
          <Button type="submit" className="h-9 px-4 text-[13px]">
            Save Review Note
          </Button>
        </div>
      </form>
    </div>
  );
}

export function ApproverReviewModals({
  record,
  acceptStage,
  rejectStage,
  isReviewModalOpen,
  isFinalStage,
  onCloseAccept,
  onCloseReject,
  onCloseReviewModal,
  onConfirmAccept,
  onConfirmReject,
  onSaveReviewNotes,
}: ApproverReviewModalsProps) {
  return (
    <>
      {acceptStage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="approver-accept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <h3
              id="approver-accept-modal-title"
              className="text-[16px] font-bold text-slate-900"
            >
              {isFinalStage && record.documentType !== "other-documents"
                ? "Confirm Final Approval"
                : "Confirm Accept Approval"}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#505358]">
              {isFinalStage && record.documentType !== "other-documents"
                ? "Approve"
                : "Accept"}{" "}
              <span className="font-semibold text-slate-900">
                {record.documentName}
              </span>{" "}
              ({record.documentNumber}) as{" "}
              <span className="font-medium text-slate-800">
                {acceptStage.approverName} ({acceptStage.roleTitle})
              </span>
              ?{" "}
              {isFinalStage
                ? "This is the final stage and will mark the document as Final Approved (Completed)."
                : "The document will proceed to the next approver in the sequence."}
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <Button
                type="button"
                variant="secondary"
                onClick={onCloseAccept}
                className="h-9 px-4 text-[13px]"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={() => onConfirmAccept(acceptStage)}
                className={`h-9 px-4 text-[13px] ${
                  isFinalStage && record.documentType !== "other-documents"
                    ? "bg-[#003EFF] hover:bg-[#0033D6]"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {isFinalStage && record.documentType !== "other-documents"
                  ? "Confirm Approved"
                  : "Confirm Accept"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {rejectStage ? (
        <RejectReasonDialog
          key={rejectStage.id}
          record={record}
          rejectStage={rejectStage}
          onCloseReject={onCloseReject}
          onConfirmReject={onConfirmReject}
        />
      ) : null}

      {isReviewModalOpen ? (
        <DocumentNotesDialog
          key={record.id}
          record={record}
          onCloseReviewModal={onCloseReviewModal}
          onSaveReviewNotes={onSaveReviewNotes}
        />
      ) : null}
    </>
  );
}
