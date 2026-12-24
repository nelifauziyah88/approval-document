"use client";

import Link from "next/link";
import * as React from "react";
import type {
  AdminDocumentStatusLabel,
  AdminNewestDocumentItem,
} from "../data/dashboardData";

export interface AdminNewestDocumentCardProps {
  documents: AdminNewestDocumentItem[];
}

const STATUS_PILL_STYLE: Record<AdminDocumentStatusLabel, string> = {
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

export function AdminNewestDocumentCard({
  documents,
}: AdminNewestDocumentCardProps) {
  const [selectedDocument, setSelectedDocument] =
    React.useState<AdminNewestDocumentItem | null>(null);

  React.useEffect(() => {
    if (!selectedDocument) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDocument(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedDocument]);

  return (
    <>
      <section
        aria-label="Newest documents"
        className="flex h-full flex-col rounded-xl border border-slate-200/85 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-[16px] font-bold text-slate-900">
              Newest Document
            </h2>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[11px] font-semibold text-[#505358]">
              {documents.length}
            </span>
          </div>

          <Link
            href="/admin/document-activity"
            className="shrink-0 cursor-pointer text-[12.5px] font-medium text-[#003EFF] transition-colors hover:text-[#0033D6] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
          >
            See all &rarr;
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-[#DEE2E6]">
          <table className="w-full min-w-[700px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
            <thead>
              <tr className="bg-[#F0EFEF] text-[12px] font-semibold text-slate-900">
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                  No.
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-left font-semibold">
                  Document No.
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-left font-semibold">
                  Document Title
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-left font-semibold">
                  Document Type
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                  Status
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-left font-semibold">
                  Upload Date
                </th>
                <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="text-[12.5px] text-[#505358]">
              {documents.map((doc) => (
                <tr
                  key={doc.id}
                  className="transition-colors hover:bg-slate-50/75"
                >
                  <td className="border border-[#DEE2E6] px-3 py-3 text-center tabular-nums">
                    {doc.no}
                  </td>
                  <td className="border border-[#DEE2E6] px-3 py-3 font-medium whitespace-nowrap text-slate-700">
                    {doc.documentNumber}
                  </td>
                  <td className="border border-[#DEE2E6] px-3 py-3 font-semibold text-slate-900">
                    {doc.documentTitle}
                  </td>
                  <td className="border border-[#DEE2E6] px-3 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11.5px] font-medium text-[#505358]">
                      {doc.documentType}
                    </span>
                  </td>
                  <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_PILL_STYLE[doc.status]}`}
                    >
                      {doc.status}
                    </span>
                  </td>
                  <td className="border border-[#DEE2E6] px-3 py-3 text-[12px] whitespace-nowrap text-[#505358] tabular-nums">
                    {doc.uploadDate}
                  </td>
                  <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setSelectedDocument(doc)}
                      title={`View ${doc.documentTitle}`}
                      aria-label={`View ${doc.documentTitle}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-[#505358] transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-[#003EFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selectedDocument ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-doc-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          onClick={() => setSelectedDocument(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#003EFF] uppercase">
                  Document Summary
                </p>
                <h3
                  id="admin-doc-preview-title"
                  className="mt-0.5 text-[16px] font-bold text-slate-900"
                >
                  {selectedDocument.documentTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDocument(null)}
                aria-label="Close document summary"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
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

            <dl className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#505358]">Document No.</dt>
                <dd className="font-semibold text-slate-900">
                  {selectedDocument.documentNumber}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#505358]">Document Type</dt>
                <dd className="font-medium text-slate-900">
                  {selectedDocument.documentType}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#505358]">Status</dt>
                <dd>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_PILL_STYLE[selectedDocument.status]}`}
                  >
                    {selectedDocument.status}
                  </span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#505358]">Requestor</dt>
                <dd className="font-medium text-slate-900">
                  {selectedDocument.requestor} ({selectedDocument.department})
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#505358]">Current Approver</dt>
                <dd className="font-medium text-slate-900">
                  {selectedDocument.currentApprover}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#505358]">Upload Date</dt>
                <dd className="font-medium text-slate-900 tabular-nums">
                  {selectedDocument.uploadDate}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setSelectedDocument(null)}
                className="cursor-pointer rounded-lg bg-[#003EFF] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#0033D6]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
