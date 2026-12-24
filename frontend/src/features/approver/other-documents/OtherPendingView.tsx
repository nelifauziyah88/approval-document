"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { DocumentListFilters } from "@/features/requestor/components/DocumentListFilters";
import { MySubmissionPagination } from "@/features/requestor/my-submission/MySubmissionPagination";
import { ApproverShell } from "../components/ApproverShell";
import {
  OTHER_PENDING_DOCUMENTS,
  OTHER_PENDING_STATUS_OPTIONS,
  type OtherPendingDocumentItem,
  type OtherPendingFilterValues,
} from "./otherPendingData";
import { OtherPendingReviewModal } from "./OtherPendingReviewModal";
import { OtherPendingTable } from "./OtherPendingTable";

const DEFAULT_FILTERS: OtherPendingFilterValues = {
  department: "",
  relatedProject: "",
  status: "",
};

function OtherPendingContent() {
  const router = useRouter();
  const [itemsState, setItemsState] = React.useState<
    OtherPendingDocumentItem[]
  >(OTHER_PENDING_DOCUMENTS);

  const [draftFilters, setDraftFilters] =
    React.useState<OtherPendingFilterValues>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    React.useState<OtherPendingFilterValues>(DEFAULT_FILTERS);
  const [tableSearch, setTableSearch] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);
  const [reviewTarget, setReviewTarget] =
    React.useState<OtherPendingDocumentItem | null>(null);

  const filteredItems = React.useMemo(() => {
    const query = tableSearch.trim().toLowerCase();

    return itemsState.filter((item) => {
      if (
        query &&
        !item.documentTypeLabel.toLowerCase().includes(query) &&
        !item.documentNumber.toLowerCase().includes(query) &&
        !item.documentName.toLowerCase().includes(query) &&
        !item.revision.toLowerCase().includes(query) &&
        !item.requestor.toLowerCase().includes(query) &&
        !item.rejectReason.toLowerCase().includes(query) &&
        !item.status.toLowerCase().includes(query)
      ) {
        return false;
      }

      if (
        appliedFilters.department &&
        item.department !== appliedFilters.department
      ) {
        return false;
      }

      if (
        appliedFilters.relatedProject &&
        item.relatedProject !== appliedFilters.relatedProject
      ) {
        return false;
      }

      if (appliedFilters.status && item.status !== appliedFilters.status) {
        return false;
      }

      return true;
    });
  }, [itemsState, appliedFilters, tableSearch]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedItems = React.useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredItems.slice(startIndex, startIndex + pageSize);
  }, [filteredItems, safeCurrentPage, pageSize]);

  const canResetFilters = Boolean(
    draftFilters.department ||
      draftFilters.relatedProject ||
      draftFilters.status ||
      appliedFilters.department ||
      appliedFilters.relatedProject ||
      appliedFilters.status ||
      tableSearch.trim()
  );

  const handleFilter = () => {
    setAppliedFilters(draftFilters);
    setCurrentPage(1);
    setActionNotice(null);
  };

  const handleResetFilters = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setTableSearch("");
    setCurrentPage(1);
    setActionNotice(null);
  };

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  const handleOpenDetail = (item: OtherPendingDocumentItem) => {
    router.push(
      `/approver/other-documents/review?id=${encodeURIComponent(item.id)}`
    );
  };

  const handleReviewDecision = (
    target: OtherPendingDocumentItem,
    decision: "Approved" | "Rejected",
    remarks: string
  ) => {
    setItemsState((prev) =>
      prev.map((item) =>
        item.id === target.id
          ? {
              ...item,
              status: decision,
              signedCount:
                decision === "Approved"
                  ? item.totalApprovers
                  : item.signedCount,
              rejectReason:
                decision === "Rejected" ? remarks : item.rejectReason,
            }
          : item
      )
    );
    setReviewTarget(null);
    setActionNotice(
      decision === "Approved"
        ? `Document "${target.documentName}" has been approved.`
        : `Document "${target.documentName}" was rejected with remarks: "${remarks}".`
    );
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            Pending Document
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            Other Documents
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          Review non-standard documents awaiting direct sign-off and take
          approval action.
        </p>
      </div>

      <DocumentListFilters
        values={draftFilters}
        statusOptions={OTHER_PENDING_STATUS_OPTIONS}
        canReset={canResetFilters}
        onChange={setDraftFilters}
        onFilter={handleFilter}
        onReset={handleResetFilters}
      />

      {actionNotice ? (
        <div
          role="status"
          className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-[12.5px] text-[#003EFF]"
        >
          <span>{actionNotice}</span>
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            aria-label="Dismiss notice"
            className="cursor-pointer text-xs font-medium underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <section
        aria-label="Other documents pending list"
        className="mt-4 rounded-lg border border-slate-300/80 bg-white p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-900">
              Document List
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>

            <input
              type="text"
              aria-label="Search other pending documents"
              placeholder="Search document..."
              value={tableSearch}
              onChange={(event) => {
                setTableSearch(event.target.value);
                setCurrentPage(1);
              }}
              className="h-9 w-full rounded-[6px] border border-slate-300 bg-white pr-8 pl-9 text-[13px] text-[#505358] placeholder:text-[12.5px] placeholder:text-slate-400 focus:border-[#003EFF] focus:outline-none focus:ring-2 focus:ring-[#003EFF]/15"
            />

            {tableSearch ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setTableSearch("");
                  setCurrentPage(1);
                }}
                className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-2.5 text-slate-400 hover:text-[#505358]"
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>

        <OtherPendingTable
          items={paginatedItems}
          onApprove={handleOpenDetail}
          onReview={(item) => setReviewTarget(item)}
        />

        <MySubmissionPagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </section>

      <OtherPendingReviewModal
        item={reviewTarget}
        onClose={() => setReviewTarget(null)}
        onOpenDetail={handleOpenDetail}
        onSubmitDecision={handleReviewDecision}
      />
    </div>
  );
}

export function OtherPendingView() {
  return (
    <ApproverShell activeRoute="other-documents:pending">
      <OtherPendingContent />
    </ApproverShell>
  );
}
