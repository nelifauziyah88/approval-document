"use client";

import * as React from "react";
import { DocumentFormatIcon } from "@/components/ui/DocumentFormatIcon";
import type { OtherRejectedDocumentItem } from "./otherRejectedData";

export interface OtherRejectedTableProps {
  items: OtherRejectedDocumentItem[];
  onDownloadFile?: (
    item: OtherRejectedDocumentItem,
    format: "docx" | "pdf"
  ) => void;
}

export function OtherRejectedTable({
  items,
  onDownloadFile,
}: OtherRejectedTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
      <table className="w-full min-w-[1000px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
        <thead>
          <tr className="bg-[#F0EFEF] text-[12.5px] font-semibold text-slate-900">
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Document Type
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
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
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Reject Reason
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
                colSpan={9}
                className="border border-[#DEE2E6] px-4 py-10 text-center text-[13px] text-[#505358]"
              >
                No rejected documents match your search criteria.
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr
                key={item.id}
                className="transition-colors hover:bg-slate-50/75"
              >
                <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                  <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11.5px] font-medium text-[#505358]">
                    {item.documentTypeLabel}
                  </span>
                </td>

                <td className="border border-[#DEE2E6] px-3.5 py-3">
                  <p className="font-semibold text-slate-800">
                    {item.documentName}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-slate-400">
                    {item.documentNumber}
                  </p>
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

                <td className="max-w-[230px] border border-[#DEE2E6] px-3.5 py-3 text-center text-[#505358]">
                  <p className="leading-snug">{item.rejectReason}</p>
                </td>

                <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap text-[#505358]">
                  {item.requestor}
                </td>

                <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap">
                  <span className="inline-flex items-center justify-center rounded-full border border-red-200 bg-[#FEF2F2] px-3 py-0.5 text-[11px] font-medium text-[#B91C1C]">
                    {item.status}
                  </span>
                </td>

                <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={
                        onDownloadFile
                          ? () => onDownloadFile(item, "docx")
                          : undefined
                      }
                      title="Word (.docx)"
                      aria-label={`Word file for ${item.documentName}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] border border-slate-200 bg-white transition-colors hover:border-sky-300 hover:bg-sky-50/60"
                    >
                      <DocumentFormatIcon format="docx" className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={
                        onDownloadFile
                          ? () => onDownloadFile(item, "pdf")
                          : undefined
                      }
                      title="PDF (.pdf)"
                      aria-label={`PDF file for ${item.documentName}`}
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
