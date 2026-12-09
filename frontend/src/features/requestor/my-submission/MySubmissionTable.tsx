"use client";

import * as React from "react";
import type { SubmissionItem } from "./mySubmissionData";
import { SubmissionStatusBadge } from "./SubmissionStatusBadge";

export interface MySubmissionTableProps {
  items: SubmissionItem[];
  onViewDetail: (item: SubmissionItem) => void;
  onUpdateDraft: (item: SubmissionItem) => void;
  onSubmitDraft: (item: SubmissionItem) => void;
  onCancelDraft: (item: SubmissionItem) => void;
  onDownloadFile: (item: SubmissionItem, format: "docx" | "pdf") => void;
}

export function MySubmissionTable({
  items,
  onViewDetail,
  onUpdateDraft,
  onSubmitDraft,
  onCancelDraft,
  onDownloadFile,
}: MySubmissionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[920px] border-collapse text-left">
        <thead>
          <tr className="bg-[#EAF0FA] text-[12.5px] font-medium text-slate-600">
            <th className="rounded-l-md px-3.5 py-2.5 text-center font-medium">
              Document Number
            </th>
            <th className="px-3.5 py-2.5 text-center font-medium">
              Document Name
            </th>
            <th className="px-3 py-2.5 text-center font-medium">Revision</th>
            <th className="px-3 py-2.5 text-center font-medium">
              Submitted Date
            </th>
            <th className="px-3 py-2.5 text-center font-medium">
              Current Approver
            </th>
            <th className="px-3 py-2.5 text-center font-medium">Requestor</th>
            <th className="px-3 py-2.5 text-center font-medium">Status</th>
            <th className="rounded-r-md px-3.5 py-2.5 text-center font-medium">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-200 text-[12.5px] text-slate-800">
          {items.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="px-4 py-8 text-center text-[13px] text-slate-500"
              >
                No submitted documents match your search criteria.
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/70">
                <td className="px-3.5 py-3 text-center font-medium whitespace-nowrap text-slate-800">
                  {item.documentNumber}
                </td>
                <td className="px-3.5 py-3 text-center text-slate-800">
                  {item.documentName}
                </td>
                <td className="px-3 py-3 text-center whitespace-nowrap text-slate-700">
                  {item.revision}
                </td>
                <td className="px-3 py-3 text-center whitespace-nowrap text-slate-700">
                  {item.submittedDate}
                </td>
                <td className="px-3 py-3 text-center whitespace-nowrap text-slate-700">
                  {item.currentApprover}
                </td>
                <td className="px-3 py-3 text-center whitespace-nowrap text-slate-700">
                  {item.requestor}
                </td>
                <td className="px-3 py-3 text-center">
                  <SubmissionStatusBadge status={item.status} />
                </td>
                <td className="px-3.5 py-3">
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
                      <>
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

                        <button
                          type="button"
                          onClick={() => onSubmitDraft(item)}
                          title="Submit Document"
                          aria-label={`Submit draft ${item.documentName}`}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-emerald-200 bg-emerald-50 text-emerald-700 transition-colors hover:bg-emerald-100"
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
                            <path d="m22 2-7 20-4-9-9-4Z" />
                            <path d="M22 2 11 13" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          onClick={() => onCancelDraft(item)}
                          title="Cancel Document"
                          aria-label={`Cancel draft ${item.documentName}`}
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-100"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </button>
                      </>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => onDownloadFile(item, "docx")}
                      title="Download Word (.docx)"
                      aria-label={`Download Word file for ${item.documentName}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-sky-200 bg-sky-50 text-[10px] font-bold text-sky-700 transition-colors hover:bg-sky-100"
                    >
                      W
                    </button>

                    <button
                      type="button"
                      onClick={() => onDownloadFile(item, "pdf")}
                      title="Download PDF"
                      aria-label={`Download PDF file for ${item.documentName}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-rose-200 bg-rose-50 text-[9px] font-bold text-rose-600 transition-colors hover:bg-rose-100"
                    >
                      PDF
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
