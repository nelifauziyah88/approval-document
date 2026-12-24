"use client";

import * as React from "react";
import type {
  AdminDocumentActivityItem,
  DocumentActivityStatus,
} from "./documentActivityData";

export interface DocumentActivityTableProps {
  items: AdminDocumentActivityItem[];
  startIndex: number;
  selectedId: string | null;
  onViewDetail: (item: AdminDocumentActivityItem) => void;
}

const STATUS_BADGE_STYLE: Record<DocumentActivityStatus, string> = {
  Pending: "border-amber-200 bg-amber-50 text-amber-700",
  "In Approval": "border-blue-200 bg-[#EFF4FF] text-[#003EFF]",
  Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-rose-200 bg-rose-50 text-rose-700",
};

export function DocumentActivityTable({
  items,
  startIndex,
  selectedId,
  onViewDetail,
}: DocumentActivityTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
      <table className="w-full min-w-[880px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
        <thead>
          <tr className="bg-[#F0EFEF] text-[11.5px] font-semibold tracking-wide text-slate-900 uppercase">
            <th className="w-14 border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              No.
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Requestor
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Document Type
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Activity
            </th>
            <th className="w-32 border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Status
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Date &amp; Time
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Remarks
            </th>
            <th className="w-20 border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="text-[12.5px] text-[#505358]">
          {items.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="border border-[#DEE2E6] px-4 py-10 text-center text-[13px] text-[#505358]"
              >
                No document activity matches your search or filter criteria.
              </td>
            </tr>
          ) : (
            items.map((item, index) => {
              const isSelected = selectedId === item.id;

              return (
                <tr
                  key={item.id}
                  className={`transition-colors ${
                    isSelected ? "bg-blue-50/45" : "hover:bg-slate-50/75"
                  }`}
                >
                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-center tabular-nums">
                    {startIndex + index + 1}
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3">
                    <p className="font-semibold text-slate-900">
                      {item.requestor}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {item.documentNumber}
                    </p>
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11.5px] font-medium text-[#505358]">
                      {item.documentType}
                    </span>
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 font-medium whitespace-nowrap text-slate-800">
                    {item.activity}
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_BADGE_STYLE[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-[12px] whitespace-nowrap text-[#505358] tabular-nums">
                    {item.dateTimeLabel}
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-[#505358]">
                    <p className="line-clamp-2 max-w-[240px]">{item.remarks}</p>
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onViewDetail(item)}
                      title={`View activity detail for ${item.documentTitle}`}
                      aria-label={`View activity detail for ${item.documentTitle}`}
                      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40 ${
                        isSelected
                          ? "border-[#003EFF] bg-[#EFF4FF] text-[#003EFF]"
                          : "border-slate-200 bg-white text-[#003EFF] hover:border-blue-300 hover:bg-blue-50/70"
                      }`}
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
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
