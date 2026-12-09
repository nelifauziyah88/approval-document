"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import type { SubmissionItem } from "../my-submission/mySubmissionData";
import { DOCUMENT_TYPE_CONFIGS } from "../upload-document/constants";
import type { SequentialApprovalStage } from "./documentDetailData";

export type PreviewFormat = "docx" | "pdf";

export interface DocumentPreviewCardProps {
  submission: SubmissionItem;
  sequentialStages: SequentialApprovalStage[];
  otherApprovers: SequentialApprovalStage[];
}

export function DocumentPreviewCard({
  submission,
  sequentialStages,
  otherApprovers,
}: DocumentPreviewCardProps) {
  const [format, setFormat] = React.useState<PreviewFormat>("docx");

  const fileSlug = submission.documentName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  const fileName = `${fileSlug}_${submission.revision}.${format}`;
  const typeLabel = DOCUMENT_TYPE_CONFIGS[submission.documentType].label;

  const signOffRows =
    submission.documentType === "other-documents"
      ? otherApprovers.map((approver) => ({
          id: approver.id,
          authority: approver.authority,
          name: approver.approverName,
          signatureText: approver.signatureText,
          date: approver.date,
        }))
      : sequentialStages
          .filter((stage) => stage.includeInDocument)
          .map((stage) => ({
            id: stage.id,
            authority: stage.authority,
            name: stage.approverName,
            signatureText: stage.signatureText,
            date: stage.date,
          }));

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
                ? "bg-[#2B579A] text-white"
                : "text-slate-600 hover:text-slate-900"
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
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            PDF
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-300">
        {format === "docx" ? (
          <div className="border-b border-slate-300 bg-[#F8FAFC]">
            <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 px-3 py-1.5 text-[11px] font-medium text-slate-600">
              <span>File</span>
              <span className="border-b-2 border-[#2B579A] pb-0.5 text-[#2B579A]">
                Home
              </span>
              <span>Insert</span>
              <span>View</span>
              <span>Help</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-3 py-1.5 text-[11px] text-slate-600">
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
              <span className="text-[10.5px] text-slate-400">{fileName}</span>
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
          className={`max-h-[480px] overflow-y-auto p-4 sm:p-6 ${
            format === "docx" ? "bg-[#EEF1F5]" : "bg-slate-200/85"
          }`}
        >
          <div className="mx-auto max-w-[580px] border border-slate-300 bg-white px-6 py-8 sm:px-9 sm:py-10">
            <div className="text-center">
              <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Seatrium Internal Service System
              </p>
              <h3 className="mt-4 text-[18px] font-bold tracking-tight text-[#003EFF] sm:text-[20px]">
                {submission.documentName}
              </h3>
              <p className="mt-2 text-[16px] font-bold tracking-tight text-[#003EFF]">
                {submission.documentNumber}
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
                    <tr key={row.id} className="text-slate-800">
                      <td className="border border-slate-400 px-2.5 py-2 font-medium">
                        {row.authority}
                      </td>
                      <td className="border border-slate-400 px-2.5 py-2">
                        {row.name}
                      </td>
                      <td className="border border-slate-400 px-2.5 py-2">
                        {row.signatureText ? (
                          <span className="font-serif text-[13px] italic font-semibold text-[#003EFF]">
                            {row.signatureText}
                          </span>
                        ) : (
                          ""
                        )}
                      </td>
                      <td className="border border-slate-400 px-2.5 py-2 whitespace-nowrap">
                        {row.date === "—" ? "" : row.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-left text-[12px] leading-relaxed text-slate-700">
              <div>
                <h4 className="font-bold text-slate-900">
                  1. Document Purpose
                </h4>
                <p className="mt-1">
                  {submission.description ||
                    `This ${typeLabel} document (${submission.documentNumber}) defines operational standards and governance for ${submission.relatedProject}.`}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900">
                  2. Scope & Applicability
                </h4>
                <p className="mt-1">
                  Applicable to the {submission.department} department under the{" "}
                  {submission.relatedProject} initiative. All submitted updates
                  must maintain revision traceability and follow internal
                  approval policies.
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
                    Current Revision: <strong>{submission.revision}</strong>
                  </li>
                  <li>
                    Submitted By: <strong>{submission.requestor}</strong> on{" "}
                    <strong>{submission.submittedDate}</strong>
                  </li>
                  <li>
                    Current Status: <strong>{submission.status}</strong>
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
