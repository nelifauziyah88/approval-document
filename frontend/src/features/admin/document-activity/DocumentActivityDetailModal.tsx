"use client";

import * as React from "react";
import type {
  AdminDocumentActivityItem,
  DocumentActivityStatus,
  DocumentActivityTimelineStep,
} from "./documentActivityData";

export interface DocumentActivityDetailModalProps {
  item: AdminDocumentActivityItem;
  onClose: () => void;
}

const STATUS_BADGE_STYLE: Record<DocumentActivityStatus, string> = {
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  "In Approval": "border-blue-200 bg-[#EFF4FF] text-[#003EFF]",
  Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

const TIMELINE_DOT_STYLE: Record<DocumentActivityTimelineStep["tone"], string> =
  {
    blue: "bg-[#003EFF] ring-[#003EFF]/20",
    amber: "bg-[#F7CC46] ring-[#F7CC46]/25",
    green: "bg-[#22C585] ring-[#22C585]/20",
    red: "bg-[#F16262] ring-[#F16262]/20",
  };

export function DocumentActivityDetailModal({
  item,
  onClose,
}: DocumentActivityDetailModalProps) {
  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-detail-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-[560px] flex-col rounded-xl border border-slate-200 bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-6 pt-5 pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-[#003EFF] uppercase">
                Activity Detail
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_BADGE_STYLE[item.status]}`}
              >
                {item.status}
              </span>
            </div>
            <h2
              id="activity-detail-modal-title"
              className="mt-1 truncate text-[17px] font-bold text-slate-900"
            >
              {item.documentTitle}
            </h2>
            <p className="mt-0.5 text-[12px] font-medium text-[#505358]">
              {item.documentNumber} &middot; {item.revision}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close activity detail modal"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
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

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Document Metadata Summary */}
          <dl className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFF] p-4 text-[12.5px] sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-medium text-[#505358]/80 uppercase">
                Requestor
              </dt>
              <dd className="mt-0.5 font-semibold text-slate-900">
                {item.requestor} ({item.department})
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium text-[#505358]/80 uppercase">
                Document Type
              </dt>
              <dd className="mt-0.5 font-semibold text-slate-900">
                {item.documentType}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium text-[#505358]/80 uppercase">
                Handled By
              </dt>
              <dd className="mt-0.5 font-semibold text-slate-900">
                {item.handledBy}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-medium text-[#505358]/80 uppercase">
                Latest Update
              </dt>
              <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                {item.dateTimeLabel}
              </dd>
            </div>

            <div className="sm:col-span-2">
              <dt className="text-[11px] font-medium text-[#505358]/80 uppercase">
                Remarks
              </dt>
              <dd className="mt-0.5 font-medium text-slate-800">
                {item.remarks}
              </dd>
            </div>
          </dl>

          {/* Activity History Timeline */}
          <div>
            <h3 className="text-[13px] font-bold text-slate-900">
              Document Activity Timeline
            </h3>
            <p className="mt-0.5 text-[12px] text-[#505358]">
              Chronological audit log for this document.
            </p>

            <ol className="relative mt-3.5 space-y-3 before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-[1.5px] before:bg-slate-200">
              {item.timeline.map((step) => (
                <li
                  key={step.id}
                  className="relative rounded-xl border border-slate-200/75 bg-slate-50/45 py-3 pr-3.5 pl-9"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-4 left-[11px] h-2.5 w-2.5 rounded-full ring-4 ${TIMELINE_DOT_STYLE[step.tone]}`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[12.5px] font-semibold text-slate-900">
                      {step.stage} &middot;{" "}
                      <span className="font-medium text-[#505358]">
                        {step.action}
                      </span>
                    </p>
                    <span className="text-[11px] font-medium text-[#505358] tabular-nums">
                      {step.timestamp}
                    </span>
                  </div>

                  <p className="mt-1 text-[12px] font-medium text-slate-700">
                    Actor: {step.actor}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#505358]">
                    {step.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-100 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9.5 cursor-pointer items-center justify-center rounded-lg bg-[#003EFF] px-5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0033D6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
