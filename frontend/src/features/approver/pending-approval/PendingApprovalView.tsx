"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { MySubmissionPagination } from "@/features/requestor/my-submission/MySubmissionPagination";
import { DOCUMENT_TYPE_CONFIGS } from "@/features/requestor/upload-document/constants";
import { ApproverShell } from "../components/ApproverShell";
import {
  APPROVER_STAGE_CONFIGS,
  type ApproverCategoryKey,
  type ApproverStageKey,
  PENDING_APPROVAL_DATA,
  type PendingApprovalFilterValues,
  type PendingApprovalItem,
} from "./pendingApprovalData";
import { PendingApprovalFilters } from "./PendingApprovalFilters";
import { PendingApprovalModals } from "./PendingApprovalModals";
import { PendingApprovalTable } from "./PendingApprovalTable";

export interface PendingApprovalViewProps {
  documentType: ApproverCategoryKey;
  stage: ApproverStageKey;
}

const DEFAULT_FILTERS: PendingApprovalFilterValues = {
  department: "",
  relatedProject: "",
  status: "",
};

function PendingApprovalContent({
  documentType,
  stage,
}: PendingApprovalViewProps) {
  const router = useRouter();
  const stageConfig = APPROVER_STAGE_CONFIGS[stage];

  const [itemsState, setItemsState] = React.useState<PendingApprovalItem[]>(
    () =>
      PENDING_APPROVAL_DATA.filter(
        (item) => item.documentType === documentType && item.stage === stage
      )
  );

  const [draftFilters, setDraftFilters] =
    React.useState<PendingApprovalFilterValues>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] =
    React.useState<PendingApprovalFilterValues>(DEFAULT_FILTERS);

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [tableSearch, setTableSearch] = React.useState("");
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);

  const [approveTarget, setApproveTarget] =
    React.useState<PendingApprovalItem | null>(null);
  const [reviewTarget, setReviewTarget] =
    React.useState<PendingApprovalItem | null>(null);

  const filteredItems = React.useMemo(() => {
    const tableQuery = tableSearch.trim().toLowerCase();

    return itemsState.filter((item) => {
      if (
        tableQuery &&
        !item.documentNumber.toLowerCase().includes(tableQuery) &&
        !item.documentName.toLowerCase().includes(tableQuery) &&
        !item.revision.toLowerCase().includes(tableQuery) &&
        !item.currentApprover.toLowerCase().includes(tableQuery) &&
        !item.requestor.toLowerCase().includes(tableQuery) &&
        !item.status.toLowerCase().includes(tableQuery)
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

  const canResetFilters = Boolean(
    draftFilters.department ||
      draftFilters.relatedProject ||
      draftFilters.status ||
      appliedFilters.department ||
      appliedFilters.relatedProject ||
      appliedFilters.status ||
      tableSearch.trim()
  );

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setCurrentPage(1);
  };

  const handleConfirmApprove = (target: PendingApprovalItem) => {
    setItemsState((prev) =>
      prev.map((item) =>
        item.id === target.id ? { ...item, status: "Approved" } : item
      )
    );
    setApproveTarget(null);
    setActionNotice(
      `Document "${target.documentName}" (${target.documentNumber}) has been marked as Approved.`
    );
  };

  const handleConfirmReviewDecision = (
    target: PendingApprovalItem,
    decision: "Approved" | "Revision Requested" | "Rejected",
    remarks: string
  ) => {
    setItemsState((prev) =>
      prev.map((item) =>
        item.id === target.id ? { ...item, status: decision } : item
      )
    );
    setReviewTarget(null);
    setActionNotice(
      remarks
        ? `Updated "${target.documentName}" to ${decision} with remarks: "${remarks}".`
        : `Updated "${target.documentName}" to ${decision}.`
    );
  };

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            {stageConfig.label}
          </h1>
          <span className="inline-flex items-center rounded-full bg-[#003EFF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#003EFF] ring-1 ring-[#003EFF]/25 ring-inset">
            {DOCUMENT_TYPE_CONFIGS[documentType].label}
          </span>
        </div>
        <p className="mt-0.5 text-[13px] text-[#505358]">
          {stageConfig.description}
        </p>
      </div>

      <PendingApprovalFilters
        stage={stage}
        values={draftFilters}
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
        aria-label="Pending approval document list"
        className="mt-4 rounded-lg border border-slate-300/80 bg-white p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[15px] font-semibold text-slate-900">
            Document List
          </h2>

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
              aria-label="Search document list"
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
                aria-label="Clear table search"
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

        <PendingApprovalTable
          items={paginatedItems}
          onApprove={(item) =>
            router.push(
              `/approver/${item.documentType}/review?id=${encodeURIComponent(item.id)}&stage=${encodeURIComponent(item.stage)}`
            )
          }
          onReview={(item) =>
            router.push(
              `/approver/${item.documentType}/preview?id=${encodeURIComponent(item.id)}&stage=${encodeURIComponent(item.stage)}&from=list`
            )
          }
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

      <PendingApprovalModals
        approveTarget={approveTarget}
        reviewTarget={reviewTarget}
        onCloseApprove={() => setApproveTarget(null)}
        onCloseReview={() => setReviewTarget(null)}
        onConfirmApprove={handleConfirmApprove}
        onConfirmReviewDecision={handleConfirmReviewDecision}
      />
    </div>
  );
}

export function PendingApprovalView({
  documentType,
  stage,
}: PendingApprovalViewProps) {
  return (
    <ApproverShell activeRoute={`${documentType}:${stage}`}>
      <PendingApprovalContent
        key={`${documentType}:${stage}`}
        documentType={documentType}
        stage={stage}
      />
    </ApproverShell>
  );
}
