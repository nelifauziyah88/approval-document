"use client";

import * as React from "react";
import { DocumentFormatIcon } from "@/components/ui/DocumentFormatIcon";
import { DOCUMENT_TYPE_CONFIGS } from "../upload-document/constants";
import type { RejectedDocumentItem } from "./rejectedDocumentsData";

export type RejectedPreviewFormat = "docx" | "pdf";

export interface RejectedDocumentPreviewCardProps {
  item: RejectedDocumentItem;
}

export function RejectedDocumentPreviewCard({
  item,
}: RejectedDocumentPreviewCardProps) {
  const [format, setFormat] = React.useState<RejectedPreviewFormat>("docx");
  const [showComment, setShowComment] = React.useState(true);

  const fileSlug = item.documentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const fileName = `${fileSlug}_${item.revision}.${format}`;
  const typeLabel = DOCUMENT_TYPE_CONFIGS[item.documentType].label;
  const reviewerInitial = item.rejectedBy.trim().charAt(0).toUpperCase() || "A";

  const commentToggleButton = (
    <button
      type="button"
      onClick={() => setShowComment((prev) => !prev)}
      aria-pressed={showComment}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-white/15 px-2.5 py-1 text-[12px] font-semibold text-white transition-colors hover:bg-white/25"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      Comment
    </button>
  );

  const documentSheet = (
    <div className="mx-auto w-full max-w-[560px] border border-slate-300 bg-white px-7 py-9 shadow-2xs sm:px-10 sm:py-11">
      <div className="text-center">
        <div className="mx-auto inline-block rounded-xs bg-[#FFD43B]/80 px-10 py-1">
          <h3 className="text-[19px] font-bold tracking-tight text-[#003EFF] sm:text-[21px]">
            {item.documentName}
          </h3>
        </div>
        <p className="mt-2.5 text-[17px] font-bold tracking-tight text-[#003EFF]">
          {item.documentNumber}
        </p>
      </div>

      <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-left text-[12.5px] leading-relaxed text-[#505358]">
        <div>
          <h4 className="font-bold text-slate-900">1. Document Purpose</h4>
          <p className="mt-1">
            {item.description ||
              `This ${typeLabel} document (${item.documentNumber}) outlines standard procedures for ${item.relatedProject}.`}
          </p>
        </div>

        <div>
          <h4 className="font-bold text-slate-900">
            2. Scope &amp; Applicability
          </h4>
          <p className="mt-1">
            Applicable to the {item.department} department under the{" "}
            {item.relatedProject} initiative. All revisions require compliance
            with internal document control standards.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-slate-900">
            3. Document Control Summary
          </h4>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>
              Category: <strong>{typeLabel}</strong>
            </li>
            <li>
              Revision: <strong>{item.revision}</strong>
            </li>
            <li>
              Submitted By: <strong>{item.requestor}</strong> on{" "}
              <strong>{item.submittedDate}</strong>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <section aria-label="Document Preview" className="mt-5">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded border border-slate-300 bg-white px-3 py-1 text-[12.5px] font-semibold text-slate-900">
          Document Preview
        </span>

        <div
          role="tablist"
          aria-label="Preview format"
          className="inline-flex rounded-md border border-slate-300 bg-slate-100 p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={format === "docx"}
            onClick={() => setFormat("docx")}
            className={`cursor-pointer rounded px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
              format === "docx"
                ? "bg-[#003EFF] text-white"
                : "text-[#505358] hover:text-slate-900"
            }`}
          >
            DOCX
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === "pdf"}
            onClick={() => setFormat("pdf")}
            className={`cursor-pointer rounded px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
              format === "pdf"
                ? "bg-[#D9383A] text-white"
                : "text-[#505358] hover:text-slate-900"
            }`}
          >
            PDF
          </button>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-2">
        <DocumentFormatIcon format={format} />
        <span
          className={`text-[13px] font-semibold ${
            format === "docx" ? "text-[#003EFF]" : "text-[#D9383A]"
          }`}
        >
          {fileName}
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
        {format === "docx" ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#003EFF] px-4 py-2 text-white">
              <div className="flex flex-wrap items-center gap-5 text-[12px] font-medium">
                <span className="cursor-default opacity-90">File</span>
                <span className="cursor-default border-b-2 border-white pb-0.5 font-semibold">
                  Home
                </span>
                <span className="cursor-default opacity-90">Insert</span>
                <span className="cursor-default opacity-90">View</span>
                <span className="cursor-default opacity-90">Help</span>
              </div>

              {commentToggleButton}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-b border-slate-300 bg-[#F8FAFC] px-4 py-2 text-[12px] text-[#505358]">
              <div className="flex items-center gap-1.5 text-[#505358]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect x="8" y="2" width="8" height="4" rx="1" />
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                </svg>
                <span className="text-[11px] font-medium">Paste</span>
              </div>

              <span className="h-5 w-px bg-slate-300" />

              <span className="inline-flex items-center gap-2 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11.5px]">
                Calibri
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-slate-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2 py-1 text-[11.5px]">
                11
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5 text-slate-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>

              <span className="h-5 w-px bg-slate-300" />

              <div className="flex items-center gap-3 px-1 text-[12.5px]">
                <span className="font-bold text-slate-800">B</span>
                <span className="font-serif italic text-slate-800">I</span>
                <span className="underline text-slate-800">U</span>
                <span className="rounded bg-[#FFD43B]/80 px-1.5 py-0.5 text-[11px] font-semibold text-slate-900">
                  ab
                </span>
                <span className="border-b-2 border-red-600 px-0.5 font-semibold text-slate-800">
                  A
                </span>
              </div>

              <span className="h-5 w-px bg-slate-300" />

              <div className="hidden items-center gap-2 sm:flex">
                <span className="rounded bg-slate-200 px-1.5 py-1 text-slate-700">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path d="M3 6h18M3 12h14M3 18h18" />
                  </svg>
                </span>
                <span className="px-1.5 py-1 text-slate-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path d="M3 6h18M6 12h12M3 18h18" />
                  </svg>
                </span>
                <span className="px-1.5 py-1 text-slate-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5"
                  >
                    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-700 px-4 py-2 text-[12px] text-slate-100">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#D9383A] px-1.5 py-0.5 text-[10px] font-bold text-white">
                PDF
              </span>
              <span className="truncate font-medium">{fileName}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] text-slate-300">Page 1 / 1</span>
              <span className="rounded bg-slate-600 px-2 py-0.5 text-[11px] text-slate-100">
                100%
              </span>
              {commentToggleButton}
            </div>
          </div>
        )}

        <div
          className={`relative flex max-h-[520px] overflow-y-auto ${
            format === "docx" ? "bg-[#E5E7EB]" : "bg-slate-200/85"
          }`}
        >
          {format === "docx" ? (
            <div
              aria-hidden="true"
              className="hidden w-7 shrink-0 flex-col items-center border-r border-slate-300 bg-[#F1F5F9] py-10 sm:flex"
            >
              <div className="flex h-full w-2.5 flex-col justify-between rounded-full border border-slate-300 bg-white py-2">
                {Array.from({ length: 14 }).map((_, index) => (
                  <span key={index} className="mx-auto h-px w-1.5 bg-slate-400" />
                ))}
              </div>
            </div>
          ) : null}

          <div className="min-w-0 flex-1 p-4 sm:p-6">
            {format === "docx" ? (
              <div
                aria-hidden="true"
                className="mx-auto mb-3 hidden h-3 max-w-[540px] items-center justify-between rounded-full border border-slate-300 bg-white px-3 sm:flex"
              >
                {Array.from({ length: 24 }).map((_, index) => (
                  <span key={index} className="h-1.5 w-px bg-slate-400" />
                ))}
              </div>
            ) : null}

            <div
              className={`mx-auto grid max-w-[900px] grid-cols-1 items-start gap-5 ${
                showComment ? "lg:grid-cols-[1fr_240px]" : ""
              }`}
            >
              {documentSheet}

              {showComment ? (
                <aside
                  aria-label="Reviewer comment"
                  className="w-full rounded-md border border-slate-300 bg-white p-3.5 shadow-xs lg:mt-10"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[12px] font-semibold text-[#505358]">
                      {reviewerInitial}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold text-slate-900">
                        {item.rejectedBy}
                      </p>
                      <p className="text-[10.5px] text-[#505358]">
                        {item.rejectedDate} 10:24
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-[12px] leading-relaxed text-[#505358]">
                    {item.rejectionReason}
                  </p>
                </aside>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
