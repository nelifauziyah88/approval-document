"use client";

import * as React from "react";
import {
  formatApproverLabel,
  type AdminApprovalFlowItem,
  type ApprovalFlowStatus,
} from "./approvalFlowData";

export interface ApprovalFlowTableProps {
  items: AdminApprovalFlowItem[];
  startIndex: number;
  editingId: string | null;
  onEdit: (item: AdminApprovalFlowItem) => void;
  onToggleStatus: (item: AdminApprovalFlowItem) => void;
  onDelete: (item: AdminApprovalFlowItem) => void;
}

const STATUS_BADGE_STYLE: Record<ApprovalFlowStatus, string> = {
  Active: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Inactive: "border-slate-200 bg-slate-100 text-slate-600",
};

export function ApprovalFlowTable({
  items,
  startIndex,
  editingId,
  onEdit,
  onToggleStatus,
  onDelete,
}: ApprovalFlowTableProps) {
  const [openMenuId, setOpenMenuId] = React.useState<string | null>(null);
  const tableRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!openMenuId) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        tableRef.current &&
        !tableRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openMenuId]);

  return (
    <div
      ref={tableRef}
      className="overflow-x-auto rounded-lg border border-[#DEE2E6]"
    >
      <table className="w-full min-w-[660px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
        <thead>
          <tr className="bg-[#F0EFEF] text-[11.5px] font-semibold tracking-wide text-slate-900 uppercase">
            <th className="w-16 border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              No.
            </th>
            <th className="w-48 border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Document Type
            </th>
            <th className="border border-[#DEE2E6] px-3.5 py-2.5 text-left font-semibold">
              Approval Sequence
            </th>
            <th className="w-28 border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Status
            </th>
            <th className="w-28 border border-[#DEE2E6] px-3.5 py-2.5 text-center font-semibold">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="text-[12.5px] text-[#505358]">
          {items.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="border border-[#DEE2E6] px-4 py-10 text-center text-[13px] text-[#505358]"
              >
                No approval flow configurations match your search or filter
                criteria.
              </td>
            </tr>
          ) : (
            items.map((item, index) => {
              const rowNumber = String(startIndex + index + 1).padStart(2, "0");
              const isEditing = editingId === item.id;
              const isMenuOpen = openMenuId === item.id;
              const openUpwards = index >= items.length - 2 && items.length > 2;

              return (
                <tr
                  key={item.id}
                  className={`transition-colors ${
                    isEditing ? "bg-blue-50/45" : "hover:bg-slate-50/75"
                  }`}
                >
                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-center font-medium tabular-nums">
                    {rowNumber}
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 font-semibold text-slate-900">
                    {item.documentType}
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#505358]">
                      {item.approvers.map((role, roleIndex) => (
                        <React.Fragment key={`${item.id}-${role}-${roleIndex}`}>
                          <span className="font-medium text-slate-700">
                            {formatApproverLabel(role)}
                          </span>
                          {roleIndex < item.approvers.length - 1 ? (
                            <span
                              aria-hidden="true"
                              className="text-slate-400 select-none"
                            >
                              &rarr;
                            </span>
                          ) : null}
                        </React.Fragment>
                      ))}
                    </div>
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_BADGE_STYLE[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                    <div className="relative inline-flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onEdit(item);
                        }}
                        title={`Edit ${item.documentType} approval flow`}
                        aria-label={`Edit ${item.documentType} approval flow`}
                        className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40 ${
                          isEditing
                            ? "border-[#003EFF] bg-[#EFF4FF] text-[#003EFF]"
                            : "border-slate-200 bg-white text-[#505358] hover:border-blue-300 hover:bg-blue-50/60 hover:text-[#003EFF]"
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
                          className="h-3.5 w-3.5"
                        >
                          <path d="M12 20h9" />
                          <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenuId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        aria-label={`More actions for ${item.documentType}`}
                        aria-expanded={isMenuOpen}
                        aria-haspopup="menu"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-[#505358] transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003EFF]/40"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-3.5 w-3.5"
                        >
                          <circle cx="5" cy="12" r="1.75" />
                          <circle cx="12" cy="12" r="1.75" />
                          <circle cx="19" cy="12" r="1.75" />
                        </svg>
                      </button>

                      {isMenuOpen ? (
                        <div
                          role="menu"
                          className={`absolute right-0 z-30 w-44 rounded-xl border border-slate-200 bg-white p-1.5 text-left shadow-lg ${
                            openUpwards ? "bottom-full mb-1.5" : "top-full mt-1.5"
                          }`}
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenMenuId(null);
                              onToggleStatus(item);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#505358] transition-colors hover:bg-slate-100 hover:text-slate-900"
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
                              <rect x="2" y="7" width="20" height="10" rx="5" />
                              <circle
                                cx={item.status === "Active" ? 8 : 16}
                                cy="12"
                                r="3"
                              />
                            </svg>
                            <span>
                              {item.status === "Active"
                                ? "Set as Inactive"
                                : "Set as Active"}
                            </span>
                          </button>

                          <div className="my-1 border-t border-slate-100" />

                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenMenuId(null);
                              onDelete(item);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-rose-600 transition-colors hover:bg-rose-50"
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
                              <path d="M3 6h18" />
                              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            </svg>
                            <span>Delete</span>
                          </button>
                        </div>
                      ) : null}
                    </div>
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
