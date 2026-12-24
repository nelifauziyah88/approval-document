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
      setReasonError("Rejection reason is required before rejecting this document.");
      return;
    }
    onConfirmReject(rejectStage, reason.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="approver-reject-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl"
      >
        <h3
          id="approver-reject-modal-title"
          className="text-[16px] font-bold text-slate-900"
        >
          Reject Document
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#505358]">
          Rejecting{" "}
          <span className="font-semibold text-slate-900">
            {record.documentName}
          </span>{" "}
          ({record.documentNumber}) as{" "}
          <span className="font-medium text-slate-800">
            {rejectStage.approverName}
          </span>
          . Please state the reason for rejection.
        </p>

        <div className="mt-4">
          <Textarea
            name="rejectionReason"
            label="Rejection Reason"
            placeholder="Write clear revision instructions or rejection reason..."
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
            labelClassName="text-[12.5px] font-semibold text-slate-800"
          />
        </div>

        <div className="mt-5 flex justify-end gap-2.5">
          <Button
            type="button"
            variant="secondary"
            onClick={onCloseReject}
            className="h-9 px-4 text-[13px]"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="danger"
            className="h-9 px-4 text-[13px]"
          >
            Confirm Reject
          </Button>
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
