import * as React from "react";
import type { SubmissionItem } from "../my-submission/mySubmissionData";
import type { SequentialApprovalStage } from "./documentDetailData";

export interface OtherDocumentPreviewCardProps {
  submission: SubmissionItem;
  approvers: SequentialApprovalStage[];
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
}: OtherDocumentPreviewCardProps) {
  return (
    <section
      aria-label="Other document preview"
      className="rounded-lg border border-slate-300 bg-[#E5E5E5] p-4 sm:p-6"
    >
      <div className="mb-4 flex justify-center">
        <span className="inline-flex items-center rounded bg-white px-4 py-1 text-[13px] font-medium text-slate-800 shadow-2xs">
          Page 1/1
        </span>
      </div>

      <div className="max-h-[540px] overflow-y-auto px-1">
        <div className="mx-auto max-w-[580px] border border-slate-300 bg-white px-6 py-8 sm:px-10 sm:py-10">
          <h2 className="text-center text-[15px] font-bold text-slate-900">
            {submission.documentName}
          </h2>
          <p className="mt-1 text-center text-[11px] text-slate-500">
            {submission.documentNumber} • {submission.revision}
          </p>

          <div className="mt-5 space-y-3.5">
            {DOCUMENT_PLACEHOLDER_LINES.map((line) => (
              <div
                key={line}
                aria-hidden="true"
                className="h-px w-full bg-slate-500/80"
              />
            ))}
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
                  <p className="truncate text-[10px] font-medium text-slate-700">
                    {approver.approverName}
                  </p>
                  <p className="text-[9.5px] text-slate-500">
                    {approver.status === "Approved"
                      ? `Signed • ${approver.date}`
                      : "Pending signature"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
