"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { DocumentFormatIcon } from "@/components/ui/DocumentFormatIcon";
import { DOCUMENT_TYPE_CONFIGS } from "@/features/requestor/upload-document/constants";
import type { ApproverReviewFormat } from "../components/ApproverFormatPreviewFrame";
import type {
  ApproverDocumentReviewRecord,
  ApproverReviewOverallStatus,
  ApproverSequentialStage,
} from "./documentReviewData";

export interface ApproverDocumentPreviewCardProps {
  record: ApproverDocumentReviewRecord;
  stages: ApproverSequentialStage[];
  overallStatus: ApproverReviewOverallStatus;
  onOpenReviewModal: () => void;
}

export function ApproverDocumentPreviewCard({
  record,
  stages,
  overallStatus,
  onOpenReviewModal,
}: ApproverDocumentPreviewCardProps) {
  const [format, setFormat] = React.useState<ApproverReviewFormat>("docx");
  const isOtherDocument = record.documentType === "other-documents";
  const activeFormat: ApproverReviewFormat = isOtherDocument ? "docx" : format;

  const fileSlug = record.documentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const fileName = `${fileSlug}_${record.revision}.${activeFormat}`;
  const typeLabel = DOCUMENT_TYPE_CONFIGS[record.documentType].label;

  const signOffRows =
    record.documentType === "other-documents"
      ? stages
      : stages.filter((stage) => stage.includeInDocument);

  return (
    <Card className="p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[#003EFF]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <circle cx="11.5" cy="14.5" r="2.5" />
            <path d="M13.3 16.3 15 18" />
          </svg>
          <h2 className="text-[15px] font-semibold tracking-tight">
            Document Preview
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isOtherDocument ? (
            <div
              role="tablist"
              aria-label="Preview format"
              className="inline-flex items-center gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeFormat === "docx"}
                onClick={() => setFormat("docx")}
                className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-[5px] border px-2.5 text-[11.5px] font-semibold transition-colors ${
                  activeFormat === "docx"
                    ? "border-[#003EFF] bg-[#003EFF] text-white"
                    : "border-slate-300 bg-white text-[#505358] hover:border-[#003EFF]/40 hover:bg-slate-50"
                }`}
              >
                <DocumentFormatIcon format="docx" className="h-3.5 w-3.5" />
                <span>Word</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFormat === "pdf"}
                onClick={() => setFormat("pdf")}
                className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-[5px] border px-2.5 text-[11.5px] font-semibold transition-colors ${
                  activeFormat === "pdf"
                    ? "border-[#D9383A] bg-[#D9383A] text-white"
                    : "border-slate-300 bg-white text-[#505358] hover:border-rose-300 hover:bg-slate-50"
                }`}
              >
                <DocumentFormatIcon format="pdf" className="h-3.5 w-3.5" />
                <span>PDF</span>
              </button>
            </div>
          ) : null}

          <button
            type="button"
            onClick={onOpenReviewModal}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#003EFF] transition-colors hover:text-[#0033D6] hover:underline"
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
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Review Document
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-300">
        {activeFormat === "docx" ? (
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

            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-3 py-1.5 text-[11px] text-[#505358]">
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
              <span className="font-semibold text-[#003EFF]">A</span>
              <span className="mx-1 h-3.5 w-px bg-slate-300" />
              <span className="truncate text-[10.5px] text-slate-400">
                {fileName}
              </span>
            </div>

            <div className="flex items-center justify-between bg-white px-6 py-0.5 text-[9px] text-slate-400">
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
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
          className={`max-h-[540px] overflow-y-auto p-4 sm:p-6 ${
            activeFormat === "docx" ? "bg-[#EEF1F5]" : "bg-slate-200/85"
          }`}
        >
          <div className="mx-auto max-w-[560px] border border-slate-300 bg-white px-6 py-8 sm:px-9 sm:py-10">
            <div className="text-center">
              <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Seatrium Internal Service System
              </p>
              <h3 className="mt-4 text-[18px] font-bold tracking-tight text-[#003EFF] sm:text-[20px]">
                {record.documentName}
              </h3>
              <p className="mt-2 text-[16px] font-bold tracking-tight text-[#003EFF]">
                {record.documentNumber}
              </p>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse border border-slate-400 text-center text-[11px]">
                <thead>
                  <tr className="bg-[#003EFF] text-white">
                    <th className="border border-slate-400 px-2.5 py-1.5 font-medium">
                      Authority
                    </th>
                    <th className="border border-slate-400 px-2.5 py-1.5 font-medium">
                      Name
                    </th>
                    <th className="border border-slate-400 px-2.5 py-1.5 font-medium">
                      Signature
                    </th>
                    <th className="border border-slate-400 px-2.5 py-1.5 font-medium">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {signOffRows.map((row) => (
                    <tr key={row.id} className="text-[#505358]">
                      <td className="border border-slate-400 px-2.5 py-2 font-medium text-slate-800">
                        {row.authority}
                      </td>
                      <td className="border border-slate-400 px-2.5 py-2">
                        {row.approverName}
                      </td>
                      <td className="border border-slate-400 px-2.5 py-2">
                        {row.signatureText ? (
                          <span className="font-serif text-[13px] font-semibold italic text-[#003EFF]">
                            {row.signatureText}
                          </span>
                        ) : (
                          ""
                        )}
                      </td>
                      <td className="border border-slate-400 px-2.5 py-2 whitespace-nowrap">
                        {row.dateTime === "—" ? "" : row.dateTime.split(" ")[0]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-left text-[12px] leading-relaxed text-[#505358]">
              <div>
                <h4 className="font-bold text-slate-900">
                  1. Document Purpose
                </h4>
                <p className="mt-1">
                  {record.description ||
                    `This ${typeLabel} document (${record.documentNumber}) defines operational standards and governance for ${record.relatedProject}.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900">
                  2. Scope &amp; Applicability
                </h4>
                <p className="mt-1">
                  Applicable to the {record.department} department under the{" "}
                  {record.relatedProject} initiative. All submitted updates must
                  maintain revision traceability and follow internal approval
                  policies.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900">
                  3. Document Control Summary
                </h4>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  <li>
                    Document Category: <strong>{typeLabel}</strong>
                  </li>
                  <li>
                    Current Revision: <strong>{record.revision}</strong>
                  </li>
                  <li>
                    Submitted By: <strong>{record.uploadedBy}</strong> on{" "}
                    <strong>{record.uploadedDate}</strong>
                  </li>
                  <li>
                    Current Status: <strong>{overallStatus}</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
