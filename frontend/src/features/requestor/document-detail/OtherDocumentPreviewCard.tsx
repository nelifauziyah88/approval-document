import * as React from "react";
import type { SubmissionItem } from "../my-submission/mySubmissionData";
import type { SequentialApprovalStage } from "./documentDetailData";

export interface OtherDocumentRejectionComment {
  author: string;
  date: string;
  reason: string;
}

export interface OtherDocumentPreviewCardProps {
  submission: SubmissionItem;
  approvers: SequentialApprovalStage[];
  rejectionComment?: OtherDocumentRejectionComment;
  onDownloadDocument?: () => void;
}

const DOCUMENT_PLACEHOLDER_LINES = Array.from({ length: 12 }, (_, idx) => idx);

function getSignatureGridClass(count: number): string {
  if (count <= 1) {
    return "mx-auto max-w-[200px] grid-cols-1";
  }
  if (count === 2) {
    return "grid-cols-1 sm:grid-cols-2";
  }
  if (count === 3) {
    return "grid-cols-1 sm:grid-cols-3";
  }
  return "grid-cols-2 sm:grid-cols-4";
}

export function OtherDocumentPreviewCard({
  submission,
  approvers,
  rejectionComment,
  onDownloadDocument,
}: OtherDocumentPreviewCardProps) {
  const reviewerInitial =
    rejectionComment?.author.trim().charAt(0).toUpperCase() || "A";

  const documentSheet = (
    <div className="mx-auto w-full max-w-[580px] border border-slate-300 bg-white px-6 py-8 sm:px-10 sm:py-10">
      <h2 className="text-center text-[15px] font-bold text-slate-900">
        {submission.documentName}
      </h2>
      <p className="mt-1 text-center text-[11px] text-[#505358]">
        {submission.documentNumber} • {submission.revision}
      </p>

      <div className="mt-5 space-y-3.5">
        {DOCUMENT_PLACEHOLDER_LINES.map((line) => {
          const isHighlighted = Boolean(rejectionComment) && line === 2;

          return isHighlighted ? (
            <div key={line} aria-hidden="true" className="bg-[#FFD43B]/80 py-1">
              <div className="h-px w-full bg-slate-700" />
            </div>
          ) : (
            <div
              key={line}
              aria-hidden="true"
              className="h-px w-full bg-slate-500/80"
            />
          );
        })}
      </div>

      <div
        className={`mt-10 grid gap-5 ${getSignatureGridClass(approvers.length)}`}
      >
        {approvers.map((approver) => (
          <div
            key={approver.id}
            className="flex flex-col justify-between text-left"
          >
            <p className="text-[10.5px] font-semibold text-slate-800">
              {approver.authority}
            </p>

            <div className="mt-4 flex h-10 items-end justify-center pb-1">
              {approver.signatureText ? (
                <span className="font-serif text-[15px] italic font-bold text-[#003EFF]">
                  {approver.signatureText}
                </span>
              ) : null}
            </div>

            <div className="border-t border-slate-600 pt-1">
              <p className="truncate text-[10px] font-medium text-[#505358]">
                {approver.approverName}
              </p>
              <p className="text-[9.5px] text-[#505358]">
                {approver.status === "Approved"
                  ? `Signed • ${approver.date}`
                  : approver.status === "Rejected"
                    ? `Rejected • ${approver.date}`
                    : "Pending signature"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      aria-label="Other document preview"
      className="rounded-lg border border-slate-300 bg-[#E5E5E5] p-4 sm:p-6"
    >
      <div className="mb-4 grid grid-cols-1 items-center justify-items-center gap-3 sm:grid-cols-3">
        <div className="sm:justify-self-start">
          {onDownloadDocument ? (
            <button
              type="button"
              onClick={onDownloadDocument}
              className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-full bg-[#003EFF] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#0033D6]"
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Document
            </button>
          ) : null}
        </div>

        <span className="inline-flex items-center rounded bg-white px-4 py-1 text-[13px] font-medium text-slate-800 shadow-2xs sm:justify-self-center">
          Page 1/1
        </span>

        <div className="hidden sm:block" />
      </div>

      <div className="max-h-[540px] overflow-y-auto px-1">
        {rejectionComment ? (
          <div className="mx-auto grid max-w-[880px] grid-cols-1 items-start gap-5 lg:grid-cols-[1fr_230px]">
            {documentSheet}

            <aside
              aria-label="Reviewer comment"
              className="w-full rounded-md border border-slate-300 bg-white p-3.5 shadow-xs lg:mt-6"
            >
              <div className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[12.5px] font-semibold text-[#505358]">
                  {reviewerInitial}
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-slate-900">
                    {rejectionComment.author}
                  </p>
                  <p className="text-[10.5px] text-[#505358]">
                    {rejectionComment.date} 10:24
                  </p>
                </div>
              </div>

              <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-[12px] leading-relaxed text-[#505358]">
                {rejectionComment.reason}
              </p>
            </aside>
          </div>
        ) : (
          documentSheet
        )}
      </div>
    </section>
  );
}
