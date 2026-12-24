"use client";

import * as React from "react";
import type {
  OtherPendingDocumentItem,
  OtherPendingStatus,
} from "./otherPendingData";

export interface OtherPendingTableProps {
  items: OtherPendingDocumentItem[];
  onApprove: (item: OtherPendingDocumentItem) => void;
  onReview: (item: OtherPendingDocumentItem) => void;
}

const STATUS_BADGE_MAP: Record<OtherPendingStatus, string> = {
  "Pending Approval": "border-amber-200 bg-[#FEF9E7] text-[#B45309]",
  "In Approval": "border-[#003EFF]/25 bg-[#003EFF]/10 text-[#003EFF]",
  Approved: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Rejected: "border-red-200 bg-[#FEF2F2] text-[#B91C1C]",
};

function renderApprovalProgress(item: OtherPendingDocumentItem) {
  if (item.status === "Approved") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {item.totalApprovers}/{item.totalApprovers} Signed
      </span>
    );
  }

  if (item.status === "Rejected") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#B91C1C]">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
        Stopped
      </span>
    );
  }

  if (item.signedCount === 0) {
    return (
      <span className="text-[12px] text-slate-400">
        0/{item.totalApprovers} Signed
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#003EFF]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#003EFF]" />
      {item.signedCount}/{item.totalApprovers} Signed
    </span>
  );
}

export function OtherPendingTable({
  items,
  onApprove,
  onReview,
}: OtherPendingTableProps) {
  const [openMenu, setOpenMenu] = React.useState<{
    item: OtherPendingDocumentItem;
    top: number;
    left: number;
  } | null>(null);

  React.useEffect(() => {
    if (!openMenu) {
      return;
    }

    const handleClose = () => setOpenMenu(null);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };

    window.addEventListener("scroll", handleClose, true);
    window.addEventListener("resize", handleClose);
    document.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("scroll", handleClose, true);
      window.removeEventListener("resize", handleClose);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openMenu]);

  const handleToggleMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    item: OtherPendingDocumentItem
  ) => {
    if (openMenu?.item.id === item.id) {
      setOpenMenu(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    setOpenMenu({
      item,
      top: rect.bottom + 4,
      left: Math.max(8, rect.right - 124),
    });
  };

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-[#DEE2E6]">
        <table className="w-full min-w-[980px] border-collapse text-left [&_tr>*:first-child]:border-l-0 [&_tr>*:last-child]:border-r-0 [&_thead>tr:first-child>*]:border-t-0 [&_tbody>tr:last-child>*]:border-b-0">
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
                Approval Status
              </th>
              <th className="border border-[#DEE2E6] px-3 py-2.5 text-center font-semibold">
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
                  No pending other documents match your search criteria.
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const isOpen = openMenu?.item.id === item.id;

                return (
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

                    <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap">
                      {renderApprovalProgress(item)}
                    </td>

                    <td className="max-w-[180px] border border-[#DEE2E6] px-3 py-3 text-center text-[#505358]">
                      <span
                        title={
                          item.rejectReason !== "-"
                            ? item.rejectReason
                            : undefined
                        }
                        className="block truncate"
                      >
                        {item.rejectReason}
                      </span>
                    </td>

                    <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap text-[#505358]">
                      {item.requestor}
                    </td>

                    <td className="border border-[#DEE2E6] px-3 py-3 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center justify-center rounded-full border px-3 py-0.5 text-[11px] font-medium ${STATUS_BADGE_MAP[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="border border-[#DEE2E6] px-3.5 py-3 text-center whitespace-nowrap">
                      <button
                        type="button"
                        aria-haspopup="menu"
                        aria-expanded={isOpen}
                        onClick={(event) => handleToggleMenu(event, item)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border border-slate-300 bg-white px-3 text-[12px] font-medium text-[#505358] transition-colors hover:border-[#003EFF]/40 hover:bg-slate-50"
                      >
                        <span>Action</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`h-3.5 w-3.5 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path d="m6 9 6 6 6-6" />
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

      {openMenu ? (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenMenu(null)}
            className="fixed inset-0 z-40"
          />
          <div
            role="menu"
            style={{ top: openMenu.top, left: openMenu.left }}
            className="fixed z-50 w-[124px] rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const target = openMenu.item;
                setOpenMenu(null);
                onApprove(target);
              }}
              className="flex w-full cursor-pointer items-center justify-between rounded-md bg-emerald-500 px-2.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-emerald-600"
            >
              <span>Approve</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                const target = openMenu.item;
                setOpenMenu(null);
                onReview(target);
              }}
              className="mt-1 flex w-full cursor-pointer items-center justify-between rounded-md bg-[#F7CC46] px-2.5 py-1.5 text-[12px] font-semibold text-slate-900 transition-colors hover:bg-amber-400"
            >
              <span>Review</span>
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
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}
