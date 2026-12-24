"use client";

import * as React from "react";
import { DocumentFormatIcon } from "@/components/ui/DocumentFormatIcon";
import {
  DOCUMENT_TYPE_CONFIGS,
  type DocumentTypeKey,
} from "@/features/requestor/upload-document/constants";

export type ApproverReviewFormat = "docx" | "pdf";

export interface ApproverFormatPreviewFrameProps {
  documentType: DocumentTypeKey;
  documentNumber: string;
  documentName: string;
  revision: string;
  submittedDate: string;
  requestor: string;
  department: string;
  relatedProject: string;
  description: string;
  statusLabel: string;
  format: ApproverReviewFormat;
  onFormatChange: (format: ApproverReviewFormat) => void;
}

export function ApproverFormatPreviewFrame({
  documentType,
  documentNumber,
  documentName,
  revision,
  submittedDate,
  requestor,
  department,
  relatedProject,
  description,
  statusLabel,
  format,
  onFormatChange,
}: ApproverFormatPreviewFrameProps) {
  const fileSlug = documentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const fileName = `${fileSlug}_${revision}.${format}`;
  const typeLabel = DOCUMENT_TYPE_CONFIGS[documentType].label;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] font-semibold text-slate-800">
          Review Version
        </p>

        <div
          role="tablist"
          aria-label="Document review version"
          className="inline-flex items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={format === "docx"}
            onClick={() => onFormatChange("docx")}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 text-[12px] font-semibold transition-colors ${
              format === "docx"
                ? "border-[#003EFF] bg-[#003EFF] text-white"
                : "border-slate-300 bg-white text-[#505358] hover:border-[#003EFF]/40 hover:bg-slate-50"
            }`}
          >
            <DocumentFormatIcon format="docx" className="h-4 w-4" />
            <span>Word (.docx)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={format === "pdf"}
            onClick={() => onFormatChange("pdf")}
            className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 text-[12px] font-semibold transition-colors ${
              format === "pdf"
                ? "border-[#D9383A] bg-[#D9383A] text-white"
                : "border-slate-300 bg-white text-[#505358] hover:border-rose-300 hover:bg-slate-50"
            }`}
          >
            <DocumentFormatIcon format="pdf" className="h-4 w-4" />
            <span>PDF (.pdf)</span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-300">
        {format === "docx" ? (
          <div className="border-b border-slate-300 bg-[#F8FAFC]">
            <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 px-3 py-1.5 text-[11px] font-medium text-[#505358]">
              <span>File</span>
              <span className="border-b-2 border-[#003EFF] pb-0.5 text-[#003EFF]">
                Home
              </span>
              <span>Insert</span>
              <span>View</span>
              <span>Help</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 px-3 py-1.5 text-[11px] text-[#505358]">
              <span className="rounded border border-slate-300 bg-white px-2 py-0.5">
                Calibri
              </span>
              <span className="rounded border border-slate-300 bg-white px-2 py-0.5">
                11
              </span>
              <span className="mx-1 h-3.5 w-px bg-slate-300" />
              <span className="font-bold text-slate-700">B</span>
              <span className="italic text-slate-700">I</span>
              <span className="underline text-slate-700">U</span>
              <span className="mx-1 h-3.5 w-px bg-slate-300" />
              <span className="truncate text-[10.5px] font-medium text-[#003EFF]">
                {fileName}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-700 px-3.5 py-2 text-[11.5px] text-slate-100">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#D9383A] px-1.5 py-0.5 text-[10px] font-bold text-white">
                PDF
              </span>
              <span className="truncate font-medium">{fileName}</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-300">
              <span>Page 1 / 1</span>
              <span className="rounded bg-slate-600 px-2 py-0.5">100%</span>
            </div>
          </div>
        )}

        <div
          className={`max-h-[260px] overflow-y-auto p-4 ${
            format === "docx" ? "bg-[#EEF1F5]" : "bg-slate-200/85"
          }`}
        >
          <div className="mx-auto max-w-[520px] border border-slate-300 bg-white px-5 py-6">
            <div className="text-center">
              <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Seatrium Internal Service System •{" "}
                {format === "docx" ? "Editable Word Preview" : "Controlled PDF Preview"}
              </p>
              <h4 className="mt-2.5 text-[15px] font-bold tracking-tight text-[#003EFF]">
                {documentName}
              </h4>
              <p className="mt-1 text-[13px] font-bold text-[#003EFF]">
                {documentNumber}
              </p>
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-left text-[12px] leading-relaxed text-[#505358]">
              <div>
                <p className="font-bold text-slate-900">1. Document Purpose</p>
                <p className="mt-0.5">
                  {description ||
                    `This ${typeLabel} document (${documentNumber}) defines operational standards for ${relatedProject}.`}
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-900">
                  2. Scope &amp; Control Info
                </p>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-4">
                  <li>
                    Department: <strong>{department}</strong> | Project:{" "}
                    <strong>{relatedProject}</strong>
                  </li>
                  <li>
                    Revision: <strong>{revision}</strong> | Submitted:{" "}
                    <strong>{submittedDate}</strong> by{" "}
                    <strong>{requestor}</strong>
                  </li>
                  <li>
                    Status: <strong>{statusLabel}</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
