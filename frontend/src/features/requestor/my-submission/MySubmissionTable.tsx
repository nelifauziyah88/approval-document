"use client";

import * as React from "react";
import { DocumentFormatIcon } from "@/components/ui/DocumentFormatIcon";
import type { SubmissionItem } from "./mySubmissionData";
import { SubmissionStatusBadge } from "./SubmissionStatusBadge";

export interface MySubmissionTableProps {
  items: SubmissionItem[];
  onViewDetail: (item: SubmissionItem) => void;
  onUpdateDraft: (item: SubmissionItem) => void;
  onDownloadFile: (item: SubmissionItem, format: "docx" | "pdf") => void;
}

export function MySubmissionTable({
  items,
  onViewDetail,
  onUpdateDraft,
  onDownloadFile,
}: MySubmissionTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
      <table className="w-full min-w-[920px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
        <thead>
          <tr className="bg-[#F0EFEF] text-[12.5px] font-semibold text-slate-900">
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Document Number
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Document Name
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Revision
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Submitted Date
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Current Approver
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Requestor
            </th>
            <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
              Status
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="text-[12.5px] text-[#505358]">
          {items.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="border border-[#DEE2E6] px-4 py-8 text-center text-[13px] text-[#505358]"
              >
                No submitted documents match your search criteria.
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/70">
                <td className="border border-[#DEE2E6] px-3.5 py-3 text-center font-medium whitespace-nowrap text-[#505358]">
                  {item.documentNumber}
                </td>
                <td className="border border-[#DEE2E6] px-3.5 py-3 text-center text-[#505358]">
                  {item.documentName}
                </td>
                <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap text-[#505358]">
                  {item.revision}
                </td>
                <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap text-[#505358]">
                  {item.submittedDate}
                </td>
                <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap text-[#505358]">
                  {item.currentApprover}
                </td>
                <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap text-[#505358]">
                  {item.requestor}
                </td>
                <td className="border border-[#DEE2E6] px-3 py-3 text-center">
                  <SubmissionStatusBadge status={item.status} />
                </td>
                <td className="border border-[#DEE2E6] px-3.5 py-3">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewDetail(item)}
                      title="Detail"
                      aria-label={`View detail for ${item.documentName}`}
                      className="inline-flex h-7 w-7 cursor-pointer flex-col items-center justify-center rounded-[5px] border border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF] transition-colors hover:bg-[#003EFF]/20"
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
                        <line x1="8" y1="6" x2="21" y2="6" />
                        <line x1="8" y1="12" x2="21" y2="12" />
                        <line x1="8" y1="18" x2="21" y2="18" />
                        <line x1="3" y1="6" x2="3.01" y2="6" />
                        <line x1="3" y1="12" x2="3.01" y2="12" />
                        <line x1="3" y1="18" x2="3.01" y2="18" />
                      </svg>
                    </button>

                    {item.status === "Draft" ? (
                      <button
                        type="button"
                        onClick={() => onUpdateDraft(item)}
                        title="Update Draft"
                        aria-label={`Update draft ${item.documentName}`}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-amber-200 bg-amber-50 text-amber-700 transition-colors hover:bg-amber-100"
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
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </button>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => onDownloadFile(item, "docx")}
                      title="Download Word (.docx)"
                      aria-label={`Download Word file for ${item.documentName}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-slate-200 bg-white transition-colors hover:border-sky-300 hover:bg-sky-50/60"
                    >
                      <DocumentFormatIcon format="docx" className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDownloadFile(item, "pdf")}
                      title="Download PDF"
                      aria-label={`Download PDF file for ${item.documentName}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-slate-200 bg-white transition-colors hover:border-rose-300 hover:bg-rose-50/60"
                    >
                      <DocumentFormatIcon format="pdf" className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
