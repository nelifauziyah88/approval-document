"use client";

import * as React from "react";
import type { OtherCompletedDocumentItem } from "./otherCompletedData";

export interface OtherCompletedPreviewModalProps {
  item: OtherCompletedDocumentItem | null;
  onClose: () => void;
}

function CompletedSignatureInkSvg() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 42"
      fill="none"
      className="h-8 w-24 text-[#0F1F4D]"
    >
      <path
        d="M12 31C19 14 26 7 31 12C35 17 24 31 33 29C42 27 49 12 56 15C62 18 55 29 64 27C73 25 81 17 89 19C96 21 94 27 104 25C114 23 125 18 138 20"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OtherCompletedPreviewModal({
  item,
  onClose,
}: OtherCompletedPreviewModalProps) {
  if (!item) {
    return null;
  }

  const gridColsClass =
    item.signers.length === 1
      ? "grid-cols-1 max-w-[200px] mx-auto"
      : item.signers.length === 2
        ? "grid-cols-2"
        : item.signers.length === 3
          ? "grid-cols-3"
          : "grid-cols-2 sm:grid-cols-4";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="other-completed-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <div className="max-h-[90vh] w-full max-w-[720px] overflow-hidden rounded-2xl border border-[#DEE2E6] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF1F4] px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                id="other-completed-view-title"
                className="text-[16px] font-bold tracking-tight text-slate-900"
              >
                {item.documentName}
              </h3>
              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                {item.status}
              </span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-[#505358]">
              {item.documentNumber} • {item.revision} • Completed on{" "}
              {item.completedDate}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close completed document preview"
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

        <div className="max-h-[calc(90vh-140px)] space-y-5 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 rounded-xl border border-[#E5E9F0] bg-[#FAFBFD] p-4 text-[12.5px] sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Document Type
              </p>
              <p className="mt-0.5 font-semibold text-slate-800">
                {item.documentTypeLabel}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Requestor
              </p>
              <p className="mt-0.5 font-semibold text-slate-800">
                {item.requestor}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Final Approver
              </p>
              <p className="mt-0.5 font-semibold text-slate-800">
                {item.currentApprover}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Department
              </p>
              <p className="mt-0.5 text-[#505358]">{item.department}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Related Project
              </p>
              <p className="mt-0.5 text-[#505358]">{item.relatedProject}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-400 uppercase">
                Submitted Date
              </p>
              <p className="mt-0.5 text-[#505358]">{item.submittedDate}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#DEE2E6] bg-white p-5">
            <p className="text-[11px] font-semibold tracking-wider text-[#003EFF] uppercase">
              Signed Document Preview
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-[#505358]">
              {item.description}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className={`grid gap-4 ${gridColsClass}`}>
                {item.signers.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-col items-center rounded-lg border border-slate-200/80 bg-[#FAFBFD] px-3 py-3 text-center"
                  >
                    <p className="text-[11px] font-semibold text-slate-800">
                      {slot.roleTitle}
                    </p>
                    <div className="my-1.5 flex h-11 items-center justify-center">
                      <CompletedSignatureInkSvg />
                    </div>
                    <p className="text-[11px] font-medium text-[#505358]">
                      {slot.signerName}
                    </p>
                    {slot.signedDate ? (
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        {slot.signedDate}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-[#EEF1F4] bg-[#FAFBFD] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[#D0D7DE] bg-white px-4 text-[13px] font-medium text-[#505358] transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
